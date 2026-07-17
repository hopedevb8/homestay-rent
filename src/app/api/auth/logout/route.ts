import { NextResponse } from "next/server";
import { clearAuthCookies, getAuthCookies } from "@/lib/auth/cookies";
import { resolveRequestLocale } from "@/lib/auth/request-locale";
import { authApiRequest } from "@/lib/auth/shared";

export async function POST(request: Request) {
  const { accessToken } = await getAuthCookies();
  const locale = resolveRequestLocale(request);

  if (accessToken) {
    await authApiRequest("/auth/logout", {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    }, locale);
  }

  await clearAuthCookies();

  return NextResponse.json({
    authenticated: false,
    success: true,
  });
}
