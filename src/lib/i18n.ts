import { routing } from "@/i18n/routing";

export const locales = routing.locales;

export type Locale = (typeof locales)[number];

export const defaultLocale = routing.defaultLocale;

export const hasLocale = (locale: string): locale is Locale =>
  locales.includes(locale as Locale);
