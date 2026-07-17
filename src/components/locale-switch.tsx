"use client";

import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Globe } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LocaleSwitchProps = {
  href: string;
  locale?: Locale;
  summaryClassName?: string;
  menuClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  inactiveItemClassName?: string;
  iconClassName?: string;
  chevronClassName?: string;
};

export function LocaleSwitch({
  href,
  locale,
  summaryClassName,
  menuClassName,
  itemClassName,
  activeItemClassName,
  inactiveItemClassName,
  iconClassName,
  chevronClassName,
}: LocaleSwitchProps) {
  const resolvedLocale = useLocale() as Locale;
  const currentLocale = locale ?? resolvedLocale;
  const t = useTranslations("LocaleSwitcher");

  return (
    <details className="group relative">
      <summary
        aria-label={t("label")}
        className={cn(
          "flex cursor-pointer list-none items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-[14px] text-[#1d1d1d] shadow-sm backdrop-blur transition hover:bg-white [&::-webkit-details-marker]:hidden",
          summaryClassName,
        )}
      >
        <Globe className={cn("h-3.5 w-3.5", iconClassName)} />
        <span>{t(currentLocale)}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition group-open:rotate-180",
            chevronClassName,
          )}
        />
      </summary>
      <div
        className={cn(
          "absolute right-0 top-[calc(100%+0.5rem)] min-w-28 overflow-hidden rounded-2xl border border-white/60 bg-white/95 p-1 shadow-lg backdrop-blur",
          menuClassName,
        )}
      >
        {(["vi", "en"] as const).map((code) => (
          <Link
            key={code}
            className={cn(
              "flex items-center justify-between rounded-xl px-3 py-2 text-[14px] transition",
              itemClassName,
              currentLocale === code
                ? activeItemClassName ?? "bg-[#363535] text-white"
                : inactiveItemClassName ?? "text-[#757373] hover:bg-[#f7f3ef]",
            )}
            href={href}
            locale={code}
          >
            <span>{t(code)}</span>
          </Link>
        ))}
      </div>
    </details>
  );
}
