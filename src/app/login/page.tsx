import { AuthPage } from "@/components/auth-page";
import { getAuthPageMetadata } from "@/lib/auth-page-metadata";
import { defaultLocale } from "@/lib/i18n";

export const generateMetadata = () => getAuthPageMetadata(defaultLocale, "login");

export default function LoginPage() {
  return <AuthPage locale={defaultLocale} mode="login" />;
}
