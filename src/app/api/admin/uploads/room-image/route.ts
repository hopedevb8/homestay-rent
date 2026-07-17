import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { authenticatedApiFetch } from "@/lib/auth/proxy-authenticated-api";
import type { AuthUser } from "@/lib/auth/shared";

const allowedMimeTypes = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
  ["image/gif", ".gif"],
]);

function getErrorMessage(locale: "vi" | "en", key: "forbidden" | "missing" | "type" | "size" | "save") {
  const messages = {
    vi: {
      forbidden: "Bạn không có quyền upload ảnh phòng.",
      missing: "Chưa có file ảnh nào được gửi lên.",
      type: "Chỉ chấp nhận file ảnh JPG, PNG, WEBP, AVIF hoặc GIF.",
      size: "Ảnh phải nhỏ hơn 8MB.",
      save: "Không thể lưu ảnh lúc này.",
    },
    en: {
      forbidden: "You don't have permission to upload room images.",
      missing: "No image file was uploaded.",
      type: "Only JPG, PNG, WEBP, AVIF, or GIF images are allowed.",
      size: "Image files must be smaller than 8MB.",
      save: "We couldn't save this image right now.",
    },
  } as const;

  return messages[locale][key];
}

export async function POST(request: Request) {
  const locale = resolveRequestLocale(request);
  const authResult = await authenticatedApiFetch(
    "/auth/me",
    {
      method: "GET",
    },
    locale,
  );

  if (!authResult.ok) {
    return NextResponse.json(
      { message: getErrorMessage(locale, "forbidden") },
      { status: 401 },
    );
  }

  const user = (await authResult.response.json().catch(() => null)) as AuthUser | null;
  const canManageRooms = user?.role === "ADMIN" || user?.role === "HOST";

  if (!canManageRooms) {
    return NextResponse.json(
      { message: getErrorMessage(locale, "forbidden") },
      { status: 403 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { message: getErrorMessage(locale, "missing") },
      { status: 400 },
    );
  }

  if (!allowedMimeTypes.has(file.type)) {
    return NextResponse.json(
      { message: getErrorMessage(locale, "type") },
      { status: 400 },
    );
  }

  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json(
      { message: getErrorMessage(locale, "size") },
      { status: 400 },
    );
  }

  const extension = allowedMimeTypes.get(file.type) ?? ".jpg";
  const filename = `${Date.now()}-${randomUUID()}${extension}`;
  const relativePath = `/images/uploads/rooms/${filename}`;
  const absoluteDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    "uploads",
    "rooms",
  );
  const absolutePath = path.join(absoluteDirectory, filename);

  try {
    await mkdir(absoluteDirectory, { recursive: true });
    const bytes = await file.arrayBuffer();
    await writeFile(absolutePath, Buffer.from(bytes));

    return NextResponse.json({
      filename,
      url: relativePath,
    });
  } catch {
    return NextResponse.json(
      { message: getErrorMessage(locale, "save") },
      { status: 500 },
    );
  }
}
