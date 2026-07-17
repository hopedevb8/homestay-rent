import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResolvedHomeDetailPage } from "@/components/resolved-home-detail-page";
import {
  getAllHomeDetailIds,
  getHomeDetailPageData,
} from "@/lib/plum-guide-home-details";
import {
  getResolvedHomeDetailMetadata,
} from "@/lib/resolved-home-detail";
import { defaultLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return getAllHomeDetailIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const metadata = await getResolvedHomeDetailMetadata(defaultLocale, id);

  if (!metadata) {
    notFound();
  }

  return metadata;
}

export default async function HomeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const initialData = getHomeDetailPageData(id, defaultLocale);

  return (
    <ResolvedHomeDetailPage
      homeHref="/"
      id={id}
      initialData={initialData}
      locale={defaultLocale}
    />
  );
}
