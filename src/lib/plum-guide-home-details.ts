import { defaultLocale, type Locale } from "@/lib/i18n";
import type {
  HomeDetailLabels,
  HomeDetailPageData,
  HomeDetailRecord,
} from "@/types/plum-guide-home";

const homeDetailLabels: Record<Locale, HomeDetailLabels> = {
  vi: {
    hostCta: "Trở về trang chủ",
    datesCta: "Chọn ngày",
    guestCta: "1 khách",
    availabilityCta: "Kiểm tra tình trạng",
    pricePrompt: "Chọn ngày để nhận báo giá",
    noChargeNote: "Bạn sẽ chưa bị trừ tiền ở bước này",
    askHostTitle: "Hỏi chủ nhà bất kỳ điều gì",
    askHostCopy:
      "Nếu bạn cần thêm thông tin về căn này hoặc khu vực xung quanh, hãy nhắn trực tiếp cho host.",
    askHostButton: "Nhắn host",
    promiseHeading: "Cam kết của Tunz Homestay",
    promiseCta: "Tìm hiểu cam kết này",
    highlightsHeading: "Những gì bạn sẽ trải nghiệm",
    highlightsEyebrow: "Điểm nổi bật",
    morePhotosCta: "Xem toàn bộ ảnh",
    homeTruthsHeading: "Điều cần lưu ý",
    aboutHeading: "Về chỗ ở này",
    amenitiesHeading: "Tiện nghi",
    amenitiesCta: "Xem toàn bộ tiện nghi",
    amenitiesDetailsCopy:
      "Danh sách đầy đủ sẽ được Tunz Homestay cập nhật theo đúng cấu hình thực tế của căn bạn chọn trước ngày nhận phòng.",
    configurationHeading: "Phòng ngủ & phòng tắm",
    configurationCta: "Xem cấu hình",
    configurationDetailsCopy:
      "Bố cục giường ngủ và setup phòng tắm có thể thay đổi nhẹ giữa các căn. Host sẽ gửi đúng cấu hình khi bạn chốt ngày lưu trú.",
    extrasHeading: "Dịch vụ bổ sung",
    extrasCopy: "Do host hỗ trợ • Tùy tình trạng sẵn có",
    vipServicesHeading: "Dịch vụ host hỗ trợ",
    additionalFeesHeading: "Phụ phí lưu trú",
    localGuideHeading: "Hướng dẫn khu vực",
    localGuideCta: "Đọc thêm",
    localGuideDetailsCopy:
      "Sau khi bạn chốt lịch, Tunz Homestay có thể gửi thêm gợi ý ăn uống, cà phê, vui chơi và cung đường di chuyển quanh Ocean Park phù hợp với nhóm khách của bạn.",
    mapLabel: "Bản đồ khu vực",
    mapPlaceholderCopy: "Host sẽ gửi vị trí chi tiết và hướng dẫn check-in sau khi xác nhận lịch trống.",
    bookingPoliciesHeading: "Chính sách đặt chỗ",
    hostHeading: "Chủ nhà",
    managedByPrefix: "Căn này được Tunz Homestay trực tiếp vận hành bởi",
    awardTitle: "Được đội ngũ Tunz Homestay tuyển chọn",
    similarHeading: "Những căn tương tự gần đây",
    backHomeLabel: "Trang chủ",
    galleryLabel: "Thư viện ảnh",
  },
  en: {
    hostCta: "Back home",
    datesCta: "Select dates",
    guestCta: "1 guest",
    availabilityCta: "Check availability",
    pricePrompt: "Select dates to receive a quote",
    noChargeNote: "You won't be charged yet",
    askHostTitle: "Ask the host anything",
    askHostCopy:
      "Do you have a question about this home or the local area? Message the host.",
    askHostButton: "Message the host",
    promiseHeading: "The Tunz Homestay Promise",
    promiseCta: "Learn about this promise",
    highlightsHeading: "What you'll enjoy here",
    highlightsEyebrow: "Highlights",
    morePhotosCta: "View all photos",
    homeTruthsHeading: "Home truths",
    aboutHeading: "About this stay",
    amenitiesHeading: "Amenities",
    amenitiesCta: "Show all amenities",
    amenitiesDetailsCopy:
      "The full amenities list is confirmed by Tunz Homestay based on the exact room you book before check-in.",
    configurationHeading: "Bedrooms & bathrooms",
    configurationCta: "Show configuration",
    configurationDetailsCopy:
      "Bed layout and bathroom setup can vary slightly between homes. Your host will confirm the exact setup once your dates are locked in.",
    extrasHeading: "Extras",
    extrasCopy: "Arranged by your host • Subject to availability",
    vipServicesHeading: "Host-supported services",
    additionalFeesHeading: "Additional stay fees",
    localGuideHeading: "Local guide",
    localGuideCta: "Read more",
    localGuideDetailsCopy:
      "Once your stay is confirmed, Tunz Homestay can share tailored recommendations for food, coffee, entertainment, and transport around Ocean Park.",
    mapLabel: "Area map",
    mapPlaceholderCopy:
      "Your host will share the exact pin and check-in directions after availability is confirmed.",
    bookingPoliciesHeading: "Booking policies",
    hostHeading: "Host",
    managedByPrefix: "This stay is personally managed by",
    awardTitle: "Selected by the Tunz Homestay team",
    similarHeading: "Similar homes to book nearby",
    backHomeLabel: "Home",
    galleryLabel: "Photo gallery",
  },
};

