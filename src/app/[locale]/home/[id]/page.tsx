import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResolvedHomeDetailPage } from "@/components/resolved-home-detail-page";
import {
  getAllHomeDetailIds,
  getHomeDetailPageData,
} from "@/lib/plum-guide-home-details";
import { hasLocale } from "@/lib/i18n";
import {
  getResolvedHomeDetailMetadata,
} from "@/lib/resolved-home-detail";

export function generateStaticParams() {
  return getAllHomeDetailIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const metadata = await getResolvedHomeDetailMetadata(locale, id);

  if (!metadata) {
    notFound();
  }

  return metadata;
}

export default async function LocaleHomeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const initialData = getHomeDetailPageData(id, locale);

  return (
    <ResolvedHomeDetailPage
      homeHref="/"
      id={id}
      initialData={initialData}
      locale={locale}
    />
  );
}
