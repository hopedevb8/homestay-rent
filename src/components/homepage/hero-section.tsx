import { AuthStatusButton } from "@/components/auth-status-button";
import { HeroBookingForm } from "@/components/hero-booking-form";
import { HeroMediaSlider } from "@/components/hero-media-slider";
import { LocaleSwitch } from "@/components/locale-switch";
import { MobileHeaderSidebar } from "@/components/mobile-header-sidebar";
import { TunzWordmark } from "@/components/tunz-wordmark";
import type { Locale } from "@/lib/i18n";
import type { HomePageContent } from "@/lib/plum-guide-content";

export function HeroSection({
  content,
  locale,
}: {
  content: HomePageContent;
  locale: Locale;
}) {
  return (
    <section className="relative isolate bg-[#a9bad5]">
      <HeroMediaSlider slides={content.hero.slides} />

      <header className="absolute inset-x-0 top-0 z-20 plum-container px-4 pt-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-3 items-center">
          <div />
          <TunzWordmark
            className="justify-self-center text-center text-white"
            subtitleClassName="text-[0.7rem] sm:text-[0.85rem]"
            titleClassName="text-[2.1rem] sm:text-[3.25rem]"
          />
          <div className="flex items-center justify-end gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <LocaleSwitch href="/" locale={locale} />
              <AuthStatusButton locale={locale} />
            </div>
            <MobileHeaderSidebar href="/" locale={locale} />
          </div>
        </div>
      </header>

      <div className="relative z-10 -mt-8 rounded-t-[32px] bg-[#f7f3ef] px-6 pb-10 pt-6 md:absolute md:inset-0 md:mt-0 md:flex md:items-center md:justify-center md:rounded-none md:bg-black/20 md:px-8">
        <div className="w-full max-w-lg sm:max-w-2xl md:max-w-4xl lg:max-w-5xl">
          <div className="mb-6 px-1 text-center sm:mb-10 xl:mb-12">
            <h1 className="font-serif text-[2.05rem] leading-[0.98] tracking-[0.01em] text-[#1d1d1d] sm:text-[2.5rem] md:text-[4rem] md:leading-[0.97] md:text-white xl:text-[4.75rem]">
              {content.hero.headline}
            </h1>
          </div>

          <div className="px-0 md:px-6">
            <HeroBookingForm hero={content.hero} />
          </div>

          <div className="mt-6 md:hidden">
            <p className="mb-3 text-[14px] uppercase tracking-[0.16em] text-[#636366]">
              {content.hero.highlightsLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {content.hero.destinations.map((destination) => (
                <span
                  key={destination}
                  className="rounded-full border border-[#ddd7d1] bg-white px-3 py-1.5 text-[14px] text-[#1d1d1d]"
                >
                  {destination}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
