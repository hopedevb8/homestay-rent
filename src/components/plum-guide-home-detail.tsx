import {
  AboutSection,
  BookingPoliciesSection,
  HostSection,
  LocalGuideSection,
  MobileBookingBar,
  SimilarHomesSection,
} from "@/components/home-detail/detail-info-sections";
import { DetailHeader } from "@/components/home-detail/detail-header";
import {
  DetailGallery,
  DetailIntroSection,
  HighlightsSection,
  HomeTruthsSection,
  PromiseSection,
} from "@/components/home-detail/detail-overview-sections";
import type { HomeDetailPageData } from "@/types/plum-guide-home";

export function PlumGuideHomeDetail({
  data,
  homeHref,
}: {
  data: HomeDetailPageData;
  homeHref: string;
}) {
  return (
    <>
      <main className="bg-white pb-28 sm:pb-0">
        <DetailHeader data={data} homeHref={homeHref} />
        <DetailGallery data={data} />
        <DetailIntroSection data={data} />
        <PromiseSection data={data} />
        <HighlightsSection data={data} />
        <HomeTruthsSection data={data} />
        <AboutSection data={data} />
        <LocalGuideSection data={data} />
        <BookingPoliciesSection data={data} />
        <HostSection data={data} />
        <SimilarHomesSection data={data} />
      </main>

      <MobileBookingBar data={data} />
    </>
  );
}
