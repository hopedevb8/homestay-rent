import type { Locale } from "@/lib/i18n";

type AuthRequestMessages = {
  authUnavailable: string;
  authNetworkError: string;
};

const authRequestMessages: Record<Locale, AuthRequestMessages> = {
  vi: {
    authUnavailable: "Không thể xử lý yêu cầu xác thực ở thời điểm này.",
    authNetworkError: "Không thể kết nối tới dịch vụ xác thực.",
  },
  en: {
    authUnavailable: "We couldn't process this authentication request right now.",
    authNetworkError: "We couldn't connect to the authentication service.",
  },
};

export function getAuthRequestMessages(locale: Locale): AuthRequestMessages {
  return authRequestMessages[locale];
}
