import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlumGuideHomePage } from "@/components/plum-guide-homepage";
import { getResolvedHomePageContent } from "@/lib/home-page-dynamic-content";
import { getHomePageMetadata } from "@/lib/home-page-metadata";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  return getHomePageMetadata(locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const content = await getResolvedHomePageContent(locale);

  return <PlumGuideHomePage content={content} locale={locale} />;
}
