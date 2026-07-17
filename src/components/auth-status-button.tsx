"use client";

import NextLink from "next/link";
import { LoaderCircle, LogIn, LogOut, UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { getLocalePath } from "@/lib/locale-path";
import type { Locale } from "@/lib/i18n";
import { useAuthSessionQuery, useLogoutMutation } from "@/lib/query-hooks";
import { cn } from "@/lib/utils";

type AuthStatusButtonProps = {
  className?: string;
  locale?: Locale;
  menuClassName?: string;
};

export function AuthStatusButton({
  className,
  locale,
  menuClassName,
}: AuthStatusButtonProps) {
  const currentLocale = useLocale() as Locale;
  const activeLocale = locale ?? currentLocale;
  const t = useTranslations("AuthStatus");
  const router = useRouter();
  const sessionQuery = useAuthSessionQuery(activeLocale);
  const logoutMutation = useLogoutMutation(activeLocale);
  const user = sessionQuery.data?.authenticated ? sessionQuery.data.user : null;

  const canAccessAdmin = user?.role === "ADMIN" || user?.role === "HOST";
  const adminHref = getLocalePath(activeLocale, "/admin");
  const loginHref = getLocalePath(activeLocale, "/login");
  const displayName = useMemo(() => {
    if (!user) {
      return null;
    }

    return user.fullName?.trim() || user.email;
  }, [user]);

  async function handleLogout() {
    try {
      await logoutMutation.mutateAsync();
      router.refresh();
    } catch {}
  }

  if (sessionQuery.isPending) {
    return (
      <span
        className={cn(
          "inline-flex min-h-10 items-center rounded-full bg-white/85 px-3 py-2 text-[0.84rem] text-[#5f5953] shadow-sm backdrop-blur",
          className,
        )}
      >
        <LoaderCircle className="h-4 w-4 animate-spin" />
      </span>
    );
  }

  if (!user) {
    return (
      <NextLink
        className={cn(
          "inline-flex min-h-10 items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[0.84rem] font-medium text-[#1d1d1d] shadow-sm backdrop-blur transition hover:bg-white",
          className,
        )}
        href={loginHref}
      >
        <LogIn className="h-4 w-4" />
        <span>{t("login")}</span>
      </NextLink>
    );
  }

  return (
    <details className="group relative">
      <summary
        className={cn(
          "flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-[0.84rem] font-medium text-[#1d1d1d] shadow-sm backdrop-blur transition hover:bg-white [&::-webkit-details-marker]:hidden",
          className,
        )}
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f7e2aa] text-[#7b5a1f]">
          <UserRound className="h-3.5 w-3.5" />
        </span>
        <span className="max-w-[10rem] truncate">{displayName}</span>
      </summary>

      <div
        className={cn(
          "absolute right-0 top-[calc(100%+0.5rem)] z-30 min-w-[16rem] rounded-[22px] border border-[#e8e0d8] bg-white p-2 shadow-[0_18px_36px_rgba(20,20,20,0.12)]",
          menuClassName,
        )}
      >
        <div className="rounded-[18px] bg-[#f7f3ef] px-4 py-3">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#8a847d]">
            {t("account")}
          </p>
          <p className="mt-2 truncate text-[0.95rem] font-medium text-[#1d1d1d]">
            {displayName}
          </p>
          <p className="mt-1 truncate text-[0.82rem] text-[#6b655f]">
            {user.email}
          </p>
        </div>

        <div className="mt-2 grid gap-1">
          {canAccessAdmin ? (
            <NextLink
              className="flex items-center gap-2 rounded-[16px] px-4 py-3 text-left text-[0.88rem] text-[#5f5953] transition hover:bg-[#f7f3ef] hover:text-[#1d1d1d]"
              href={adminHref}
            >
              <span>{t("adminPanel")}</span>
            </NextLink>
          ) : null}
          <button
            className="flex items-center gap-2 rounded-[16px] px-4 py-3 text-left text-[0.88rem] text-[#5f5953] transition hover:bg-[#f7f3ef] hover:text-[#1d1d1d]"
            disabled={logoutMutation.isPending}
            onClick={handleLogout}
            type="button"
          >
            {logoutMutation.isPending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            <span>
              {logoutMutation.isPending ? t("loggingOut") : t("logout")}
            </span>
          </button>
        </div>
      </div>
    </details>
  );
}
