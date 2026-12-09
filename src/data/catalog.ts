import type {
  CeramicCategory,
  CeramicProduct,
  CollectorReview,
  JournalArticle,
  KilnChapter,
} from '../types/store';

export const CERAMIC_CATEGORIES: Array<{
  id: CeramicCategory;
  label: string;
  subtitle: string;
}> = [
  { id: 'all', label: 'Tất cả tuyển tập', subtitle: '06 tác phẩm tinh tuyển' },
  { id: 'men-lam', label: 'Ấm Chén Men Lam', subtitle: 'Vẽ tay bút lông dưới men' },
  { id: 'men-ran', label: 'Trà Cụ Men Rạn', subtitle: 'Rạn cổ bọc đồng chạm khắc' },
  { id: 'tu-sa', label: 'Ấm Tử Sa Thủ Công', subtitle: 'Đất phù sa nung mộc 1.260°C' },
  { id: 'doc-binh', label: 'Độc Bình & Hương Đạo', subtitle: 'Men ngọc Celadon & trang trí trà thất' },
];

export const CERAMIC_PRODUCTS: CeramicProduct[] = [
  {
    id: 'tl-menlam-ho-sen',
    code: 'TL-001',
    name: 'Bộ Trà Men Lam Liên Hoa Cổ Điển',
    category: 'men-lam',
    categoryLabel: 'Ấm Chén Men Lam',
    shortDesc:
      'Ấm dáng tròn cân đối vẽ tay họa tiết liên hoa bằng mực cô-ban truyền thống dưới lớp men trong thấu quang.',
    artisanNote:
      'Nghệ nhân vẽ tay từng cánh sen trong 4 giờ trước khi phủ men tro trấu và nung khử 1.280°C.',
    glazeFamily: 'Men Lam Cổ Vẽ Tay',
    firingTemp: '1.280°C',
    origin: 'Làng cổ Bát Tràng, Gia Lâm',
    basePrice: 2_850_000,
    discountPercent: 10,
    rating: 4.9,
    reviewCount: 64,
    featured: true,
    image: './src/assets/images/ceramic_men_lam_set_1796857211196.jpg',
    imageAlt: 'Bộ ấm chén gốm sứ Bát Tràng men lam vẽ tay hoa sen xanh cô-ban',
    capacities: [
      { id: 'cap-180', label: '180ml · Độc ẩm', detail: '1 ấm 180ml + 4 chén + 1 tống', priceMultiplier: 0.9 },
      { id: 'cap-260', label: '260ml · Đối ẩm', detail: '1 ấm 260ml + 6 chén + 1 tống + lọc', priceMultiplier: 1.0 },
      { id: 'cap-380', label: '380ml · Quần ẩm', detail: '1 ấm 380ml + 8 chén + 1 tống + hộp trà', priceMultiplier: 1.28 },
    ],
    glazes: [
      { id: 'glaze-lam-co', name: 'Men Lam Cổ Sứ Trắng', swatchHex: '#1D3A6D', firingTemp: '1.280°C', surcharge: 0 },
      { id: 'glaze-lam-ngoc', name: 'Men Lam Ánh Ngọc', swatchHex: '#2F6B5E', firingTemp: '1.290°C', surcharge: 350_000 },
      { id: 'glaze-lam-vang', name: 'Men Lam Kẻ Chỉ Vàng 24K', swatchHex: '#9C7B3E', firingTemp: '1.280°C', surcharge: 750_000 },
    ],
    includedItems: [
      '01 Ấm trà vẽ tay có triện đỏ đáy ấm',
      '06 Chén quân lòng men trắng tôn sắc nước trà',
      '01 Chuyên trà (tống) & đĩa kê đồng bộ',
      'Hộp gỗ thông lót lụa kèm chứng thư nghệ nhân',
    ],
  },
  {
    id: 'tl-menran-co-dien',
    code: 'TL-002',
    name: 'Bộ Trà Men Rạn Cổ Bọc Đồng Thủ Công',
    category: 'men-ran',
    categoryLabel: 'Trà Cụ Men Rạn',
    shortDesc:
      'Sắc men rạn ngà cổ thấm trà tự nhiên theo năm tháng, viền miệng ấm và quai ấm bọc đồng vàng gò tay tinh xảo.',
    artisanNote:
      'Mạng lưới vết rạn tự nhiên hình thành từ độ co giãn khác biệt giữa xương đất và lớp men tro cổ.',
    glazeFamily: 'Men Rạn Cổ Bọc Đồng',
    firingTemp: '1.250°C',
    origin: 'Xưởng Tĩnh Lạc, Bát Tràng',
    basePrice: 3_650_000,
    discountPercent: 8,
    rating: 5.0,
    reviewCount: 49,
    featured: true,
    image: './src/assets/images/ceramic_men_ran_set_1796857211085.jpg',
    imageAlt: 'Bộ ấm chén men rạn cổ Bát Tràng bọc đồng tinh xảo trên khay đá đen',
    capacities: [
      { id: 'cap-200', label: '200ml · Tinh gọn', detail: '1 ấm 200ml + 6 chén men rạn', priceMultiplier: 0.92 },
      { id: 'cap-280', label: '280ml · Tiêu chuẩn', detail: '1 ấm 280ml + 6 chén + khay + hũ trà', priceMultiplier: 1.0 },
      { id: 'cap-400', label: '400ml · Đại tiệc trà', detail: '1 ấm 400ml + 8 chén + gạt tàn + ống tăm', priceMultiplier: 1.32 },
    ],
    glazes: [
      { id: 'glaze-ran-nga', name: 'Men Rạn Ngà Bọc Đồng', swatchHex: '#C7B89B', firingTemp: '1.250°C', surcharge: 0 },
      { id: 'glaze-ran-cham', name: 'Men Rạn Đắp Nổi Hoa Mai', swatchHex: '#8E8473', firingTemp: '1.260°C', surcharge: 480_000 },
      { id: 'glaze-ran-dong-gia', name: 'Men Rạn Bọc Đồng Giả Cổ', swatchHex: '#6F5841', firingTemp: '1.250°C', surcharge: 620_000 },
    ],
    includedItems: [
      '01 Ấm men rạn bọc đồng miệng & núm nắp',
      '06 Chén trà kèm 06 đĩa lót rạn cổ',
      '01 Hũ đựng trà nắp kín giữ hương',
      'Khăn dưỡng ấm bằng vải gai tự nhiên',
    ],
  },
  {
    id: 'tl-tusa-tay-thi',
    code: 'TL-003',
    name: 'Ấm Tử Sa Dáng Tây Thi Đất Sông Hồng',
    category: 'tu-sa',
    categoryLabel: 'Ấm Tử Sa Thủ Công',
    shortDesc:
      'Ấm đất phù sa giàu khoáng sắt nung mộc không tráng men, lọc cầu 14 lỗ thủ công cho dòng nước chảy tròn mượt không đứt quãng.',
    artisanNote:
      'Càng pha trà Shan Tuyết hay Ô Long lâu năm, bề mặt ấm càng lên nước bóng mờ sâu trầm như ngọc cổ.',
    glazeFamily: 'Đất Tử Sa Nung Mộc',
    firingTemp: '1.260°C',
    origin: 'Lò củi truyền thống Bát Tràng',
    basePrice: 2_150_000,
    rating: 4.9,
    reviewCount: 82,
    featured: true,
    image: './src/assets/images/ceramic_tusa_teapot_1796857214002.jpg',
    imageAlt: 'Ấm trà tử sa dáng Tây Thi gốm mộc Bát Tràng cùng hai chén trà và lá trà Shan Tuyết',
    capacities: [
      { id: 'cap-150', label: '150ml · Độc ẩm', detail: '1 ấm 150ml + 2 chén mộc lòng men', priceMultiplier: 0.88 },
      { id: 'cap-220', label: '220ml · Đối ẩm', detail: '1 ấm 220ml + 4 chén + 1 tống', priceMultiplier: 1.0 },
      { id: 'cap-300', label: '300ml · Gia đình', detail: '1 ấm 300ml + 6 chén + khay tre', priceMultiplier: 1.25 },
    ],
    glazes: [
      { id: 'glaze-tusa-nau', name: 'Đất Nâu Phù Sa Mộc', swatchHex: '#6E4B3A', firingTemp: '1.260°C', surcharge: 0 },
      { id: 'glaze-tusa-do', name: 'Chu Nê Đỏ Khoáng Sắt', swatchHex: '#8E3E2E', firingTemp: '1.270°C', surcharge: 320_000 },
      { id: 'glaze-tusa-hac', name: 'Hắc Kim Nung Khử', swatchHex: '#2C2F33', firingTemp: '1.285°C', surcharge: 450_000 },
    ],
    includedItems: [
      '01 Ấm tử sa dáng Tây Thi nắp khít khí',
      '02 – 06 Chén trà lòng tráng men ngọc dễ soi nước',
      'Dây buộc nắp ấm thủ công bằng sợi gai',
      'Hộp gấm đóng triện xưởng Tĩnh Lạc',
    ],
  },
  {
    id: 'tl-celadon-lien-hoa',
    code: 'TL-004',
    name: 'Độc Bình Men Ngọc Celadon Khắc Sen Chìm',
    category: 'doc-binh',
    categoryLabel: 'Độc Bình & Hương Đạo',
    shortDesc:
      'Bình hoa cắm trà thất dáng cổ thanh thoát, khắc chìm cánh sen thủ công dưới lớp men ngọc Celadon xanh trầm tĩnh tại.',
    artisanNote:
      'Men ngọc Celadon được phối từ tro vỏ trấu và khoáng sắt tự nhiên, tạo chiều sâu trong veo như ngọc bích thời Lý – Trần.',
    glazeFamily: 'Men Ngọc Celadon Lý – Trần',
    firingTemp: '1.300°C',
    origin: 'Xưởng nghệ nhân Tĩnh Lạc',
    basePrice: 3_200_000,
    discountPercent: 12,
    rating: 4.8,
    reviewCount: 31,
    featured: true,
    image: './src/assets/images/ceramic_celadon_vase_1796857212279.jpg',
    imageAlt: 'Độc bình gốm men ngọc Celadon Bát Tràng khắc họa tiết sen chìm cắm cành khô',
    capacities: [
      { id: 'size-28', label: 'Cao 28cm · Bàn trà', detail: 'Đường kính bụng 14cm, vừa bàn trà 1m2', priceMultiplier: 0.85 },
      { id: 'size-38', label: 'Cao 38cm · Tiêu chuẩn', detail: 'Đường kính bụng 18cm, điểm nhấn kệ trà', priceMultiplier: 1.0 },
      { id: 'size-52', label: 'Cao 52cm · Độc bản phòng khách', detail: 'Đường kính bụng 24cm, kèm đôn gỗ mun', priceMultiplier: 1.48 },
    ],
    glazes: [
      { id: 'glaze-ngoc-tram', name: 'Men Ngọc Lục Bảo Trầm', swatchHex: '#356E61', firingTemp: '1.300°C', surcharge: 0 },
      { id: 'glaze-ngoc-suong', name: 'Men Ngọc Sương Mai', swatchHex: '#7DA098', firingTemp: '1.290°C', surcharge: 280_000 },
      { id: 'glaze-ngoc-ran', name: 'Men Ngọc Rạn Thủy Tinh', swatchHex: '#486E6A', firingTemp: '1.300°C', surcharge: 520_000 },
    ],
    includedItems: [
      '01 Độc bình khắc tay không trùng lặp 100%',
      'Đế kê gỗ tần bì màu khói chống xước mặt bàn',
      'Phiếu bảo hành men vĩnh viễn không phai màu',
    ],
  },
  {
    id: 'tl-menlam-truc-lam',
    code: 'TL-005',
    name: 'Bộ Trà Đạo Tĩnh Lạc 9 Món Phối Men Lam & Ngọc',
    category: 'men-lam',
    categoryLabel: 'Ấm Chén Men Lam',
    shortDesc:
      'Tuyển tập nghi lễ thưởng trà đầy đủ cho trà thất: ấm men lam cổ, chén men ngọc Celadon đồng điệu cùng khay gỗ tần bì sáng.',
    artisanNote:
      'Sự giao hòa giữa sắc xanh cô-ban phương Bắc và sắc ngọc trầm thanh nhã, lý tưởng cho tiếp khách ngoại giao và quà biếu cao cấp.',
    glazeFamily: 'Phối Men Lam & Men Ngọc',
    firingTemp: '1.280°C',
    origin: 'Làng cổ Bát Tràng, Gia Lâm',
    basePrice: 4_450_000,
    discountPercent: 10,
    rating: 5.0,
    reviewCount: 41,
    featured: false,
    image: './src/assets/images/battrang_hero_tea_ceremony_1796857211059.jpg',
    imageAlt: 'Bộ trà đạo 9 món Tĩnh Lạc phối ấm men lam và chén men ngọc trên bàn gỗ sáng',
    capacities: [
      { id: 'set-6', label: 'Bộ 6 món · Tiếp khách', detail: '1 ấm 240ml + 4 chén + 1 tống', priceMultiplier: 0.86 },
      { id: 'set-9', label: 'Bộ 9 món · Trà thất chuẩn', detail: '1 ấm 280ml + 6 chén + 1 tống + 1 khay gỗ', priceMultiplier: 1.0 },
      { id: 'set-12', label: 'Bộ 12 món · Quà tặng VIP', detail: 'Đầy đủ ấm chén + hũ trà + lư trầm + hộp gỗ khắc tên', priceMultiplier: 1.35 },
    ],
    glazes: [
      { id: 'glaze-phoi-lam', name: 'Ấm Lam Cổ · Chén Ngọc', swatchHex: '#182B49', firingTemp: '1.280°C', surcharge: 0 },
      { id: 'glaze-dong-bo-lam', name: 'Đồng Bộ Men Lam Toàn Bộ', swatchHex: '#234270', firingTemp: '1.280°C', surcharge: 250_000 },
      { id: 'glaze-khac-trien', name: 'Khắc Triện Cá Nhân Đáy Ấm', swatchHex: '#A63429', firingTemp: '1.280°C', surcharge: 650_000 },
    ],
    includedItems: [
      '01 Ấm men lam vẽ thủ công & 06 chén men ngọc',
      '01 Chuyên trà lọc bã sứ nguyên khối',
      '01 Bộ dụng cụ trà (kẹp, xúc, thông vòi gỗ mun)',
      'Hộp quà gỗ thủ công kèm thiệp thư pháp',
    ],
  },
  {
    id: 'tl-menran-thuong-tra',
    code: 'TL-006',
    name: 'Ấm Chế Tác Độc Bản Bàn Xoay Nghệ Nhân',
    category: 'men-ran',
    categoryLabel: 'Trà Cụ Men Rạn',
    shortDesc:
      'Tác phẩm vuốt tay hoàn toàn trên bàn xoay thủ công, không dùng khuôn đúc, mỗi chiếc mang vân tay và dấu triện riêng của nghệ nhân.',
    artisanNote:
      'Mỗi tháng xưởng chỉ hoàn thiện đúng 15 bộ độc bản, có thể khắc tên gia chủ hoặc doanh nghiệp theo yêu cầu.',
    glazeFamily: 'Men Hỏa Biến & Rạn Thủ Công',
    firingTemp: '1.290°C',
    origin: 'Lò nghệ nhân Tĩnh Lạc, Gia Lâm',
    basePrice: 5_200_000,
    rating: 5.0,
    reviewCount: 27,
    featured: false,
    image: './src/assets/images/battrang_artisan_wheel_1796857213544.jpg',
    imageAlt: 'Nghệ nhân Bát Tràng vuốt tay ấm trà gốm sứ độc bản trên bàn xoay thủ công',
    capacities: [
      { id: 'bespoke-220', label: '220ml · Sưu tầm cá nhân', detail: '1 ấm độc bản + 4 chén vuốt tay', priceMultiplier: 0.9 },
      { id: 'bespoke-300', label: '300ml · Bộ sưu tập chuẩn', detail: '1 ấm độc bản + 6 chén + 1 tống + hộp gỗ sơn mài', priceMultiplier: 1.0 },
      { id: 'bespoke-gift', label: 'Set Quà Ngoại Giao', detail: 'Ấm chén độc bản + hũ trà Shan Tuyết 200g + khắc triện', priceMultiplier: 1.38 },
    ],
    glazes: [
      { id: 'glaze-hoa-bien', name: 'Men Hỏa Biến Lam Xám', swatchHex: '#354A63', firingTemp: '1.290°C', surcharge: 0 },
      { id: 'glaze-ran-co-trien', name: 'Men Rạn Cổ Kèm Triện Đỏ', swatchHex: '#9C8E7A', firingTemp: '1.260°C', surcharge: 400_000 },
      { id: 'glaze-celadon-vang', name: 'Men Ngọc Hỏa Biến Cao Lửa', swatchHex: '#2F6B5E', firingTemp: '1.300°C', surcharge: 550_000 },
    ],
    includedItems: [
      '01 Bộ ấm chén vuốt tay bàn xoay có đánh số thứ tự',
      'Ảnh tư liệu quá trình nghệ nhân chế tác bộ trà',
      'Hộp gỗ sơn mài lót nhung cao cấp',
      'Chứng nhận độc bản có chữ ký & triện đỏ',
    ],
  },
];

