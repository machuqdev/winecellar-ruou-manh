export interface NavSubLink {
  label: string;
  to: string;
  filterProducer?: string;
  filterSpiritType?: string;
}

export interface NavItem {
  id: string;
  label: string;
  labelEn: string;
  to: string;
  icon?: 'home' | 'gift';
  children?: NavSubLink[];
}

export const ASSETS = {
  logo: 'https://winecellar.vn/wp-content/uploads/2026/01/LogoWINECELLAR_2026_N-1400x668.png',
  logoGold: 'https://winecellar.vn/wp-content/uploads/2026/01/LogoWINECELLAR_2026_Gold_N-1400x668.png',
  banner: 'https://winecellar.vn/wp-content/uploads/2026/10/261024-QTDN-banner-danh-muc.jpg',
  ageGateBg: 'https://winecellar.vn/wp-content/uploads/2026/10/261024-W-Age-gate.jpg',
  flagEn: 'https://winecellar.vn/wp-content/plugins/sitepress-multilingual-cms/res/flags/en.svg',
  flagVi: 'https://winecellar.vn/wp-content/plugins/sitepress-multilingual-cms/res/flags/vi.svg',
  icons: {
    producer: 'https://winecellar.vn/wp-content/themes/winecellarvn/assets/icons/svg/pa_nha-san-xuat.svg',
    volume: 'https://winecellar.vn/wp-content/themes/winecellarvn/assets/icons/svg/pa_dung-tich.svg',
    country: 'https://winecellar.vn/wp-content/themes/winecellarvn/assets/icons/svg/pa_quoc-gia.svg',
    abv: 'https://winecellar.vn/wp-content/themes/winecellarvn/assets/icons/svg/pa_nong-do.svg',
    ship: 'https://winecellar.vn/wp-content/uploads/2021/06/icon_ship.svg',
    sp2000: 'https://winecellar.vn/wp-content/uploads/2021/06/icon_2000sp.svg',
    brand: 'https://winecellar.vn/wp-content/uploads/2021/06/icon_thuong_hieu.svg',
    quality: 'https://winecellar.vn/wp-content/uploads/2021/06/icon_chat_luong.svg',
    cskh: 'https://winecellar.vn/wp-content/uploads/2021/06/icon_cskh.svg',
    map: 'https://winecellar.vn/wp-content/uploads/2022/03/icon_map.svg',
    gift: 'https://winecellar.vn/wp-content/uploads/2022/03/icon_gift.svg',
  },
};

export const QUICK_SEARCH_TAGS = [
  { label: 'vang pháp', query: 'Pháp' },
  { label: 'vang ý', query: 'Glen' },
  { label: 'rượu mạnh', query: '' },
  { label: 'bia', query: 'Rum' },
  { label: 'ly rượu vang', query: 'Sherry' },
  { label: 'bánh quy', query: 'Gin' },
  { label: 'trà anh quốc', query: 'Kilchoman' },
  { label: 'nước khoáng', query: 'Cask' },
];

