import type { Locale } from "@/lib/i18n";

export type ApiRoomImage = {
  id: string;
  url: string;
  alt: string | null;
  sortOrder: number;
};

export type ApiAmenity = {
  id: string;
  slug: string;
  name: string;
};

export type ApiRoom = {
  id: string;
  slug: string;
  name: string;
  building: string | null;
  shortDescription: string;
  description: string;
  basePrice: number;
  currency: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  areaSquareMeters: number | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  images: ApiRoomImage[];
  amenities: ApiAmenity[];
  createdAt: string;
  updatedAt: string;
};

export function getApiBaseUrl() {
  return process.env.AUTH_API_BASE_URL ?? "http://127.0.0.1:4000/api/v1";
}

export async function fetchPublishedRooms() {
  try {
    const response = await fetch(`${getApiBaseUrl()}/rooms`, {
      next: {
        revalidate: 60,
      },
    });

    if (!response.ok) {
      return [] as ApiRoom[];
    }

    return (await response.json()) as ApiRoom[];
  } catch {
    return [] as ApiRoom[];
  }
}

export async function fetchPublishedRoomBySlug(slug: string) {
  try {
    const response = await fetch(`${getApiBaseUrl()}/rooms/${slug}`, {
      next: {
        revalidate: 60,
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as ApiRoom;
  } catch {
    return null;
  }
}

function formatPrice(amount: number, currency: string, locale: Locale) {
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatGuestLabel(maxGuests: number, locale: Locale) {
  return locale === "vi" ? `${maxGuests} khách` : `${maxGuests} guests`;
}

function formatBedroomLabel(bedrooms: number, locale: Locale) {
  if (locale === "vi") {
    return `${bedrooms} phòng ngủ`;
  }

  return `${bedrooms} bedroom${bedrooms === 1 ? "" : "s"}`;
}

function formatBathroomLabel(bathrooms: number, locale: Locale) {
  if (locale === "vi") {
    return `${bathrooms} phòng tắm`;
  }

  return `${bathrooms} bathroom${bathrooms === 1 ? "" : "s"}`;
}

function formatAreaLabel(areaSquareMeters: number | null, locale: Locale) {
  if (!areaSquareMeters) {
    return locale === "vi" ? "Ocean Park" : "Ocean Park";
  }

  return locale === "vi"
    ? `${areaSquareMeters}m²`
    : `${areaSquareMeters} sq m`;
}

function getRoomTypeTag(room: ApiRoom, locale: Locale) {
  if (room.bedrooms <= 1 && room.maxGuests <= 2) {
    return "Studio";
  }

  return locale === "vi"
    ? `${room.bedrooms} phòng ngủ`
    : `${room.bedrooms}BR`;
}

export function mapApiRoomToCard(
  room: ApiRoom,
  locale: Locale,
  fallback?: {
    image: string;
    alt: string;
  },
) {
  return {
    image: room.images[0]?.url ?? fallback?.image ?? "/images/ocean-park/hard-work/studio-338.jpg",
    alt: room.images[0]?.alt ?? fallback?.alt ?? room.name,
    title: room.name,
    subtitle: room.shortDescription,
    specs: [
      formatGuestLabel(room.maxGuests, locale),
      formatBedroomLabel(room.bedrooms, locale),
      formatBathroomLabel(room.bathrooms, locale),
      formatAreaLabel(room.areaSquareMeters, locale),
    ],
    price:
      locale === "vi"
        ? `từ ${formatPrice(room.basePrice, room.currency, locale)} / đêm`
        : `from ${formatPrice(room.basePrice, room.currency, locale)} / night`,
    href: `/home/${room.slug}`,
    tags: [getRoomTypeTag(room, locale), formatGuestLabel(room.maxGuests, locale)],
  };
}
