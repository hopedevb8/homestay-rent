import { AuthPage } from "@/components/auth-page";
import { getAuthPageMetadata } from "@/lib/auth-page-metadata";
import { defaultLocale } from "@/lib/i18n";

export const generateMetadata = () =>
  getAuthPageMetadata(defaultLocale, "register");

export default function RegisterPage() {
  return <AuthPage locale={defaultLocale} mode="register" />;
}
