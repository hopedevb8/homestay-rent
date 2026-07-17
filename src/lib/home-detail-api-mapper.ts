import type { Locale } from "@/lib/i18n";
import { getHomeDetailLabels } from "@/lib/plum-guide-home-details";
import type { ApiRoom } from "@/lib/rooms-api";
import type {
  HomeDetailPageData,
  HomeDetailRecord,
  HomeDetailSimilarHome,
} from "@/types/plum-guide-home";

function formatGuestValue(room: ApiRoom, locale: Locale) {
  return locale === "vi"
    ? `${room.maxGuests} khách`
    : `${room.maxGuests} guests`;
}

function formatBedroomValue(room: ApiRoom, locale: Locale) {
  return locale === "vi"
    ? `${room.bedrooms} phòng ngủ`
    : `${room.bedrooms} bedrooms`;
}

function formatBathroomValue(room: ApiRoom, locale: Locale) {
  return locale === "vi"
    ? `${room.bathrooms} phòng tắm`
    : `${room.bathrooms} bathrooms`;
}

function formatAreaValue(room: ApiRoom, locale: Locale) {
  if (!room.areaSquareMeters) {
    return locale === "vi" ? "Đang cập nhật" : "To be updated";
  }

  return locale === "vi"
    ? `${room.areaSquareMeters} m²`
    : `${room.areaSquareMeters} sq/m`;
}

function getFallbackImages(room: ApiRoom) {
  const primary = room.images[0]?.url ?? "/images/ocean-park/hard-work/studio-338.jpg";
  const gallery = room.images.length
    ? room.images.map((image) => image.url)
    : [primary];

  return {
    heroImages: gallery.slice(0, 5),
    galleryImages: gallery,
  };
}

function getGenericLocalizedContent(locale: Locale) {
  if (locale === "vi") {
    return {
      city: "Gia Lâm, Hà Nội",
      country: "Việt Nam",
      promiseItems: [
        "Thông tin phòng được kiểm tra và hiển thị trực tiếp từ hệ thống quản lý.",
        "Ảnh phòng và tiện nghi được đồng bộ theo dữ liệu mới nhất.",
        "Bạn có thể nhắn host để xác nhận lịch trống và giá theo ngày ở thực tế.",
      ],
      homeTruths: [
        "Giá hiển thị là giá cơ bản theo đêm, có thể thay đổi theo cuối tuần hoặc dịp cao điểm.",
        "Lịch trống và thời gian check-in/check-out sẽ được host xác nhận lại sau khi bạn gửi yêu cầu.",
        "Một số tiện ích hoặc set-up thực tế có thể thay đổi nhẹ giữa các căn cùng cấu hình.",
      ],
      localGuideTitle: "Về khu vực Ocean Park",
      localGuideCopy:
        "Các căn phòng này nằm trong hệ sinh thái Vinhomes Ocean Park, thuận tiện cho staycation, công tác ngắn ngày và các chuyến đi cuối tuần cần không gian nghỉ dưỡng gần trung tâm Hà Nội.",
      policies: [
        {
          title: "Quy tắc lưu trú",
          items: [
            "Vui lòng giữ yên tĩnh trong khung giờ nghỉ ngơi của tòa nhà.",
            "Không hút thuốc trong phòng.",
            "Thông báo trước nếu bạn cần check-in muộn.",
          ],
        },
        {
          title: "Thông tin thêm",
          items: [
            "Giờ nhận phòng và trả phòng sẽ được xác nhận theo từng booking.",
            "Một số dịch vụ bổ sung phụ thuộc vào lịch trống của host.",
          ],
        },
      ],
      cancellationTitle: "Chính sách huỷ phòng",
      cancellationLead: "Tuỳ theo booking",
      cancellationCopy:
        "Chính sách huỷ và đổi ngày sẽ được host xác nhận trước khi chốt đơn đặt phòng.",
      hostCopy:
        "Tunz Homestay quản lý trực tiếp căn phòng này và sẽ là đầu mối hỗ trợ bạn trước, trong và sau thời gian lưu trú.",
      hostBadge:
        "Thông tin phòng và tiện nghi đang được đồng bộ từ hệ thống quản trị của Tunz Homestay.",
      vipServices: ["Hỗ trợ check-in", "Gợi ý lịch trình quanh khu", "Hỗ trợ đặt xe"],
      additionalFees: ["Chi phí phát sinh sẽ được thông báo trước khi xác nhận booking."],
    };
  }

  return {
    city: "Gia Lam, Hanoi",
    country: "Vietnam",
    promiseItems: [
      "Room data is pulled directly from the live management system.",
      "Photos and amenities are synced from the latest room setup.",
      "You can message the host to confirm live availability and final nightly pricing.",
    ],
    homeTruths: [
      "Displayed pricing is the base nightly rate and may change on weekends or peak dates.",
      "Availability and check-in/check-out windows are confirmed by the host after your request.",
      "Some in-room details may vary slightly between homes with similar layouts.",
    ],
    localGuideTitle: "About Ocean Park",
    localGuideCopy:
      "These stays are located within the Vinhomes Ocean Park ecosystem, making them practical for staycations, short work trips, and weekend escapes near central Hanoi.",
    policies: [
      {
        title: "House rules",
        items: [
          "Please respect the building quiet hours.",
          "No smoking inside the room.",
          "Let the host know in advance if you expect a late check-in.",
        ],
      },
      {
        title: "Good to know",
        items: [
          "Check-in and check-out windows are confirmed for each booking.",
          "Some extra services depend on host availability.",
        ],
      },
    ],
    cancellationTitle: "Cancellation policy",
    cancellationLead: "Depends on the booking",
    cancellationCopy:
      "Cancellation and date-change terms will be confirmed by the host before your booking is finalized.",
    hostCopy:
      "Tunz Homestay manages this home directly and will support you before, during, and after your stay.",
    hostBadge:
      "Room details and amenities are synced from the Tunz Homestay management system.",
    vipServices: ["Check-in support", "Ocean Park itinerary tips", "Transport support"],
    additionalFees: ["Any extra charges will be confirmed before the booking is finalized."],
  };
}

