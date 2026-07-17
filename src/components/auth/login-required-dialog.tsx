"use client";

import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { AppModal } from "@/components/ui/app-modal";
import { ApiRequestError } from "@/lib/client-api";
import type { Locale } from "@/lib/i18n";
import { useAuthActionMutation } from "@/lib/query-hooks";

export function LoginRequiredDialog({
  locale,
  open,
  onClose,
  onSuccess,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const t = useTranslations("HeroBookingForm");
  const loginMutation = useAuthActionMutation("login", locale);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    try {
      await loginMutation.mutateAsync({
        email: email.trim(),
        password,
      });
      onSuccess();
    } catch (error) {
      setErrorMessage(
        error instanceof ApiRequestError ? error.message : t("loginErrorFallback"),
      );
    }
  }

  return (
    <AppModal onClose={onClose} open={open} title={t("loginTitle")}>
      <p className="text-[0.95rem] leading-7 text-[#5f5953]">
        {t("loginCopy")}
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
            {t("emailLabel")}
          </span>
          <input
            autoComplete="email"
            className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t("emailPlaceholder")}
            required
            type="email"
            value={email}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-[0.84rem] font-medium text-[#3f3a35]">
            {t("passwordLabel")}
          </span>
          <input
            autoComplete="current-password"
            className="h-[50px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.95rem] text-[#1d1d1d] outline-none transition focus:border-[#d5b063] focus:bg-white"
            minLength={8}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t("passwordPlaceholder")}
            required
            type="password"
            value={password}
          />
        </label>

        {errorMessage ? (
          <div className="rounded-[18px] border border-[#f0c6c6] bg-[#fff5f5] px-4 py-3 text-[0.88rem] text-[#a33a3a]">
            {errorMessage}
          </div>
        ) : null}

        <button
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#fdbb30] px-5 text-[0.96rem] font-medium text-[#1d1d1d] shadow-[0_16px_30px_rgba(253,187,48,0.24)] transition hover:bg-[#f0b12c] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loginMutation.isPending}
          type="submit"
        >
          {loginMutation.isPending ? (
            <LoaderCircle className="h-4.5 w-4.5 animate-spin" />
          ) : null}
          <span>
            {loginMutation.isPending ? t("loginSubmitting") : t("loginButton")}
          </span>
        </button>
      </form>
    </AppModal>
  );
}
