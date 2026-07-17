import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import { getHomePageContent } from "@/lib/plum-guide-content";

function getLocalizedPath(locale: Locale) {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

export function getHomePageMetadata(locale: Locale): Metadata {
  const content = getHomePageContent(locale);
  const localizedPath = getLocalizedPath(locale);

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    metadataBase: new URL("https://tunz-homestay.example.com"),
    alternates: {
      canonical: localizedPath,
      languages: Object.fromEntries(
        locales.map((value) => [value, getLocalizedPath(value)]),
      ),
    },
    openGraph: {
      title: content.metadata.title,
      description: content.metadata.description,
      url: localizedPath,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      images: [
        {
          url: "/seo/og-home.jpg",
          width: 1200,
          height: 799,
          alt: content.metadata.ogAlt,
        },
      ],
    },
    icons: {
      icon: [
        { url: "/seo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
    },
  };
}
