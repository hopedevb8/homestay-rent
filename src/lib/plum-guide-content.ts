import type {
  FooterGroup,
  LinkItem,
  PromiseCard,
  QuoteBanner,
  ReviewCard,
  RoomSection,
  StorySection,
} from "@/types/plum-guide";
import type { Locale } from "@/lib/i18n";

const googleSearch = (query: string) =>
  `https://www.google.com/search?q=${encodeURIComponent(query)}`;

const googleImages = (query: string) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;

const googleMaps = (query: string) =>
  `https://www.google.com/maps/search/${encodeURIComponent(query)}`;

type HomePageContent = {
  metadata: {
    title: string;
    description: string;
    ogAlt: string;
  };
  hero: {
    imageAlt: string;
    slides: {
      src: string;
      alt: string;
    }[];
    headline: string;
    locationLabel: string;
    locationOptions: string[];
    destinationPlaceholder: string;
    datesLabel: string;
    datePlaceholder: string;
    guestsLabel: string;
    guestOptions: string[];
    ctaLabel: string;
    highlightsLabel: string;
    destinations: string[];
  };
  badgeStrip: {
    brandTop: string;
    brandMiddle: string;
    brandBottom: string;
    itemLabel: string;
  };
  reviewsSection: {
    heading: string;
    badgeLabel: string;
    ctaLabel: string;
  };
  newsletter: {
    mobileAlt: string;
    desktopAlt: string;
    heading: string;
    placeholder: string;
    ctaLabel: string;
    note: string;
  };
  footerCloudTitles: {
    discovery: string;
    company: string;
  };
  footerBottom: {
    left: string;
    right: string;
  };
  promiseIntro: {
    eyebrow: string;
    lead: string;
    emphasis: string;
    tail: string;
    copy: string;
  };
  roomSection: RoomSection;
  discoveryLinks: LinkItem[];
  companyLinks: LinkItem[];
  editorialSection: StorySection;
  trustSection: StorySection;
  hardWorkSection: StorySection;
  quoteBanners: QuoteBanner[];
  promiseCards: PromiseCard[];
  reviews: ReviewCard[];
  footerGroups: FooterGroup[];
};