export const MAIN_NAV: NavItem[] = [
  { id: 'home', label: 'Trang chủ', labelEn: 'Home', to: '/', icon: 'home' },
  {
    id: 'wine',
    label: 'RƯỢU VANG',
    labelEn: 'WINES',
    to: '/ruou-manh-cao-cap?type=Single+Malt+Whisky',
    children: [
      { label: 'Rượu vang đỏ', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang trắng', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang sủi', to: '/ruou-manh-cao-cap' },
      { label: 'Champagne (Sâm Panh)', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang Pháp', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang Ý', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang Chile', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu vang Mỹ', to: '/ruou-manh-cao-cap' },
    ],
  },
  {
    id: 'spirits',
    label: 'Rượu Mạnh',
    labelEn: 'Spirits',
    to: '/ruou-manh-cao-cap',
    children: [
      { label: 'Tất cả Rượu Mạnh', to: '/ruou-manh-cao-cap' },
      { label: 'Rượu Whisky Single Malt', to: '/ruou-manh-cao-cap?type=Single+Malt+Whisky', filterSpiritType: 'Single Malt Whisky' },
      { label: 'Rượu Cognac', to: '/ruou-manh-cao-cap?type=Cognac', filterSpiritType: 'Cognac' },
      { label: 'Rượu Rum', to: '/ruou-manh-cao-cap?type=Rum', filterSpiritType: 'Rum' },
      { label: 'Rượu Gin', to: '/ruou-manh-cao-cap?type=Gin', filterSpiritType: 'Gin' },
      { label: 'Rượu Vermouth', to: '/ruou-manh-cao-cap?type=Vermouth', filterSpiritType: 'Vermouth' },
      { label: 'GlenAllachie', to: '/ruou-manh-cao-cap?producer=the-glenallachie-distillery', filterProducer: 'the-glenallachie-distillery' },
      { label: 'Tamdhu', to: '/ruou-manh-cao-cap?producer=tamdhu', filterProducer: 'tamdhu' },
      { label: 'Glengoyne', to: '/ruou-manh-cao-cap?producer=glengoyne', filterProducer: 'glengoyne' },
      { label: 'Kilchoman', to: '/ruou-manh-cao-cap?producer=kilchoman', filterProducer: 'kilchoman' },
      { label: 'Meikle Tòir', to: '/ruou-manh-cao-cap?producer=meikle-toir', filterProducer: 'meikle-toir' },
      { label: 'Glen Moray', to: '/ruou-manh-cao-cap?producer=glen-moray', filterProducer: 'glen-moray' },
      { label: 'Thomas Hine & Co', to: '/ruou-manh-cao-cap?producer=thomas-hine-co', filterProducer: 'thomas-hine-co' },
      { label: 'Hunter Laing', to: '/ruou-manh-cao-cap?producer=hunter-laing-company', filterProducer: 'hunter-laing-company' },
      { label: "Cadenhead's", to: '/ruou-manh-cao-cap?producer=cadenheads', filterProducer: 'cadenheads' },
    ],
  },
  {
    id: 'crystal',
    label: 'Ly Pha Lê',
    labelEn: 'Crystal Glassware',
    to: '/kien-thuc',
    children: [
      { label: 'Ly Vang Đỏ RIEDEL', to: '/kien-thuc' },
      { label: 'Ly Vang Trắng RIEDEL', to: '/kien-thuc' },
      { label: 'Ly Whisky & Spirits', to: '/ruou-manh-cao-cap' },
      { label: 'Decanter Handmade', to: '/kien-thuc' },
      { label: 'Pha Lê Zalto & Rona', to: '/kien-thuc' },
    ],
  },
  {
    id: 'gifts',
    label: 'QUÀ TẶNG',
    labelEn: 'GIFTS',
    to: '/qua-tang-doanh-nghiep',
    icon: 'gift',
    children: [
      { label: 'Quà Tết Doanh Nghiệp 2027', to: '/qua-tang-doanh-nghiep' },
      { label: 'Quà Tặng Doanh Nghiệp', to: '/qua-tang-doanh-nghiep' },
      { label: 'Quà Tặng Rượu Whisky', to: '/ruou-manh-cao-cap?cat=qua-tang-ruou-whisky' },
      { label: 'Quà Tặng Sếp & Đối Tác', to: '/ruou-manh-cao-cap?cat=ruou-vang-bieu-sep' },
    ],
  },
  {
    id: 'other',
    label: 'Sản phẩm khác',
    labelEn: 'More',
    to: '/ruou-manh-cao-cap',
    children: [
      { label: 'Nước Khoáng Borjomi', to: '/kien-thuc' },
      { label: 'Bia Nhập Khẩu', to: '/kien-thuc' },
      { label: 'Trà Anh Quốc', to: '/kien-thuc' },
      { label: 'Bánh Quy Nhập Khẩu', to: '/kien-thuc' },
      { label: 'Thịt Heo Muối Iberico', to: '/kien-thuc' },
      { label: 'Phụ Kiện & Tủ Rượu', to: '/kien-thuc' },
    ],
  },
  { id: 'producers', label: 'Nhà sản xuất', labelEn: 'Producers', to: '/nha-san-xuat' },
  { id: 'knowledge', label: 'Kiến thức', labelEn: 'Knowledge', to: '/kien-thuc' },
  { id: 'contact', label: 'Liên hệ', labelEn: 'Contact', to: '/lien-he' },
];

export const PRICE_BRACKETS = [
  { id: 'p1', label: 'Dưới 500K', labelEn: 'Under 500K', min: 0, max: 500000 },
  { id: 'p2', label: 'Từ 500K - 1 triệu', labelEn: '500K - 1M', min: 500000, max: 1000000 },
  { id: 'p3', label: 'Từ 1 triệu - 2 triệu', labelEn: '1M - 2M', min: 1000000, max: 2000000 },
  { id: 'p4', label: 'Từ 2 triệu - 3 triệu', labelEn: '2M - 3M', min: 2000000, max: 3000000 },
  { id: 'p5', label: 'Từ 3 triệu - 5 triệu', labelEn: '3M - 5M', min: 3000000, max: 5000000 },
  { id: 'p6', label: 'Từ 5 triệu - 7 triệu', labelEn: '5M - 7M', min: 5000000, max: 7000000 },
  { id: 'p7', label: 'Từ 7 triệu - 10 triệu', labelEn: '7M - 10M', min: 7000000, max: 10000000 },
  { id: 'p8', label: 'Từ 10 triệu - 15 triệu', labelEn: '10M - 15M', min: 10000000, max: 15000000 },
  { id: 'p9', label: 'Từ 15 triệu - 20 triệu', labelEn: '15M - 20M', min: 15000000, max: 20000000 },
  { id: 'p10', label: 'Từ 20 triệu - 30 triệu', labelEn: '20M - 30M', min: 20000000, max: 30000000 },
  { id: 'p11', label: 'Trên 30 triệu', labelEn: 'Over 30M', min: 30000000, max: null },
];

