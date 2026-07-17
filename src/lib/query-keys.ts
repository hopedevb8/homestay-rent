import type { Locale } from "@/lib/i18n";

export const queryKeys = {
  authSession: (locale: Locale) => ["auth", "session", locale] as const,
  publishedRooms: (locale: Locale) => ["rooms", "published", locale] as const,
  publishedRoom: (locale: Locale, slug: string) =>
    ["rooms", "published", locale, slug] as const,
  managedRooms: (locale: Locale) => ["admin", "rooms", locale] as const,
  managedRoom: (locale: Locale, id: string) =>
    ["admin", "rooms", locale, id] as const,
  managedQuoteRequests: (locale: Locale) =>
    ["admin", "quote-requests", locale] as const,
};
