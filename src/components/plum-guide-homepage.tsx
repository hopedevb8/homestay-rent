import {
  HomePageRoomsSection,
  NewsletterAndFooter,
  PromiseSection,
  ReviewsSection,
} from "@/components/homepage/footer-sections";
import { HeroSection } from "@/components/homepage/hero-section";
import {
  QuoteBannerSection,
  StorySectionBlock,
} from "@/components/homepage/story-sections";
import type { Locale } from "@/lib/i18n";
import type { HomePageContent } from "@/lib/plum-guide-content";

export function PlumGuideHomePage({
  content,
  locale,
}: {
  content: HomePageContent;
  locale: Locale;
}) {
  return (
    <main className="overflow-hidden bg-[#f7f3ef] text-[#1d1d1d]">
      <HeroSection content={content} locale={locale} />
      <HomePageRoomsSection content={content} locale={locale} />
      <StorySectionBlock content={content} data={content.editorialSection} />
      <StorySectionBlock
        content={content}
        data={content.trustSection}
        showBadges
      />
      <QuoteBannerSection banner={content.quoteBanners[0]} />
      <StorySectionBlock content={content} data={content.hardWorkSection} />
      <QuoteBannerSection banner={content.quoteBanners[1]} />
      <PromiseSection content={content} />
      <ReviewsSection content={content} />
      <NewsletterAndFooter content={content} />
    </main>
  );
}