export const QUICK_PRICE_CHIPS = [
  { id: 'q1', label: 'Dưới 500K', labelEn: 'Under 500K', min: 0, max: 500000 },
  { id: 'q2', label: '500K - 1 triệu', labelEn: '500K - 1M', min: 500000, max: 1000000 },
  { id: 'q3', label: '1 - 3 triệu', labelEn: '1M - 3M', min: 1000000, max: 3000000 },
  { id: 'q4', label: 'Trên 3 triệu', labelEn: 'Over 3M', min: 3000000, max: null },
];

export interface ShowroomCity {
  city: string;
  stores: { address: string; phone: string; tel: string }[];
}

export const SHOWROOMS: ShowroomCity[] = [
  {
    city: 'TP. HÀ NỘI',
    stores: [
      { address: 'Số 78 Vũ Phạm Hàm, Phường Yên Hoà', phone: '098 658 7836', tel: '0986587836' },
      { address: 'Số 43 Phan Chu Trinh, Phường Cửa Nam', phone: '098 757 7836', tel: '0987577836' },
      { address: 'Số 88 Đào Tấn, Phường Giảng Võ', phone: '096 849 7836', tel: '0968497836' },
      { address: 'Số 246 Hoàng Ngân, Phường Yên Hòa', phone: '090 308 2366', tel: '0903082366' },
    ],
  },
  {
    city: 'TP. HỒ CHÍ MINH',
    stores: [
      { address: 'Số 188 Nguyễn Văn Thủ, Phường Tân Định', phone: '091 673 3416', tel: '0916733416' },
      { address: 'Số 1 Đặng Hữu Phổ, Phường An Khánh', phone: '090 496 6009', tel: '0904966009' },
      { address: 'Số 58 Song Hành, Phường Bình Trưng', phone: '091 673 3415', tel: '0916733415' },
    ],
  },
  {
    city: 'TP. ĐÀ NẴNG',
    stores: [
      { address: 'Số 21 Hùng Vương, Phường Hải Châu', phone: '093 556 7172', tel: '0935567172' },
    ],
  },
  {
    city: 'TP. NHA TRANG',
    stores: [
      { address: 'Số 15 Hai Bà Trưng, Phường Nha Trang', phone: '093 508 9768', tel: '0935089768' },
    ],
  },
  {
    city: 'HỘI AN',
    stores: [
      { address: 'Số 166 Nguyễn Trường Tộ, Phường Hội An', phone: '096 488 7166', tel: '0964887166' },
    ],
  },
  {
    city: 'PHÚ QUỐC',
    stores: [
      { address: 'Số 217B đường 30/4, Dương Đông, Phú Quốc', phone: '086 5123 434', tel: '0865123434' },
    ],
  },
];

export const WHISKY_PRICE_TABLE = [
  { brand: 'GIN', price: 'Từ 940.000vnđ' },
  { brand: 'Glenallachie', price: 'Từ 1.150.000vnđ' },
  { brand: 'Kilkerran', price: 'Từ 2.200.000vnđ' },
  { brand: 'Cadenhead', price: 'Từ 1.650.000vnđ' },
  { brand: 'Scarabus', price: 'Từ 1.000.000vnđ' },
  { brand: 'Cognac', price: 'Từ 26.440.000vnđ' },
];

