import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { proxyAuthenticatedJsonRequest } from "@/lib/auth/proxy-authenticated-api";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const locale = resolveRequestLocale(request);
  const { id } = await params;

  return proxyAuthenticatedJsonRequest(
    `/rooms/manage/${id}`,
    {
      method: "GET",
    },
    locale,
    locale === "vi"
      ? "Không thể tải thông tin phòng."
      : "Unable to load room.",
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const locale = resolveRequestLocale(request);
  const { id } = await params;
  const body = await request.json().catch(() => null);

  return proxyAuthenticatedJsonRequest(
    `/rooms/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(body),
    },
    locale,
    locale === "vi"
      ? "Không thể cập nhật phòng."
      : "Unable to update room.",
  );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const locale = resolveRequestLocale(request);
  const { id } = await params;

  return proxyAuthenticatedJsonRequest(
    `/rooms/${id}`,
    {
      method: "DELETE",
    },
    locale,
    locale === "vi"
      ? "Không thể xoá phòng."
      : "Unable to delete room.",
  );
}
