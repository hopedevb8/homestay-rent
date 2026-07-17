import type { Metadata } from "next";
import { mapApiRoomToDetailPageData } from "@/lib/home-detail-api-mapper";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import {
  getHomeDetail,
  getHomeDetailPageData,
} from "@/lib/plum-guide-home-details";
import { fetchPublishedRoomBySlug, fetchPublishedRooms } from "@/lib/rooms-api";
import type { HomeDetailPageData } from "@/types/plum-guide-home";

function getLocalizedHomePath(locale: Locale, id: string) {
  const path = `/home/${id}`;
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

export async function getResolvedHomeDetailPageData(
  id: string,
  locale: Locale,
): Promise<HomeDetailPageData | null> {
  const localData = getHomeDetailPageData(id, locale);

  if (localData) {
    return localData;
  }

  const room = await fetchPublishedRoomBySlug(id);

  if (!room) {
    return null;
  }

  const publishedRooms = await fetchPublishedRooms();
  return mapApiRoomToDetailPageData(room, locale, publishedRooms);
}

export async function getResolvedHomeDetailMetadata(
  locale: Locale,
  id: string,
): Promise<Metadata | null> {
  const localHome = getHomeDetail(id);
  const localizedPath = getLocalizedHomePath(locale, id);

  if (localHome) {
    const title = `${localHome.title} | Tunz Homestay`;

    return {
      title,
      description: localHome.description,
      metadataBase: new URL("https://tunz-homestay.example.com"),
      alternates: {
        canonical: localizedPath,
        languages: Object.fromEntries(
          locales.map((value) => [value, getLocalizedHomePath(value, id)]),
        ),
      },
      openGraph: {
        title,
        description: localHome.description,
        url: localizedPath,
        locale: locale === "vi" ? "vi_VN" : "en_US",
        images: [
          {
            url: localHome.heroImages[0],
            width: 1200,
            height: 800,
            alt: localHome.title,
          },
        ],
      },
    };
  }

  const apiRoom = await fetchPublishedRoomBySlug(id);

  if (!apiRoom) {
    return null;
  }

  const title = `${apiRoom.name} | Tunz Homestay`;
  const description = apiRoom.description;
  const image =
    apiRoom.images[0]?.url ?? "/images/ocean-park/hard-work/studio-338.jpg";

  return {
    title,
    description,
    metadataBase: new URL("https://tunz-homestay.example.com"),
    alternates: {
      canonical: localizedPath,
      languages: Object.fromEntries(
        locales.map((value) => [value, getLocalizedHomePath(value, id)]),
      ),
    },
    openGraph: {
      title,
      description,
      url: localizedPath,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 800,
          alt: apiRoom.name,
        },
      ],
    },
  };
}
