import Image from "next/image";
import { ExternalLink, SectionHeading } from "@/components/homepage/homepage-shared";
import { RoomListSection } from "@/components/room-list-section";
import type { Locale } from "@/lib/i18n";
import type { HomePageContent } from "@/lib/plum-guide-content";
import type { FooterGroup, LinkItem, PromiseCard } from "@/types/plum-guide";

function PromiseCardBlock({ card }: { card: PromiseCard }) {
  return (
    <article className="overflow-hidden rounded-[6px] border border-[#e3ddd7] bg-white">
      <div className="relative aspect-[4/3]">
        <Image
          alt={card.alt}
          className="object-cover"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          src={card.image}
        />
      </div>
      <div className="space-y-4 p-6 md:p-7">
        <h3 className="text-[0.78rem] font-medium uppercase tracking-[0.18em] text-[#1d1d1d]">
          {card.title}
        </h3>
        <p className="plum-copy text-[0.98rem] leading-7 text-[#474747]">
          {card.copy}
        </p>
        {card.link ? (
          <ExternalLink className="plum-link" href={card.link.href}>
            {card.link.label}
          </ExternalLink>
        ) : null}
      </div>
    </article>
  );
}

export function HomePageRoomsSection({
  content,
  locale,
}: {
  content: HomePageContent;
  locale: Locale;
}) {
  return <RoomListSection locale={locale} section={content.roomSection} />;
}

export function PromiseSection({ content }: { content: HomePageContent }) {
  return (
    <section className="border-t border-[#dad4d0] px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="plum-container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-4 text-[0.8rem] uppercase tracking-[0.18em] text-[#866010]">
              {content.promiseIntro.eyebrow}
            </p>
            <SectionHeading
              emphasis={content.promiseIntro.emphasis}
              lead={content.promiseIntro.lead}
              tail={content.promiseIntro.tail}
            />
          </div>
          <p className="plum-copy max-w-[46rem] text-[1.05rem] leading-8">
            {content.promiseIntro.copy}
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {content.promiseCards.map((card) => (
            <PromiseCardBlock key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection({
  content,
}: {
  content: HomePageContent;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 md:px-8 md:py-28">
      <div className="plum-container">
        <div className="mx-auto max-w-[58rem] text-center">
          <p className="font-serif text-[2.6rem] leading-[0.98] text-[#1d1d1d] sm:text-[3.4rem]">
            {content.reviewsSection.heading}
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {content.reviews.map((review) => (
            <article
              key={review.href}
              className="rounded-[6px] border border-[#e3ddd7] bg-white p-6 md:p-8"
            >
              <span className="inline-flex rounded-full bg-[#f1ece6] px-3 py-1 text-[0.72rem] uppercase tracking-[0.16em] text-[#866010]">
                {content.reviewsSection.badgeLabel}
              </span>
              <p className="mt-6 font-serif text-[1.6rem] leading-[1.08] text-[#1d1d1d]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="mt-5 text-[0.95rem] uppercase tracking-[0.18em] text-[#636366]">
                {review.author}
              </p>
              <ExternalLink className="plum-link mt-5" href={review.href}>
                {content.reviewsSection.ctaLabel}
              </ExternalLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterGroupBlock({ group }: { group: FooterGroup }) {
  return (
    <details className="group border-b border-[#ddd7d1] py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[1.1rem] text-[#1d1d1d] transition hover:bg-[#fbf8f4] [&::-webkit-details-marker]:hidden">
        <span>{group.title}</span>
        <span className="text-[1.45rem] leading-none text-[#866010]">+</span>
      </summary>
      <div className="grid gap-3 px-4 pb-6 pt-3 md:grid-cols-2 xl:grid-cols-3">
        {group.links.map((link) => (
          <ExternalLink
            key={`${group.title}-${link.label}`}
            className="text-[0.95rem] text-[#636366] transition hover:text-[#1d1d1d]"
            href={link.href}
          >
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </details>
  );
}

function FooterLinkCloud({
  title,
  links,
}: {
  title: string;
  links: LinkItem[];
}) {
  return (
    <div>
      <p className="mb-4 text-[0.8rem] uppercase tracking-[0.18em] text-[#636366]">
        {title}
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        {links.map((link) => (
          <ExternalLink
            key={`${title}-${link.label}`}
            className="text-[0.96rem] text-[#1d1d1d] transition hover:text-[#866010]"
            href={link.href}
          >
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}

export function NewsletterAndFooter({
  content,
}: {
  content: HomePageContent;
}) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative h-[573px] w-full">
          <Image
            alt={content.newsletter.mobileAlt}
            className="object-cover sm:hidden"
            fill
            sizes="100vw"
            src="/images/ocean-park/editorial/night-04.png"
          />
          <Image
            alt={content.newsletter.desktopAlt}
            className="hidden object-cover sm:block"
            fill
            sizes="100vw"
            src="/images/ocean-park/trust/checkin-01.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/38 to-black/20" />
          <div className="absolute inset-0 grid items-center px-8 lg:px-[90px]">
            <div className="max-w-[34rem] text-white">
              <p className="font-serif text-[2.4rem] leading-[0.98] sm:text-[3.2rem]">
                {content.newsletter.heading}
              </p>
              <form className="mt-8 max-w-[30rem]">
                <div className="flex flex-col gap-3 md:flex-row">
                  <input
                    className="h-12 flex-1 rounded-[6px] border border-white/30 bg-white/92 px-4 text-[15px] text-[#1d1d1d] outline-none"
                    placeholder={content.newsletter.placeholder}
                    type="text"
                  />
                  <button className="h-12 rounded-[6px] bg-[#1d1d1d] px-6 text-[15px] font-medium text-white transition hover:bg-black">
                    {content.newsletter.ctaLabel}
                  </button>
                </div>
                <p className="mt-4 text-[0.78rem] leading-6 text-white/80">
                  {content.newsletter.note}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white px-4 pb-16 pt-6 sm:px-6 md:px-8 md:pb-20">
        <div className="plum-container">
          <div className="grid gap-12 border-b border-[#ddd7d1] pb-10 lg:grid-cols-2">
            <FooterLinkCloud
              links={content.discoveryLinks}
              title={content.footerCloudTitles.discovery}
            />
            <FooterLinkCloud
              links={content.companyLinks}
              title={content.footerCloudTitles.company}
            />
          </div>

          <div className="pt-8">
            {content.footerGroups.map((group) => (
              <FooterGroupBlock key={group.title} group={group} />
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 text-[0.85rem] text-[#7b7b7b] md:flex-row md:items-center md:justify-between">
            <p>{content.footerBottom.left}</p>
            <p>{content.footerBottom.right}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
