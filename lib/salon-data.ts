export interface HeroSlide {
  image: string;
  backImage: string;
  label: string;
  alt: string;
  backAlt: string;
}

export interface MarqueeCardItem {
  image: string;
  category: string;
  title: string;
  desc: string;
  suitable: string;
  tone: "alabaster" | "low";
}

export interface TrendSlide {
  image: string;
  backImage: string;
  title: string;
  shortTitle: string;
  shape: string;
  face: string;
  hair: string;
  time: string;
  price: string;
  desc: string;
  bookingService: string;
}

export interface ServiceCardItem {
  number: string;
  image: string;
  alt: string;
  category: string;
  duration: string;
  title: string;
  desc: string;
  price: string;
  objectTop?: boolean;
  bookingService: string;
}

export type PriceCategoryKey = "cut" | "perm" | "color" | "care";

export interface PriceItem {
  name: string;
  desc: string;
  time: string;
  price: string;
}

export interface SalonSpaceItem {
  number: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  mobileSubtitle?: string;
  desktopCols: string;
  mobileFull?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero_lookbook_lob_layer_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_lob_layer_back_view_1440x1929_3x.webp",
    label: "Lob Layer Ngang Vai",
    alt: "Mẫu nữ Việt trẻ trung với kiểu tóc Lob Layer Ngang Vai tại Hạ Studio",
    backAlt: "Góc chụp phía sau kiểu tóc Lob Layer Ngang Vai tại Hạ Studio",
  },
  {
    image: "/images/hero_lookbook_hush_cut_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_hush_cut_back_view_1440x1929_3x.webp",
    label: "Hush Cut Tầng Mỏng",
    alt: "Mẫu nữ Việt trẻ trung với kiểu tóc Hush Cut Tầng Mỏng tại Hạ Studio",
    backAlt: "Góc chụp phía sau kiểu tóc Hush Cut Tầng Mỏng tại Hạ Studio",
  },
  {
    image: "/images/hero_lookbook_natural_waves_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_natural_waves_back_view_1440x1929_3x.webp",
    label: "Sóng Lơi Tự Nhiên",
    alt: "Mẫu nữ Việt trẻ trung với kiểu tóc Sóng Lơi Tự Nhiên tại Hạ Studio",
    backAlt: "Góc chụp phía sau kiểu tóc Sóng Lơi Tự Nhiên tại Hạ Studio",
  },
  {
    image: "/images/hero_lookbook_amber_balayage_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_amber_balayage_back_view_1440x1929_3x.webp",
    label: "Balayage Nâu Trà Sữa",
    alt: "Mẫu nữ Việt trẻ trung với kiểu tóc Balayage Nâu Trà Sữa tại Hạ Studio",
    backAlt: "Góc chụp phía sau kiểu tóc Balayage Nâu Trà Sữa tại Hạ Studio",
  },
];

