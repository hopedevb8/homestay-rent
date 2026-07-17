import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ExternalLink, renderDisplayTitle, SectionHeading } from "@/components/homepage/homepage-shared";
import type { HomePageContent } from "@/lib/plum-guide-content";
import type { QuoteBanner, StoryCard, StorySection } from "@/types/plum-guide";

function StoryCardRail({ cards }: { cards: StoryCard[] }) {
  return (
    <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-2 pl-1 md:mt-14 md:gap-8">
      {cards.map((card) => (
        <ExternalLink
          key={`${card.href}-${card.titleLines.join("-")}`}
          className="group relative min-w-[272px] snap-start overflow-hidden rounded-[6px] bg-[#ede8e2] md:min-w-[420px]"
          href={card.href}
        >
          <div className="relative aspect-[0.77]">
            <Image
              alt={card.alt}
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
              fill
              sizes="(max-width: 768px) 272px, 420px"
              src={card.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1d]/78 via-[#1d1d1d]/24 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
            {card.location ? (
              <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-white/82">
                {card.location}
              </p>
            ) : null}
            <h3 className="font-serif text-[2rem] leading-[0.92] tracking-[0.02em] md:text-[2.45rem]">
              {renderDisplayTitle(card.titleLines)}
            </h3>
            <div className="mt-4 inline-flex items-center gap-2 text-[0.95rem] text-white/95 underline decoration-white/55 underline-offset-[0.28em]">
              <span>{card.cta}</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>
        </ExternalLink>
      ))}
    </div>
  );
}

function BadgesStrip({
  badges,
  content,
}: {
  badges?: string[];
  content: HomePageContent;
}) {
  if (!badges?.length) {
    return null;
  }

  return (
    <div className="mt-12 flex items-center gap-4 overflow-x-auto">
      <div className="flex h-[82px] w-[82px] shrink-0 flex-col items-center justify-center rounded-[18px] bg-[#d2f274] p-3 text-center text-[#1d1d1d]">
        <span className="text-[0.48rem] uppercase tracking-[0.14em]">
          {content.badgeStrip.brandTop}
        </span>
        <span className="mt-1 font-serif text-[1rem] leading-none">
          {content.badgeStrip.brandMiddle}
        </span>
        <span className="mt-1 text-[0.75rem] font-medium leading-none">
          {content.badgeStrip.brandBottom}
        </span>
      </div>
      {badges.map((badge) => (
        <div
          key={badge}
          className="flex h-[82px] w-[82px] shrink-0 flex-col items-center justify-center rounded-full bg-[#1d1d1d] text-center text-white"
        >
          <span className="text-[0.48rem] uppercase tracking-[0.12em] text-white/72">
            {content.badgeStrip.itemLabel}
          </span>
          <span className="mt-1 text-[0.86rem] font-medium leading-none">
            {badge}
          </span>
        </div>
      ))}
    </div>
  );
}

export function StorySectionBlock({
  data,
  content,
  showBadges = false,
}: {
  data: StorySection;
  content: HomePageContent;
  showBadges?: boolean;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="plum-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeading
              emphasis={data.emphasis}
              lead={data.lead}
              tail={data.tail}
            />
          </div>
          <p className="plum-copy max-w-[44rem] text-[1.05rem] leading-8">
            {data.copy}
          </p>
        </div>
        {showBadges ? <BadgesStrip badges={data.badges} content={content} /> : null}
        <StoryCardRail cards={data.cards} />
      </div>
    </section>
  );
}

export function QuoteBannerSection({ banner }: { banner: QuoteBanner }) {
  return (
    <section className="px-0 py-8 md:py-10">
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-[16/7]">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes="100vw"
          src={banner.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-black/22 to-black/18" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-white">
          <div className="max-w-[54rem]">
            <p className="font-serif text-[2.4rem] leading-[0.95] sm:text-[3.4rem] lg:text-[4.7rem]">
              “{banner.quote}”
            </p>
            <div className="mt-6 flex justify-center">
              <Image
                alt={banner.logoAlt}
                className="h-auto w-[140px] brightness-[1.08] md:w-[214px]"
                height={48}
                src={banner.logo}
                width={214}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
