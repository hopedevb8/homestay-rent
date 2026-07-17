"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AuthStatusButton } from "@/components/auth-status-button";
import { LocaleSwitch } from "@/components/locale-switch";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type MobileHeaderSidebarProps = {
  locale: Locale;
  href: string;
  className?: string;
};

export function MobileHeaderSidebar({
  locale,
  href,
  className,
}: MobileHeaderSidebarProps) {
  const t = useTranslations("MobileMenu");
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  function handleOpen() {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    setIsMounted(true);
    setIsOpen(true);

    window.requestAnimationFrame(() => {
      setIsVisible(true);
    });
  }

  function handleClose() {
    setIsVisible(false);
    setIsOpen(false);

    closeTimeoutRef.current = window.setTimeout(() => {
      setIsMounted(false);
      closeTimeoutRef.current = null;
    }, 300);
  }

  return (
    <>
      <button
        aria-expanded={isOpen}
        aria-label={t("open")}
        className={cn(
          "rounded-full bg-white/90 p-2.5 text-[#1d1d1d] shadow-sm backdrop-blur transition hover:bg-white lg:hidden",
          className,
        )}
        onClick={handleOpen}
        type="button"
      >
        <Menu className="h-5 w-5" />
      </button>

      {isMounted && typeof document !== "undefined"
        ? createPortal(
            <>
              <div
                className={cn(
                  "fixed inset-0 z-[90] bg-[#1d1d1d]/42 transition duration-300 lg:hidden",
                  isVisible ? "opacity-100" : "opacity-0",
                )}
                onClick={handleClose}
              />

              <aside
                aria-hidden={!isVisible}
                className={cn(
                  "fixed right-0 top-0 z-[100] flex h-full w-[min(92vw,24rem)] flex-col bg-[#f7f3ef] px-5 pb-8 pt-5 shadow-[-22px_0_60px_rgba(16,16,16,0.22)] transition duration-300 lg:hidden",
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-[calc(100%+3rem)] opacity-0",
                )}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#e6ddd6] pb-4">
                  <div>
                    <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#8a847d]">
                      {t("eyebrow")}
                    </p>
                    <h2 className="mt-2 font-serif text-[1.7rem] leading-none text-[#1d1d1d]">
                      {t("title")}
                    </h2>
                  </div>
                  <button
                    aria-label={t("close")}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ddd5cf] bg-white text-[#1d1d1d] transition hover:bg-[#fcfaf7]"
                    onClick={handleClose}
                    type="button"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 grid gap-5">
                  <div className="rounded-[24px] border border-[#e5ddd6] bg-white px-4 py-4 shadow-[0_14px_30px_rgba(16,16,16,0.05)]">
                    <p className="mb-3 text-[0.75rem] uppercase tracking-[0.16em] text-[#8a847d]">
                      {t("language")}
                    </p>
                    <LocaleSwitch
                      chevronClassName="text-[#866010]"
                      href={href}
                      iconClassName="text-[#866010]"
                      inactiveItemClassName="text-[#5f5953] hover:bg-[#f7f3ef]"
                      itemClassName="rounded-2xl text-[0.84rem]"
                      locale={locale}
                      menuClassName="left-0 right-auto z-[110] rounded-[20px] border-[#e8e0d8] bg-white shadow-[0_18px_36px_rgba(20,20,20,0.1)]"
                      summaryClassName="w-full justify-between border border-[#ded7cf] bg-[#fcfaf7] px-4 py-3 text-[0.92rem] font-medium shadow-none hover:border-[#cfc6bd] hover:bg-white"
                    />
                  </div>

                  <div className="rounded-[24px] border border-[#e5ddd6] bg-white px-4 py-4 shadow-[0_14px_30px_rgba(16,16,16,0.05)]">
                    <p className="mb-3 text-[0.75rem] uppercase tracking-[0.16em] text-[#8a847d]">
                      {t("account")}
                    </p>
                    <AuthStatusButton
                      className="w-full justify-center rounded-[18px] border border-[#ded7cf] bg-[#fcfaf7] px-4 py-3 text-[0.92rem] font-medium shadow-none hover:border-[#cfc6bd] hover:bg-white"
                      locale={locale}
                      menuClassName="left-0 right-auto top-[calc(100%+0.75rem)] z-[110] w-full min-w-0"
                    />
                  </div>
                </div>
              </aside>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
