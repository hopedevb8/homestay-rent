import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { proxyAuthenticatedJsonRequest } from "@/lib/auth/proxy-authenticated-api";

export async function GET(request: Request) {
  const locale = resolveRequestLocale(request);

  return proxyAuthenticatedJsonRequest(
    "/rooms/manage/all",
    {
      method: "GET",
    },
    locale,
    locale === "vi"
      ? "Không thể tải danh sách phòng quản trị."
      : "Unable to load managed rooms.",
  );
}

export async function POST(request: Request) {
  const locale = resolveRequestLocale(request);
  const body = await request.json().catch(() => null);

  return proxyAuthenticatedJsonRequest(
    "/rooms",
    {
      method: "POST",
      body: JSON.stringify(body),
    },
    locale,
    locale === "vi"
      ? "Không thể tạo phòng."
      : "Unable to create room.",
  );
}
