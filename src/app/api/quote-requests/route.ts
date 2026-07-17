import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { proxyAuthenticatedJsonRequest } from "@/lib/auth/proxy-authenticated-api";

export async function POST(request: Request) {
  const locale = resolveRequestLocale(request);
  const body = await request.json().catch(() => null);

  return proxyAuthenticatedJsonRequest(
    "/quote-requests",
    {
      method: "POST",
      body: JSON.stringify(body),
    },
    locale,
    locale === "vi"
      ? "Không thể gửi yêu cầu báo giá lúc này."
      : "Unable to submit the pricing request right now.",
  );
}