export const MARQUEE_ROWS: {
  direction: "left-slow" | "right" | "left-fast";
  items: MarqueeCardItem[];
}[] = [
  {
    direction: "left-slow",
    items: [
      {
        image: "/images/hero_lookbook_lob_layer_front_1440x1075_3x.webp",
        category: "Cắt thiết kế",
        title: "Lob Layer Ngang Vai",
        desc: "Tỉa tầng ôm nhẹ xương hàm, tạo độ phồng tự nhiên và dễ giữ nếp.",
        suitable: "Phù hợp: Mặt tròn, trái xoan",
        tone: "alabaster",
      },
      {
        image: "/images/style_sleek_chin_bob_1200x896_3x.webp",
        category: "Phom kiến trúc",
        title: "Bob Ngang Cằm Lụa",
        desc: "Đường cắt bằng sắc nét tôn đường cổ và xương quai xanh thanh thoát.",
        suitable: "Phù hợp: Mặt trái xoan, dài",
        tone: "low",
      },
      {
        image: "/images/hero_lookbook_hush_cut_front_1440x1075_3x.webp",
        category: "Tỉa tầng bay bổng",
        title: "Hush Cut Tầng Mỏng",
        desc: "Sợi tóc nhẹ tênh ôm gò má, giúp gương mặt thon gọn và trẻ trung.",
        suitable: "Phù hợp: Mặt tròn, mặt vuông",
        tone: "alabaster",
      },
      {
        image: "/images/style_minimalist_low_bun_1200x896_3x.webp",
        category: "Sự kiện · Tiệc tối",
        title: "Búi Thấp Tối Giản",
        desc: "Thanh lịch cùng vài lọn tóc mai rủ mềm mại ôm nhẹ thái dương.",
        suitable: "Phù hợp: Mọi dáng mặt",
        tone: "low",
      },
      {
        image: "/images/style_voluminous_silk_waves_1200x896_3x.webp",
        category: "Uốn lơi cao cấp",
        title: "Sóng Lụa Bồng Bềnh",
        desc: "Lọn sóng mềm mại tạo độ phồng tự nhiên, giữ nếp êm dịu suốt cả ngày.",
        suitable: "Phù hợp: Mặt dài, trái xoan",
        tone: "alabaster",
      },
      {
        image: "/images/style_korean_curtain_layer_1200x896_3x.webp",
        category: "Tỉa tầng nhẹ nhàng",
        title: "Layer Mái Bay Hàn Quốc",
        desc: "Phần mái bay ôm nhẹ thái dương giúp gương mặt thanh thoát, mềm mại.",
        suitable: "Phù hợp: Mặt tròn, gò má cao",
        tone: "low",
      },
    ],
  },
  {
    direction: "right",
    items: [
      {
        image: "/images/hero_lookbook_natural_waves_front_1440x1075_3x.webp",
        category: "Uốn dưỡng ẩm",
        title: "Sóng Lơi Tự Nhiên",
        desc: "Lọn sóng chữ S bay bổng không khô xơ, tôn vẻ dịu dàng nữ tính.",
        suitable: "Phù hợp: Mặt vuông, gò má cao",
        tone: "low",
      },
      {
        image: "/images/hero_lookbook_amber_balayage_front_1440x1075_3x.webp",
        category: "Nhuộm đa chiều",
        title: "Balayage Nâu Trà Sữa",
        desc: "Sắc nâu trà sữa sáng da, chuyển màu mượt mà từ chân tóc tối.",
        suitable: "Phù hợp: Mặt tròn, trái xoan",
        tone: "alabaster",
      },
      {
        image: "/images/style_honey_amber_balayage_1200x896_3x.webp",
        category: "Nhuộm hữu cơ",
        title: "Balayage Nâu Hổ Phách",
        desc: "Gẩy sáng thủ công với sắc nâu mật ong ấm áp, không amoniac.",
        suitable: "Phù hợp: Mọi dáng mặt",
        tone: "low",
      },
      {
        image: "/images/style_glossy_water_waves_1200x896_3x.webp",
        category: "Tóc dài nữ tính",
        title: "Sóng Nước Bóng Lụa",
        desc: "Độ bồng bềnh tự nhiên ở phần thân tóc, giữ nếp mềm suốt ngày dài.",
        suitable: "Phù hợp: Mặt dài, kim cương",
        tone: "alabaster",
      },
      {
        image: "/images/style_natural_straight_bob_1200x896_3x.webp",
        category: "Tóc ngắn thanh lịch",
        title: "Bob Duỗi Tự Nhiên",
        desc: "Phom tóc ngắn ôm gáy nhẹ nhàng, suôn mượt và tôn đường nét cổ cao.",
        suitable: "Phù hợp: Mặt trái xoan, nhỏ",
        tone: "low",
      },
      {
        image: "/images/style_soft_c_curl_lob_1200x896_3x.webp",
        category: "Tóc ngang vai",
        title: "Lob Cụp Đuôi Mềm",
        desc: "Độ dài chạm vai uốn cụp nhẹ tự nhiên, giữ nếp gọn gàng mỗi sáng.",
        suitable: "Phù hợp: Mặt tròn, trái xoan",
        tone: "alabaster",
      },
    ],
  },
  {
    direction: "left-fast",
    items: [
      {
        image: "/images/style_soft_tapered_lob_1200x896_3x.webp",
        category: "Tóc ngang vai",
        title: "Lob Tỉa Đuôi Mềm",
        desc: "Đuôi tóc ôm cụp tự nhiên vào vai, giữ phom gọn gàng cả khi không sấy.",
        suitable: "Phù hợp: Mặt tròn, trái xoan",
        tone: "alabaster",
      },
      {
        image: "/images/style_cheek_framing_layer_1200x896_3x.webp",
        category: "Chuẩn Hàn Quốc",
        title: "Layer Ôm Gò Má",
        desc: "Mái bay rủ nhẹ che khuyết điểm gò má cao, tôn nét dịu dàng.",
        suitable: "Phù hợp: Mặt vuông, gò má cao",
        tone: "low",
      },
      {
        image: "/images/style_airy_textured_hush_cut_1200x896_3x.webp",
        category: "Tóc dày tự nhiên",
        title: "Hush Cut Tầng Bay",
        desc: "Tỉa tầng xếp lớp giúp mái tóc dày trông nhẹ nhàng và thanh thoát hơn.",
        suitable: "Phù hợp: Mặt tròn, trái tim",
        tone: "alabaster",
      },
      {
        image: "/images/style_gentle_c_curl_ends_1200x896_3x.webp",
        category: "Thanh lịch hàng ngày",
        title: "Sóng Lơi Đuôi Chữ C",
        desc: "Đuôi tóc uốn lơi nhẹ nhàng, bóng khỏe và dễ chăm sóc tại nhà.",
        suitable: "Phù hợp: Mọi dáng mặt",
        tone: "low",
      },
      {
        image: "/images/style_sunlit_honey_brown_1200x896_3x.webp",
        category: "Nhuộm dưỡng ẩm",
        title: "Nâu Mật Ong Ánh Nắng",
        desc: "Sắc nâu mật ong ấm dịu tôn làn da sáng khỏe, bóng mượt dưới nắng.",
        suitable: "Phù hợp: Mặt trái xoan, dài",
        tone: "alabaster",
      },
      {
        image: "/images/style_braided_event_updo_1200x896_3x.webp",
        category: "Tạo kiểu sự kiện",
        title: "Tết Lơi & Búi Tiệc",
        desc: "Kết cấu tóc tết mềm mại kết hợp búi thấp thanh lịch cho buổi tiệc.",
        suitable: "Phù hợp: Mọi dáng mặt",
        tone: "low",
      },
    ],
  },
];

