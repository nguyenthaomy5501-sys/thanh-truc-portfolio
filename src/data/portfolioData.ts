export interface GalleryImage {
  src: string;
  title: string;
  subtitle?: string;
  categoryBadge?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  organization: string;
  role: string;
  badge: string;
  highlights: string[];
  chapterAnchor?: string;
}

export interface SkillItem {
  name: string;
  percent: number;
}

export interface LyricLine {
  time: number;
  text: string;
  isSection?: boolean;
}

export const PROFILE = {
  fullName: 'Nguyễn Thị Thanh Trúc',
  shortName: 'Thanh Trúc',
  signature: 'Design & Story by Thanh Trúc',
  birthYear: '2004',
  location: 'Xã Hiệp Phước, TP. Hồ Chí Minh',
  cityShort: 'TP. Hồ Chí Minh',
  phone: '0979 638 614',
  phoneRaw: '0979638614',
  zaloUrl: 'https://zalo.me/0979638614',
  facebookUrl: 'https://www.facebook.com/thanh.truc.784593',
  email: 'ntthanhtruc.work@gmail.com',
  heroRoles: [
    'Media Content',
    'Visual Design',
    'AI Storytelling',
    'Training Host',
    'Music Composer',
  ],
  bio: 'Với kinh nghiệm thực chiến trong việc biên tập nội dung đa nền tảng, quay dựng – chỉnh sửa hình ảnh/video và trực tiếp vận hành các trang mạng xã hội, cùng tư duy ứng dụng thành thạo công cụ AI để tối ưu hóa quy trình sáng tạo, tôi tìm kiếm cơ hội công tác remote/freelance ở mảng media, biên tập hoặc quản trị nội dung số. Tại đây, tôi mong muốn phát huy khả năng tổ chức công việc độc lập, tư duy thẩm mỹ và tinh thần cầu tiến để tạo ra những sản phẩm truyền thông chỉn chu, truyền tải thông điệp rõ ràng và gia tăng hiệu quả tương tác cho dự án.',
  portraits: {
    executive: '/assets/profile/portrait-blazer.webp',
    creator: '/assets/profile/portrait-camera.webp',
  },
  education: [
    {
      period: '2022 – 2027',
      title: 'Quản lý Hoạt động bay — Học viện Hàng không Việt Nam',
      detail: 'GPA 3.52 / 4.0 • Xếp loại Giỏi',
      tag: 'GPA 3.52/4.0',
    },
    {
      period: '12/2023',
      title: 'Chứng chỉ Tiếng Anh Quốc tế TOEIC',
      detail: 'Điểm số 715 / 990',
      tag: 'TOEIC 715',
    },
    {
      period: '2010 – 2022',
      title: 'Học sinh giỏi 12 năm liền',
      detail: 'Thủ khoa Kỳ thi Tuyển sinh vào lớp 10\n(Cụm Nhà Bè – Quận 7, TP.HCM)',
      tag: 'Thủ khoa Lớp 10',
    },
  ],
  skills: [
    { name: 'Biên tập nội dung đa nền tảng', percent: 90 },
    { name: 'Thiết kế ấn phẩm & Slide trình chiếu', percent: 90 },
    { name: 'Giao tiếp, Host & Truyền đạt thông tin', percent: 90 },
    { name: 'Tin học văn phòng & Tư duy tài liệu', percent: 90 },
    { name: 'Quay dựng & Chỉnh sửa video', percent: 85 },
    { name: 'Quản trị Fanpage & Tối ưu nội dung số', percent: 85 },
    { name: 'Ứng dụng công cụ AI & AI Coding mô phỏng', percent: 85 },
  ] as SkillItem[],
  tools: [
    { code: 'Ai+', label: 'Generative AI', desc: 'Image, Video & Story' },
    { code: 'Canva', label: 'Canva Pro', desc: 'Publication & Visual Kit' },
    { code: 'Ppt', label: 'PowerPoint', desc: 'Keynote & Slide Deck' },
    { code: 'Video', label: 'Video Editing', desc: 'Shooting & Post-prod' },
    { code: 'Meta', label: 'Fanpage Ops', desc: 'Reels & Conversion' },
    { code: 'Code', label: 'AI Coding', desc: 'Research Simulation UI' },
    { code: 'Music', label: 'Songwriting', desc: 'Melody & Lyrics' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ktt-media',
    period: '06/2026 – Nay',
    organization: 'Kíp Truyền Thông Media Team',
    role: 'Content Creator',
    badge: 'Multi-Field Media & Content',
    chapterAnchor: '#chapter-01',
    highlights: [
      'Tham gia sản xuất, quay dựng và chỉnh sửa video hướng dẫn sử dụng thiết bị y tế, đảm bảo tính trực quan và chuẩn xác về thông tin kỹ thuật.',
      'Thiết kế ấn phẩm truyền thông, hình ảnh quảng bá cho các dự án marketing thuộc lĩnh vực mỹ phẩm, thể thao và chăm sóc sức khỏe.',
      'Phối hợp cùng đội ngũ lên ý tưởng kịch bản, tối ưu nội dung thị giác nhằm gia tăng nhận diện và tương tác trên các kênh số.',
    ],
  },
  {
    id: 'novaquant',
    period: '03/2026 – 10/2026',
    organization: 'NovaQuant Studio',
    role: 'Biên tập viên Nội dung & Vận hành Fanpage',
    badge: 'Global Content & AI Visuals',
    chapterAnchor: '#chapter-02',
    highlights: [
      'Sáng tác và biên tập chuỗi truyện tiếng Anh đa dạng chủ đề, giữ văn phong cuốn hút, mạch lạc phù hợp thị hiếu độc giả quốc tế.',
      'Ứng dụng thành thạo các công cụ AI tạo hình ảnh và video minh họa đồng bộ xuyên suốt mạch truyện.',
      'Trực tiếp quản trị, lên lịch đăng tải và vận hành hệ thống fanpage Facebook, tối ưu nội dung điều hướng giúp tăng tỷ lệ chuyển đổi truy cập về website.',
    ],
  },
  {
    id: 'freelancer',
    period: '01/2026 – Nay',
    organization: 'Làm việc tự do (Remote)',
    role: 'Creative & AI Freelancer',
    badge: 'Design • AI Video • Simulation',
    chapterAnchor: '#chapter-03',
    highlights: [
      'Thiết kế đa dạng ấn phẩm truyền thông, marketing, tài liệu giáo dục và ấn phẩm học tập – nghiên cứu trên Canva, PowerPoint và các công cụ AI.',
      'Sản xuất video sáng tạo ứng dụng AI (AI Video Creator) phục vụ mục đích quảng bá, kể chuyện và xây dựng nội dung số.',
      'Triển khai AI Coding để xây dựng các mô hình, giao diện mô phỏng trực quan phục vụ các đề tài nghiên cứu khoa học.',
    ],
  },
  {
    id: 'strong-system',
    period: '11/2025 – 02/2026',
    organization: 'Strong-System Team',
    role: 'Training Host & Skills Instructor',
    badge: 'Personal Branding Training',
    chapterAnchor: '#chapter-05',
    highlights: [
      'Xây dựng, thiết kế, biên tập nội dung kiến thức và hoạt động ngoại khóa cho khóa học "Series 21 Ngày Xây dựng Thương hiệu Cá nhân".',
      'Đảm nhận vai trò Host truyền đạt kiến thức nền tảng cho người mới bắt đầu.',
      'Đồng hành giúp hơn 30 học viên xây kênh cá nhân thành công phù hợp với định hướng của Team.',
    ],
  },
  {
    id: 'tutor',
    period: '2022 – Nay',
    organization: 'Gia sư Cá nhân hóa (1-on-1)',
    role: 'Gia sư Toán – Văn – Anh (THCS) & Gia sư Guitar',
    badge: 'Academic & Acoustic Coaching',
    chapterAnchor: '#chapter-06',
    highlights: [
      'Gia sư 1-1 Toán – Văn – Anh lớp 6–9 (2024 – nay): phân tích lỗ hổng kiến thức, chia nhỏ bài giảng lấy lại gốc, tự biên soạn tài liệu ôn tập & mini-game bằng công cụ số.',
      'Gia sư Guitar đệm hát & nhạc lý cơ bản (2022 – nay): biên soạn giáo trình tinh gọn cá nhân hóa giúp học viên nhanh chóng làm chủ kỹ thuật và tự tin biểu diễn.',
    ],
  },
  {
    id: 'composer',
    period: '2019 – Nay',
    organization: 'Dự án Nghệ thuật & Cộng đồng',
    role: 'Music Composer (Sáng tác ca khúc chủ đề)',
    badge: 'Original Theme Songs',
    chapterAnchor: '#chapter-06',
    highlights: [
      'Sáng tác ca khúc chủ đề, viết lời và xây dựng giai điệu theo đặt hàng cho trường học, câu lạc bộ, Đoàn – Hội khoa và đội ngũ kinh doanh.',
      'Chuyển tải thông điệp và tinh thần tập thể thành sản phẩm âm nhạc giàu cảm xúc, phục vụ sự kiện truyền thông và video tổng kết.',
    ],
  },
];

export const CHAPTER_INDEX = [
  { num: '01', title: 'Media Content', subtitle: 'Kíp Truyền Thông • Sản xuất & Kịch bản', href: '#chapter-01' },
  { num: '02', title: 'Fanpage & AI Story', subtitle: 'NovaQuant • 1.3M+ Views', href: '#chapter-02' },
  { num: '03', title: 'AI Code Mô phỏng', subtitle: 'Mô phỏng Nghiên cứu Khoa học', href: '#chapter-03' },
  { num: '04', title: 'Visual & Ấn phẩm', subtitle: 'Brand • Catalog • Poster', href: '#chapter-04' },
  { num: '05', title: 'Training Host', subtitle: 'Series 21 Ngày Xây Kênh', href: '#chapter-05' },
  { num: '06', title: 'Giáo dục & Âm nhạc', subtitle: 'Gia sư & Sáng tác nhạc', href: '#chapter-06' },
];

export const KTT_SCRIPT_CAPTURES: GalleryImage[] = [
  {
    src: '/assets/media-team/script-capture-1.png',
    title: 'Minh họa Giao diện Brief Tổng quan & Bảng KPI Sản xuất',
    subtitle: 'Hệ thống hóa hạng mục bàn giao, định dạng đa nền tảng và chỉ số kiểm soát chất lượng trước ngày bấm máy',
  },
  {
    src: '/assets/media-team/script-capture-2.png',
    title: 'Minh họa Bảng Phân cảnh (Shot-list) & Kỹ thuật Góc máy',
    subtitle: 'Quy chuẩn chi tiết thời lượng, nhịp dựng, góc máy và bối cảnh giúp ekip phối hợp nhịp nhàng tại hiện trường',
  },
];

export const NOVAQUANT_GALLERY: GalleryImage[] = [
  {
    src: '/assets/novaquant/fanpage-1.webp',
    title: 'Hệ thống Reels AI Storytelling — Đỉnh 1.3M Views',
    subtitle: 'Chuỗi video minh họa truyện tiếng Anh ghi nhận lượt xem ấn tượng: 1.3M, 992K, 867K, 602K, 449K, 121K,...',
  },
  {
    src: '/assets/novaquant/fanpage-2.webp',
    title: 'Đồng bộ Tạo hình Nhân vật & Bối cảnh Kịch tính bằng AI',
    subtitle: 'Giữ vững tính nhất quán thị giác xuyên suốt mạch truyện dài kỳ hướng tới độc giả quốc tế',
  },
  {
    src: '/assets/novaquant/fanpage-3.webp',
    title: 'Đa dạng Tuyến Kịch bản Cảm xúc & Giữ chân Người xem',
    subtitle: 'Kết hợp biên tập cốt truyện tiếng Anh cuốn hút cùng lịch đăng tải tối ưu giờ vàng',
  },
  {
    src: '/assets/novaquant/fanpage-4.webp',
    title: 'Vận hành Fanpage "Highway Angel" (18K Followers)',
    subtitle: 'Xây dựng bộ nhận diện trang đồng bộ và tối ưu bài đăng điều hướng truy cập về website',
  },
  {
    src: '/assets/novaquant/fanpage-5.webp',
    title: 'Vận hành Fanpage "The Soldier\'s Quill" (8.6K Followers)',
    subtitle: 'Phát triển tệp độc giả trung thành yêu thích dòng truyện lịch sử – chiều sâu nội tâm',
  },
  {
    src: '/assets/novaquant/fanpage-6.webp',
    title: 'Vận hành Fanpage "The Plot Twist" (13K Followers)',
    subtitle: 'Tối ưu Visual Hook và tỷ lệ chuyển đổi nhấp đọc trọn bộ truyện trên hệ thống web',
  },
];

export const AI_SIM_GALLERY: GalleryImage[] = [
  {
    src: '/assets/ai-sim/tsn-sim-1.webp',
    categoryBadge: 'Mô phỏng 01 • Nhà ga Quốc tế TSN',
    title: 'Hệ thống Định tuyến Hành khách — Ga Đi Quốc tế Tân Sơn Nhất',
    subtitle: 'Giao diện mô phỏng trực quan lộ trình di chuyển đa tầng và ước tính thời gian làm thủ tục tại nhà ga',
  },
  {
    src: '/assets/ai-sim/tsn-sim-2.webp',
    categoryBadge: 'Mô phỏng 02 • Cảng HKQT Long Thành',
    title: 'Hệ thống Hỗ trợ Quyết định Lựa chọn RET — Bảng Ma trận Phương án',
    subtitle: 'Giao diện đánh giá phương án lối thoát nhanh (RET) và kiểm tra xung đột đường lăn theo thời gian thực',
  },
  {
    src: '/assets/ai-sim/tsn-sim-3.webp',
    categoryBadge: 'Mô phỏng 02 • Cảng HKQT Long Thành',
    title: 'Giao diện Khuyến nghị Điều hành RET theo Loạt Tàu bay Hạ cánh',
    subtitle: 'Trực quan hóa thông số thời gian chiếm đường cất hạ cánh (ROT) và tuyến lăn tối ưu vào sân đỗ',
  },
  {
    src: '/assets/ai-sim/tsn-sim-4.webp',
    categoryBadge: 'Mô phỏng 02 • Cảng HKQT Long Thành',
    title: 'Bảng Cấu hình Tham số Chuyến bay & Hàm Mục tiêu Nghiên cứu',
    subtitle: 'Thiết kế bộ điều khiển đầu vào trực quan giúp kiểm thử nhanh các kịch bản khai thác khác nhau',
  },
];

export const DESIGN_COLLECTIONS = {
  // 1 representative artwork per product category for the "Tiêu biểu" tab
  featuredRepresentatives: [
    {
      src: '/assets/design/brand-seesaw.webp',
      categoryBadge: 'Brand Guideline',
      title: 'Bộ Nhận diện Thương hiệu — SEESAW STUDIO',
      subtitle: 'Biểu tượng chiếc bập bênh cân bằng giữa tư duy logic vững vàng và tinh thần sáng tạo tự do',
    },
    {
      src: '/assets/design/mkt-orico-1.webp',
      categoryBadge: 'Key Visual Mỹ phẩm',
      title: 'Key Visual Chiến dịch Sale Off — VXebra Orico',
      subtitle: 'Ấn phẩm quảng bá dòng kem chống nắng kết hợp bố cục typography phân lớp sang trọng',
    },
    {
      src: '/assets/sports-posters/poster-1.webp',
      categoryBadge: 'Poster Giải Thể thao',
      title: 'Poster Vinh danh Top 3 Cự ly 45KM — Sống Khỏe × Strong System',
      subtitle: 'Đại diện chuỗi 6 poster truyền thông giải chạy cộng đồng Thử thách Bứt phá Giới hạn',
    },
    {
      src: '/assets/design/photobooth-poster.webp',
      categoryBadge: 'Photobooth Sự kiện',
      title: 'Bộ Khung & Poster Photobooth "Hào Khí Việt Nam" — Hanoism',
      subtitle: 'Kết hợp họa tiết rồng, kiến trúc cổ và sắc xanh truyền thống trang nhã',
    },
    {
      src: '/assets/design/membership-1.webp',
      categoryBadge: 'Membership Card',
      title: 'Thiết kế Thẻ Thành viên — Strong System (Original Edition)',
      subtitle: 'Ấn phẩm thẻ thành viên hai mặt hiện đại đồng bộ nhận diện hệ thống',
    },
  ] as GalleryImage[],

  brandingAndMkt: [
    {
      src: '/assets/design/brand-seesaw.webp',
      categoryBadge: 'Brand Guideline',
      title: 'Brand Guideline — SEESAW STUDIO',
      subtitle: 'Lấy cảm hứng từ chiếc bập bênh cân bằng giữa hai thái cực: Vững vàng, logic nhưng đầy tự do',
    },
    {
      src: '/assets/design/mkt-orico-1.webp',
      categoryBadge: 'Key Visual',
      title: 'Key Visual Sale Off — VXebra Orico Sunscreen',
      subtitle: 'Đại tiệc Skincare săn deal da khỏe • Bố cục chữ layer chiều sâu kết hợp sắc kem vàng',
    },
    {
      src: '/assets/design/mkt-orico-2.webp',
      categoryBadge: 'Promotional Poster',
      title: 'Promotional Poster — Deal Sốc Bung Tận Nóc',
      subtitle: 'Phân cấp thông tin rõ ràng giữa sản phẩm, trải nghiệm thực tế và hệ thống voucher ưu đãi',
    },
    {
      src: '/assets/design/mkt-orico-3.webp',
      categoryBadge: 'OOH Billboard',
      title: 'Subway OOH Billboard — VXebra Orico × Organic Cosmetic',
      subtitle: 'Mockup biển quảng cáo nhà ga hiện đại tạo điểm nhấn thị giác mạnh mẽ',
    },
  ] as GalleryImage[],

  photoboothAndCard: [
    {
      src: '/assets/design/photobooth-poster.webp',
      categoryBadge: 'Photobooth Key Visual',
      title: 'Poster & Bộ Khung Photobooth "Hào Khí Việt Nam" — Hanoism',
      subtitle: 'Kết hợp họa tiết rồng thời Nguyễn, cổng Ngọ Môn – Kỳ Đài và trúc Việt trên nền xanh cổ phục',
    },
    {
      src: '/assets/design/photobooth-frame-1.webp',
      categoryBadge: 'Photobooth Frame',
      title: 'Photobooth Frame Ngang — Hanoism',
      subtitle: 'Thiết kế khung chụp nhóm 5 ô tối ưu tỷ lệ in lấy liền tại studio',
    },
    {
      src: '/assets/design/photobooth-frame-2.webp',
      categoryBadge: 'Photobooth Strip',
      title: 'Photobooth Strip Dọc — Phiên bản Truyền thống',
      subtitle: 'Bố cục 3 khung dọc tôn vinh nét đẹp văn hóa Việt cho giới trẻ check-in',
    },
    {
      src: '/assets/design/photobooth-frame-3.webp',
      categoryBadge: 'Photobooth Strip',
      title: 'Photobooth Strip Dọc — Biến thể Tối giản',
      subtitle: 'Đa dạng lựa chọn khung hình cho chiến dịch sự kiện lễ hội',
    },
    {
      src: '/assets/design/membership-1.webp',
      categoryBadge: 'Membership Card',
      title: 'Membership Card — Strong System (Original Edition)',
      subtitle: 'Thiết kế thẻ thành viên Đồng Hành 2 mặt hiện đại với tông xanh dương năng lượng',
    },
    {
      src: '/assets/design/membership-2.webp',
      categoryBadge: 'Membership Card',
      title: 'Membership Card — Phiên bản Start-up Vinh danh',
      subtitle: 'Đồng bộ nhận diện thương hiệu nội bộ cho cộng đồng Strong System',
    },
  ] as GalleryImage[],

  sportsPosters: [
    { src: '/assets/sports-posters/poster-1.webp', categoryBadge: 'Sports Poster 01', title: 'Vinh danh Top 3 Cự ly 45KM — Giải chạy Sống Khỏe × Strong System', subtitle: 'Thử thách Bứt phá Giới hạn Season 1' },
    { src: '/assets/sports-posters/poster-2.webp', categoryBadge: 'Sports Poster 02', title: 'Vinh danh Quán quân Cự ly 45KM — Season 1', subtitle: 'Tôn vinh thành tích cá nhân xuất sắc trên đường đua' },
    { src: '/assets/sports-posters/poster-3.webp', categoryBadge: 'Sports Poster 03', title: 'Bảng vàng Thành tích Đường đua Bứt phá', subtitle: 'Thiết kế giàu năng lượng giữ nhiệt cho giải chạy cộng đồng' },
    { src: '/assets/sports-posters/poster-4.webp', categoryBadge: 'Sports Poster 04', title: 'Poster Tổng kết Chặng đua — Sống Khỏe × Strong System', subtitle: 'Đồng bộ hệ thống typography thể thao mạnh mẽ' },
    { src: '/assets/sports-posters/poster-5.webp', categoryBadge: 'Sports Poster 05', title: 'Ấn phẩm Truyền thông Cổ vũ Tinh thần Đồng đội', subtitle: 'Tối ưu hiển thị sắc nét trên nền tảng mạng xã hội' },
    { src: '/assets/sports-posters/poster-6.webp', categoryBadge: 'Sports Poster 06', title: 'Key Visual Khép lại Mùa giải Thử thách Bứt phá Giới hạn', subtitle: 'Hoàn thiện trọn bộ ấn phẩm truyền thông sự kiện thể thao' },
  ] as GalleryImage[],

  catalogPages: [
    { src: '/assets/catalog/01-cover.webp', title: 'Trang Bìa — Sports Drinks Catalog (Organic System)', subtitle: 'Hiệu ứng chữ phát sáng năng lượng thể thao kết hợp cụm sản phẩm chủ lực' },
    { src: '/assets/catalog/02-toc.webp', title: 'Mục lục Điều hướng Danh mục Sản phẩm', subtitle: 'Phân nhóm khoa học giúp khách hàng và đại lý tra cứu nhanh' },
    { src: '/assets/catalog/03-criteria-1.webp', title: 'Tiêu chí Chất lượng & Chuẩn mực Dinh dưỡng (Phần 1)', subtitle: 'Trình bày trực quan hóa các thông số khoa học thành hình ảnh dễ hiểu' },
    { src: '/assets/catalog/04-criteria-2.webp', title: 'Tiêu chí An toàn & Công nghệ Sản xuất (Phần 2)', subtitle: 'Giữ vững nhịp thị giác sạch, hiện đại và đáng tin cậy' },
    { src: '/assets/catalog/05-imc-1.webp', title: 'Giới thiệu Năng lực Nhà máy IMC', subtitle: 'Nền tảng sản xuất đạt chuẩn cho dòng sản phẩm chăm sóc sức khỏe' },
    { src: '/assets/catalog/06-topapro-1.webp', title: 'Dòng sản phẩm TOP A PRO — Trang Mở đầu', subtitle: 'Thực phẩm bổ sung protein & phục hồi thể lực chuyên sâu' },
    { src: '/assets/catalog/07-topapro-2.webp', title: 'TOP A PRO — Thành phần & Cơ chế Tác động', subtitle: 'Bố cục so sánh trực quan phục vụ đội ngũ tư vấn bán hàng' },
    { src: '/assets/catalog/08-vsportgel-1.webp', title: 'Dòng sản phẩm VSportGel — Năng lượng Tức thì', subtitle: 'Tông cam rực rỡ đặc trưng tiếp sức bền trên đường chạy' },
    { src: '/assets/catalog/09-vsportgel-2.webp', title: 'VSportGel — Hướng dẫn Sử dụng Trước & Trong Vận động', subtitle: 'Minh họa thời điểm nạp gel tối ưu cho vận động viên' },
    { src: '/assets/catalog/10-quantum-1.webp', title: 'Dòng sản phẩm Nước uống Hydrogen QUANTUM', subtitle: 'Sắc xanh tinh khiết nhấn mạnh công nghệ phân tử nước giàu Hydrogen' },
    { src: '/assets/catalog/11-pricing.webp', title: 'Bảng Giá Tổng hợp Hệ thống Sản phẩm', subtitle: 'Thiết kế bảng biểu rõ ràng, dễ tra cứu trên cả bản in và PDF điện tử' },
    { src: '/assets/catalog/12-back-cover.webp', title: 'Bìa Sau — Organic System', subtitle: 'Khép lại cuốn Catalog 29 trang đồng bộ và chuyên nghiệp' },
  ] as GalleryImage[],
};

export const TRAINING_GROUPS = [
  {
    id: 'slides',
    label: 'Mẫu Slide',
    countLabel: '02 Bộ Slide Đào tạo',
    description: 'Hệ thống slide bài giảng "Quay Phiêu – Chụp Cuốn" và "Nhật ký Khám kênh Cá nhân" biên soạn trực quan cho người mới.',
    cover: '/assets/training/slides-1.webp',
    items: [
      {
        src: '/assets/training/slides-1.webp',
        title: 'Bộ Slide Đào tạo Day 5 — Kỹ năng "Quay Phiêu – Chụp Cuốn"',
        subtitle: 'Hệ thống hóa kiến thức ánh sáng, bố cục 1/3, góc máy và hậu kỳ cơ bản bằng ngôn ngữ thị giác hiện đại',
      },
      {
        src: '/assets/training/slides-2.webp',
        title: 'Bộ Slide Đào tạo Day 15 — Nhật ký Khám kênh Cá nhân',
        subtitle: '"Bắt mạch" 3 căn bệnh khiến kênh chững tương tác và 5 tips chinh phục ngôn ngữ Social Gen Z',
      },
    ] as GalleryImage[],
  },
  {
    id: 'roadmap',
    label: 'Lộ trình',
    countLabel: '03 Ấn phẩm Roadmap & Lịch trình',
    description: 'Bản đồ hành trình 3 giai đoạn và lịch huấn luyện chi tiết xuyên suốt 21 ngày đồng hành cùng học viên.',
    cover: '/assets/training/map-1.webp',
    items: [
      {
        src: '/assets/training/map-1.webp',
        title: 'Lộ trình 21 Ngày Xây dựng Thương hiệu Cá nhân — Roadmap 3 Giai đoạn',
        subtitle: 'Từ Nhận diện bản thân -> Xây nền tảng & tư duy nội dung -> Thực hành ngoại cảnh & bật kênh',
      },
      {
        src: '/assets/training/map-2.webp',
        title: 'Bản đồ Hành trình Học viên — Phiên bản Tổng quan',
        subtitle: 'Tài liệu định hướng từng cột mốc giúp người mới dễ dàng theo sát tiến độ',
      },
      {
        src: '/assets/training/schedule.webp',
        title: 'Lịch trình Huấn luyện Toàn khóa 21 Ngày',
        subtitle: 'Phân bổ khoa học giữa buổi học lý thuyết, thực hành quay dựng và hoạt động ngoại khóa',
      },
    ] as GalleryImage[],
  },
  {
    id: 'moments',
    label: 'Khoảnh khắc',
    countLabel: '03 Khoảnh khắc Đứng lớp',
    description: 'Hình ảnh thực tế trực tiếp làm Host truyền đạt kiến thức và hướng dẫn học viên thực hành tại lớp.',
    cover: '/assets/training/host-1.webp',
    items: [
      {
        src: '/assets/training/host-1.webp',
        title: 'Trực tiếp Đứng lớp & Hướng dẫn Kỹ thuật Chuyển cảnh (Transitions)',
        subtitle: 'Minh họa thao tác quay dựng trực quan ngay tại buổi huấn luyện thực hành',
      },
      {
        src: '/assets/training/host-2.webp',
        title: 'Không khí Học tập Tập trung tại Khóa huấn luyện Strong-System',
        subtitle: 'Hơn 30 học viên cùng thực hành xây dựng định vị kênh cá nhân từ con số 0',
      },
      {
        src: '/assets/training/host-3.webp',
        title: 'Học viên Ghi chép & Phân tích Định vị Bản thân Thực tế',
        subtitle: 'Phương pháp truyền đạt gần gũi, chia nhỏ kiến thức giúp học viên áp dụng ngay tại lớp',
      },
    ] as GalleryImage[],
  },
];

export const DEBATE_SONG_LYRICS: LyricLine[] = [
  { time: 0.0, text: '[INTRO • INSTRUMENTAL]', isSection: true },
  { time: 9.9, text: '[HOOK]', isSection: true },
  { time: 10.1, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 12.6, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 15.0, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 16.5, text: 'Nếu bạn có kỹ năng tranh biện cùng sự nhiệt huyết thì mời bạn tới đây' },
  { time: 19.9, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 22.3, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 24.7, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 26.2, text: 'Bước lên sàn cùng với đồng đội, tự tin đem chiến thắng về tay' },

  { time: 29.0, text: '[VERSE 1]', isSection: true },
  { time: 29.1, text: 'Bạn là ai? Hãy đến đây và CHỨNG MINH!' },
  { time: 31.6, text: 'Chiều sâu trong suy nghĩ có thể khiến đối thủ phải ĐỨNG HÌNH' },
  { time: 34.1, text: 'Xoay chuyển lập luận của đối phương khiến họ phải THỨC TỈNH' },
  { time: 36.2, text: 'Một khi đến với Debate thì bạn sẽ trở thành một CHIẾN BINH' },
  { time: 39.2, text: 'Với tất cả những sự kỳ vọng hãy tranh biện thật KHÔN NGOAN' },
  { time: 41.6, text: 'Đem tất cả tri thức lên sàn đấu mà KHÔNG KHOAN (NHƯỢNG)' },
  { time: 44.1, text: 'Biết trước là có rất nhiều thử thách khiến ta phải NÔN KHAN' },
  { time: 46.4, text: 'Nhưng mạnh mẽ vượt qua thì chiến thắng chính là sự TÁN (THƯỞNG)' },
  { time: 48.9, text: 'Gọi tôi là DEBATER - góc nhìn khá là HAY CƠ' },
  { time: 51.4, text: 'Không thể ăn gì THAY CƠM nhưng suy nghĩ thì ĐẦY COLOR' },
  { time: 53.7, text: 'Không ngại chạm trán HATERS vì họ chỉ là TAY MƠ' },
  { time: 56.2, text: 'Phá vỡ định kiến phiến diện của các chủ đề là DEBATER' },
  { time: 58.6, text: 'Ủng hộ hay PHẢN ĐỐI' },
  { time: 60.1, text: 'Chúng ta chỉ xem bản chất và lập luận tốt mà THÔI' },
  { time: 62.5, text: 'Không có đúng sai cũng không có GIAN DỐI' },
  { time: 64.1, text: 'Debate sẽ là nơi kiến thức và kỹ năng lên NGÔI' },
  { time: 66.1, text: 'Vậy sao bạn chưa tới với TÔI?' },

  { time: 68.0, text: '[HOOK]', isSection: true },
  { time: 68.2, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 70.8, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 73.2, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 74.7, text: 'Nếu bạn có kỹ năng tranh biện cùng sự nhiệt huyết thì mời bạn tới đây' },
  { time: 78.1, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 80.5, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 82.9, text: 'Tới đây và tranh tài (yeh yeh)' },
  { time: 84.4, text: 'Bước lên sàn cùng với đồng đội, tự tin đem chiến thắng về tay' },

  { time: 87.5, text: '[OUTRO • INSTRUMENTAL BEAT]', isSection: true },
];