export const TRUST_STRIP = [
  {
    icon: ASSETS.icons.ship,
    title: 'Giao hàng tận nơi',
    titleEn: 'Nationwide Delivery',
    desc: 'Trên toàn quốc',
    descEn: 'Across Vietnam',
  },
  {
    icon: ASSETS.icons.sp2000,
    title: '2000+ Sản phẩm',
    titleEn: '2000+ Products',
    desc: 'Rượu vang, Whisky, Bia & Phụ kiện',
    descEn: 'Wine, Whisky, Beer & Accessories',
  },
  {
    icon: ASSETS.icons.brand,
    title: 'Thương hiệu đảm bảo',
    titleEn: 'Guaranteed Brands',
    desc: 'Nhập trực tiếp từ nhà sản xuất',
    descEn: 'Direct from producers',
  },
  {
    icon: ASSETS.icons.quality,
    title: 'Sản phẩm chất lượng',
    titleEn: 'Quality Storage',
    desc: 'Được bảo quản ở điều kiện tối ưu',
    descEn: 'Optimal cellar conditions',
  },
  {
    icon: ASSETS.icons.cskh,
    title: 'Tư vấn & CSKH',
    titleEn: 'Consultation & Care',
    desc: 'Hỗ trợ trực tuyến 24/24',
    descEn: '24/7 online support',
  },
];

export const HOME_SLIDES = [
  {
    id: 's1',
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/banner-an-gia.png',
    title: 'An Gia Sum Vầy - Quà Tết Doanh Nghiệp 2027',
    to: '/qua-tang-doanh-nghiep',
  },
  {
    id: 's2',
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261127-W-Banner-GA-19-1s.png',
    title: 'Bộ Sưu Tập GlenAllachie Single Malt Whisky',
    to: '/ruou-manh-cao-cap?producer=the-glenallachie-distillery',
  },
  {
    id: 's3',
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261127-W-Banner-Benromach-1-1.png',
    title: 'Bộ Sưu Tập Rượu Whisky Cao Cấp',
    to: '/ruou-manh-cao-cap',
  },
  {
    id: 's4',
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261015-W-Banner-Champagne-collection-1.png',
    title: 'Bộ Sưu Tập Champagne Danh Tiếng',
    to: '/ruou-manh-cao-cap',
  },
  {
    id: 's5',
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261015-W-Banner-GCC.png',
    title: 'Grand Cru Classé Collection',
    to: '/ruou-manh-cao-cap',
  },
];

export const HOME_PROMO_CARDS = [
  {
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261015-Banner-home-cot-2-1.jpg',
    title: 'Vang Tiệc Tri Ân - Tầm giá dưới 800K',
    to: '/ruou-manh-cao-cap?min_price=0&max_price=1000000',
  },
  {
    image: 'https://winecellar.vn/wp-content/uploads/2026/03/261015-Banner-home-cot-2-2.jpg',
    title: 'Vang Tặng Đối Tác - Tầm giá 500K - 2 triệu',
    to: '/ruou-manh-cao-cap?min_price=1000000&max_price=3000000',
  },
];

