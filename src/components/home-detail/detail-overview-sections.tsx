import Image from "next/image";
import {
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronRight,
  MessageCircleMore,
  Minus,
  Users,
} from "lucide-react";
import { GalleryTriggerButton } from "@/components/gallery-trigger-button";
import { HomePhotoGallery } from "@/components/home-photo-gallery";
import type { HomeDetailPageData, HomeDetailStat } from "@/types/plum-guide-home";

function getStatIcon(label: HomeDetailStat["label"]) {
  if (label === "Guests") {
    return <Users className="h-4 w-4 text-[#8a847d]" />;
  }

  if (label === "Bedrooms") {
    return <BedDouble className="h-4 w-4 text-[#8a847d]" />;
  }

  if (label === "Bathrooms") {
    return <Bath className="h-4 w-4 text-[#8a847d]" />;
  }

  if (label === "Area") {
    return <Minus className="h-4 w-4 rotate-90 text-[#8a847d]" />;
  }

  return null;
}

export function DetailGallery({ data }: { data: HomeDetailPageData }) {
  return (
    <HomePhotoGallery
      ctaLabel={data.labels.galleryLabel}
      images={data.home.galleryImages}
      photoCount={data.home.photoCount}
      title={data.home.title}
    />
  );
}

export function DetailIntroSection({ data }: { data: HomeDetailPageData }) {
  const { home, labels } = data;

  return (
    <section
      className="scroll-mt-28 px-4 py-10 sm:px-6 md:px-8 md:py-12"
      id="booking-panel"
    >
      <div className="plum-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-14">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2 text-[0.82rem] text-[#6b655f]">
            <span>{home.country}</span>
            <span>›</span>
            <span>{home.city}</span>
          </div>
          <h1 className="max-w-[12ch] font-serif text-[2.8rem] leading-[0.96] tracking-[0.01em] text-[#1d1d1d] sm:text-[3.3rem] md:text-[3.75rem]">
            {home.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[0.94rem] text-[#3d3a37]">
            {home.stats.map((stat) => (
              <div key={stat.label} className="inline-flex items-center gap-2">
                {getStatIcon(stat.label)}
                <span>{stat.value}</span>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-[60ch] text-[1rem] leading-8 tracking-[0.01em] text-[#45403b]">
            {home.description}
          </p>
        </div>

        <aside className="hidden lg:block lg:sticky lg:top-6">
          <div className="rounded-[22px] border border-[#ece6e1] bg-white p-6 shadow-[0_16px_40px_rgba(20,20,20,0.08)]">
            <p className="text-[0.95rem] text-[#6f6964]">{labels.pricePrompt}</p>
            <div className="mt-5 space-y-3">
              <button
                className="flex w-full items-center justify-between rounded-full border border-[#ddd5cf] px-4 py-3 text-[0.95rem] text-[#1d1d1d]"
                type="button"
              >
                <span className="inline-flex items-center gap-3">
                  <CalendarDays className="h-4 w-4 text-[#8a847d]" />
                  {labels.datesCta}
                </span>
                <ChevronRight className="h-4 w-4 text-[#8a847d]" />
              </button>
              <button
                className="flex w-full items-center justify-between rounded-full border border-[#ddd5cf] px-4 py-3 text-[0.95rem] text-[#1d1d1d]"
                type="button"
              >
                <span className="inline-flex items-center gap-3">
                  <Users className="h-4 w-4 text-[#8a847d]" />
                  {labels.guestCta}
                </span>
                <ChevronRight className="h-4 w-4 text-[#8a847d]" />
              </button>
              <button
                className="w-full rounded-full bg-[#fdbb30] px-5 py-3.5 text-[0.95rem] font-medium text-[#1d1d1d] transition hover:bg-[#f0b12c]"
                type="button"
              >
                {labels.availabilityCta}
              </button>
            </div>
            <p className="mt-3 text-center text-[0.82rem] text-[#8a847d]">
              {labels.noChargeNote}
            </p>

            <div className="mt-7 rounded-[18px] border border-[#ece6e1] bg-[#fcfaf7] p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1d1d1d] shadow-[0_8px_18px_rgba(20,20,20,0.08)]">
                  <MessageCircleMore className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-medium text-[#1d1d1d]">{labels.askHostTitle}</p>
                  <p className="mt-1 text-[0.9rem] leading-6 text-[#6f6964]">
                    {labels.askHostCopy}
                  </p>
                </div>
              </div>
              <button
                className="mt-4 text-[0.9rem] text-[#866010] underline underline-offset-[0.24em]"
                type="button"
              >
                {labels.askHostButton}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function PromiseSection({ data }: { data: HomeDetailPageData }) {
  return (
    <section className="border-y border-[#ece6e1] bg-[#f7f3ef] px-4 py-14 sm:px-6 md:px-8">
      <div className="plum-container grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <h2 className="font-serif text-[2rem] leading-none text-[#1d1d1d]">
          {data.labels.promiseHeading}
        </h2>
        <div>
          <div className="grid gap-4 md:grid-cols-3">
            {data.home.promiseItems.map((item) => (
              <div
                key={item}
                className="rounded-[12px] border border-[#ebe4de] bg-white px-5 py-5 text-[0.95rem] leading-7 text-[#393530]"
              >
                <span className="mb-4 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#f7e2aa] text-[#7b5a1f]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <button
            className="mt-6 text-[0.92rem] text-[#866010] underline underline-offset-[0.24em]"
            type="button"
          >
            {data.labels.promiseCta}
          </button>
        </div>
      </div>
    </section>
  );
}

export function HighlightsSection({ data }: { data: HomeDetailPageData }) {
  return (
    <section className="px-4 py-16 sm:px-6 md:px-8">
      <div className="plum-container">
        <h2 className="font-serif text-[2.5rem] leading-none text-[#1d1d1d]">
          {data.labels.highlightsHeading}
        </h2>
        <p className="mt-5 text-[0.82rem] uppercase tracking-[0.18em] text-[#866010]">
          {data.labels.highlightsEyebrow}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {data.home.highlights.map((highlight) => (
            <article key={highlight.title} className="space-y-3">
              <div className="relative aspect-[0.92] overflow-hidden bg-[#efe8e0]">
                <Image
                  alt={highlight.alt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 20vw"
                  src={highlight.image}
                  unoptimized
                />
              </div>
              <p className="max-w-[18ch] text-[0.94rem] leading-6 text-[#393530]">
                {highlight.title}
              </p>
            </article>
          ))}
        </div>

        <GalleryTriggerButton className="mt-7 inline-flex items-center gap-2 text-[0.92rem] text-[#866010] underline underline-offset-[0.24em]">
          <span>{data.labels.morePhotosCta}</span>
          <ArrowRight className="h-4 w-4" />
        </GalleryTriggerButton>
      </div>
    </section>
  );
}

export function HomeTruthsSection({ data }: { data: HomeDetailPageData }) {
  return (
    <section className="px-4 pb-16 sm:px-6 md:px-8">
      <div className="plum-container border-t border-[#ece6e1] pt-16">
        <h2 className="font-serif text-[2.2rem] leading-none text-[#1d1d1d]">
          {data.labels.homeTruthsHeading}
        </h2>
        <ul className="mt-8 max-w-[72ch] space-y-5">
          {data.home.homeTruths.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 text-[0.98rem] leading-7 text-[#47413c]"
            >
              <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf2f4] text-[#6d8891]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