const viContent: HomePageContent = {
  metadata: {
    title: "Tunz Homestay",
    description:
      "Tunz Homestay giới thiệu homestay cho thuê tại Vinhomes Ocean Park với không gian nghỉ dưỡng, biển hồ và tiện ích quanh khu.",
    ogAlt: "Tunz Homestay tại Vinhomes Ocean Park",
  },
  hero: {
    imageAlt: "Khu biển hồ Vinhomes Ocean Park lúc hoàng hôn",
    slides: [
      {
        src: "/images/ocean-park/hero/google/night-aerial.jpg",
        alt: "Toàn cảnh Vinhomes Ocean Park về đêm",
      },
      {
        src: "/images/ocean-park/hero/google/perspective-view.webp",
        alt: "Biển hồ Vinhomes Ocean Park lúc chiều muộn nhìn từ trên cao",
      },
      {
        src: "/images/ocean-park/hero/google/perspective-view-1.webp",
        alt: "Toàn cảnh biển hồ và khu thấp tầng tại Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/san-ho-aerial.jpg",
        alt: "Phân khu biệt thự và hồ nước tại Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/sunhomestay-03.jpg",
        alt: "Khung cảnh vui chơi bên hồ tại Vinhomes Ocean Park",
      },
    ],
    headline: "Homestay nghỉ dưỡng tại Vinhomes Ocean Park.",
    locationLabel: "Địa điểm",
    locationOptions: [
      "The Sapphire 1",
      "The Sapphire 2",
      "The Zenpark",
      "Masteri Waterfront",
      "S2.05 Ocean Park",
    ],
    destinationPlaceholder: "Vinhomes Ocean Park, Gia Lâm",
    datesLabel: "Chọn ngày",
    datePlaceholder: "Chọn ngày nhận và trả phòng",
    guestsLabel: "Số khách",
    guestOptions: ["2 khách", "4 khách", "6 khách"],
    ctaLabel: "Nhận báo giá",
    highlightsLabel: "Tiện ích nổi bật",
    destinations: [
      "Biển hồ nước mặn",
      "Hồ trung tâm",
      "Mega Mall",
      "TechnoPark",
      "VinUni",
      "VinBus",
    ],
  },
  badgeStrip: {
    brandTop: "Vinhomes",
    brandMiddle: "Ocean",
    brandBottom: "Park",
    itemLabel: "Điểm nhấn",
  },
  reviewsSection: {
    heading:
      "Phù hợp cho staycation, công tác ngắn ngày và những cuối tuần cần đổi gió.",
    badgeLabel: "Gợi ý lưu trú",
    ctaLabel: "Xem gợi ý trên Google",
  },
  newsletter: {
    mobileAlt: "Cảnh biển hồ Ocean Park lúc lên đèn",
    desktopAlt: "Cảnh khu biển hồ Ocean Park lúc hoàng hôn",
    heading: "Nhận lịch trống, ảnh căn và gợi ý lịch trình quanh Ocean Park.",
    placeholder: "Email hoặc số điện thoại",
    ctaLabel: "Nhận thông tin",
    note:
      "Để lại thông tin, chúng tôi sẽ gửi lịch trống và mức giá tham khảo cho từng khung ngày.",
  },
  footerCloudTitles: {
    discovery: "Khám phá",
    company: "Gợi ý lưu trú",
  },
  footerBottom: {
    left: "Tunz Homestay tại Vinhomes Ocean Park.",
    right: "Landing page tùy biến bằng Next.js 16 với media công khai về Ocean Park.",
  },
  promiseIntro: {
    eyebrow: "Cam kết của Tunz Homestay.",
    lead: "Cam kết",
    emphasis: "Tunz Homestay",
    tail: ".",
    copy:
      "Mục này được đổi thành những lý do thực tế cho một trang cho thuê homestay: nhận phòng gọn, căn dễ ở và lịch trình vui chơi quanh Ocean Park.",
  },
  roomSection: {
    eyebrow: "Danh sách phòng hiện có.",
    lead: "Chọn",
    emphasis: "phòng phù hợp",
    tail: ".",
    copy:
      "Ngay dưới đây là các cấu hình phòng đang phù hợp để chào thuê tại Ocean Park: từ studio gọn cho 2 người đến căn rộng hơn cho nhóm nhỏ hoặc gia đình cần ở thoải mái hơn trong 1-3 đêm.",
    priceLabel: "Giá tham khảo",
    detailLabel: "Xem chi tiết",
    showMoreLabel: "Xem thêm phòng",
    showLessLabel: "Thu gọn danh sách",
    initialCount: 3,
    cards: [
      {
        image: "/images/ocean-park/hard-work/studio-338.jpg",
        alt: "Căn studio sáng với giường đôi và góc bếp tại Ocean Park",
        title: "Studio Ban Công",
        subtitle:
          "Phù hợp cho cặp đôi hoặc khách công tác cần một căn gọn, sáng và dễ ở.",
        specs: ["1 giường queen", "2 khách", "Ban công", "Tự check-in"],
        price: "từ 650.000đ / đêm",
        href: "/home/ocean-balcony-studio",
        tags: ["Studio", "2 khách"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-373.jpg",
        alt: "Căn studio với nội thất gỗ sáng và cửa sổ lớn tại Ocean Park",
        title: "Studio View Hồ",
        subtitle:
          "Ưu tiên cho khách muốn ở đẹp, có view thoáng và nhiều ánh sáng tự nhiên.",
        specs: ["1 giường queen", "2 khách", "View thoáng", "Bếp gọn"],
        price: "từ 700.000đ / đêm",
        href: "/home/ocean-lakeview-studio",
        tags: ["View hồ", "Staycation"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "Không gian homestay ấm áp với giường ngủ và sofa nhỏ",
        title: "Studio Ấm Áp",
        subtitle:
          "Thiết kế mềm và ấm hơn, hợp khách ở cuối tuần hoặc cần set-up chụp ảnh nhẹ.",
        specs: ["1 giường queen", "2 khách", "Decor ấm", "Smart TV"],
        price: "từ 750.000đ / đêm",
        href: "/home/ocean-cozy-studio",
        tags: ["Decor đẹp", "Cuối tuần"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-401.jpg",
        alt: "Căn studio hiện đại với sắc màu sáng và nội thất hoàn chỉnh",
        title: "Studio Premium",
        subtitle:
          "Một lựa chọn nâng cấp hơn cho khách ở ngắn ngày nhưng muốn cảm giác chỉn chu.",
        specs: ["1 giường queen", "2 khách", "Premium", "Máy giặt"],
        price: "từ 850.000đ / đêm",
        href: "/home/ocean-premium-studio",
        tags: ["Premium", "Mới"],
      },
      {
        image: "/images/ocean-park/editorial/studio-green.jpg",
        alt: "Không gian căn hộ sáng thoáng với nội khu xanh nhìn từ cửa sổ",
        title: "1 Phòng Ngủ Xanh",
        subtitle:
          "Hợp gia đình nhỏ hoặc nhóm bạn cần thêm độ riêng tư và diện tích sử dụng.",
        specs: ["1 phòng ngủ", "3 khách", "Không gian rộng", "Máy chiếu"],
        price: "từ 950.000đ / đêm",
        href: "/home/ocean-green-1br",
        tags: ["1PN", "Gia đình nhỏ"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-model.jpg",
        alt: "Căn hộ mẫu hiện đại tại Vinhomes Ocean Park",
        title: "Căn Gia Đình Nhỏ",
        subtitle:
          "Phù hợp nhóm 3-4 khách cần ở cùng nhau nhưng vẫn giữ nhịp sinh hoạt thoải mái.",
        specs: ["1 phòng ngủ", "4 khách", "Bàn ăn", "Ở nhiều đêm"],
        price: "từ 1.150.000đ / đêm",
        href: "/home/ocean-family-layout",
        tags: ["4 khách", "Gia đình"],
      },
    ],
  },
  discoveryLinks: [
    {
      label: "Vị trí dự án",
      href: googleMaps("Vinhomes Ocean Park Gia Lam Ha Noi"),
    },
    {
      label: "Ảnh biển hồ",
      href: googleImages("Vinhomes Ocean Park beach"),
    },
    {
      label: "Ảnh căn hộ",
      href: googleImages("Vinhomes Ocean Park homestay interior"),
    },
    {
      label: "Phố đi bộ đêm",
      href: googleSearch("pho di bo dem Ha Noi Ocean Park"),
    },
    {
      label: "Mega Mall Ocean Park",
      href: googleMaps("Vincom Mega Mall Ocean Park"),
    },
    {
      label: "TechnoPark Tower",
      href: googleMaps("TechnoPark Tower Ocean Park"),
    },
  ],
  companyLinks: [
    {
      label: "Staycation cuối tuần",
      href: googleSearch("staycation Vinhomes Ocean Park"),
    },
    {
      label: "Tự check-in nhanh",
      href: googleSearch("tu check in homestay Vinhomes Ocean Park"),
    },
    {
      label: "Căn studio Ocean Park",
      href: googleSearch("studio Vinhomes Ocean Park"),
    },
    {
      label: "Lịch trình quanh khu",
      href: googleSearch("Vinhomes Ocean Park choi gi"),
    },
    {
      label: "Di chuyển bằng VinBus",
      href: googleSearch("VinBus Vinhomes Ocean Park"),
    },
    {
      label: "Tìm quán cafe gần đó",
      href: googleSearch("cafe Vinhomes Ocean Park"),
    },
  ],
  editorialSection: {
    lead: "Nghỉ dưỡng giữa",
    emphasis: "Ocean Park",
    tail: ".",
    copy:
      "Tunz Homestay hướng tới trải nghiệm ở ngắn ngày nhưng vẫn đủ cảm giác nghỉ dưỡng: gần biển hồ, dễ đi bộ ra khu tiện ích, và lên hình đẹp từ trong căn cho tới cảnh quan quanh hồ.",
    cards: [
      {
        image: "/images/ocean-park/trust/checkin-01.png",
        alt: "Khu bờ cát và hàng cọ tại Vinhomes Ocean Park lúc hoàng hôn",
        href: googleImages("Vinhomes Ocean Park beach sunset"),
        cta: "Xem thêm ảnh biển hồ",
        titleLines: ["BIỂN HỒ", "CUỐI TUẦN"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "Không gian homestay nhìn ra tòa nhà bên trong Vinhomes Ocean Park",
        href: googleImages("Vinhomes Ocean Park homestay interior"),
        cta: "Xem thêm ảnh căn hộ",
        titleLines: ["CĂN HỘ", "ẤM ÁP"],
      },
      {
        image: "/images/ocean-park/editorial/night-04.png",
        alt: "Cảnh hồ trung tâm Vinhomes Ocean Park về đêm",
        href: googleImages("Vinhomes Ocean Park central lake night"),
        cta: "Khám phá view hồ ban đêm",
        titleLines: ["VIEW HỒ", "THƯ GIÃN"],
      },
    ],
  },
  trustSection: {
    lead: "Ở gần",
    emphasis: "đầy đủ tiện ích",
    tail: ".",
    copy:
      "Ngay trong bán kính đi bộ là các điểm vui chơi, ăn uống và không gian công cộng được nhắc tới nhiều khi tìm hiểu Ocean Park: khu biển hồ, Mega Mall, TechnoPark, đường dạo và những góc check-in lúc lên đèn.",
    cards: [
      {
        image: "/images/ocean-park/editorial/night-02.png",
        alt: "Phố đi bộ đêm trước Vincom Mega Mall Ocean Park",
        href: googleMaps("Vincom Mega Mall Ocean Park"),
        cta: "Mở vị trí Mega Mall",
        location: "Mega Mall",
        titleLines: ["PHỐ ĐI BỘ", "NHỘN NHỊP"],
      },
      {
        image: "/images/ocean-park/editorial/night-03.jpg",
        alt: "Tòa nhà TechnoPark Ocean Park vào ban đêm",
        href: googleMaps("TechnoPark Tower Ocean Park"),
        cta: "Mở vị trí TechnoPark",
        location: "TechnoPark Tower",
        titleLines: ["ĐIỂM NHẤN", "BAN ĐÊM"],
      },
      {
        image: "/images/ocean-park/editorial/studio-green.jpg",
        alt: "Cảnh quan nội khu xanh trong Vinhomes Ocean Park",
        href: googleSearch("noi khu xanh Vinhomes Ocean Park"),
        cta: "Xem thêm cảnh quan nội khu",
        location: "Nội khu xanh",
        titleLines: ["ĐI BỘ", "THOÁNG MÁT"],
      },
      {
        image: "/images/ocean-park/editorial/night-05.jpg",
        alt: "Mặt hồ với đài phun nước tại Vinhomes Ocean Park về đêm",
        href: googleImages("Vinhomes Ocean Park lake fountain night"),
        cta: "Xem thêm ảnh hồ đêm",
        location: "Hồ trung tâm",
        titleLines: ["LÊN ĐÈN", "RẤT ĐẸP"],
      },
    ],
    badges: ["24.5HA", "6.1HA", "VINBUS"],
  },
  hardWorkSection: {
    lead: "Từ nghỉ cuối tuần tới",
    emphasis: "công tác ngắn ngày",
    tail: ".",
    copy:
      "Bộ ảnh căn hộ được chọn theo những kiểu lưu trú phổ biến ở Ocean Park: căn ấm cúng cho cặp đôi, studio gọn gàng cho 1-2 người, và những layout đơn giản để ở vài đêm mà vẫn thoải mái.",
    cards: [
      {
        image: "/images/ocean-park/hard-work/studio-model.jpg",
        alt: "Căn studio mẫu tại Vinhomes Ocean Park",
        href: googleImages("studio Vinhomes Ocean Park furnished"),
        cta: "Xem căn studio mẫu",
        titleLines: ["STUDIO", "GỌN GÀNG"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "Căn hộ homestay có phòng ngủ riêng tại Vinhomes Ocean Park",
        href: googleImages("homestay Vinhomes Ocean Park 1 bedroom"),
        cta: "Xem phong cách nội thất",
        titleLines: ["1 PHÒNG NGỦ", "DỄ Ở"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-unfurnished.jpg",
        alt: "Căn studio chưa nội thất tại Vinhomes Ocean Park",
        href: googleImages("studio Vinhomes Ocean Park unfurnished"),
        cta: "Tham khảo layout căn",
        titleLines: ["LAYOUT", "LINH HOẠT"],
      },
      {
        image: "/images/ocean-park/trust/checkin-03.png",
        alt: "Khách chèo thuyền trên hồ tại Vinhomes Ocean Park lúc hoàng hôn",
        href: googleSearch("cheo kayak Vinhomes Ocean Park"),
        cta: "Tìm thêm hoạt động quanh hồ",
        titleLines: ["ĐỔI GIÓ", "DỄ DÀNG"],
      },
    ],
  },
  quoteBanners: [
    {
      image: "/images/ocean-park/trust/checkin-01.png",
      quote: "Một cuối tuần đủ gần để đi ngay, đủ đẹp để muốn ở lại thêm.",
      logo: "/images/ocean-park/logos/tunz-homestay.svg",
      logoAlt: "Tunz Homestay",
    },
    {
      image: "/images/ocean-park/editorial/night-04.png",
      quote:
        "Ở đây, bạn có thể sống như cư dân Ocean Park chứ không chỉ ghé qua để ngủ.",
      logo: "/images/ocean-park/logos/vinhomes-ocean-park.svg",
      logoAlt: "Vinhomes Ocean Park",
    },
  ],
  promiseCards: [
    {
      image: "/images/ocean-park/trust/checkin-02.png",
      alt: "Không gian phòng khách và phòng ngủ trong một căn homestay Ocean Park",
      title: "NHẬN PHÒNG GỌN GÀNG.",
      copy:
        "Mô hình tự check-in rất hợp với khách ở ngắn ngày: vào tòa, lấy thẻ, lên phòng và nhận căn nhanh gọn mà không cần đợi tiếp đón quá lâu.",
    },
    {
      image: "/images/ocean-park/trust/checkin-04.png",
      alt: "Biển hồ và trò chơi trên mặt nước tại Ocean Park",
      title: "GẦN CHỖ ĐI CHƠI.",
      copy:
        "Nếu muốn đổi gió, bạn có thể đi bộ ra khu hồ, khu cát trắng, Mega Mall và nhiều góc nhộn nhịp của Ocean Park ngay trong một lịch trình cuối tuần ngắn.",
    },
    {
      image: "/images/ocean-park/hard-work/studio-unfurnished.jpg",
      alt: "Căn studio trống thoáng nhìn ra view tòa nhà tại Ocean Park",
      title: "PHÙ HỢP NHIỀU NHU CẦU.",
      copy:
        "Trang này được custom theo hướng cho thuê homestay Ocean Park: hợp cặp đôi, gia đình nhỏ, khách cần chỗ ở tạm thời và cả những buổi staycation cần cảnh đẹp để chụp ảnh.",
      link: {
        label: "Tìm hiểu Ocean Park trên Google",
        href: googleSearch("Vinhomes Ocean Park Gia Lam"),
      },
    },
  ],
  reviews: [
    {
      quote:
        "Lý tưởng cho 1-2 đêm đổi gió mà không cần đi quá xa khỏi nội thành Hà Nội.",
      author: "Staycation cuối tuần",
      href: googleSearch("staycation Vinhomes Ocean Park weekend"),
    },
    {
      quote:
        "Hợp cho cặp đôi hoặc nhóm bạn nhỏ muốn ở đẹp, gần chỗ đi chơi và nhiều góc chụp ảnh.",
      author: "Cặp đôi và nhóm bạn",
      href: googleSearch("Vinhomes Ocean Park check in spots"),
    },
    {
      quote:
        "Dễ xếp lịch với khách công tác cần một căn studio gọn, mới và có sẵn hệ thống tiện ích quanh khu.",
      author: "Khách công tác",
      href: googleSearch("studio Vinhomes Ocean Park short stay"),
    },
    {
      quote:
        "Nếu đi cùng gia đình nhỏ, ưu tiên lớn nhất là không gian đi bộ, hồ nước và các điểm ăn uống có sẵn trong khu.",
      author: "Gia đình nhỏ",
      href: googleSearch("gia dinh vui choi Vinhomes Ocean Park"),
    },
  ],
  footerGroups: [
    {
      title: "Tiện ích gần homestay",
      links: [
        {
          label: "Biển hồ nước mặn",
          href: googleMaps("bien ho nuoc man Vinhomes Ocean Park"),
        },
        {
          label: "Hồ trung tâm",
          href: googleMaps("ho trung tam Vinhomes Ocean Park"),
        },
        {
          label: "Vincom Mega Mall",
          href: googleMaps("Vincom Mega Mall Ocean Park"),
        },
        {
          label: "TechnoPark Tower",
          href: googleMaps("TechnoPark Tower Ocean Park"),
        },
        {
          label: "VinUniversity",
          href: googleMaps("VinUniversity Ocean Park"),
        },
        {
          label: "VinBus Ocean Park",
          href: googleSearch("VinBus Ocean Park"),
        },
      ],
    },
    {
      title: "Gợi ý trải nghiệm",
      links: [
        {
          label: "Phố đi bộ buổi tối",
          href: googleSearch("pho di bo Ocean Park ban dem"),
        },
        {
          label: "Check-in bên hồ",
          href: googleImages("Vinhomes Ocean Park check in"),
        },
        {
          label: "Cafe trong khu",
          href: googleSearch("cafe Vinhomes Ocean Park"),
        },
        {
          label: "Đồ ăn và shophouse",
          href: googleSearch("shophouse Vinhomes Ocean Park food"),
        },
        {
          label: "Kayak và mặt nước",
          href: googleSearch("kayak Vinhomes Ocean Park"),
        },
        {
          label: "Lịch trình cuối tuần",
          href: googleSearch("lich trinh Vinhomes Ocean Park 2 ngay 1 dem"),
        },
      ],
    },
    {
      title: "Tìm hiểu thêm",
      links: [
        {
          label: "Bản đồ đường đi",
          href: googleMaps("Vinhomes Ocean Park Gia Lam Ha Noi"),
        },
        {
          label: "Ảnh tổng hợp Ocean Park",
          href: googleImages("Vinhomes Ocean Park"),
        },
        {
          label: "Mẫu căn studio",
          href: googleSearch("mau can studio Vinhomes Ocean Park"),
        },
        {
          label: "Tự check-in homestay",
          href: googleSearch("tu check in homestay Vinhomes Ocean Park"),
        },
        {
          label: "Chơi gì buổi tối",
          href: googleSearch("Vinhomes Ocean Park co gi choi ve dem"),
        },
        {
          label: "Tìm phòng homestay",
          href: googleSearch("homestay Vinhomes Ocean Park Gia Lam"),
        },
      ],
    },
  ],
};

const enContent: HomePageContent = {
  metadata: {
    title: "Tunz Homestay",
    description:
      "Tunz Homestay presents short-stay rentals in Vinhomes Ocean Park with resort-like scenery, lakeside amenities, and practical nearby conveniences.",
    ogAlt: "Tunz Homestay at Vinhomes Ocean Park",
  },
  hero: {
    imageAlt: "Vinhomes Ocean Park beachfront area at sunset",
    slides: [
      {
        src: "/images/ocean-park/hero/google/night-aerial.jpg",
        alt: "Night aerial view of Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/perspective-view.webp",
        alt: "Late-afternoon aerial view of the beach lagoon at Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/perspective-view-1.webp",
        alt: "Wide view of the beach lagoon and low-rise district at Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/san-ho-aerial.jpg",
        alt: "Residential lake district at Vinhomes Ocean Park",
      },
      {
        src: "/images/ocean-park/hero/google/sunhomestay-03.jpg",
        alt: "Lifestyle scene by the lakeside at Vinhomes Ocean Park",
      },
    ],
    headline: "Resort-style homestay at Vinhomes Ocean Park.",
    locationLabel: "Location",
    locationOptions: [
      "The Sapphire 1",
      "The Sapphire 2",
      "The Zenpark",
      "Masteri Waterfront",
      "S2.05 Ocean Park",
    ],
    destinationPlaceholder: "Vinhomes Ocean Park, Gia Lam",
    datesLabel: "Choose dates",
    datePlaceholder: "Pick check-in and check-out",
    guestsLabel: "Guests",
    guestOptions: ["2 guests", "4 guests", "6 guests"],
    ctaLabel: "Request pricing",
    highlightsLabel: "Key amenities",
    destinations: [
      "Saltwater lake",
      "Central lake",
      "Mega Mall",
      "TechnoPark",
      "VinUni",
      "VinBus",
    ],
  },
  badgeStrip: {
    brandTop: "Vinhomes",
    brandMiddle: "Ocean",
    brandBottom: "Park",
    itemLabel: "Highlight",
  },
  reviewsSection: {
    heading:
      "A good fit for weekend resets, short business stays, and quick city escapes.",
    badgeLabel: "Stay profile",
    ctaLabel: "Open Google results",
  },
  newsletter: {
    mobileAlt: "Ocean Park lakefront at night",
    desktopAlt: "Ocean Park beachfront zone at sunset",
    heading:
      "Get availability, room visuals, and a suggested Ocean Park itinerary.",
    placeholder: "Email or phone number",
    ctaLabel: "Get details",
    note:
      "Leave your contact and we can share sample pricing plus available date ranges.",
  },
  footerCloudTitles: {
    discovery: "Explore",
    company: "Stay ideas",
  },
  footerBottom: {
    left: "Tunz Homestay at Vinhomes Ocean Park.",
    right: "Localized landing page built with Next.js 16 and public Ocean Park media.",
  },
  promiseIntro: {
    eyebrow: "Why Tunz Homestay.",
    lead: "The",
    emphasis: "Tunz Homestay",
    tail: "difference.",
    copy:
      "This section is tailored around practical rental expectations: smooth access, easy-to-live-in units, and enough nearby activity to make a short stay worthwhile.",
  },
  roomSection: {
    eyebrow: "Current room lineup.",
    lead: "Browse",
    emphasis: "all stays",
    tail: ".",
    copy:
      "Below is the current room mix for Ocean Park stays, from compact studios for two to larger layouts that work better for small groups or families staying one to three nights.",
    priceLabel: "Starting from",
    detailLabel: "View details",
    showMoreLabel: "Show more rooms",
    showLessLabel: "Show fewer rooms",
    initialCount: 3,
    cards: [
      {
        image: "/images/ocean-park/hard-work/studio-338.jpg",
        alt: "Bright studio with a queen bed and kitchenette at Ocean Park",
        title: "Balcony Studio",
        subtitle:
          "A practical fit for couples or business guests who want a compact, bright stay.",
        specs: ["1 queen bed", "2 guests", "Balcony", "Self check-in"],
        price: "from 650,000 VND / night",
        href: "/home/ocean-balcony-studio",
        tags: ["Studio", "2 guests"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-373.jpg",
        alt: "Warm-toned studio with a large window at Ocean Park",
        title: "Lakeview Studio",
        subtitle:
          "Best for guests who care about open views, daylight, and a lighter staycation feel.",
        specs: ["1 queen bed", "2 guests", "Open view", "Kitchenette"],
        price: "from 700,000 VND / night",
        href: "/home/ocean-lakeview-studio",
        tags: ["Lake view", "Staycation"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "Warm studio interior with a bed and lounge corner",
        title: "Cozy Studio",
        subtitle:
          "A softer, warmer setup that works well for weekend stays and light photo-friendly hosting.",
        specs: ["1 queen bed", "2 guests", "Warm decor", "Smart TV"],
        price: "from 750,000 VND / night",
        href: "/home/ocean-cozy-studio",
        tags: ["Cozy", "Weekend"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-401.jpg",
        alt: "Modern premium studio with a bright finished layout",
        title: "Premium Studio",
        subtitle:
          "A more polished option for short stays that still need a stronger premium feel.",
        specs: ["1 queen bed", "2 guests", "Premium", "Washer"],
        price: "from 850,000 VND / night",
        href: "/home/ocean-premium-studio",
        tags: ["Premium", "Newer fit-out"],
      },
      {
        image: "/images/ocean-park/editorial/studio-green.jpg",
        alt: "One-bedroom apartment with a greener outlook at Ocean Park",
        title: "Green 1BR",
        subtitle:
          "A better fit for small families or guests who want more privacy and usable space.",
        specs: ["1 bedroom", "3 guests", "More space", "Projector"],
        price: "from 950,000 VND / night",
        href: "/home/ocean-green-1br",
        tags: ["1BR", "Small family"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-model.jpg",
        alt: "Styled model apartment at Vinhomes Ocean Park",
        title: "Family Layout",
        subtitle:
          "Suited to groups of three or four who want to stay together more comfortably.",
        specs: ["1 bedroom", "4 guests", "Dining setup", "Longer stays"],
        price: "from 1,150,000 VND / night",
        href: "/home/ocean-family-layout",
        tags: ["4 guests", "Family"],
      },
    ],
  },
  discoveryLinks: [
    {
      label: "Project location",
      href: googleMaps("Vinhomes Ocean Park Gia Lam Ha Noi"),
    },
    {
      label: "Beachfront photos",
      href: googleImages("Vinhomes Ocean Park beach"),
    },
    {
      label: "Apartment photos",
      href: googleImages("Vinhomes Ocean Park homestay interior"),
    },
    {
      label: "Night walking street",
      href: googleSearch("Ocean Park walking street at night"),
    },
    {
      label: "Mega Mall Ocean Park",
      href: googleMaps("Vincom Mega Mall Ocean Park"),
    },
    {
      label: "TechnoPark Tower",
      href: googleMaps("TechnoPark Tower Ocean Park"),
    },
  ],
  companyLinks: [
    {
      label: "Weekend staycation",
      href: googleSearch("Vinhomes Ocean Park staycation"),
    },
    {
      label: "Self check-in guide",
      href: googleSearch("Vinhomes Ocean Park self check in homestay"),
    },
    {
      label: "Ocean Park studios",
      href: googleSearch("Vinhomes Ocean Park studio apartment"),
    },
    {
      label: "Things to do nearby",
      href: googleSearch("things to do Vinhomes Ocean Park"),
    },
    {
      label: "Getting around with VinBus",
      href: googleSearch("VinBus Vinhomes Ocean Park"),
    },
    {
      label: "Nearby cafes",
      href: googleSearch("cafes in Vinhomes Ocean Park"),
    },
  ],
  editorialSection: {
    lead: "Stay close to",
    emphasis: "Ocean Park",
    tail: ".",
    copy:
      "Tunz Homestay is positioned as a short-stay option that still feels like a break: close to the lakeside, easy to explore on foot, and photogenic both inside the unit and around the waterfront.",
    cards: [
      {
        image: "/images/ocean-park/trust/checkin-01.png",
        alt: "Palm-lined beachfront area at Vinhomes Ocean Park",
        href: googleImages("Vinhomes Ocean Park beach sunset"),
        cta: "See more lakefront images",
        titleLines: ["LAKEFRONT", "WEEKENDS"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "Warm interior homestay setup in Vinhomes Ocean Park",
        href: googleImages("Vinhomes Ocean Park homestay interior"),
        cta: "See apartment interiors",
        titleLines: ["WARM", "INTERIORS"],
      },
      {
        image: "/images/ocean-park/editorial/night-04.png",
        alt: "Central lake view at Vinhomes Ocean Park at night",
        href: googleImages("Vinhomes Ocean Park central lake night"),
        cta: "Explore night lake views",
        titleLines: ["NIGHT", "LAKE VIEWS"],
      },
    ],
  },
  trustSection: {
    lead: "Close to",
    emphasis: "the right amenities",
    tail: ".",
    copy:
      "Within walking distance you get many of the places people care about when choosing Ocean Park: the beachfront zone, Mega Mall, TechnoPark, pedestrian areas, and evening photo spots around the main lake.",
    cards: [
      {
        image: "/images/ocean-park/editorial/night-02.png",
        alt: "Night walking street in front of Vincom Mega Mall Ocean Park",
        href: googleMaps("Vincom Mega Mall Ocean Park"),
        cta: "Open Mega Mall on Maps",
        location: "Mega Mall",
        titleLines: ["WALKING", "STREET"],
      },
      {
        image: "/images/ocean-park/editorial/night-03.jpg",
        alt: "TechnoPark Tower at Vinhomes Ocean Park at night",
        href: googleMaps("TechnoPark Tower Ocean Park"),
        cta: "Open TechnoPark on Maps",
        location: "TechnoPark Tower",
        titleLines: ["CITY", "LANDMARK"],
      },
      {
        image: "/images/ocean-park/editorial/studio-green.jpg",
        alt: "Green internal landscape inside Vinhomes Ocean Park",
        href: googleSearch("green landscape Vinhomes Ocean Park"),
        cta: "See more internal scenery",
        location: "Internal grounds",
        titleLines: ["GREEN", "WALKS"],
      },
      {
        image: "/images/ocean-park/editorial/night-05.jpg",
        alt: "Lake fountain view at night in Vinhomes Ocean Park",
        href: googleImages("Vinhomes Ocean Park lake fountain night"),
        cta: "See more lake scenes",
        location: "Central lake",
        titleLines: ["LIT UP", "AT NIGHT"],
      },
    ],
    badges: ["24.5HA", "6.1HA", "VINBUS"],
  },
  hardWorkSection: {
    lead: "From quick breaks to",
    emphasis: "short business stays",
    tail: ".",
    copy:
      "These unit references were chosen around common Ocean Park stay patterns: cozy options for couples, practical studios for one or two guests, and flexible layouts that are easy to use for a few nights.",
    cards: [
      {
        image: "/images/ocean-park/hard-work/studio-model.jpg",
        alt: "Sample studio apartment in Vinhomes Ocean Park",
        href: googleImages("studio Vinhomes Ocean Park furnished"),
        cta: "View sample studios",
        titleLines: ["SMART", "STUDIOS"],
      },
      {
        image: "/images/ocean-park/trust/checkin-02.png",
        alt: "One-bedroom homestay setup in Vinhomes Ocean Park",
        href: googleImages("homestay Vinhomes Ocean Park 1 bedroom"),
        cta: "View interior styles",
        titleLines: ["ONE-BED", "COMFORT"],
      },
      {
        image: "/images/ocean-park/hard-work/studio-unfurnished.jpg",
        alt: "Unfurnished studio layout in Vinhomes Ocean Park",
        href: googleImages("studio Vinhomes Ocean Park unfurnished"),
        cta: "Review layout options",
        titleLines: ["FLEXIBLE", "LAYOUTS"],
      },
      {
        image: "/images/ocean-park/trust/checkin-03.png",
        alt: "Kayaking activity on the lake at Vinhomes Ocean Park",
        href: googleSearch("kayak Vinhomes Ocean Park"),
        cta: "Find more nearby activities",
        titleLines: ["EASY", "RESET"],
      },
    ],
  },
  quoteBanners: [
    {
      image: "/images/ocean-park/trust/checkin-01.png",
      quote: "Close enough for a quick getaway, scenic enough to stay a little longer.",
      logo: "/images/ocean-park/logos/tunz-homestay.svg",
      logoAlt: "Tunz Homestay",
    },
    {
      image: "/images/ocean-park/editorial/night-04.png",
      quote:
        "Here, guests can experience Ocean Park more like residents than passersby.",
      logo: "/images/ocean-park/logos/vinhomes-ocean-park.svg",
      logoAlt: "Vinhomes Ocean Park",
    },
  ],
  promiseCards: [
    {
      image: "/images/ocean-park/trust/checkin-02.png",
      alt: "Living and sleeping area inside an Ocean Park homestay",
      title: "SMOOTH ACCESS.",
      copy:
        "Self check-in works well for short stays: enter the tower, collect access, get upstairs, and settle in without a long handover process.",
    },
    {
      image: "/images/ocean-park/trust/checkin-04.png",
      alt: "Beachfront water activities at Ocean Park",
      title: "NEARBY THINGS TO DO.",
      copy:
        "If guests want a change of pace, they can walk to the lakefront, white-sand areas, Mega Mall, and several lively spots within a short weekend itinerary.",
    },
    {
      image: "/images/ocean-park/hard-work/studio-unfurnished.jpg",
      alt: "Open studio with a bright tower-facing view at Ocean Park",
      title: "FITS DIFFERENT STAYS.",
      copy:
        "This page is tailored for Ocean Park rentals that suit couples, small families, temporary stays, and guests who want attractive scenery for a short reset.",
      link: {
        label: "Search Ocean Park on Google",
        href: googleSearch("Vinhomes Ocean Park Gia Lam"),
      },
    },
  ],
  reviews: [
    {
      quote:
        "Ideal for a one or two-night change of pace without going far from central Hanoi.",
      author: "Weekend staycation",
      href: googleSearch("Vinhomes Ocean Park weekend staycation"),
    },
    {
      quote:
        "Works well for couples or small friend groups who want a good-looking stay near activities and photo spots.",
      author: "Couples and small groups",
      href: googleSearch("Vinhomes Ocean Park check in spots"),
    },
    {
      quote:
        "Easy to position for business travelers who want a compact studio with modern facilities close by.",
      author: "Business guests",
      href: googleSearch("Vinhomes Ocean Park short stay studio"),
    },
    {
      quote:
        "For small families, the strongest advantage is walkable outdoor space, the lakeside setting, and food options already inside the area.",
      author: "Small families",
      href: googleSearch("family activities Vinhomes Ocean Park"),
    },
  ],
  footerGroups: [
    {
      title: "Nearby amenities",
      links: [
        {
          label: "Saltwater lake",
          href: googleMaps("bien ho nuoc man Vinhomes Ocean Park"),
        },
        {
          label: "Central lake",
          href: googleMaps("ho trung tam Vinhomes Ocean Park"),
        },
        {
          label: "Vincom Mega Mall",
          href: googleMaps("Vincom Mega Mall Ocean Park"),
        },
        {
          label: "TechnoPark Tower",
          href: googleMaps("TechnoPark Tower Ocean Park"),
        },
        {
          label: "VinUniversity",
          href: googleMaps("VinUniversity Ocean Park"),
        },
        {
          label: "VinBus Ocean Park",
          href: googleSearch("VinBus Ocean Park"),
        },
      ],
    },
    {
      title: "Experience ideas",
      links: [
        {
          label: "Evening walking street",
          href: googleSearch("Ocean Park walking street at night"),
        },
        {
          label: "Lakefront check-in spots",
          href: googleImages("Vinhomes Ocean Park check in"),
        },
        {
          label: "Cafes in the area",
          href: googleSearch("cafes in Vinhomes Ocean Park"),
        },
        {
          label: "Food and shophouses",
          href: googleSearch("shophouse food Vinhomes Ocean Park"),
        },
        {
          label: "Kayak and water activities",
          href: googleSearch("kayak Vinhomes Ocean Park"),
        },
        {
          label: "Weekend itinerary",
          href: googleSearch("Vinhomes Ocean Park weekend itinerary"),
        },
      ],
    },
    {
      title: "Learn more",
      links: [
        {
          label: "Directions",
          href: googleMaps("Vinhomes Ocean Park Gia Lam Ha Noi"),
        },
        {
          label: "General Ocean Park photos",
          href: googleImages("Vinhomes Ocean Park"),
        },
        {
          label: "Studio references",
          href: googleSearch("Vinhomes Ocean Park studio apartment"),
        },
        {
          label: "Self check-in guide",
          href: googleSearch("Vinhomes Ocean Park self check in homestay"),
        },
        {
          label: "What to do at night",
          href: googleSearch("what to do at night Vinhomes Ocean Park"),
        },
        {
          label: "Find homestay options",
          href: googleSearch("Vinhomes Ocean Park homestay Gia Lam"),
        },
      ],
    },
  ],
};

const contentByLocale: Record<Locale, HomePageContent> = {
  vi: viContent,
  en: enContent,
};

export function getHomePageContent(locale: Locale): HomePageContent {
  return contentByLocale[locale];
}

export type { HomePageContent };