export const TREND_SLIDES: TrendSlide[] = [
  {
    image: "/images/hero_lookbook_hush_cut_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_hush_cut_back_view_1440x1929_3x.webp",
    title: "Hush Cut Tầng Mỏng",
    shortTitle: "Hush Cut Tầng Mỏng",
    shape: "Tầng mỏng",
    face: "Tròn, trái xoan",
    hair: "Mảnh & vừa",
    time: "60 phút",
    price: "Từ 650.000 đ",
    desc: "Kỹ thuật tỉa tầng nhẹ từ gò má xuống vai giúp gương mặt thanh thoát, tạo độ phồng bồng bềnh tự nhiên ngay cả khi không sấy tạo kiểu. Phom tóc giữ được độ rơi mềm mại và dễ chăm sóc tại nhà trong nhiều tháng.",
    bookingService: "Cắt & Tạo kiểu",
  },
  {
    image: "/images/style_sleek_chin_bob_1200x896_3x.webp",
    backImage: "/images/lookbook_lob_layer_back_view_1440x1929_3x.webp",
    title: "Bob Ngang Cằm Lụa",
    shortTitle: "Bob Ngang Cằm Lụa",
    shape: "Bob kiến trúc",
    face: "Trái xoan, mặt dài",
    hair: "Thẳng & mảnh",
    time: "75 phút",
    price: "Từ 850.000 đ",
    desc: "Đường cắt bằng sắc nét ôm nhẹ đường xương hàm, kết hợp hấp phủ bóng tơ tằm tạo hiệu ứng phản chiếu ánh sáng mượt mà. Phom tóc gọn gàng tôn nét cổ cao và xương quai xanh thanh thoát.",
    bookingService: "Cắt & Tạo kiểu",
  },
  {
    image: "/images/hero_lookbook_natural_waves_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_natural_waves_back_view_1440x1929_3x.webp",
    title: "Sóng Lơi Tự Nhiên",
    shortTitle: "Sóng Lơi Tự Nhiên",
    shape: "Uốn sóng chữ S",
    face: "Mặt vuông, gò má cao",
    hair: "Trung bình & dày",
    time: "150 phút",
    price: "Từ 2.200.000 đ",
    desc: "Lọn sóng chữ S bay bổng được uốn ở nhiệt độ thấp cùng tinh chất dưỡng ẩm, giúp mái tóc giữ độ mềm mại và đàn hồi. Các lọn sóng rủ nhẹ giúp làm mềm đường nét gương mặt.",
    bookingService: "Uốn & Duỗi",
  },
  {
    image: "/images/hero_lookbook_amber_balayage_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_amber_balayage_back_view_1440x1929_3x.webp",
    title: "Balayage Nâu Hổ Phách",
    shortTitle: "Balayage Nâu Hổ Phách",
    shape: "Gẩy sáng thủ công",
    face: "Mọi dáng mặt",
    hair: "Nền tóc tối",
    time: "120 phút",
    price: "Từ 1.850.000 đ",
    desc: "Kỹ thuật gẩy sáng thủ công với sắc nâu mật ong ấm áp, không amoniac, giúp làn da rạng rỡ và chân tóc mọc mới vẫn tự nhiên. Màu sắc chuyển tầng êm dịu dưới ánh nắng.",
    bookingService: "Nhuộm & Balayage",
  },
  {
    image: "/images/hero_lookbook_lob_layer_front_1440x1075_3x.webp",
    backImage: "/images/lookbook_lob_layer_back_view_1440x1929_3x.webp",
    title: "Lob Layer Ngang Vai",
    shortTitle: "Lob Layer Ngang Vai",
    shape: "Tỉa tầng ngang vai",
    face: "Mặt tròn, trái xoan",
    hair: "Mảnh & trung bình",
    time: "65 phút",
    price: "Từ 720.000 đ",
    desc: "Độ dài chạm xương quai xanh kết hợp tỉa tầng ôm nhẹ xương hàm giúp gương mặt thon gọn và trẻ trung. Phom tóc dễ chải gọn gàng mỗi sáng mà không cần tạo kiểu cầu kỳ.",
    bookingService: "Cắt & Tạo kiểu",
  },
  {
    image: "/images/style_cheek_framing_layer_1200x896_3x.webp",
    backImage: "/images/lookbook_hush_cut_back_view_1440x1929_3x.webp",
    title: "Layer Ôm Gò Má",
    shortTitle: "Layer Ôm Gò Má",
    shape: "Mái bay ôm mặt",
    face: "Mặt vuông, gò má cao",
    hair: "Mọi chất tóc",
    time: "60 phút",
    price: "Từ 680.000 đ",
    desc: "Phần mái bay rủ nhẹ hai bên thái dương và gò má giúp cân đối tỷ lệ khuôn mặt, mang lại nét dịu dàng chuẩn phong cách salon Hàn Quốc.",
    bookingService: "Cắt & Tạo kiểu",
  },
];

