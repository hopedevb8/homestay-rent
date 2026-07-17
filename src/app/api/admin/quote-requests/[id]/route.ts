import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { proxyAuthenticatedJsonRequest } from "@/lib/auth/proxy-authenticated-api";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const locale = resolveRequestLocale(request);
  const body = await request.json().catch(() => null);
  const { id } = await context.params;

  return proxyAuthenticatedJsonRequest(
    `/quote-requests/manage/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(body),
    },
    locale,
    locale === "vi"
      ? "Không thể cập nhật trạng thái yêu cầu báo giá."
      : "Unable to update the quote request status.",
  );
}
