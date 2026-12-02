export interface GalleryImage {
  src: string;
  title: string;
  subtitle?: string;
  aspect?: 'portrait' | 'landscape' | 'square' | 'tall';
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
  category: string;
}

export const PROFILE = {
  fullName: 'Nguyễn Thị Thanh Trúc',
  shortName: 'Thanh Trúc',
  signature: 'Design & Story by Thanh Trúc',
  birthYear: '2004',
  location: 'Xã Hiệp Phước, TP. Hồ Chí Minh',
  phone: '0979 638 614',
  phoneRaw: '0979638614',
  zaloUrl: 'https://zalo.me/0979638614',
  facebookUrl: 'https://www.facebook.com/thanh.truc.784593',
  email: 'ntthanhtruc.work@gmail.com',
  heroRoles: [
    'Content Creator',
    'Visual Designer',
    'AI Storyteller & Builder',
    'Training Host',
    'Music Composer',
  ],
  bio: 'Sinh viên Quản lý Hoạt động bay (GPA 3.52/4.0) mang tư duy hệ thống chuẩn xác kết hợp cùng niềm đam mê truyền thông thị giác, ứng dụng AI sáng tạo và âm nhạc. Luôn hướng tới những sản phẩm chỉn chu, giàu cảm xúc và tạo chuyển đổi thực tế.',
  portraits: {
    executive: '/assets/profile/portrait-blazer.webp',
    creator: '/assets/profile/portrait-camera.webp',
  },
  education: [
    {
      period: '2022 – 2027',
      title: 'Quản lý Hoạt động bay — Học viện Hàng không Việt Nam',
      detail: 'GPA 3.52 / 4.0 • Xếp loại Giỏi',
      tag: 'Aviation Operations',
    },
    {
      period: '12/2023',
      title: 'Chứng chỉ Tiếng Anh Quốc tế TOEIC',
      detail: 'Điểm số 715 / 990 • Đọc hiểu & biên tập nội dung tiếng Anh quốc tế',
      tag: 'TOEIC 715',
    },
    {
      period: '2010 – 2022',
      title: 'Học sinh giỏi 12 năm liền — Thủ khoa Kỳ thi Tuyển sinh vào lớp 10',
      detail: 'Cụm Nhà Bè – Quận 7, TP.HCM',
      tag: 'Valedictorian',
    },
  ],
  skills: [
    { name: 'Biên tập nội dung đa nền tảng', percent: 90, category: 'Content' },
    { name: 'Thiết kế ấn phẩm & Slide trình chiếu', percent: 90, category: 'Design' },
    { name: 'Giao tiếp, Host & Truyền đạt thông tin', percent: 90, category: 'Training' },
    { name: 'Tin học văn phòng & Tư duy tài liệu', percent: 90, category: 'Operations' },
    { name: 'Quay dựng & Chỉnh sửa video', percent: 85, category: 'Video' },
    { name: 'Quản trị Fanpage & Tối ưu nội dung số', percent: 85, category: 'Social' },
    { name: 'Ứng dụng công cụ AI & AI Coding mô phỏng', percent: 85, category: 'AI Tech' },
  ] as SkillItem[],
  tools: [
    { code: 'Ai+', label: 'Generative AI Suite', desc: 'Image, Video & Storytelling' },
    { code: 'Canva', label: 'Canva Pro', desc: 'Publication & Marketing Kit' },
    { code: 'Ppt', label: 'PowerPoint', desc: 'Keynote & Training Deck' },
    { code: 'Video', label: 'Video Production', desc: '4K Shooting & Editing' },
    { code: 'Meta', label: 'Fanpage Growth', desc: 'Reels & Conversion Ops' },
    { code: 'Code', label: 'AI Simulation', desc: 'Interactive Research UI' },
    { code: 'Music', label: 'Songwriting', desc: 'Melody & Theme Lyrics' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ktt-media',
    period: '06/2026 – Nay',
    organization: 'Kíp Truyền Thông Media Team',
    role: 'Content Creator',
    badge: 'Medical & Commercial Media',
    chapterAnchor: '#chapter-01',
    highlights: [
      'Tham gia sản xuất, quay dựng và chỉnh sửa video hướng dẫn sử dụng thiết bị y tế (NAVISURG), đảm bảo tính trực quan và chuẩn xác kỹ thuật.',
      'Thiết kế ấn phẩm truyền thông, hình ảnh quảng bá cho các dự án marketing thuộc lĩnh vực mỹ phẩm, thể thao và chăm sóc sức khỏe.',
      'Phối hợp lên ý tưởng kịch bản, tối ưu nội dung thị giác nhằm gia tăng nhận diện và tương tác trên các kênh số.',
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
      'Trực tiếp quản trị, lên lịch đăng tải và vận hành hệ thống fanpage Facebook (nhiều video đạt hàng trăm nghìn tới 1.3M lượt xem), tối ưu điều hướng tăng chuyển đổi về website.',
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
      'Thiết kế đa dạng ấn phẩm truyền thông, brand guideline, catalog, poster giải đấu và ấn phẩm học tập – nghiên cứu.',
      'Sản xuất video sáng tạo ứng dụng AI (AI Video Creator) phục vụ quảng bá, kể chuyện và xây dựng nội dung số.',
      'Triển khai AI Coding xây dựng mô hình và giao diện mô phỏng trực quan phục vụ đề tài nghiên cứu khoa học hàng không.',
    ],
  },
  {
    id: 'strong-system',
    period: '11/2025 – 02/2026',
    organization: 'Strong-System Team',
    role: 'Training Host & Skills Instructor',
    badge: '30+ Mentees Graduated',
    chapterAnchor: '#chapter-05',
    highlights: [
      'Xây dựng lộ trình, thiết kế học liệu và biên tập hoạt động ngoại khóa cho khóa học "Series 21 Ngày Xây dựng Thương hiệu Cá nhân".',
      'Trực tiếp đảm nhận vai trò Host đứng lớp truyền đạt kiến thức quay dựng và tư duy kênh cho người mới bắt đầu.',
      'Đồng hành giúp hơn 30 học viên xây dựng kênh cá nhân thành công đúng định hướng.',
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
      'Gia sư 1-1 Toán – Văn – Anh lớp 6–9 (2024 – nay): phân tích lỗ hổng kiến thức, chia nhỏ bài giảng lấy lại gốc, tự thiết kế tài liệu ôn tập & mini-game số.',
      'Gia sư Guitar đệm hát & nhạc lý cơ bản (2022 – nay): biên soạn giáo trình tinh gọn cá nhân hóa giúp người mới nhanh chóng làm chủ kỹ thuật và tự tin biểu diễn.',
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
      'Chuyển tải thông điệp và tinh thần tập thể thành sản phẩm âm nhạc giàu cảm xúc cho sự kiện truyền thông và video tổng kết.',
    ],
  },
];

export const CHAPTER_INDEX = [
  { num: '01', title: 'MEDIA & Y TẾ', subtitle: 'NAVISURG Video Brief', href: '#chapter-01' },
  { num: '02', title: 'FANPAGE & AI STORY', subtitle: 'NovaQuant 1.3M+ Views', href: '#chapter-02' },
  { num: '03', title: 'AI CODE MÔ PHỎNG', subtitle: 'Nhà ga Quốc tế TSN', href: '#chapter-03' },
  { num: '04', title: 'VISUAL & ẤN PHẨM', subtitle: 'Brand • Catalog • Poster', href: '#chapter-04' },
  { num: '05', title: 'TRAINING HOST', subtitle: 'Series 21 Ngày Xây Kênh', href: '#chapter-05' },
  { num: '06', title: 'GIÁO DỤC & ÂM NHẠC', subtitle: 'Gia sư & Sáng tác nhạc', href: '#chapter-06' },
];

export const NAVISURG_SHOT_FLOW = [
  { step: '01', name: 'Hero Orbit Shot', spec: '3–5s • Orbit 45° Slow-mo', desc: 'Định vị thiết bị y tế cao cấp trên nền vô trùng, ánh sáng tôn khối kim loại inox phẫu thuật.' },
  { step: '02', name: 'Product Overview', spec: 'Top View 90° • 4K Master', desc: 'Giới thiệu trực quan toàn bộ cấu tạo thân chính, phụ kiện và bộ dụng cụ đi kèm.' },
  { step: '03', name: 'Macro Laser Detail', spec: 'Macro Slider • Dolly-in', desc: 'Cận cảnh logo NAVISURG khắc laser, ren vít cơ khí chính xác và khớp nối tinh xảo.' },
  { step: '04', name: '3-Angle Surgeon Demo', spec: 'Surgeon POV + 45° + Zoom', desc: 'Trải nghiệm nhập vai bác sĩ thao tác luồn chỉ, siết vít, căng gân, kẹp nắn xương.' },
  { step: '05', name: 'Exploded Module View', spec: 'Top-down Sequential', desc: 'Tháo rời tuần tự từng module cơ khí trên bàn mổ vô khuẩn để minh họa cấu trúc.' },
  { step: '06', name: 'Clinical Before & After', spec: '3-Frame Morph / Cut', desc: 'Minh họa quy trình bơm xi măng sinh học PMMA vào khuôn khớp háng & gối tạo spacer.' },
  { step: '07', name: '360° Brand End Shot', spec: '3–5s • Orbit 360°', desc: 'Khép lại trang trọng với trọn bộ hệ thống NAVISURG – Công ty CP Novamed Global.' },
];

export const NOVAQUANT_GALLERY: GalleryImage[] = [
  { src: '/assets/novaquant/fanpage-1.webp', title: 'Hệ thống Reels AI Storytelling — Đỉnh 1.3M Views', subtitle: 'Chuỗi video minh họa truyện tiếng Anh đạt 1.3M, 121K, 116K, 114K, 108K lượt xem tự nhiên' },
  { src: '/assets/novaquant/fanpage-2.webp', title: 'Tối ưu Visual Hook & Chuyển đổi truy cập', subtitle: 'Đồng bộ tạo hình nhân vật bằng AI giữ chân độc giả quốc tế xuyên suốt tập truyện' },
  { src: '/assets/novaquant/fanpage-3.webp', title: 'Đa dạng tuyến kịch bản cảm xúc & kịch tính', subtitle: 'Biên tập cốt truyện tiếng Anh mạch lạc kết hợp lịch đăng tải tối ưu giờ vàng' },
  { src: '/assets/novaquant/fanpage-4.webp', title: 'Chuỗi bài đăng điều hướng Traffic Website', subtitle: 'Tăng tỷ lệ nhấp đọc trọn bộ truyện từ hệ thống Fanpage vệ tinh' },
  { src: '/assets/novaquant/fanpage-5.webp', title: 'Thử nghiệm A/B Thumbnail & Khung hình AI', subtitle: 'Phân tích hành vi độc giả Âu – Mỹ để tinh chỉnh ánh sáng và biểu cảm nhân vật' },
  { src: '/assets/novaquant/fanpage-6.webp', title: 'Vận hành nội dung đa kênh bền vững', subtitle: 'Quy trình hóa từ khâu viết prompt kịch bản, dựng hình AI đến quản trị tương tác' },
];

export const AI_SIM_GALLERY: GalleryImage[] = [
  {
    src: '/assets/ai-sim/tsn-sim-1.webp',
    title: 'Lộ trình Định tuyến Hạng Thương Gia — TSN International Terminal',
    subtitle: 'Thuật toán TDOPTW-STP tính toán quãng đường 1.389m, 24 phút đi bộ, kiểm tra mốc an toàn T-60 trước giờ khởi hành',
  },
  {
    src: '/assets/ai-sim/tsn-sim-2.webp',
    title: 'Mô phỏng Bản đồ Đa tầng (GF • 1F • 2F • 3F)',
    subtitle: 'Trực quan hóa luồng di chuyển qua quầy thủ tục, kiểm tra an ninh, xuất nhập cảnh, phòng chờ và cửa khởi hành',
  },
  {
    src: '/assets/ai-sim/tsn-sim-3.webp',
    title: 'Tùy biến Thứ tự Ưu tiên Dịch vụ & Mật độ Hành khách',
    subtitle: 'Cho phép kéo thả tiêu chí ưu tiên (thuận tuyến, gần gate, mua sắm, ẩm thực) theo mật độ thực tế 2.200 khách/giờ',
  },
  {
    src: '/assets/ai-sim/tsn-sim-4.webp',
    title: 'Phân tích Độ tin cậy Lộ trình (Thuận lợi • Kỳ vọng • Bảo thủ)',
    subtitle: 'Giao thoa giữa kiến thức chuyên ngành Quản lý Hoạt động bay và triển khai giao diện mô phỏng bằng AI Coding',
  },
];

export const DESIGN_COLLECTIONS = {
  brandingAndMkt: [
    {
      src: '/assets/design/brand-seesaw.webp',
      title: 'Brand Guideline — SEESAW STUDIO',
      subtitle: 'Lấy cảm hứng từ chiếc bập bênh cân bằng giữa hai thái cực: Vững vàng, logic nhưng đầy tự do (#000000 • #FFFFFF • #747474 • #D6D6D6)',
      aspect: 'tall',
    },
    {
      src: '/assets/design/mkt-orico-1.webp',
      title: 'Key Visual Sale Off — VXebra Orico Sunscreen',
      subtitle: 'Đại tiệc Skincare săn deal da khỏe • Bố cục chữ layer chiều sâu kết hợp sắc kem vàng sang trọng',
      aspect: 'portrait',
    },
    {
      src: '/assets/design/mkt-orico-2.webp',
      title: 'Promotional Poster — Deal Sốc Bung Tận Nóc',
      subtitle: 'Thiết kế phân cấp thông tin rõ ràng giữa sản phẩm thực tế, feedback người dùng và hệ thống voucher 30K–65K',
      aspect: 'portrait',
    },
    {
      src: '/assets/design/mkt-orico-3.webp',
      title: 'Subway OOH Billboard — VXebra Orico × Organic Cosmetic',
      subtitle: 'Mockup biển quảng cáo nhà ga hiện đại tạo độ tương phản thị giác mạnh mẽ',
      aspect: 'landscape',
    },
  ] as GalleryImage[],
  photoboothAndCard: [
    {
      src: '/assets/design/photobooth-poster.webp',
      title: 'Poster & Bộ Khung Photobooth "Hào Khí Việt Nam" — Hanoism',
      subtitle: 'Kết hợp họa tiết rồng thời Nguyễn, cổng Ngọ Môn – Kỳ Đài và trúc Việt trên nền xanh cổ phục trang nhã',
      aspect: 'portrait',
    },
    {
      src: '/assets/design/photobooth-frame-1.webp',
      title: 'Photobooth Frame Ngang — Hanoism',
      subtitle: 'Thiết kế khung chụp nhóm 3–5 ô tối ưu tỷ lệ in lấy liền tại studio',
      aspect: 'landscape',
    },
    {
      src: '/assets/design/photobooth-frame-2.webp',
      title: 'Photobooth Strip Dọc — Phiên bản Truyền thống',
      subtitle: 'Bố cục 3 khung dọc tôn vinh nét đẹp văn hóa Việt cho giới trẻ check-in',
      aspect: 'tall',
    },
    {
      src: '/assets/design/photobooth-frame-3.webp',
      title: 'Photobooth Strip Dọc — Biến thể Tối giản',
      subtitle: 'Đa dạng lựa chọn khung hình cho chiến dịch sự kiện lễ hội',
      aspect: 'tall',
    },
    {
      src: '/assets/design/membership-1.webp',
      title: 'Membership Card — Strong System (Original Edition)',
      subtitle: 'Thiết kế thẻ thành viên Đồng Hành 2 mặt hiện đại với tông xanh dương năng lượng',
      aspect: 'landscape',
    },
    {
      src: '/assets/design/membership-2.webp',
      title: 'Membership Card — Phiên bản Vinh danh Thành viên',
      subtitle: 'Đồng bộ nhận diện thương hiệu nội bộ cho cộng đồng Strong System',
      aspect: 'landscape',
    },
  ] as GalleryImage[],
  sportsPosters: [
    { src: '/assets/sports-posters/poster-1.webp', title: 'Vinh danh Top 3 Cự ly 45KM — Giải chạy Sống Khỏe × Strong System', subtitle: 'Thử thách Bứt phá Giới hạn Season 1 • Ánh sáng bình minh rực lửa và khung kim cương năng động' },
    { src: '/assets/sports-posters/poster-2.webp', title: 'Poster Vinh danh Vận động viên — Hạng mục Bứt phá', subtitle: 'Chuỗi ấn phẩm truyền thông giữ nhiệt cho giải chạy cộng đồng' },
    { src: '/assets/sports-posters/poster-3.webp', title: 'Bảng vàng Thành tích Đường đua Season 1', subtitle: 'Tôn vinh nỗ lực cá nhân bằng bố cục thể thao mạnh mẽ' },
    { src: '/assets/sports-posters/poster-4.webp', title: 'Poster Tổng kết Chặng đua — Sống Khỏe × Strong System', subtitle: 'Đồng bộ hệ thống typography nghiêng tốc độ cao' },
    { src: '/assets/sports-posters/poster-5.webp', title: 'Ấn phẩm Truyền thông Cổ vũ Tinh thần Đồng đội', subtitle: 'Tối ưu hiển thị sắc nét trên Facebook & nhóm cộng đồng' },
    { src: '/assets/sports-posters/poster-6.webp', title: 'Key Visual Khép lại Mùa giải Thử thách Bứt phá Giới hạn', subtitle: 'Hoàn thiện trọn bộ nhận diện sự kiện thể thao nội bộ' },
  ] as GalleryImage[],
  catalogPages: [
    { src: '/assets/catalog/01-cover.webp', title: 'Trang Bìa — Sports Drinks Catalog (Organic System)', subtitle: 'Hiệu ứng chữ phát sáng Neon năng lượng thể thao kết hợp cụm sản phẩm chủ lực' },
    { src: '/assets/catalog/02-toc.webp', title: 'Mục lục Điều hướng Danh mục Sản phẩm', subtitle: 'Phân nhóm khoa học giúp khách hàng và đại lý tra cứu nhanh' },
    { src: '/assets/catalog/03-criteria-1.webp', title: 'Tiêu chí Chất lượng & Chuẩn mực Dinh dưỡng (Phần 1)', subtitle: 'Trình bày infographic hóa các thông số khoa học khô khan thành hình ảnh dễ hiểu' },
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

export const TRAINING_GALLERY: GalleryImage[] = [
  {
    src: '/assets/training/map-1.webp',
    title: 'Lộ trình 21 Ngày Xây dựng Thương hiệu Cá nhân — Roadmap 3 Giai đoạn',
    subtitle: 'Từ Nhận diện bản thân -> Xây nền tảng & tư duy nội dung -> Thực hành ngoại cảnh & bật kênh',
  },
  {
    src: '/assets/training/slides-1.webp',
    title: 'Bộ Slide Đào tạo Day 5 — Kỹ năng "Quay Phiêu – Chụp Cuốn"',
    subtitle: 'Hệ thống hóa kiến thức ánh sáng, bố cục 1/3, góc máy và hậu kỳ cơ bản bằng ngôn ngữ thị giác hiện đại',
  },
  {
    src: '/assets/training/slides-2.webp',
    title: 'Bộ Slide Đào tạo Day 15 — Nhật ký Khám kênh Cá nhân',
    subtitle: '"Bắt mạch" 3 căn bệnh khiến kênh không lên xu hướng và 5 tips chinh phục ngôn ngữ Social Gen Z',
  },
  {
    src: '/assets/training/map-2.webp',
    title: 'Bản đồ Hành trình Học viên — Phiên bản Chi tiết',
    subtitle: 'Tài liệu định hướng xuyên suốt khóa học cho người mới bắt đầu',
  },
  {
    src: '/assets/training/schedule.webp',
    title: 'Lịch trình Huấn luyện Toàn khóa 21 Ngày',
    subtitle: 'Kết hợp lý thuyết, bài tập thực chiến và hoạt động ngoại khóa studio/ngoài trời',
  },
  {
    src: '/assets/training/host-1.webp',
    title: 'Trực tiếp Đứng lớp & Điều phối Kỹ thuật Quay dựng (Transitions)',
    subtitle: 'Hướng dẫn thực hành chuyển cảnh tách nền trực quan ngay tại buổi học',
  },
  {
    src: '/assets/training/host-2.webp',
    title: 'Không khí Học tập Tập trung tại Khóa huấn luyện Strong-System',
    subtitle: 'Hơn 30 học viên thực hành xây dựng định vị kênh cá nhân ngay tại lớp',
  },
  {
    src: '/assets/training/host-3.webp',
    title: 'Học viên Ghi chép & Phân tích Định vị Bản thân Thực tế',
    subtitle: 'Phương pháp truyền đạt gần gũi, chia nhỏ kiến thức giúp người mới áp dụng ngay',
  },
];
