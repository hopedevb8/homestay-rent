import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

const authMetadata = {
  en: {
    login: {
      title: "Log in | Tunz Homestay",
      description:
        "Log in to your Tunz Homestay account to manage stays, booking requests, and guest details.",
    },
    register: {
      title: "Create account | Tunz Homestay",
      description:
        "Create your Tunz Homestay account for faster check-in, saved guest details, and future booking management.",
    },
  },
  vi: {
    login: {
      title: "Đăng nhập | Tunz Homestay",
      description:
        "Đăng nhập tài khoản Tunz Homestay để quản lý lịch ở, yêu cầu đặt phòng và thông tin khách lưu trú.",
    },
    register: {
      title: "Đăng ký | Tunz Homestay",
      description:
        "Tạo tài khoản Tunz Homestay để check-in nhanh hơn, lưu thông tin khách và quản lý đặt phòng về sau.",
    },
  },
} satisfies Record<
  Locale,
  Record<"login" | "register", { title: string; description: string }>
>;

export function getAuthPageMetadata(
  locale: Locale,
  mode: "login" | "register",
): Metadata {
  return authMetadata[locale][mode];
}