export const PRODUCER_LOGOS = [
  { name: 'Louis Latour', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Louis-latour-80.jpg' },
  { name: 'Domaine Faiveley', image: 'https://winecellar.vn/wp-content/uploads/2024/03/domaine-faiveley-logo.jpg' },
  { name: 'San Marzano', image: 'https://winecellar.vn/wp-content/uploads/2024/03/San-Marzano-80.jpg' },
  { name: 'Muga', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Muga-80.jpg' },
  { name: 'Robert Mondavi', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Robert-Mondavi-80.jpg' },
  { name: 'Torbreck', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Torbreck-80.jpg' },
  { name: 'Lapostolle', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Lapostolle-80.jpg' },
  { name: 'El Enemigo', image: 'https://winecellar.vn/wp-content/uploads/2024/03/El-Enemigo-80.jpg' },
  { name: 'Dr. Loosen', image: 'https://winecellar.vn/wp-content/uploads/2024/03/dr-loosen-logo.jpg' },
  { name: 'Frescobaldi', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Frescobaldi-80.jpg' },
  { name: 'Charles Heidsieck', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Charles-Heidsieck-80.jpg' },
  { name: 'Billecart-Salmon', image: 'https://winecellar.vn/wp-content/uploads/2024/03/Billecart-Salmon-80.jpg' },
];

export const KNOWLEDGE_ARTICLES = [
  {
    id: 'k1',
    title: 'Beaujolais Nouveau Là Gì? 6 Sự Thật Thú Vị Về Dòng Vang Tươi Nổi Tiếng Của Pháp',
    image: 'https://winecellar.vn/wp-content/uploads/2026/11/beaujolais-nouveau-la-gi-6-su-that-thu-vi-ve-dong-vang-tuoi-noi-tieng-cua-phap-711x400.jpg',
    excerpt: 'Khám phá lễ hội rượu vang tươi Beaujolais Nouveau vào thứ Năm tuần thứ 3 của tháng 11 hàng năm cùng phong cách trái cây sống động.',
    content: 'Beaujolais Nouveau là loại rượu vang đỏ được làm từ giống nho Gamay tại vùng Beaujolais, Pháp. Điểm đặc biệt nhất của dòng rượu này là phương pháp lên men carbonic maceration giúp giữ trọn hương vị trái cây tươi mọng như dâu tây, anh đào và chuối chín chỉ sau vài tuần thu hoạch.',
  },
  {
    id: 'k2',
    title: 'Phương Pháp Appassimento Là Gì? Bí Quyết Tạo Nên Những Chai Vang Ý Đậm Đà Bậc Nhất',
    image: 'https://winecellar.vn/wp-content/uploads/2026/09/phuong-phap-appassimento-la-gi-bi-quyet-tao-nen-nhung-chai-vang-y-dam-da-bac-nhat-711x400.jpg',
    excerpt: 'Kỹ thuật hong khô nho tự nhiên trứ danh của vùng Veneto giúp cô đọng đường, hương thơm và cấu trúc tannin mượt mà.',
    content: 'Appassimento là kỹ thuật làm khô nho trên giàn tre hoặc khay gỗ trong 60–120 ngày trước khi ép. Nho mất khoảng 30–40% lượng nước, nhờ vậy nước nho trở nên cô đặc, tạo ra những chai Amarone della Valpolicella nồng nàn hương quả mọng khô, socola đen và gia vị.',
  },
  {
    id: 'k3',
    title: 'Crémant De Bourgogne Là Gì? Giải Mã Dòng Vang Sủi “Anh Em” Của Champagne',
    image: 'https://winecellar.vn/wp-content/uploads/2026/09/cremant-de-bourgogne-la-gi-giai-ma-dong-vang-sui-anh-em-cua-champagne-711x400.jpg',
    excerpt: 'Được sản xuất theo phương pháp truyền thống (Méthode Traditionnelle) từ Chardonnay và Pinot Noir tại Burgundy với giá trị vượt trội.',
    content: 'Crémant de Bourgogne tuân thủ quy trình lên men lần hai trong chai giống hệt Champagne, mang đến bọt sủi mịn màng cùng hương táo xanh, hoa trắng và bánh mì nướng brioche tinh tế.',
  },
  {
    id: 'k4',
    title: 'Có Phải Vang Pháp Luôn Được Đánh Giá Là Cao Cấp Hơn?',
    image: 'https://winecellar.vn/wp-content/uploads/2026/07/co-phai-vang-phap-luon-duoc-danh-gia-la-cao-cap-hon-thumb-711x400.jpg',
    excerpt: 'Góc nhìn chuyên sâu về hệ thống phân hạng AOC/Grand Cru và sự trỗi dậy của các vùng rượu vang Tân Thế Giới.',
    content: 'Pháp sở hữu lịch sử hàng thế kỷ với các phân hạng danh giá như Grand Cru Classé tại Bordeaux hay Burgundy, nhưng chất lượng tuyệt hảo ngày nay còn hiện diện tại Ý, Mỹ, Chile và Scotland trong phân khúc Single Malt.',
  },
  {
    id: 'k5',
    title: 'Loại Vang Đỏ Nào Phù Hợp Để Doanh Nghiệp Tiếp Khách?',
    image: 'https://winecellar.vn/wp-content/uploads/2026/07/loai-vang-do-nao-phu-hop-de-doanh-nghiep-tiep-khach-711x400.jpg',
    excerpt: 'Gợi ý những dòng vang và whisky thanh lịch, dễ kết hợp món ăn trong các bữa tiệc ngoại giao và ký kết hợp tác.',
    content: 'Khi tiếp khách doanh nghiệp, nên ưu tiên các chai vang cân bằng giữa trái cây chín và gỗ sồi như Cabernet Sauvignon Napa Valley, Bordeaux Left Bank hoặc Single Malt Whisky 12–15 năm tuổi ủ thùng Sherry.',
  },
  {
    id: 'k6',
    title: 'Cách Chọn Rượu Vang & Whisky Tặng Khách VIP Sang Trọng Và Đẳng Cấp',
    image: 'https://winecellar.vn/wp-content/uploads/2026/06/cach-chon-ruou-vang-tang-khach-vip-sang-trong-va-dang-cap-thumb-711x400.jpg',
    excerpt: 'Bí quyết chọn hộp quà sơn mài, phiên bản giới hạn Cask Strength và thương hiệu lâu đời để ghi dấu ấn với đối tác.',
    content: 'Một món quà xứng tầm khách VIP cần hội tụ cả giá trị thương hiệu, câu chuyện niên vụ/thùng ủ (Cask Number) và hình thức hộp quà sang trọng.',
  },
];

export function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + ' ₫';
}
