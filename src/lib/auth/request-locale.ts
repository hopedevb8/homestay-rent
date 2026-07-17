import { defaultLocale, hasLocale, type Locale } from "@/lib/i18n";

function readLocaleFromPathname(pathname: string) {
  const firstSegment = pathname.split("/").filter(Boolean)[0];

  if (firstSegment && hasLocale(firstSegment)) {
    return firstSegment;
  }

  return null;
}

export function resolveRequestLocale(request: Request): Locale {
  const localeHeader = request.headers.get("x-locale");

  if (localeHeader && hasLocale(localeHeader)) {
    return localeHeader;
  }

  const referer = request.headers.get("referer");

  if (referer) {
    try {
      const refererUrl = new URL(referer);
      const refererLocale = readLocaleFromPathname(refererUrl.pathname);

      if (refererLocale) {
        return refererLocale;
      }
    } catch {
      // Ignore malformed referer values.
    }
  }

  const pathnameLocale = readLocaleFromPathname(new URL(request.url).pathname);

  if (pathnameLocale) {
    return pathnameLocale;
  }

  return defaultLocale;
}
