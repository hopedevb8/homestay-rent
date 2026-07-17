import { defaultLocale, type Locale } from "@/lib/i18n";
import { getAuthRequestMessages } from "@/lib/auth/messages";

export type AuthUser = {
  id: string;
  email: string;
  fullName: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
};

export type AuthSuccessPayload = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

export type AuthSessionPayload = {
  authenticated: boolean;
  user: AuthUser | null;
};

export type AuthApiResult<T> =
  | {
      ok: true;
      data: T;
      status: number;
    }
  | {
      ok: false;
      message: string;
      status: number;
      data: unknown;
    };

function extractMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") {
    return null;
  }

  if ("message" in data) {
    const { message } = data as { message?: unknown };

    if (typeof message === "string") {
      return message;
    }

    if (Array.isArray(message)) {
      const firstMessage = message.find((item) => typeof item === "string");
      return typeof firstMessage === "string" ? firstMessage : null;
    }
  }

  if ("error" in data) {
    const { error } = data as { error?: unknown };
    return typeof error === "string" ? error : null;
  }

  return null;
}

export function getAuthApiBaseUrl() {
  return process.env.AUTH_API_BASE_URL ?? "http://127.0.0.1:4000/api/v1";
}

export async function authApiRequest<T>(
  path: string,
  init?: RequestInit,
  locale: Locale = defaultLocale,
): Promise<AuthApiResult<T>> {
  const messages = getAuthRequestMessages(locale);

  try {
    const response = await fetch(`${getAuthApiBaseUrl()}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        "content-type": "application/json",
        ...(init?.headers ?? {}),
      },
    });

    const data = (await response.json().catch(() => null)) as T | null;

    if (!response.ok) {
      return {
        ok: false,
        message: extractMessage(data) ?? messages.authUnavailable,
        status: response.status,
        data,
      };
    }

    return {
      ok: true,
      data: data as T,
      status: response.status,
    };
  } catch {
    return {
      ok: false,
      message: messages.authNetworkError,
      status: 503,
      data: null,
    };
  }
}