export const KILN_CHAPTERS: KilnChapter[] = [
  {
    number: '01',
    title: 'Tuyển Đất Sông Hồng',
    subtitle: 'Lọc lắng & ủ đất 90 ngày',
    description:
      'Đất sét trắng Đông Triều phối trộn phù sa sông Hồng giàu khoáng, lọc lắng qua 4 bể cạn và ủ ẩm tự nhiên để đạt độ dẻo mịn hoàn hảo.',
  },
  {
    number: '02',
    title: 'Chuốt Tay Bàn Xoay',
    subtitle: 'Tạo dáng thành mỏng cân bằng',
    description:
      'Nghệ nhân trên 20 năm tuổi nghề vuốt tay từng thân ấm, căn chỉnh vòi ấm ngắn gọn và nắp khít khí để dòng trà ngắt dứt khoát không rỏ giọt.',
  },
  {
    number: '03',
    title: 'Vẽ Lam & Tráng Men Tro',
    subtitle: 'Bút lông tơ vẽ dưới men',
    description:
      'Họa tiết liên hoa, trúc lâm được chấm phá bằng mực cô-ban tự nhiên trước khi nhúng lớp men tro trấu gia truyền không chì, an toàn tuyệt đối.',
  },
  {
    number: '04',
    title: 'Hỏa Biến 1.280°C',
    subtitle: '36 giờ nung khử & hạ nhiệt chậm',
    description:
      'Nung ở nhiệt độ cao giúp xương sứ kết khối đanh chắc, gõ vang thanh như chuông đồng, bề mặt men trong sâu và lưu giữ sắc xanh vĩnh cửu.',
  },
];