function mapSimilarHomes(rooms: ApiRoom[], currentSlug: string): HomeDetailSimilarHome[] {
  return rooms
    .filter((room) => room.slug !== currentSlug)
    .slice(0, 3)
    .map((room) => ({
      title: room.name,
      location: "Vinhomes Ocean Park",
      image: room.images[0]?.url ?? "/images/ocean-park/hard-work/studio-338.jpg",
      href: `/home/${room.slug}`,
    }));
}

export function mapApiRoomToDetailPageData(
  room: ApiRoom,
  locale: Locale,
  publishedRooms: ApiRoom[] = [],
): HomeDetailPageData {
  const labels = getHomeDetailLabels(locale);
  const localized = getGenericLocalizedContent(locale);
  const { heroImages, galleryImages } = getFallbackImages(room);

  const home: HomeDetailRecord = {
    id: room.slug,
    slug: room.slug,
    title: room.name,
    country: localized.country,
    city: localized.city,
    photoCount: galleryImages.length,
    heroImages,
    galleryImages,
    description: room.description,
    stats: [
      { label: "Guests", value: formatGuestValue(room, locale) },
      { label: "Bedrooms", value: formatBedroomValue(room, locale) },
      { label: "Bathrooms", value: formatBathroomValue(room, locale) },
      { label: "Area", value: formatAreaValue(room, locale) },
    ],
    promiseItems: localized.promiseItems,
    highlights: heroImages.slice(0, 3).map((image, index) => ({
      image,
      alt: room.images[index]?.alt ?? room.name,
      title: room.images[index]?.alt ?? room.name,
    })),
    homeTruths: localized.homeTruths,
    amenities: room.amenities.map((amenity) => amenity.name),
    amenitiesCount: room.amenities.length,
    roomConfiguration: [
      formatBedroomValue(room, locale),
      formatBathroomValue(room, locale),
    ],
    vipServices: localized.vipServices,
    additionalFees: localized.additionalFees,
    localGuideTitle: localized.localGuideTitle,
    localGuideCopy: localized.localGuideCopy,
    policies: localized.policies,
    cancellationTitle: localized.cancellationTitle,
    cancellationLead: localized.cancellationLead,
    cancellationCopy: localized.cancellationCopy,
    hostName: "Tunz Homestay",
    hostCopy: localized.hostCopy,
    hostBadge: localized.hostBadge,
    similarHomes: mapSimilarHomes(publishedRooms, room.slug),
  };

  return {
    locale,
    labels,
    home,
  };
}
