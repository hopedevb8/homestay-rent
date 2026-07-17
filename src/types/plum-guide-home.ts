export type HomeDetailStatLabel = "Guests" | "Bedrooms" | "Bathrooms" | "Area";

export type HomeDetailStat = {
  label: HomeDetailStatLabel;
  value: string;
};

export type HomeDetailHighlight = {
  image: string;
  alt: string;
  title: string;
};

export type HomeDetailPolicyGroup = {
  title: string;
  items: string[];
};

export type HomeDetailSimilarHome = {
  title: string;
  location: string;
  image: string;
  href: string;
};

export type HomeDetailRecord = {
  id: string;
  slug: string;
  title: string;
  country: string;
  city: string;
  photoCount: number;
  heroImages: string[];
  galleryImages: string[];
  description: string;
  stats: HomeDetailStat[];
  promiseItems: string[];
  highlights: HomeDetailHighlight[];
  homeTruths: string[];
  amenities: string[];
  amenitiesCount: number;
  roomConfiguration: string[];
  vipServices: string[];
  additionalFees: string[];
  localGuideTitle: string;
  localGuideCopy: string;
  policies: HomeDetailPolicyGroup[];
  cancellationTitle: string;
  cancellationLead: string;
  cancellationCopy: string;
  hostName: string;
  hostCopy: string;
  hostBadge: string;
  similarHomes: HomeDetailSimilarHome[];
};

export type HomeDetailLabels = {
  hostCta: string;
  datesCta: string;
  guestCta: string;
  availabilityCta: string;
  pricePrompt: string;
  noChargeNote: string;
  askHostTitle: string;
  askHostCopy: string;
  askHostButton: string;
  promiseHeading: string;
  promiseCta: string;
  highlightsHeading: string;
  highlightsEyebrow: string;
  morePhotosCta: string;
  homeTruthsHeading: string;
  aboutHeading: string;
  amenitiesHeading: string;
  amenitiesCta: string;
  amenitiesDetailsCopy: string;
  configurationHeading: string;
  configurationCta: string;
  configurationDetailsCopy: string;
  extrasHeading: string;
  extrasCopy: string;
  vipServicesHeading: string;
  additionalFeesHeading: string;
  localGuideHeading: string;
  localGuideCta: string;
  localGuideDetailsCopy: string;
  mapLabel: string;
  mapPlaceholderCopy: string;
  bookingPoliciesHeading: string;
  hostHeading: string;
  managedByPrefix: string;
  awardTitle: string;
  similarHeading: string;
  backHomeLabel: string;
  galleryLabel: string;
};

export type HomeDetailPageData = {
  locale: Locale;
  labels: HomeDetailLabels;
  home: HomeDetailRecord;
};
import type { Locale } from "@/lib/i18n";
