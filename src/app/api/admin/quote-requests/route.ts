import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { proxyAuthenticatedJsonRequest } from "@/lib/auth/proxy-authenticated-api";

export async function GET(request: Request) {
  const locale = resolveRequestLocale(request);

  return proxyAuthenticatedJsonRequest(
    "/quote-requests/manage/all",
    {
      method: "GET",
    },
    locale,
    locale === "vi"
      ? "Không thể tải danh sách yêu cầu báo giá."
      : "Unable to load quote requests.",
  );
}
