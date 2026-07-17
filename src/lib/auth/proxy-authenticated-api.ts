import { NextResponse } from "next/server";
import { clearAuthCookies, getAuthCookies, persistAuthCookies } from "@/lib/auth/cookies";
import { authApiRequest, getAuthApiBaseUrl, type AuthSuccessPayload } from "@/lib/auth/shared";
import type { Locale } from "@/lib/i18n";

type AuthenticatedApiFetchResult =
  | {
      ok: true;
      response: Response;
    }
  | {
      ok: false;
      message: string;
      status: number;
    };

function buildRequestHeaders(init: RequestInit | undefined, accessToken: string) {
  const headers = new Headers(init?.headers ?? undefined);
  headers.set("authorization", `Bearer ${accessToken}`);

  if (init?.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  return headers;
}

async function executeAuthenticatedRequest(
  path: string,
  init: RequestInit | undefined,
  accessToken: string,
) {
  return fetch(`${getAuthApiBaseUrl()}${path}`, {
    ...init,
    cache: "no-store",
    headers: buildRequestHeaders(init, accessToken),
  });
}

export async function authenticatedApiFetch(
  path: string,
  init: RequestInit | undefined,
  locale: Locale,
): Promise<AuthenticatedApiFetchResult> {
  const { accessToken, refreshToken } = await getAuthCookies();

  if (accessToken) {
    const initialResponse = await executeAuthenticatedRequest(path, init, accessToken);

    if (initialResponse.status !== 401) {
      return {
        ok: true,
        response: initialResponse,
      };
    }
  }

  if (!refreshToken) {
    await clearAuthCookies();

    return {
      ok: false,
      message: locale === "vi" ? "Phiên đăng nhập đã hết hạn." : "Your session has expired.",
      status: 401,
    };
  }

  const refreshResult = await authApiRequest<AuthSuccessPayload>(
    "/auth/refresh",
    {
      method: "POST",
      body: JSON.stringify({
        refreshToken,
      }),
    },
    locale,
  );

  if (!refreshResult.ok) {
    await clearAuthCookies();

    return {
      ok: false,
      message: refreshResult.message,
      status: refreshResult.status,
    };
  }

  await persistAuthCookies(refreshResult.data);

  const refreshedResponse = await executeAuthenticatedRequest(
    path,
    init,
    refreshResult.data.accessToken,
  );

  return {
    ok: true,
    response: refreshedResponse,
  };
}

export async function proxyAuthenticatedJsonRequest(
  path: string,
  init: RequestInit | undefined,
  locale: Locale,
  fallbackMessage: string,
) {
  const result = await authenticatedApiFetch(path, init, locale);

  if (!result.ok) {
    return NextResponse.json(
      {
        message: result.message || fallbackMessage,
      },
      { status: result.status },
    );
  }

  const data = await result.response.json().catch(() => null);

  if (!result.response.ok) {
    return NextResponse.json(
      {
        message:
          (data &&
          typeof data === "object" &&
          "message" in data &&
          typeof data.message === "string"
            ? data.message
            : fallbackMessage),
      },
      { status: result.response.status },
    );
  }

  return NextResponse.json(data, {
    status: result.response.status,
  });
}
