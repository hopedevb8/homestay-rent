import { NextResponse } from "next/server";
import {
  clearAuthCookies,
  getAuthCookies,
  persistAuthCookies,
} from "@/lib/auth/cookies";
import { resolveRequestLocale } from "@/lib/auth/request-locale";
import {
  authApiRequest,
  type AuthSessionPayload,
  type AuthSuccessPayload,
  type AuthUser,
} from "@/lib/auth/shared";

async function getProfile(accessToken: string, locale: "vi" | "en") {
  return authApiRequest<AuthUser>("/auth/me", {
    method: "GET",
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }, locale);
}

export async function GET(request: Request) {
  const { accessToken, refreshToken } = await getAuthCookies();
  const locale = resolveRequestLocale(request);

  if (!accessToken && !refreshToken) {
    return NextResponse.json<AuthSessionPayload>({
      authenticated: false,
      user: null,
    });
  }

  if (accessToken) {
    const meResult = await getProfile(accessToken, locale);

    if (meResult.ok) {
      return NextResponse.json<AuthSessionPayload>({
        authenticated: true,
        user: meResult.data,
      });
    }
  }

  if (!refreshToken) {
    await clearAuthCookies();

    return NextResponse.json<AuthSessionPayload>({
      authenticated: false,
      user: null,
    });
  }

  const refreshResult = await authApiRequest<AuthSuccessPayload>("/auth/refresh", {
    method: "POST",
    body: JSON.stringify({
      refreshToken,
    }),
  }, locale);

  if (!refreshResult.ok) {
    await clearAuthCookies();

    return NextResponse.json<AuthSessionPayload>({
      authenticated: false,
      user: null,
    });
  }

  await persistAuthCookies(refreshResult.data);

  return NextResponse.json<AuthSessionPayload>({
    authenticated: true,
    user: refreshResult.data.user,
  });
}
