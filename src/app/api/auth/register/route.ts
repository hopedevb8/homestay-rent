import { NextResponse } from "next/server";
import { persistAuthCookies } from "@/lib/auth/cookies";
import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { authApiRequest, type AuthSuccessPayload } from "@/lib/auth/shared";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const locale = resolveRequestLocale(request);

  const result = await authApiRequest<AuthSuccessPayload>("/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "user-agent": request.headers.get("user-agent") ?? "",
    },
  }, locale);

  if (!result.ok) {
    return NextResponse.json(
      { message: result.message },
      { status: result.status },
    );
  }

  await persistAuthCookies(result.data);

  return NextResponse.json({
    authenticated: true,
    user: result.data.user,
  });
}
