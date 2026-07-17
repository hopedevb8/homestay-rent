import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminRoomCms } from "@/components/admin-room-cms";
import { getAdminPageMetadata } from "@/lib/admin-page-metadata";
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

  return getAdminPageMetadata(locale);
}

export default async function LocaleAdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  return <AdminRoomCms locale={locale} />;
}