export const SERVICES: ServiceCardItem[] = [
  {
    number: "01",
    image: "/images/service_bespoke_haircut_design_1376x768_3x.webp",
    alt: "Cắt Thiết Kế Cá Nhân Hóa",
    category: "Cắt & Tạo Kiểu",
    duration: "60 phút",
    title: "Cắt Thiết Kế Cá Nhân Hóa",
    desc: "Phân tích cấu trúc khuôn mặt và độ rơi tự nhiên của sợi tóc để tạo phom dáng nhẹ nhàng, dễ giữ nếp tại nhà.",
    price: "Từ 650.000 đ",
    objectTop: true,
    bookingService: "Cắt & Tạo kiểu",
  },
  {
    number: "02",
    image: "/images/service_organic_botanical_color_1376x768_3x.webp",
    alt: "Nhuộm Phủ Bóng Thảo Mộc",
    category: "Màu Sắc Hữu Cơ",
    duration: "120 phút",
    title: "Nhuộm Phủ Bóng Thảo Mộc",
    desc: "Bảng màu trầm ấm không amoniac, nuôi dưỡng lớp biểu bì giúp mái tóc bắt sáng dịu nhẹ và bền màu tự nhiên.",
    price: "Từ 1.850.000 đ",
    objectTop: true,
    bookingService: "Nhuộm & Balayage",
  },
  {
    number: "03",
    image: "/images/service_silk_herbal_scalp_therapy_1376x768_3x.webp",
    alt: "Trị Liệu Tơ Tằm & Thảo Mộc",
    category: "Phục Hồi Da Đầu",
    duration: "75 phút",
    title: "Trị Liệu Tơ Tằm & Thảo Mộc",
    desc: "Làm sạch da đầu bằng tinh dầu bưởi, sả chanh kết hợp hấp protein tơ tằm giúp phục hồi độ đàn hồi cho tóc hư tổn.",
    price: "Từ 1.150.000 đ",
    objectTop: false,
    bookingService: "Phục hồi & Dưỡng sinh",
  },
  {
    number: "04",
    image: "/images/service_moisture_silk_wave_perm_1376x768_3x.webp",
    alt: "Uốn Lơi Dưỡng Ẩm",
    category: "Uốn Dưỡng Ẩm",
    duration: "150 phút",
    title: "Uốn Lơi Sóng Lụa",
    desc: "Công nghệ uốn nhiệt thấp kết hợp tinh chất cấp ẩm giúp lọn sóng mềm mại, giữ nếp tự nhiên không gây khô xơ.",
    price: "Từ 2.200.000 đ",
    objectTop: true,
    bookingService: "Uốn & Duỗi",
  },
  {
    number: "05",
    image: "/images/service_intensive_keratin_repair_1376x768_3x.webp",
    alt: "Phục Hồi Keratin Lụa",
    category: "Phục Hồi Chuyên Sâu",
    duration: "90 phút",
    title: "Phục Hồi Keratin Lụa",
    desc: "Bù đắp chuỗi amino acid và keratin thủy phân giúp sợi tóc suôn mượt, giảm chẻ ngọn và bóng khỏe tức thì.",
    price: "Từ 1.450.000 đ",
    objectTop: true,
    bookingService: "Phục hồi & Dưỡng sinh",
  },
  {
    number: "06",
    image: "/images/service_herbal_head_spa_1376x768_3x.webp",
    alt: "Gội Dưỡng Sinh Thảo Mộc",
    category: "Thư Giãn Da Đầu",
    duration: "50 phút",
    title: "Gội Dưỡng Sinh Thảo Mộc",
    desc: "Nước gội nấu từ bồ kết, hương nhu cùng liệu pháp bấm huyệt cổ vai gáy nhẹ nhàng giúp giải tỏa căng thẳng.",
    price: "Từ 450.000 đ",
    objectTop: false,
    bookingService: "Phục hồi & Dưỡng sinh",
  },
];

