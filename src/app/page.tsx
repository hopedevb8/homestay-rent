import { PlumGuideHomePage } from "@/components/plum-guide-homepage";
import { getResolvedHomePageContent } from "@/lib/home-page-dynamic-content";
import { defaultLocale } from "@/lib/i18n";
import { getHomePageMetadata } from "@/lib/home-page-metadata";

export const generateMetadata = () => getHomePageMetadata(defaultLocale);

export default async function Page() {
  const content = await getResolvedHomePageContent(defaultLocale);

  return <PlumGuideHomePage content={content} locale={defaultLocale} />;
}
