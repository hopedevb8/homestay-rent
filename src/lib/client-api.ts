export class ApiRequestError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.data = data;
  }
}

function extractErrorMessage(data: unknown, fallback: string) {
  if (!data || typeof data !== "object") {
    return fallback;
  }

  if ("message" in data) {
    const { message } = data as { message?: unknown };

    if (typeof message === "string") {
      return message;
    }

    if (Array.isArray(message)) {
      const firstItem = message.find((item) => typeof item === "string");

      if (typeof firstItem === "string") {
        return firstItem;
      }
    }
  }

  if ("error" in data) {
    const { error } = data as { error?: unknown };

    if (typeof error === "string") {
      return error;
    }
  }

  return fallback;
}

export async function fetchJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
    },
  });

  const data = (await response.json().catch(() => null)) as T | null;

  if (!response.ok) {
    throw new ApiRequestError(
      extractErrorMessage(data, "Request failed."),
      response.status,
      data,
    );
  }

  return data as T;
}
