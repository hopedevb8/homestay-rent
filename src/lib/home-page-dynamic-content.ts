import type { Locale } from "@/lib/i18n";
import { getHomePageContent, type HomePageContent } from "@/lib/plum-guide-content";
import { fetchPublishedRooms, mapApiRoomToCard } from "@/lib/rooms-api";

export async function getResolvedHomePageContent(
  locale: Locale,
): Promise<HomePageContent> {
  const content = getHomePageContent(locale);
  const rooms = await fetchPublishedRooms();

  if (!rooms.length) {
    return content;
  }
  const buildingOptions = Array.from(
    new Set(
      rooms
        .map((room) => room.building?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  );

  return {
    ...content,
    hero: {
      ...content.hero,
      locationOptions:
        buildingOptions.length > 0
          ? buildingOptions
          : content.hero.locationOptions,
    },
    roomSection: {
      ...content.roomSection,
      cards: rooms.map((room, index) =>
        mapApiRoomToCard(room, locale, content.roomSection.cards[index]),
      ),
    },
  };
}
