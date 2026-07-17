import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export function getAdminPageMetadata(locale: Locale): Metadata {
  if (locale === "vi") {
    return {
      title: "CMS Phòng | Tunz Homestay",
      description: "Trang quản trị phòng của Tunz Homestay.",
    };
  }

  return {
    title: "Room CMS | Tunz Homestay",
    description: "Room management workspace for Tunz Homestay.",
  };
}