export const PRICE_TABS: { key: PriceCategoryKey; label: string }[] = [
  { key: "cut", label: "Cắt & Tạo kiểu" },
  { key: "perm", label: "Uốn & Duỗi" },
  { key: "color", label: "Nhuộm & Balayage" },
  { key: "care", label: "Phục hồi & Dưỡng sinh" },
];

export const PRICE_DATA: Record<PriceCategoryKey, PriceItem[]> = {
  cut: [
    {
      name: "Cắt & Gội Thư Giãn (Stylist)",
      desc: "Tư vấn phom tóc, gội thảo mộc và sấy tạo kiểu tự nhiên",
      time: "60 phút",
      price: "Từ 650.000 đ",
    },
    {
      name: "Cắt Thiết Kế (Art Director)",
      desc: "Thực hiện trực tiếp bởi Giám đốc sáng tạo với 12 năm kinh nghiệm",
      time: "75 phút",
      price: "Từ 950.000 đ",
    },
    {
      name: "Cắt Tỉa Mái & Tạo Phom Nhanh",
      desc: "Chỉnh mái bay Hàn Quốc hoặc tỉa gọn đuôi tóc giữa hai kỳ cắt",
      time: "30 phút",
      price: "Từ 250.000 đ",
    },
    {
      name: "Gội Sấy Tạo Kiểu Dự Tiệc",
      desc: "Gội sạch dịu nhẹ và sấy uốn lơi giữ nếp tự nhiên cả ngày",
      time: "45 phút",
      price: "Từ 380.000 đ",
    },
    {
      name: "Búi Tóc Tối Giản & Tiệc Nhẹ",
      desc: "Búi thấp thanh lịch hoặc tết lơi nhẹ nhàng phù hợp trang phục",
      time: "60 phút",
      price: "Từ 750.000 đ",
    },
  ],
  perm: [
    {
      name: "Uốn Lơi Tự Nhiên / Sóng Lụa",
      desc: "Công nghệ uốn dưỡng ẩm giữ lọn mềm mại, không khô xơ",
      time: "150 phút",
      price: "Từ 2.200.000 đ",
    },
    {
      name: "Uốn Cụp C-Curl Ôm Mặt",
      desc: "Tạo độ cong nhẹ nhàng ôm xương hàm, dễ chăm sóc tại nhà",
      time: "120 phút",
      price: "Từ 1.800.000 đ",
    },
    {
      name: "Uốn Phồng Chân Tóc Tự Nhiên",
      desc: "Khắc phục tóc mỏng xẹp đỉnh đầu, giữ độ bồng bềnh lâu dài",
      time: "60 phút",
      price: "Từ 850.000 đ",
    },
    {
      name: "Duỗi Hơi Nước Mềm Mượt",
      desc: "Ép thẳng tự nhiên không đơ cứng, giữ độ bóng khỏe cho sợi tóc",
      time: "150 phút",
      price: "Từ 1.950.000 đ",
    },
    {
      name: "Duỗi Keratin Giảm Xù Tự Nhiên",
      desc: "Làm mượt tóc bông xù kết hợp bổ sung keratin phục hồi biểu bì",
      time: "120 phút",
      price: "Từ 2.100.000 đ",
    },
  ],
  color: [
    {
      name: "Nhuộm Phủ Bóng Hữu Cơ",
      desc: "Thuốc nhuộm thực vật không amoniac, dịu nhẹ cho da đầu",
      time: "120 phút",
      price: "Từ 1.850.000 đ",
    },
    {
      name: "Nhuộm Nâu Trà Sữa / Nâu Lạnh",
      desc: "Tông màu trầm ấm tôn da châu Á, không cần tẩy vẫn trong trẻo",
      time: "120 phút",
      price: "Từ 1.950.000 đ",
    },
    {
      name: "Balayage / Ombre Chuyển Sắc",
      desc: "Kỹ thuật chải màu thủ công tạo độ chuyển mượt mà tự nhiên",
      time: "210 phút",
      price: "Từ 3.400.000 đ",
    },
    {
      name: "Highlight Sợi Mảnh Tạo Chiều Sâu",
      desc: "Điểm sáng tinh tế giúp mái tóc có độ khối và chuyển động rõ nét",
      time: "150 phút",
      price: "Từ 2.450.000 đ",
    },
    {
      name: "Nhuộm Dặm Chân Tóc & Phủ Bóng",
      desc: "Đồng bộ màu chân tóc mới mọc và tăng độ bóng toàn mái tóc",
      time: "75 phút",
      price: "Từ 950.000 đ",
    },
  ],
  care: [
    {
      name: "Trị Liệu Da Đầu & Phục Hồi Tơ Tằm",
      desc: "Xông hơi tinh dầu thảo mộc, massage cổ vai gáy và ủ protein",
      time: "75 phút",
      price: "Từ 1.150.000 đ",
    },
    {
      name: "Gội Dưỡng Sinh Thảo Mộc & Bấm Huyệt",
      desc: "Nước gội nấu từ bồ kết, hương nhu cùng thư giãn cổ vai gáy",
      time: "50 phút",
      price: "Từ 450.000 đ",
    },
    {
      name: "Phục Hồi Keratin Lụa Chuyên Sâu",
      desc: "Bù đắp amino acid và keratin thủy phân giúp giảm chẻ ngọn tức thì",
      time: "90 phút",
      price: "Từ 1.450.000 đ",
    },
    {
      name: "Thải Độc Da Đầu Đất Sét & Bưởi",
      desc: "Làm sạch sâu nang tóc, cân bằng dầu thừa và kích thích mọc tóc",
      time: "60 phút",
      price: "Từ 780.000 đ",
    },
    {
      name: "Ủ Dưỡng Protein Tái Tạo Biểu Bì",
      desc: "Khóa ẩm chuyên sâu cho tóc sau uốn nhuộm bằng tinh chất hữu cơ",
      time: "45 phút",
      price: "Từ 650.000 đ",
    },
  ],
};

