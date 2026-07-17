import { CalendarDays, ChevronRight, MessageCircleMore } from "lucide-react";
import { AuthStatusButton } from "@/components/auth-status-button";
import { GalleryTriggerButton } from "@/components/gallery-trigger-button";
import {
  detailMobileBackActionClass,
  detailPrimaryActionClass,
  detailSecondaryActionClass,
} from "@/components/home-detail/home-detail-shared";
import { LocaleSwitch } from "@/components/locale-switch";
import { MobileHeaderSidebar } from "@/components/mobile-header-sidebar";
import { TunzWordmark } from "@/components/tunz-wordmark";
import { Link } from "@/i18n/navigation";
import type { HomeDetailPageData } from "@/types/plum-guide-home";

export function DetailHeader({
  data,
  homeHref,
}: {
  data: HomeDetailPageData;
  homeHref: string;
}) {
  const detailHref = `/home/${data.home.id}`;
  const detailLocaleSwitchProps = {
    chevronClassName: "text-[#866010]",
    href: detailHref,
    iconClassName: "text-[#866010]",
    inactiveItemClassName: "text-[#5f5953] hover:bg-[#f7f3ef]",
    itemClassName: "rounded-2xl text-[0.84rem]",
    locale: data.locale,
    menuClassName:
      "z-20 rounded-[20px] border-[#e8e0d8] bg-white shadow-[0_18px_36px_rgba(20,20,20,0.1)]",
    summaryClassName:
      "border border-[#ded7cf] bg-white px-3.5 py-2.5 text-[0.8rem] font-medium shadow-none hover:border-[#cfc6bd] hover:bg-[#fcfaf7]",
  } as const;

  return (
    <header className="sticky top-0 z-30 border-b border-[#ece6e1] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/88">
      <div className="plum-container px-4 py-3 sm:px-6 md:px-8">
        <div className="grid grid-cols-[44px_1fr_44px] items-center gap-3 lg:hidden">
          <div className="flex items-center justify-start">
            <Link
              aria-label={data.labels.backHomeLabel}
              className={detailMobileBackActionClass}
              href={homeHref}
            >
              <ChevronRight className="h-4 w-4 rotate-180 text-[#866010]" />
            </Link>
          </div>

          <TunzWordmark
            className="text-center"
            href={homeHref}
            subtitleClassName="text-[0.62rem] text-[#7b746d]"
            titleClassName="text-[1.35rem] text-[#1d1d1d]"
          />

          <div className="flex items-center justify-end">
            <MobileHeaderSidebar href={detailHref} locale={data.locale} />
          </div>
        </div>

        <div className="hidden lg:grid lg:grid-cols-[minmax(0,16rem)_1fr_minmax(0,16rem)] lg:items-center lg:gap-3">
          <div className="flex items-center">
            <Link className={detailSecondaryActionClass} href={homeHref}>
              <ChevronRight className="h-4 w-4 rotate-180 text-[#866010]" />
              <span>{data.labels.backHomeLabel}</span>
            </Link>
          </div>

          <div className="min-w-0">
            <TunzWordmark
              className="text-center"
              href={homeHref}
              subtitleClassName="text-[0.68rem] text-[#7b746d]"
              titleClassName="text-[1.55rem] tracking-[0.1em] text-[#1d1d1d]"
            />
            <p className="mt-2 text-center text-[0.78rem] uppercase tracking-[0.18em] text-[#8b837c]">
              {data.home.city} • {data.home.country}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <AuthStatusButton
              className={detailSecondaryActionClass}
              locale={data.locale}
              menuClassName="z-40"
            />
            <LocaleSwitch {...detailLocaleSwitchProps} />
          </div>
        </div>

        <div className="hidden lg:flex lg:flex-wrap lg:items-center lg:justify-end lg:gap-2 lg:pt-4">
          <GalleryTriggerButton className={detailSecondaryActionClass}>
            <span>{data.labels.galleryLabel}</span>
          </GalleryTriggerButton>
          <a className={detailSecondaryActionClass} href="#host-section">
            <MessageCircleMore className="h-4 w-4 text-[#866010]" />
            <span>{data.labels.askHostButton}</span>
          </a>
          <a className={detailPrimaryActionClass} href="#booking-panel">
            <CalendarDays className="h-4 w-4" />
            <span>{data.labels.availabilityCta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