export const COLLECTOR_REVIEWS: CollectorReview[] = [
  {
    id: 'rev-1',
    collectorName: 'Trà nhân Nguyễn Minh Khang',
    role: 'Chủ trà thất Yên Tự',
    location: 'Quận Tây Hồ, Hà Nội',
    quote:
      'Điều tôi khó tính nhất ở ấm Việt là vòi rót và độ khít nắp. Bộ Liên Hoa Men Lam của Tĩnh Lạc rót tròn dòng, ngắt nước rất gọn, lòng chén trắng xanh tôn màu nước trà Tân Cương đẹp hiếm thấy.',
    productId: 'tl-menlam-ho-sen',
    productName: 'Bộ Trà Men Lam Liên Hoa Cổ Điển',
    rating: 5,
  },
  {
    id: 'rev-2',
    collectorName: 'Chị Lê Thảo Vy',
    role: 'Giám đốc Đối ngoại · An Hòa Holdings',
    location: 'Quận 3, TP.HCM',
    quote:
      'Công ty đặt 80 bộ trà men rạn bọc đồng khắc triện riêng tặng đối tác dịp cuối năm. Xưởng giao đúng hẹn từng hộp gỗ lót lụa, khách hàng Nhật và Việt đều ấn tượng với độ tinh xảo.',
    productId: 'tl-menran-co-dien',
    productName: 'Bộ Trà Men Rạn Cổ Bọc Đồng Thủ Công',
    rating: 5,
  },
  {
    id: 'rev-3',
    collectorName: 'Kiến trúc sư Phạm Quốc Đạt',
    role: 'Nhà sáng lập Studio Đạt & Cộng Sự',
    location: 'Đà Nẵng',
    quote:
      'Tôi thường chọn độc bình men ngọc Celadon và ấm Tử Sa của Tĩnh Lạc để hoàn thiện phòng trà cho các căn biệt thự nghỉ dưỡng. Tông men trầm, không phô trương, đặt vào không gian gỗ đá rất ăn nhập.',
    productId: 'tl-celadon-lien-hoa',
    productName: 'Độc Bình Men Ngọc Celadon Khắc Sen Chìm',
    rating: 5,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-phan-biet-men-lam',
    tag: 'Kiến thức gốm cổ',
    title: 'Cách nhận biết gốm Men Lam vẽ tay dưới men và hàng in decal công nghiệp',
    excerpt:
      'Chỉ cần quan sát độ chuyển đậm nhạt của nét bút lông cô-ban và độ trong của lớp men phủ, người chơi trà có thể phân biệt ngay một tác phẩm thủ công Bát Tràng.',
    readMinutes: 5,
    publishedDate: '12 Tháng 11, 2026',
    image: './src/assets/images/ceramic_men_lam_set_1796857211196.jpg',
    imageAlt: 'Chi tiết nét vẽ tay mực cô-ban xanh lam dưới lớp men trong trên ấm trà Bát Tràng',
    paragraphs: [
      'Men lam (còn gọi là gốm hoa lam) xuất hiện tại Bát Tràng từ thế kỷ XIV và luôn là dòng men biểu tượng của gốm sứ Việt Nam. Giá trị cốt lõi của gốm men lam nằm ở kỹ thuật vẽ trực tiếp lên cốt gốm mộc trước khi phủ men và đưa vào lò nung ở 1.280°C.',
      'Khi nhìn kỹ một chiếc ấm vẽ tay thật, bạn sẽ thấy nét bút lông có chỗ đậm sâu, chỗ loang nhẹ tựa tranh thủy mặc. Trên cùng một bộ 6 chén, từng cánh sen hay lá trúc sẽ có nhịp điệu hơi khác nhau — đó chính là hơi thở sống động mà máy in decal không thể sao chép.',
      'Ngược lại, hàng dán decal công nghiệp thường có đường viền đều tăm tắp, sắc xanh phẳng lì và hơi nổi gờ nhẹ khi miết đầu ngón tay trên bề mặt men vì được hấp ở nhiệt độ thấp sau khi đã tráng men.',
      'Hơn hết, gốm vẽ tay dưới men được bảo vệ hoàn toàn bởi lớp thủy tinh hóa ở nhiệt độ cao, hoàn toàn không thôi nhiễm kim loại nặng khi pha trà sôi mỗi ngày, bền màu hàng trăm năm.',
    ],
  },
  {
    id: 'art-duong-am-tu-sa',
    tag: 'Nghệ thuật thưởng trà',
    title: 'Bốn nguyên tắc dưỡng ấm Tử Sa Bát Tràng để ấm lên nước bóng ngọc tự nhiên',
    excerpt:
      'Một chiếc ấm đất mộc chỉ thực sự “thức tỉnh” sau vài tháng bầu bạn cùng người uống trà. Dưới đây là cách khai ấm và dưỡng ấm đúng chuẩn trà thất.',
    readMinutes: 4,
    publishedDate: '04 Tháng 11, 2026',
    image: './src/assets/images/ceramic_tusa_teapot_1796857214002.jpg',
    imageAlt: 'Ấm Tử Sa đất mộc Bát Tràng bên cạnh trà Shan Tuyết cổ thụ',
    paragraphs: [
      'Khác với sứ tráng men có thể pha linh hoạt nhiều loại trà, ấm Tử Sa nung mộc sở hữu hệ thống lỗ khí vi mô có khả năng hấp thụ tinh dầu trà. Vì vậy, nguyên tắc đầu tiên và quan trọng nhất là “nhất ấm nhất trà” — mỗi chiếc ấm chỉ nên dành riêng cho một dòng trà như Shan Tuyết hoặc Ô Long.',
      'Trước lần pha đầu tiên, hãy rửa sạch ấm bằng nước ấm, sau đó đun nhỏ lửa cùng một nhúm trà loại bạn định dùng trong khoảng 15 phút rồi để nguội tự nhiên. Bước khai ấm này giúp làm sạch bụi lò và mở hương đất.',
      'Trong quá trình thưởng trà, bạn có thể dùng nước tráng trà dội nhẹ lên thân ấm rồi lau bằng khăn vải gai sạch. Tuyệt đối không dùng xà phòng hay chất tẩy rửa công nghiệp để vệ sinh ấm Tử Sa.',
      'Sau khi uống xong, hãy đổ hết bã trà, tráng lại bằng nước sôi và mở hé nắp ấm ở nơi thoáng gió. Chỉ sau 2 đến 3 tháng, thân ấm sẽ hiện lên lớp ánh bóng trầm ấm gọi là “lên nước”, càng dùng lâu trà càng ngọt hậu.',
    ],
  },
  {
    id: 'art-qua-tang-doanh-nghiep',
    tag: 'Quà tặng văn hóa',
    title: 'Vì sao bộ trà gốm thủ công khắc triện trở thành quà tặng ngoại giao hàng đầu',
    excerpt:
      'Vượt lên giá trị vật chất thông thường, một bộ trà cụ Bát Tràng đặt riêng mang theo câu chuyện bản sắc Việt và hiện diện bền bỉ trên bàn tiếp khách của đối tác.',
    readMinutes: 3,
    publishedDate: '26 Tháng 10, 2026',
    image: './src/assets/images/ceramic_men_ran_set_1796857211085.jpg',
    imageAlt: 'Bộ ấm chén men rạn bọc đồng làm quà tặng doanh nghiệp cao cấp',
    paragraphs: [
      'Trong văn hóa giao thương Á Đông, chén trà là khởi đầu của mọi cuộc trò chuyện tin cậy. Khi tặng một bộ trà gốm sứ Bát Tràng chế tác thủ công, doanh nghiệp đang gửi gắm lời chúc tĩnh tại, gắn kết và thịnh vượng lâu dài.',
      'Thay vì in logo quá lớn gây cảm giác quảng cáo, xu hướng quà tặng tinh tế hiện nay là khắc triện nhỏ thanh lịch dưới đáy ấm hoặc trên nắp hộp gỗ thông lót lụa. Nhờ vậy, người nhận sẽ thực sự trưng bày và sử dụng bộ trà mỗi ngày.',
      'Tại xưởng Tĩnh Lạc, mỗi đơn hàng quà tặng từ 20 bộ trở lên đều được nghệ nhân làm mẫu thực tế trong 7 ngày để doanh nghiệp duyệt sắc men, kiểu hộp và thiệp thư pháp trước khi vào lò sản xuất hàng loạt.',
    ],
  },
];