export const SALON_SPACES: SalonSpaceItem[] = [
  {
    number: "01",
    image: "/images/space_storefront_facade_128_hung_vuong_2055x1147_3x.webp",
    alt: "Mặt tiền Hạ Studio với cửa vòm gỗ ấm áp và cây xanh dịu mát",
    title: "Mặt tiền Hạ Studio",
    subtitle: "Lối vào vòm gỗ ấm áp giữa phố Đồng Xoài",
    mobileSubtitle: "128 Đường Hùng Vương · Vòm gỗ ấm áp",
    desktopCols: "md:col-span-5",
    mobileFull: true,
  },
  {
    number: "02",
    image: "/images/space_main_styling_area_1450x1083_3x.webp",
    alt: "Không gian tạo kiểu chính với tường kem ấm, gương viền đèn dịu nhẹ và ghế tối giản",
    title: "Khu vực tạo kiểu",
    subtitle: "Ánh sáng dịu nhẹ cùng sắc kem ấm tối giản",
    desktopCols: "md:col-span-4",
  },
  {
    number: "03",
    image: "/images/space_botanical_elixir_shelf_2055x1534_3x.webp",
    alt: "Kệ gỗ trưng bày tinh chất dưỡng tóc thảo mộc đựng trong chai thủy tinh hổ phách",
    title: "Góc tinh chất",
    subtitle: "Thảo mộc hữu cơ tuyển chọn",
    desktopCols: "md:col-span-3",
  },
  {
    number: "04",
    image: "/images/space_tea_waiting_lounge_1450x1083_3x.webp",
    alt: "Góc chờ với ghế sofa kem êm ái và bàn trà thảo mộc ấm áp",
    title: "Góc trà thư giãn",
    subtitle: "Sofa êm ái & trà thảo mộc ấm",
    desktopCols: "md:col-span-3",
  },
  {
    number: "05",
    image: "/images/space_haircutting_craft_detail_2055x1534_3x.webp",
    alt: "Nhà tạo mẫu tỉ mỉ cắt tỉa tầng tóc bằng kéo và lược gỗ trong không gian salon",
    title: "Kỹ thuật thủ công",
    subtitle: "Chăm chút trong từng đường kéo",
    desktopCols: "md:col-span-4",
  },
  {
    number: "06",
    image: "/images/space_herbal_wash_sanctuary_1450x809_3x.webp",
    alt: "Phòng gội đầu dưỡng sinh yên tĩnh với giường gội êm ái và ánh sáng ấm",
    title: "Phòng gội dưỡng sinh",
    subtitle: "Không gian tĩnh lặng & hương thảo mộc",
    mobileSubtitle: "Không gian tĩnh lặng & hương thảo mộc",
    desktopCols: "md:col-span-5",
    mobileFull: true,
  },
];

export const BOOKING_SERVICE_OPTIONS = [
  { value: "Cắt & Tạo kiểu", dividerAfter: false },
  { value: "Uốn & Duỗi", dividerAfter: false },
  { value: "Nhuộm & Balayage", dividerAfter: false },
  { value: "Phục hồi & Dưỡng sinh", dividerAfter: true },
  { value: "Tư vấn kiểu tóc", dividerAfter: false },
  { value: "Liên hệ riêng", dividerAfter: false },
  { value: "Khác", dividerAfter: false },
];

export const BOOKING_ENABLED_SERVICES = new Set([
  "Cắt & Tạo kiểu",
  "Uốn & Duỗi",
  "Nhuộm & Balayage",
  "Phục hồi & Dưỡng sinh",
]);

export const TIME_SLOTS = ["09:30", "11:00", "13:30", "15:00", "16:30", "18:00"];