const homeDetails: Record<string, HomeDetailRecord> = {
  "71204": {
    id: "71204",
    slug: "a-summers-eve",
    title: "A Summer's Eve",
    country: "United States",
    city: "New York",
    photoCount: 41,
    heroImages: [
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/463197aa-788c-441f-a6a3-e83ca9b9cafc..jpg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/6492ba03-8be9-430c-989e-4716e47770c9..jpeg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/0cace6dd-c37a-4295-aad5-61ff5661eeb0..jpeg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/d99a5fd7-d5f2-4bc3-8652-ec1efc25135e..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/67342bdd-0f76-4718-b81b-eb9a11a215e8..jpeg?w=1280&fit=min",
    ],
    galleryImages: [
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/463197aa-788c-441f-a6a3-e83ca9b9cafc..jpg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/6492ba03-8be9-430c-989e-4716e47770c9..jpeg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/0cace6dd-c37a-4295-aad5-61ff5661eeb0..jpeg?w=720&fit=min&fm=avif",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/d99a5fd7-d5f2-4bc3-8652-ec1efc25135e..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/67342bdd-0f76-4718-b81b-eb9a11a215e8..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/c919fdc6-9638-4ca8-afe4-29ddf9c9bf2a..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/b38fdce4-879d-4de0-91ae-36ac5d4ff8f3..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/dacec138-943a-4290-851e-74c016388462..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/af5f1074-27bb-4d30-a74e-d3cdf3ca7c6a..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/2291d77b-fa54-42ca-b31a-d9e05ebe4dcc..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/8ad11e51-c951-4566-8e99-1475f4754c7f..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/6e251cde-eafd-40aa-8965-0a81e0c002db..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/bc54e156-77ed-4328-87ef-285c32f160ef..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/afa955c1-7e08-471c-8b3f-92475903394d..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/4fa05fd7-ddae-47e3-84bb-6d30cfe12db3..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/6f6ce244-d0c4-4aa4-8992-3441b3c77c4e..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/02857d8b-e6b5-412c-878c-d99fae493484..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/9b19751e-f58b-4f22-95ca-68a399737d6f..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/94ac790f-65bf-420d-bc40-c6a84a6500b3..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/d0d006b2-aeba-444f-9b8a-091c265ecf07..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/ccd72d92-7d03-4aec-b1b2-c78ea4b51bde..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/7f699fe0-1c05-4c7a-bdf2-4ea3e6f82d40..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/a5f45f54-9113-4a39-a3c7-ef4f1a86f225..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/fb8f1dbe-b351-40b0-85e7-d204cb9d74b3..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/55968627-9a19-4f53-9562-6965a607a843..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/7092b61b-e984-4405-8800-7909916ebe55..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/46b591b0-1490-45a0-963b-6da9497429bf..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/834aefed-7bd0-4020-9c3a-46b5db53c5e8..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/d4b379b8-9538-45f5-aa70-d5931c103138..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/22889494-8e82-4a94-8801-9098d4d3d647..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/a4baab83-0036-49c5-bf8a-8b665159f23e..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/31e6b663-42c3-4382-8da4-0deea1b92d39..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/62e1b899-ba21-4d7e-b0df-7867ffd9dc46..jpeg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/b608ab6d-032e-4cc8-805c-e09dba7f0c88..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/546c8827-0343-4f2d-97d4-d52cc2f5fcda..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/fc248bda-bed4-4651-a146-79a63854de94..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/49a9f9c4-120a-4f0a-b789-afde44d4c522..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/ef6e087c-ddfd-4919-a6c5-adcc33a8fa8d..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/8370d134-a7de-4f50-a126-2303c1f061ea..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/ae15130e-dffb-4c32-a1de-3f8c6beab672..jpg?w=1280&fit=min",
      "https://i.plumcache.com/listings/72cbaff0-7729-4f07-a584-1767d55554f2/a2f69b92-674a-4c32-a9c8-687e77900505..jpg?w=1280&fit=min",
    ],
    description:
      "If you need a base for a friendly get-together or a family reunion, then look no further than this abode in the heart of Westchester County. Thanks to the games room, gym and cinema room, there’s never a dull moment here – and that’s just what’s inside the home. Outside, guests have access to a private pool, basketball hoop, and terrace, ideal for drinks at sundown. In terms of location, you’re an hour’s drive from New York City. Should you need help with planning your itinerary, your host provides a handy digital guide.",
    stats: [
      { label: "Guests", value: "15 guests" },
      { label: "Bedrooms", value: "7 bedrooms, 10 beds" },
      { label: "Bathrooms", value: "5 bathrooms" },
      { label: "Area", value: "504 sq/m" },
    ],
    promiseItems: [
      "No time for average – We reject thousands of homes worldwide, so you don't have to.",
      "Hosts we know – With track records of high-quality hosting.",
      "Rated ‘Excellent’ on Trustpilot – Exceptional service before, during and after your stay.",
    ],
    highlights: [
      {
        image:
          "https://i.plumcache.com/listings/1242d073-2858-419f-9456-3d6a9d0eaffe/4927dfa3-5f4d-42d2-8ee5-c490fd8b8d4c..jpg?w=480&fit=min&fm=avif",
        alt: "Spend sunny days strolling along the Tarrytown Riverwalk, a short drive from the house",
        title:
          "Spend sunny days strolling along the Tarrytown Riverwalk, a short drive from the house",
      },
      {
        image:
          "https://i.plumcache.com/listings/1242d073-2858-419f-9456-3d6a9d0eaffe/cc293fe4-8c9e-4a33-bbab-38a9c0a21e0d..jpg?rect=502%2C277%2C1177%2C1176&w=480&fit=min&fm=avif",
        alt: "Take a dip in the private pool",
        title: "Take a dip in the private pool",
      },
      {
        image:
          "https://i.plumcache.com/listings/1242d073-2858-419f-9456-3d6a9d0eaffe/676d3867-6247-4646-99fa-39bdf5eb0f3f..jpeg?rect=306%2C1%2C849%2C849&w=480&fit=min&fm=avif",
        alt: "Come together for a round of drinks on the decking on balmy evenings",
        title: "Come together for a round of drinks on the decking on balmy evenings",
      },
      {
        image:
          "https://i.plumcache.com/listings/1242d073-2858-419f-9456-3d6a9d0eaffe/b3986e2d-f4d2-473d-b6b4-05095aa336fa..jpeg?rect=259%2C2%2C849%2C850&w=480&fit=min&fm=avif",
        alt: "Challenge your loved ones to a round of pool or have a go on the arcade game",
        title:
          "Challenge your loved ones to a round of pool or have a go on the arcade game",
      },
      {
        image:
          "https://i.plumcache.com/listings/1242d073-2858-419f-9456-3d6a9d0eaffe/b8c307e0-5221-43c8-8777-af222b60b9f5..jpeg?rect=6%2C-1%2C852%2C852&w=480&fit=min&fm=avif",
        alt: "Keep up with your fitness routine in the private gym",
        title: "Keep up with your fitness routine in the private gym",
      },
    ],
    homeTruths: [
      "Due to this home's location, we recommend hiring a car to get the most out of your stay. There is parking for up to five vehicles on the driveway.",
      "There is a small flight of stairs to enter the home and all of the bedrooms are on the second floor, so we wouldn’t recommend this home to those with limited mobility.",
      "The lead tenant must be at least 28 years old.",
      "This property is fitted with a noise sensor to ensure quiet hours are respected (11pm to 8am).",
      "Depending on the season, the pool may be heated – please ask your host about this.",
    ],
    amenities: [
      "Home cinema setup",
      "Outdoor fireplace / firepit",
      "Outdoor seating",
      "Desk",
      "Workplace",
      "Laptop friendly workspace",
      "Gym",
      "Exercise equipment",
    ],
    amenitiesCount: 68,
    roomConfiguration: ["7 bedrooms, 10 beds", "5 bathrooms"],
    vipServices: [
      "Arrange a chef",
      "Cab booking",
      "Restaurant reservations",
      "Tickets and experience booking",
    ],
    additionalFees: [
      "Two well-behaved dogs are welcome to join you here for an additional $35 per night, per pet.",
      "Cost on request",
    ],
    localGuideTitle: "About Harlem",
    localGuideCopy:
      "Harlem has long been synonymous with Black culture. In the early 20th century, the neighbourhood was the setting for African-American-led movements in music, literature, dance and art – collectively known as the Harlem Renaissance – that featured innovators like Bessie Smith, Langston Hughes and Josephine Baker. That legacy is still woven through the streets today, from classic jazz clubs to rich local food and historic townhouses.",
    policies: [
      {
        title: "House Rules",
        items: [
          "Children welcome (1-12 years)",
          "Infants welcome (under 12 months)",
          "Pets welcome",
          "Events possible (with prior approval)",
          "No smoking",
        ],
      },
      {
        title: "Good to know",
        items: [
          "Arrival from 13:00",
          "Departure before 11:00",
          "Air con",
          "Wifi",
        ],
      },
    ],
    cancellationTitle: "Cancellation policy",
    cancellationLead: "Up until 24 hours",
    cancellationCopy:
      "Cancel at least 24 hours before your check-in date for a full refund. Not eligible for a refund once your check-in date is under 24 hours away.",
    hostName: "Austin",
    hostCopy:
      "This home is managed directly by its owner who will be your point of contact before and during your stay. Austin and his team will always be available during your stay – they are only a phone call or message away. They aim to make your stay the best it can be, just let them know how they can be of service.",
    hostBadge:
      "Great hosts, not just great homes – We reject homes managed by hosts who don’t meet our standards of excellence.",
    similarHomes: [
      {
        title: "Retreat to Nature",
        location: "New York, United States",
        image:
          "https://i.plumcache.com/listings/328b42dc-e8bd-40f8-95e6-85b299fb6eac/49365712-4e75-4ea8-9e0f-62ee1fdf573f.jpeg?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
      {
        title: "Hudson Grandeur",
        location: "New York, United States",
        image:
          "https://i.plumcache.com/listings/3c4d9f4f-5d12-44e7-a62c-e9261026abf3/bd461cc8-8589-4820-acc7-dfdb878f7168..jpg?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
      {
        title: "The Wizards of Central Park",
        location: "Lenox Hill, Manhattan",
        image:
          "https://i.plumcache.com/listings/9090/hero/8f326e71-5d1d-4778-8f55-8ab7b65fcc27.jpg?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
      {
        title: "Grateful Heart",
        location: "New York, United States",
        image:
          "https://i.plumcache.com/listings/b0651797-b8d3-4bc5-8ecc-e519e59f7891/9540deb1-dd6f-44cf-ab20-38c51d83e6a7..avif?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
      {
        title: "Upper East Chic",
        location: "Lenox Hill, Manhattan",
        image:
          "https://i.plumcache.com/listings/734ffdce-07ea-43ed-9259-bc950e5d6802/8fcddfc4-62bd-4f12-b395-d18de13adda8.jpg?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
      {
        title: "Monochrome NoMad",
        location: "Manhattan, New York",
        image:
          "https://i.plumcache.com/listings/694fa2e0-be03-4cda-ba81-7338ccf73862/4d60e4b4-24db-47e3-b634-dbe3e97aa36b.jpeg?w=720&fit=min&fm=avif",
        href: "https://www.plumguide.com/search?location=New-York",
      },
    ],
  },
};

const oceanParkSharedGallery = [
  "/images/ocean-park/hero/google/perspective-view.webp",
  "/images/ocean-park/hero/google/perspective-view-1.webp",
  "/images/ocean-park/hero/google/lakeside-beach.jpg",
  "/images/ocean-park/hero/google/night-aerial.jpg",
  "/images/ocean-park/hero/google/san-ho-aerial.jpg",
];

const oceanParkSharedHighlights = [
  {
    image: "/images/ocean-park/hero/google/lakeside-beach.jpg",
    alt: "Biển hồ tại Vinhomes Ocean Park",
    title: "Cách vài phút để ra biển hồ, quảng trường và tuyến dạo bộ của Ocean Park.",
  },
  {
    image: "/images/ocean-park/trust/checkin-01.png",
    alt: "Khu vực check-in tại homestay Ocean Park",
    title: "Tự check-in linh hoạt, phù hợp khách đến muộn hoặc đi công tác ngắn ngày.",
  },
  {
    image: "/images/ocean-park/editorial/night-03.jpg",
    alt: "Ocean Park về đêm",
    title: "Dễ lên lịch tối với cafe, phố đi bộ, ánh sáng ven hồ và các điểm ăn uống nội khu.",
  },
  {
    image: "/images/ocean-park/editorial/studio-green.jpg",
    alt: "Không gian căn hộ sáng thoáng tại Ocean Park",
    title: "Căn được set-up theo hướng gọn, sáng và dễ ở cho lưu trú 1-3 đêm.",
  },
  {
    image: "/images/ocean-park/hero/google/mega-mall.webp",
    alt: "Vincom Mega Mall Ocean Park",
    title: "Thuận tiện di chuyển tới Vincom Mega Mall, TechnoPark và các tiện ích chính.",
  },
];

const oceanParkSimilarHomes = [
  {
    title: "Studio Ban Công",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/hard-work/studio-338.jpg",
    href: "/home/ocean-balcony-studio",
  },
  {
    title: "Studio View Hồ",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/hard-work/studio-373.jpg",
    href: "/home/ocean-lakeview-studio",
  },
  {
    title: "Studio Ấm Áp",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/trust/checkin-02.png",
    href: "/home/ocean-cozy-studio",
  },
  {
    title: "Studio Premium",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/hard-work/studio-401.jpg",
    href: "/home/ocean-premium-studio",
  },
  {
    title: "1 Phòng Ngủ Xanh",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/editorial/studio-green.jpg",
    href: "/home/ocean-green-1br",
  },
  {
    title: "Căn Gia Đình Nhỏ",
    location: "Vinhomes Ocean Park, Gia Lâm",
    image: "/images/ocean-park/hard-work/studio-model.jpg",
    href: "/home/ocean-family-layout",
  },
];

function createOceanParkHome({
  id,
  slug,
  title,
  heroImage,
  description,
  guests,
  bedrooms,
  bathrooms,
  area,
  amenities,
}: {
  id: string;
  slug: string;
  title: string;
  heroImage: string;
  description: string;
  guests: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  amenities: string[];
}): HomeDetailRecord {
  const shared = homeDetails["71204"];

  return {
    ...shared,
    id,
    slug,
    title,
    country: "Việt Nam",
    city: "Vinhomes Ocean Park",
    photoCount: 12,
    heroImages: [heroImage, ...oceanParkSharedGallery.slice(0, 4)],
    galleryImages: [heroImage, ...oceanParkSharedGallery, ...oceanParkSharedGallery],
    description,
    stats: [
      { label: "Guests", value: guests },
      { label: "Bedrooms", value: bedrooms },
      { label: "Bathrooms", value: bathrooms },
      { label: "Area", value: area },
    ],
    promiseItems: [
      "Nhận phòng gọn, tự check-in dễ thao tác và phù hợp cả khách đến muộn.",
      "Nội thất chọn theo tiêu chí ở ngắn ngày: sáng, sạch, đủ bếp gọn và khu nghỉ rõ ràng.",
      "Dễ lên lịch trình quanh Ocean Park với biển hồ, cafe, Vincom Mega Mall và tuyến dạo bộ nội khu.",
    ],
    highlights: oceanParkSharedHighlights,
    homeTruths: [
      "Giá và lịch trống thay đổi theo ngày cuối tuần, lễ và số đêm lưu trú.",
      "Một số căn dùng tự check-in bằng khóa số hoặc hộp khóa, thông tin nhận phòng sẽ được gửi trước giờ đến.",
      "Chỗ đỗ xe máy tiện trong nội khu, còn ô tô nên xác nhận trước theo từng tòa hoặc khu vực.",
      "Các căn phù hợp lưu trú nghỉ ngắn ngày, công tác hoặc staycation cuối tuần.",
      "Nếu cần decor dịp sinh nhật hoặc setup nhẹ, nên báo trước để chuẩn bị.",
    ],
    amenities,
    amenitiesCount: 24,
    roomConfiguration: [bedrooms, bathrooms, area],
    vipServices: [
      "Hỗ trợ nhận phòng sớm nếu lịch căn trống",
      "Gửi gợi ý cafe, ăn uống và điểm check-in quanh Ocean Park",
      "Chuẩn bị thêm chăn gối hoặc set-up nhẹ theo yêu cầu",
      "Hỗ trợ đặt xe và hướng dẫn di chuyển từ nội thành",
    ],
    additionalFees: [
      "Phụ thu có thể áp dụng cho thêm khách, check-in sớm hoặc check-out muộn tùy lịch căn.",
      "Một số yêu cầu decor hoặc set-up riêng sẽ được báo phí trước khi xác nhận.",
    ],
    localGuideTitle: "Về Ocean Park",
    localGuideCopy:
      "Vinhomes Ocean Park phù hợp cho các kỳ nghỉ ngắn vì mọi thứ đều ở khá gần nhau: biển hồ, hồ trung tâm, các dãy shophouse, cafe, Vincom Mega Mall và nhiều góc đi dạo buổi tối. Nếu đi 2 ngày 1 đêm, bạn có thể dành ban ngày cho biển hồ và tối cho khu ven hồ hoặc ăn uống nội khu mà không cần di chuyển quá xa.",
    policies: [
      {
        title: "House Rules",
        items: [
          "Tự check-in hoặc gặp nhân viên tùy theo từng căn",
          "Phù hợp cặp đôi, khách công tác và nhóm nhỏ",
          "Không hút thuốc trong phòng",
          "Giữ yên tĩnh vào buổi tối theo quy định tòa nhà",
          "Báo trước nếu có thêm khách hoặc nhu cầu đặc biệt",
        ],
      },
      {
        title: "Good to know",
        items: [
          "Check-in từ 14:00",
          "Check-out trước 12:00",
          "Wifi tốc độ cao",
          "Điều hòa, nước nóng, khu bếp cơ bản",
        ],
      },
    ],
    cancellationTitle: "Chính sách đặt phòng",
    cancellationLead: "Linh hoạt theo ngày đặt",
    cancellationCopy:
      "Bạn nên xác nhận trực tiếp với Tunz Homestay để chốt chính sách đổi ngày hoặc hủy phòng theo từng khung thời gian cao điểm và ngày thường.",
    hostName: "Tunz Homestay",
    hostCopy:
      "Đội ngũ Tunz Homestay trực tiếp hỗ trợ trước và trong thời gian lưu trú. Nếu bạn cần hướng dẫn tự check-in, gửi vị trí tòa, gợi ý địa điểm ăn uống hoặc hỗ trợ phát sinh trong lúc ở, bên mình sẽ phản hồi qua điện thoại hoặc tin nhắn.",
    hostBadge:
      "Phù hợp khách cần một trải nghiệm ở ngắn ngày gọn, rõ thông tin và thuận tiện di chuyển trong Ocean Park.",
    similarHomes: oceanParkSimilarHomes.filter((item) => item.title !== title),
  };
}

Object.assign(homeDetails, {
  "ocean-balcony-studio": createOceanParkHome({
    id: "ocean-balcony-studio",
    slug: "studio-ban-cong",
    title: "Studio Ban Công",
    heroImage: "/images/ocean-park/hard-work/studio-338.jpg",
    description:
      "Một cấu hình studio gọn và sáng, phù hợp cho cặp đôi hoặc khách công tác cần một căn dễ vào ở ngay. Điểm mạnh của căn là khu nghỉ rõ ràng, góc bếp gọn và cảm giác thông thoáng hơn nhờ khoảng mở ban công.",
    guests: "2 khách",
    bedrooms: "1 giường queen",
    bathrooms: "1 phòng tắm",
    area: "35 m²",
    amenities: [
      "Ban công riêng",
      "Giường queen",
      "Bếp gọn",
      "Máy sấy tóc",
      "Smart TV",
      "Tự check-in",
      "Wifi tốc độ cao",
      "Điều hòa",
    ],
  }),
  "ocean-lakeview-studio": createOceanParkHome({
    id: "ocean-lakeview-studio",
    slug: "studio-view-ho",
    title: "Studio View Hồ",
    heroImage: "/images/ocean-park/hard-work/studio-373.jpg",
    description:
      "Căn studio dành cho khách ưu tiên độ thoáng, ánh sáng tự nhiên và cảm giác nghỉ ngắn ngày dễ chịu hơn. Layout đơn giản, gọn nhưng sáng, hợp staycation cuối tuần hoặc chuyến công tác ngắn.",
    guests: "2 khách",
    bedrooms: "1 giường queen",
    bathrooms: "1 phòng tắm",
    area: "36 m²",
    amenities: [
      "View thoáng",
      "Cửa sổ lớn",
      "Giường queen",
      "Bếp gọn",
      "Bàn làm việc",
      "Wifi tốc độ cao",
      "Điều hòa",
      "Máy giặt",
    ],
  }),
  "ocean-cozy-studio": createOceanParkHome({
    id: "ocean-cozy-studio",
    slug: "studio-am-ap",
    title: "Studio Ấm Áp",
    heroImage: "/images/ocean-park/trust/checkin-02.png",
    description:
      "Một lựa chọn ấm hơn về decor, phù hợp khách đi cuối tuần, chụp ảnh nhẹ hoặc muốn một không gian có cảm giác mềm và dễ thư giãn hơn so với studio tiêu chuẩn.",
    guests: "2 khách",
    bedrooms: "1 giường queen",
    bathrooms: "1 phòng tắm",
    area: "34 m²",
    amenities: [
      "Decor ấm",
      "Giường queen",
      "Sofa nhỏ",
      "Smart TV",
      "Bếp gọn",
      "Tự check-in",
      "Wifi tốc độ cao",
      "Điều hòa",
    ],
  }),
  "ocean-premium-studio": createOceanParkHome({
    id: "ocean-premium-studio",
    slug: "studio-premium",
    title: "Studio Premium",
    heroImage: "/images/ocean-park/hard-work/studio-401.jpg",
    description:
      "Phiên bản nâng cấp hơn cho khách muốn căn chỉn chu, sáng và hoàn thiện nội thất tốt hơn. Hợp với khách ở 2-3 đêm cần cảm giác gọn nhưng vẫn premium và riêng tư.",
    guests: "2 khách",
    bedrooms: "1 giường queen",
    bathrooms: "1 phòng tắm",
    area: "38 m²",
    amenities: [
      "Nội thất premium",
      "Giường queen",
      "Máy giặt",
      "Bếp gọn",
      "Smart TV",
      "Bàn ăn mini",
      "Wifi tốc độ cao",
      "Điều hòa",
    ],
  }),
  "ocean-green-1br": createOceanParkHome({
    id: "ocean-green-1br",
    slug: "1-phong-ngu-xanh",
    title: "1 Phòng Ngủ Xanh",
    heroImage: "/images/ocean-park/editorial/studio-green.jpg",
    description:
      "Căn 1 phòng ngủ phù hợp khách cần thêm độ riêng tư, diện tích sử dụng rõ ràng hơn và một không gian ở thoải mái hơn cho 2-3 người. Đây là lựa chọn hợp gia đình nhỏ hoặc nhóm bạn thân đi cùng nhau.",
    guests: "3 khách",
    bedrooms: "1 phòng ngủ",
    bathrooms: "1 phòng tắm",
    area: "48 m²",
    amenities: [
      "1 phòng ngủ riêng",
      "Không gian xanh",
      "Máy chiếu",
      "Bàn ăn",
      "Bếp đầy đủ hơn",
      "Wifi tốc độ cao",
      "Điều hòa",
      "Máy giặt",
    ],
  }),
  "ocean-family-layout": createOceanParkHome({
    id: "ocean-family-layout",
    slug: "can-gia-dinh-nho",
    title: "Căn Gia Đình Nhỏ",
    heroImage: "/images/ocean-park/hard-work/studio-model.jpg",
    description:
      "Cấu hình căn phù hợp cho nhóm 3-4 khách hoặc gia đình nhỏ cần ở cùng nhau với nhịp sinh hoạt thoải mái hơn. Không gian rộng hơn studio cơ bản và có setup bàn ăn, sinh hoạt chung rõ ràng.",
    guests: "4 khách",
    bedrooms: "1 phòng ngủ",
    bathrooms: "1 phòng tắm",
    area: "52 m²",
    amenities: [
      "1 phòng ngủ",
      "Bàn ăn",
      "Sofa lớn",
      "Bếp cơ bản",
      "Máy giặt",
      "Wifi tốc độ cao",
      "Điều hòa",
      "Ở nhiều đêm phù hợp",
    ],
  }),
});

export function getHomeDetail(id: string) {
  return homeDetails[id] ?? null;
}

export function getAllHomeDetailIds() {
  return Object.keys(homeDetails);
}

export function getHomeDetailLabels(locale: Locale = defaultLocale) {
  return homeDetailLabels[locale];
}

export function getHomeDetailPageData(
  id: string,
  locale: Locale = defaultLocale,
): HomeDetailPageData | null {
  const home = getHomeDetail(id);

  if (!home) {
    return null;
  }

  return {
    home,
    locale,
    labels: homeDetailLabels[locale],
  };
}
