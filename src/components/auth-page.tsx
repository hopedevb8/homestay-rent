"use client";

import NextLink from "next/link";
import { LoaderCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LocaleSwitch } from "@/components/locale-switch";
import { TunzWordmark } from "@/components/tunz-wordmark";
import { ApiRequestError } from "@/lib/client-api";
import type { Locale } from "@/lib/i18n";
import { getLocalePath } from "@/lib/locale-path";
import { useAuthActionMutation, useAuthSessionQuery } from "@/lib/query-hooks";

type AuthMode = "login" | "register";

type AuthPageProps = {
  mode: AuthMode;
  locale?: Locale;
};

function normalizeNextPath(value: string | null, fallbackPath: string) {
  if (!value || !value.startsWith("/")) {
    return fallbackPath;
  }

  return value;
}

export function AuthPage({ mode, locale }: AuthPageProps) {
  const currentLocale = useLocale() as Locale;
  const activeLocale = locale ?? currentLocale;
  const t = useTranslations("AuthPage");
  const searchParams = useSearchParams();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const sessionQuery = useAuthSessionQuery(activeLocale);
  const authMutation = useAuthActionMutation(mode, activeLocale);

  const homeHref = getLocalePath(activeLocale, "/");
  const loginHref = getLocalePath(activeLocale, "/login");
  const registerHref = getLocalePath(activeLocale, "/register");

  const nextHref = useMemo(
    () => normalizeNextPath(searchParams.get("next"), homeHref),
    [homeHref, searchParams],
  );

  useEffect(() => {
    if (sessionQuery.data?.authenticated) {
      window.location.replace(nextHref);
    }
  }, [nextHref, sessionQuery.data]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    try {
      await authMutation.mutateAsync({
        email,
        password,
        ...(mode === "register" && fullName.trim()
          ? { fullName: fullName.trim() }
          : {}),
      });

      window.location.assign(nextHref);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setErrorMessage(error.message);
        return;
      }

      setErrorMessage(t("errorFallback"));
    }
  }

  const isLogin = mode === "login";
  const isSubmitting = authMutation.isPending;

  return (
    <main className="min-h-screen bg-[#f7f3ef]">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(253,187,48,0.24),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(69,126,182,0.22),_transparent_28%),linear-gradient(180deg,_#fbf8f3_0%,_#f3ede7_100%)]" />

        <div className="relative plum-container px-4 pb-16 pt-5 sm:px-6 md:px-8 md:pb-24">
          <header className="flex items-center justify-between gap-4">
            <TunzWordmark
              className="text-[#1d1d1d]"
              href={homeHref}
              subtitleClassName="text-[0.72rem] text-[#7b746d]"
              titleClassName="text-[1.65rem] sm:text-[2rem]"
            />
            <div className="flex items-center gap-3">
              <LocaleSwitch href={isLogin ? "/login" : "/register"} locale={activeLocale} />
              <NextLink
                className="rounded-full border border-[#ddd5cf] bg-white px-4 py-2 text-[0.88rem] font-medium text-[#1d1d1d] transition hover:border-[#cfc6bd] hover:bg-[#fcfaf7]"
                href={homeHref}
              >
                {t("backHome")}
              </NextLink>
            </div>
          </header>

          <div className="grid gap-10 pt-12 lg:grid-cols-[minmax(0,1fr)_540px] lg:items-center lg:gap-16 lg:pt-20">
            <div className="max-w-[34rem]">
              <p className="text-[0.82rem] uppercase tracking-[0.18em] text-[#8a847d]">
                {isLogin ? t("loginEyebrow") : t("registerEyebrow")}
              </p>
              <h1 className="mt-5 font-serif text-[2.8rem] leading-[0.95] tracking-[0.01em] text-[#1d1d1d] sm:text-[3.6rem]">
                {isLogin ? t("loginTitle") : t("registerTitle")}
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1rem] leading-8 text-[#4e4944]">
                {isLogin ? t("loginCopy") : t("registerCopy")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-[0.92rem] text-[#5f5953]">
                <span className="rounded-full border border-[#e3dbd4] bg-white px-4 py-2">
                  {t("benefitOne")}
                </span>
                <span className="rounded-full border border-[#e3dbd4] bg-white px-4 py-2">
                  {t("benefitTwo")}
                </span>
                <span className="rounded-full border border-[#e3dbd4] bg-white px-4 py-2">
                  {t("benefitThree")}
                </span>
              </div>
            </div>

            <div className="rounded-[30px] border border-[#e7dfd8] bg-white p-6 shadow-[0_20px_60px_rgba(24,24,24,0.08)] sm:p-8">
              <div className="flex rounded-full bg-[#f7f3ef] p-1">
                <NextLink
                  className={`flex-1 rounded-full px-4 py-3 text-center text-[0.92rem] font-medium transition ${
                    isLogin
                      ? "bg-[#1d1d1d] text-white"
                      : "text-[#6c655f] hover:text-[#1d1d1d]"
                  }`}
                  href={loginHref}
                >
                  {t("loginTab")}
                </NextLink>
                <NextLink
                  className={`flex-1 rounded-full px-4 py-3 text-center text-[0.92rem] font-medium transition ${
                    !isLogin
                      ? "bg-[#1d1d1d] text-white"
                      : "text-[#6c655f] hover:text-[#1d1d1d]"
                  }`}
                  href={registerHref}
                >
                  {t("registerTab")}
                </NextLink>
              </div>

              {sessionQuery.isPending ? (
                <div className="flex min-h-[22rem] items-center justify-center">
                  <LoaderCircle className="h-6 w-6 animate-spin text-[#866010]" />
                </div>
              ) : (
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  {!isLogin ? (
                    <label className="block">
                      <span className="mb-2 block text-[0.88rem] font-medium text-[#3f3a35]">
                        {t("fullNameLabel")}
                      </span>
                      <input
                        autoComplete="name"
                        className="h-[52px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.96rem] text-[#1d1d1d] outline-none transition placeholder:text-[#9b948e] focus:border-[#d5b063] focus:bg-white"
                        onChange={(event) => setFullName(event.target.value)}
                        placeholder={t("fullNamePlaceholder")}
                        type="text"
                        value={fullName}
                      />
                    </label>
                  ) : null}

                  <label className="block">
                    <span className="mb-2 block text-[0.88rem] font-medium text-[#3f3a35]">
                      {t("emailLabel")}
                    </span>
                    <input
                      autoComplete="email"
                      className="h-[52px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.96rem] text-[#1d1d1d] outline-none transition placeholder:text-[#9b948e] focus:border-[#d5b063] focus:bg-white"
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={t("emailPlaceholder")}
                      required
                      type="email"
                      value={email}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[0.88rem] font-medium text-[#3f3a35]">
                      {t("passwordLabel")}
                    </span>
                    <input
                      autoComplete={isLogin ? "current-password" : "new-password"}
                      className="h-[52px] w-full rounded-[18px] border border-[#ddd5cf] bg-[#fcfaf7] px-4 text-[0.96rem] text-[#1d1d1d] outline-none transition placeholder:text-[#9b948e] focus:border-[#d5b063] focus:bg-white"
                      minLength={8}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder={t("passwordPlaceholder")}
                      required
                      type="password"
                      value={password}
                    />
                  </label>

                  <p className="text-[0.82rem] leading-6 text-[#7b746d]">
                    {t("passwordHint")}
                  </p>

                  {errorMessage ? (
                    <div className="rounded-[18px] border border-[#f0c6c6] bg-[#fff5f5] px-4 py-3 text-[0.88rem] text-[#a33a3a]">
                      {errorMessage}
                    </div>
                  ) : null}

                  <button
                    className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#fdbb30] px-5 text-[0.96rem] font-medium text-[#1d1d1d] shadow-[0_16px_30px_rgba(253,187,48,0.24)] transition hover:bg-[#f0b12c] disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? (
                      <LoaderCircle className="h-4.5 w-4.5 animate-spin" />
                    ) : null}
                    <span>
                      {isSubmitting
                        ? isLogin
                          ? t("loginSubmitting")
                          : t("registerSubmitting")
                        : isLogin
                          ? t("loginButton")
                          : t("registerButton")}
                    </span>
                  </button>

                  <p className="text-center text-[0.88rem] text-[#6c655f]">
                    {isLogin ? t("loginSwitchPrompt") : t("registerSwitchPrompt")}{" "}
                    <NextLink
                      className="font-medium text-[#866010] underline underline-offset-[0.22em]"
                      href={isLogin ? registerHref : loginHref}
                    >
                      {isLogin ? t("registerTab") : t("loginTab")}
                    </NextLink>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
