import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Check,
  ChevronUp,
  Clapperboard,
  Copy,
  Cpu,
  Eye,
  FolderOpen,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Mic2,
  Phone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  AI_SIM_GALLERY,
  CHAPTER_INDEX,
  DESIGN_COLLECTIONS,
  EXPERIENCES,
  KTT_SCRIPT_CAPTURES,
  NOVAQUANT_GALLERY,
  PROFILE,
  TRAINING_GROUPS,
  type GalleryImage,
} from './data/portfolioData';
import { LightboxModal } from './components/LightboxModal';
import { CatalogViewer } from './components/CatalogViewer';
import { AudioComposerStudio } from './components/AudioComposerStudio';

type DesignTab = 'featured' | 'brand' | 'sports' | 'event';

function SparkleStar({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
    </svg>
  );
}

export function App() {
  // Item 4: Default polished profile blazer photo FIRST, 'creator' second
  const [portraitMode, setPortraitMode] = useState<'executive' | 'creator'>('executive');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [activeScriptIdx, setActiveScriptIdx] = useState(0);
  const [activeSimIdx, setActiveSimIdx] = useState(0);
  const [designTab, setDesignTab] = useState<DesignTab>('featured');
  const [activeTrainingGroup, setActiveTrainingGroup] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openLightbox = (images: GalleryImage[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  // Item 10: "Tiêu biểu" shows strictly 1 representative image per product type
  const filteredDesigns: GalleryImage[] =
    designTab === 'brand'
      ? DESIGN_COLLECTIONS.brandingAndMkt
      : designTab === 'sports'
        ? DESIGN_COLLECTIONS.sportsPosters
        : designTab === 'event'
          ? DESIGN_COLLECTIONS.photoboothAndCard
          : DESIGN_COLLECTIONS.featuredRepresentatives;

  const selectedTrainingObj = TRAINING_GROUPS.find((g) => g.id === activeTrainingGroup) || null;

  return (
    <div className="bg-editorial-canvas relative min-h-screen selection:bg-blue-500 selection:text-white">
      {/* Editorial Left Vertical Spine */}
      <aside
        className="fixed top-0 left-0 z-30 hidden h-screen w-11 flex-col items-center justify-between border-r border-blue-200/12 bg-[#061029]/75 py-8 backdrop-blur-md xl:flex"
        aria-hidden="true"
      >
        <span className="writing-vertical text-[10px] font-medium tracking-[0.28em] text-blue-200/65 uppercase">
          Nguyễn Thị Thanh Trúc
        </span>
        <div className="relative h-36 w-[2px] overflow-hidden rounded-full bg-blue-300/15">
          <div
            className="w-full rounded-full bg-gradient-to-b from-sky-300 to-blue-500 transition-all duration-150"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
        <span className="writing-vertical text-[10px] font-medium tracking-[0.28em] text-blue-200/65 uppercase">
          Portfolio • 2026
        </span>
      </aside>

      {/* Floating Glass Header (Item 3: "Media Content") */}
      <header className="sticky top-0 z-40 px-4 pt-3.5 md:px-8 xl:pl-16">
        <div className="editorial-card mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 md:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="btn-cobalt-pill font-serif-art flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold italic">
              TT
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-white">{PROFILE.shortName}</div>
              <div className="text-[10px] font-medium tracking-wider text-sky-300/80">
                Creative Portfolio
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-blue-100/80 lg:flex">
            <a href="#profile" className="transition hover:text-white">
              Hồ sơ &amp; Kỹ năng
            </a>
            <a href="#index-map" className="transition hover:text-white">
              Mục lục
            </a>
            <a href="#chapter-01" className="transition hover:text-white">
              Media Content
            </a>
            <a href="#chapter-03" className="transition hover:text-white">
              AI Mô phỏng
            </a>
            <a href="#chapter-04" className="transition hover:text-white">
              Thiết kế
            </a>
            <a href="#chapter-06" className="transition hover:text-white">
              Âm nhạc
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-tag inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:border-sky-300"
              title="Nhắn tin trực tiếp qua Zalo 0979 638 614"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sky-300" />
              <span>Zalo</span>
            </a>

            <a
              href="#contact"
              className="btn-cobalt-pill rounded-full px-4.5 py-2 text-xs font-semibold transition hover:scale-105"
            >
              Liên hệ ngay
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="xl:pl-11">
        {/* ================= HERO COVER (Items 1, 2, 3) ================= */}
        <section className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-16 text-center md:px-8">
          {/* Luminous Cobalt Halo Orbs */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[700px] md:w-[700px]"
            style={{ background: 'var(--glow-cobalt)' }}
          />
          <div
            className="pointer-events-none absolute top-[20%] right-[14%] h-72 w-72 rounded-full blur-3xl"
            style={{ background: 'var(--glow-periwinkle)' }}
          />

          {/* PortFolio 2026 Decorative Graphic Accents */}
          <div
            className="pixel-checker pointer-events-none absolute top-24 left-8 hidden h-12 w-12 rounded-md opacity-55 md:block lg:left-24"
            aria-hidden="true"
          />
          <SparkleStar className="pointer-events-none absolute top-28 right-12 hidden h-6 w-6 text-sky-300/70 md:block lg:right-28" />
          <SparkleStar className="pointer-events-none absolute bottom-28 left-16 hidden h-4 w-4 text-blue-200/55 md:block lg:left-36" />

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
            {/* Scrapbook Window Pill */}
            <div className="pill-tag inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium shadow-sm">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                <span className="h-2 w-2 rounded-full bg-blue-400/70" />
              </span>
              <span className="tracking-wider">Nguyễn Thị Thanh Trúc • Creative Archive</span>
            </div>

            {/* Item 2: Artistic Calligraphic + Editorial Serif "PortFolio 2026" Centerpiece */}
            <div className="relative mt-6 select-none px-4 py-2">
              <span className="font-serif-art absolute -top-2 right-6 text-2xl font-normal tracking-wide text-sky-200 italic sm:right-12 sm:text-3xl md:-top-1 md:right-14 md:text-4xl">
                2026
              </span>

              <h1
                className="flex items-baseline justify-center leading-none tracking-tight text-white drop-shadow-[0_12px_36px_rgba(37,99,235,0.55)]"
                aria-label="PortFolio 2026"
              >
                <span className="font-script-art -mr-2 text-[5.4rem] font-normal text-sky-100 sm:-mr-3 sm:text-[7.5rem] md:-mr-4 md:text-[9.8rem]">
                  P
                </span>
                <span className="font-serif-art text-[3.5rem] font-normal tracking-tight text-white sm:text-[5rem] md:text-[6.5rem]">
                  ort
                </span>
                <span className="font-script-art -mx-1 translate-y-2 text-[5.2rem] font-normal text-sky-200 sm:-mx-1.5 sm:translate-y-3 sm:text-[7.2rem] md:translate-y-4 md:text-[9.4rem]">
                  F
                </span>
                <span className="font-serif-art text-[3.5rem] font-normal tracking-tight text-white sm:text-[5rem] md:text-[6.5rem]">
                  oli
                </span>
                <span className="font-serif-art relative inline-flex items-center justify-center text-[3.5rem] font-normal text-white sm:text-[5rem] md:text-[6.5rem]">
                  o
                  <SparkleStar className="absolute h-4 w-4 text-sky-300 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                </span>
              </h1>
            </div>

            {/* Signature Line */}
            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-blue-200/30" />
              <span className="font-serif-art text-lg text-sky-200 italic md:text-2xl">
                {PROFILE.signature}
              </span>
              <span className="h-[1px] w-12 bg-blue-200/30" />
            </div>

            {/* Role Pills */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {PROFILE.heroRoles.map((role) => (
                <span
                  key={role}
                  className="pill-tag rounded-full px-4 py-1.5 text-xs font-medium transition hover:border-sky-300/60"
                >
                  ✦ {role}
                </span>
              ))}
            </div>

            {/* Item 3: Single Clean Artistic CTA Button (Removed long paragraph & PDF button) */}
            <div className="mt-9">
              <a
                href="#index-map"
                className="btn-cobalt-pill group inline-flex items-center gap-3 rounded-full py-2.5 pr-2.5 pl-6 text-sm font-semibold transition duration-300 hover:scale-105"
              >
                <span>Bước vào Không gian Sáng tạo</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ================= EDITORIAL MARQUEE RIBBON ================= */}
        <div className="overflow-hidden border-y border-blue-200/15 bg-[#071536]/70 py-3 backdrop-blur-md">
          <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-[0.24em] text-blue-100/85 uppercase">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-8">
                <span>Nguyễn Thị Thanh Trúc</span>
                <span className="text-sky-400">✦</span>
                <span>Media Content</span>
                <span className="text-sky-400">✦</span>
                <span>Visual &amp; Publication Design</span>
                <span className="text-sky-400">✦</span>
                <span>AI Storytelling &amp; Simulation</span>
                <span className="text-sky-400">✦</span>
                <span>Training Host</span>
                <span className="text-sky-400">✦</span>
                <span>Music Composer</span>
                <span className="text-sky-400">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= PROFILE, HONORS, SKILLS & TIMELINE (Items 4 & 5) ================= */}
        <section id="profile" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            {/* Left Column: Scrapbook-Editorial Portrait Window + Contact + Education */}
            <div className="space-y-6">
              <div className="editorial-card-highlight relative overflow-hidden rounded-[2rem] p-5 md:p-6">
                {/* salomé-inspired Window Header Bar */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-300/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-400/55" />
                    <span className="font-serif-art ml-1 text-sm text-sky-200 italic">
                      basic info
                    </span>
                  </div>

                  {/* Item 4: Polished Executive Profile FIRST, Creator SECOND */}
                  <div className="flex rounded-full border border-blue-200/20 bg-[#06112b]/80 p-1 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setPortraitMode('executive')}
                      className={`cursor-pointer rounded-full px-3.5 py-1 transition ${
                        portraitMode === 'executive'
                          ? 'btn-cobalt-pill font-semibold'
                          : 'text-blue-200/70 hover:text-white'
                      }`}
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => setPortraitMode('creator')}
                      className={`cursor-pointer rounded-full px-3.5 py-1 transition ${
                        portraitMode === 'creator'
                          ? 'btn-cobalt-pill font-semibold'
                          : 'text-blue-200/70 hover:text-white'
                      }`}
                    >
                      Creator
                    </button>
                  </div>
                </div>

                {/* Portrait Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-blue-200/20">
                  <img
                    src={
                      portraitMode === 'executive'
                        ? PROFILE.portraits.executive
                        : PROFILE.portraits.creator
                    }
                    alt={PROFILE.fullName}
                    className="h-full w-full object-cover object-top transition duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040c22]/95 via-[#061333]/55 to-transparent p-5 text-white">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      <span className="pill-tag rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        {PROFILE.birthYear}
                      </span>
                      <span className="pill-tag rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        TP. Hồ Chí Minh
                      </span>
                    </div>
                    <h2 className="font-serif-art text-2xl font-semibold md:text-3xl">
                      {PROFILE.fullName}
                    </h2>
                    <p className="mt-0.5 text-xs text-blue-100/80">
                      Media Content • Visual Design • AI Application
                    </p>
                  </div>
                </div>

                {/* Contact Pills */}
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                    className="editorial-subcard flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition hover:border-sky-400/50"
                    title="Nhấn để sao chép SĐT / Zalo"
                  >
                    <span className="flex items-center gap-2 font-medium text-white">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                      <span>
                        {PROFILE.phone}{' '}
                        <span className="text-[10px] font-semibold text-sky-300">(Có Zalo)</span>
                      </span>
                    </span>
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-blue-200/55" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="editorial-subcard flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition hover:border-sky-400/50"
                    title="Nhấn để sao chép Email"
                  >
                    <span className="flex items-center gap-2 truncate font-medium text-white">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                      <span className="truncate">{PROFILE.email}</span>
                    </span>
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-blue-200/55" />
                    )}
                  </button>
                </div>

                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={PROFILE.zaloUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-subcard flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-blue-50 transition hover:border-sky-400/60"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                      <span>Nhắn tin Zalo trực tiếp</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
                  </a>

                  <a
                    href={PROFILE.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-subcard flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-blue-50 transition hover:border-sky-400/60"
                  >
                    <span className="truncate">Facebook cá nhân</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  </a>
                </div>

                <div className="editorial-subcard mt-2.5 flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-blue-100/80">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              {/* Item 5: Education & Achievements */}
              <div className="editorial-card rounded-[2rem] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    <GraduationCap className="h-4 w-4" />
                    <span>Học vấn &amp; Thành tích</span>
                  </div>
                  <SparkleStar className="h-4 w-4 text-sky-300/60" />
                </div>

                <div className="mt-4 space-y-3.5">
                  {PROFILE.education.map((edu) => (
                    <div key={edu.title} className="editorial-subcard rounded-2xl p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-sky-300">{edu.period}</span>
                        <span className="pill-tag rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                          {edu.tag}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-white md:text-base">
                        {edu.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed whitespace-pre-line text-blue-100/80">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Item 4 Greeting & Exact Bio + Skills + Experience Timeline */}
            <div className="space-y-6">
              <div className="editorial-card rounded-[2rem] p-6 md:p-8">
                {/* Item 4: "Xin chào" only (no HELLO!) */}
                <div className="pill-tag inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium">
                  <span>✦ Xin chào</span>
                </div>

                <h2 className="font-serif-art mt-3 text-3xl font-semibold md:text-5xl">
                  Mình là <span className="text-pearl-sheen italic">Thanh Trúc</span>
                </h2>

                {/* Item 4: Exact Career Objective & Bio Paragraph */}
                <p className="mt-4 text-sm leading-relaxed text-blue-100/88 md:text-[15px]">
                  {PROFILE.bio}
                </p>

                {/* Skill Bars */}
                <div className="mt-7">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                      ✦ Kỹ năng Chuyên môn
                    </span>
                    <span className="font-serif-art text-sm text-blue-200/70 italic">
                      competencies
                    </span>
                  </div>
                  <div className="space-y-3.5">
                    {PROFILE.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-blue-50">
                          <span>{skill.name}</span>
                          <span className="font-semibold text-sky-300 tabular-nums">
                            {skill.percent}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-blue-950/80 p-[1px]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-blue-200"
                            style={{ width: `${skill.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Syabaab-Inspired Tool Badges */}
                <div className="mt-7">
                  <div className="mb-3 text-xs font-semibold tracking-wider text-blue-200/75 uppercase">
                    Công cụ &amp; Nền tảng Sáng tạo
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {PROFILE.tools.map((tool) => (
                      <div
                        key={tool.code}
                        className="editorial-subcard rounded-2xl p-3 transition hover:-translate-y-0.5 hover:border-sky-400/45"
                      >
                        <div className="btn-cobalt-pill inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2.5 text-[11px] font-bold">
                          {tool.code}
                        </div>
                        <div className="mt-2 text-xs font-bold text-white">{tool.label}</div>
                        <div className="mt-0.5 text-[11px] text-blue-200/65">{tool.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Item 5: Experience Timeline (KTT generalized without NAVISURG/Medical) */}
              <div className="editorial-card rounded-[2rem] p-6 md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    <Award className="h-4 w-4" />
                    <span>Kinh nghiệm &amp; Hoạt động</span>
                  </div>
                  <span className="font-serif-art text-sm text-blue-200/70 italic">
                    experience
                  </span>
                </div>

                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="editorial-subcard group rounded-2xl p-4.5 transition hover:border-sky-400/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-sky-300">{exp.period}</span>
                        <span className="pill-tag rounded-full px-2.5 py-0.5 text-[10px] font-medium">
                          {exp.badge}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">
                          {exp.role} — <span className="text-sky-300">{exp.organization}</span>
                        </h3>
                        {exp.chapterAnchor && (
                          <a
                            href={exp.chapterAnchor}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-blue-200/20 bg-blue-500/15 text-sky-200 transition group-hover:bg-blue-500 group-hover:text-white"
                            title="Xem chi tiết dự án"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-blue-100/80">
                        {exp.highlights.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span className="text-sky-300">✦</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TABLE OF CONTENTS (Item 6) ================= */}
        <section id="index-map" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 md:px-8">
          <div className="editorial-card-highlight relative overflow-hidden rounded-[2.25rem] px-6 py-12 md:px-12">
            <SparkleStar className="pointer-events-none absolute top-7 right-8 h-6 w-6 text-sky-300/50" />

            <div className="text-center">
              <span className="pill-tag inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-medium">
                <span>Table of Contents</span>
              </span>
              {/* Item 6: Replaced wording + removed "bố cục ziczac..." */}
              <h2 className="font-serif-art text-pearl-sheen mt-3 text-3xl font-semibold md:text-5xl">
                Danh mục Dự án &amp; Hoạt động
              </h2>
              <p className="mx-auto mt-2.5 max-w-lg text-xs text-blue-100/75 md:text-sm">
                Nhấn vào từng hạng mục để di chuyển nhanh đến phần trưng bày sản phẩm tương ứng.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTER_INDEX.map((ch) => (
                <a
                  key={ch.num}
                  href={ch.href}
                  className="editorial-subcard group relative flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1.5 hover:border-sky-300/60 hover:bg-blue-900/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-art text-3xl font-semibold text-sky-300 italic">
                      {ch.num}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200/20 bg-blue-500/15 text-sky-200 transition group-hover:bg-blue-500 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-white">{ch.title}</h3>
                    <p className="mt-1 text-xs text-blue-200/70">{ch.subtitle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 01: KTT MEDIA CONTENT (Item 7) ================= */}
        <section id="chapter-01" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Clapperboard className="h-4 w-4" />
              <span>01 • Kíp Truyền Thông Media Team (06/2026 – Nay)</span>
            </div>
            {/* Item 7: Removed "Y Tế" & removed confidential PDF button */}
            <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
              Media &amp; Sản xuất Video
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.4fr_0.6fr]">
            {/* Left: Holistic KTT Media Experience & Learnings */}
            <div className="editorial-card flex flex-col justify-between rounded-[2rem] p-6 md:p-7">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src="/assets/media-team/logo-ktt.webp"
                    alt="Kíp Truyền Thông Media Team"
                    className="h-18 w-18 rounded-2xl border border-blue-200/20 object-cover shadow-lg"
                    loading="lazy"
                  />
                  <div>
                    <span className="pill-tag inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                      Content Creator
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">Kíp Truyền Thông Media</h3>
                    <p className="text-xs text-blue-200/70">Sáng tạo – Chất lượng – Hiệu quả</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-blue-100/85">
                  <p>
                    Đồng hành cùng <strong>Kíp Truyền Thông Media Team</strong> trong các dự án truyền thông đa lĩnh vực (mỹ phẩm, thể thao, chăm sóc sức khỏe và thiết bị chuyên dụng), tôi trực tiếp tham gia từ khâu nghiên cứu đề bài, lên ý tưởng kịch bản phân cảnh đến phối hợp quay dựng và biên tập hậu kỳ.
                  </p>
                  <p>
                    Quá trình làm việc thực chiến cùng ekip giúp tôi rèn luyện tư duy hệ thống hóa brief bài bản, chuyển hóa những thông tin sản phẩm khô khan thành ngôn ngữ hình ảnh trực quan, chỉn chu và tối ưu hiệu quả tiếp cận trên các nền tảng số.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {[
                  { title: 'Lên Brief & Kịch bản', sub: 'Quy chuẩn Shot-list rõ ràng' },
                  { title: 'Quay dựng & Hậu kỳ', sub: 'Tối ưu nhịp dựng đa kênh' },
                  { title: 'Thiết kế Truyền thông', sub: 'Mỹ phẩm • Thể thao • Sức khỏe' },
                  { title: 'Phối hợp Ekip', sub: 'Đảm bảo tiến độ & chất lượng' },
                ].map((item) => (
                  <div key={item.title} className="editorial-subcard rounded-2xl p-3.5">
                    <div className="text-xs font-bold text-sky-200">{item.title}</div>
                    <div className="mt-0.5 text-[11px] text-blue-200/65">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Item 7 Illustrative Script Interface Captures */}
            <div className="editorial-card rounded-[2rem] p-5 md:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-sky-300">
                    ✦ Minh họa Giao diện Kịch bản &amp; Kế hoạch Sản xuất
                  </span>
                  <p className="mt-0.5 text-xs text-blue-200/70">
                    Ảnh chụp giao diện tài liệu tiền kỳ thể hiện quy trình làm việc hệ thống và chỉn chu cùng đội ngũ
                  </p>
                </div>

                <div className="flex gap-1.5 rounded-full border border-blue-200/20 bg-[#06112b]/75 p-1">
                  {KTT_SCRIPT_CAPTURES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveScriptIdx(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                        activeScriptIdx === idx
                          ? 'btn-cobalt-pill'
                          : 'text-blue-200/70 hover:text-white'
                      }`}
                    >
                      Trang 0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div
                onClick={() => openLightbox(KTT_SCRIPT_CAPTURES, activeScriptIdx)}
                className="editorial-subcard group relative cursor-pointer overflow-hidden rounded-2xl p-2.5 transition hover:border-sky-400/50"
              >
                <img
                  src={KTT_SCRIPT_CAPTURES[activeScriptIdx].src}
                  alt={KTT_SCRIPT_CAPTURES[activeScriptIdx].title}
                  className="w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1">
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {KTT_SCRIPT_CAPTURES[activeScriptIdx].title}
                    </h4>
                    <p className="text-xs text-blue-200/75">
                      {KTT_SCRIPT_CAPTURES[activeScriptIdx].subtitle}
                    </p>
                  </div>
                  <span className="pill-tag inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold">
                    <Eye className="h-3.5 w-3.5 text-sky-300" />
                    <span>Xem rõ hơn</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 02: NOVAQUANT STUDIO (Item 8) ================= */}
        <section id="chapter-02" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <TrendingUp className="h-4 w-4" />
              <span>02 • NovaQuant Studio (03/2026 – 10/2026)</span>
            </div>
            <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
              AI Storytelling &amp; Hệ thống Fanpage Triệu View
            </h2>
            {/* Item 8: Updated view numbers */}
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-blue-100/85 md:text-base">
              Sáng tác truyện tiếng Anh hướng tới độc giả quốc tế, đồng bộ hóa hình ảnh &amp; video minh họa bằng AI và trực tiếp vận hành hệ thống Fanpage điều hướng traffic chuyển đổi cao — ghi nhận hàng loạt Reels bùng nổ{' '}
              <strong className="text-white">
                1.3M, 992K, 867K, 602K, 449K, 121K,... lượt xem
              </strong>
              .
            </p>
          </div>

          <div className="editorial-card rounded-[2rem] p-5 md:p-7">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {NOVAQUANT_GALLERY.map((item, idx) => (
                <div
                  key={item.src}
                  onClick={() => openLightbox(NOVAQUANT_GALLERY, idx)}
                  className="editorial-subcard group relative cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-2xl"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-semibold text-sky-300">
                      ✦ Minh họa 0{idx + 1}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-blue-200/70">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 03: AI CODING SIMULATIONS (Item 9) ================= */}
        <section id="chapter-03" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Cpu className="h-4 w-4" />
              <span>03 • Research Mindset × AI Coding</span>
            </div>
            {/* Item 9: Updated heading & concise research/AI coding capability overview covering both TSN & Long Thành */}
            <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
              Ứng dụng AI Coding — Mô phỏng Nghiên cứu Khoa học
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-blue-100/85 md:text-base">
              Phát huy năng lực nghiên cứu học thuật kết hợp vận dụng linh hoạt công cụ <strong>AI Coding</strong> để chuyển hóa các bài toán vận hành hàng không thành giao diện mô phỏng trực quan — tiêu biểu qua 2 mô hình: <em>Định tuyến hành khách tại Nhà ga Quốc tế Tân Sơn Nhất</em> và <em>Hỗ trợ quyết định lựa chọn lối thoát nhanh (RET) tại Cảng HKQT Long Thành</em>.
            </p>
          </div>

          <div className="editorial-card-highlight rounded-[2rem] p-5 md:p-8">
            <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {AI_SIM_GALLERY.map((sim, idx) => {
                const active = idx === activeSimIdx;
                return (
                  <button
                    key={sim.src}
                    type="button"
                    onClick={() => setActiveSimIdx(idx)}
                    className={`cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-sky-300/70 bg-blue-500/25 shadow-lg'
                        : 'border-blue-200/15 bg-[#06112b]/65 hover:border-sky-400/40'
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-sky-300">
                      {sim.categoryBadge}
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-bold text-white">
                      {sim.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              onClick={() => openLightbox(AI_SIM_GALLERY, activeSimIdx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-blue-200/20 bg-[#050c1f]"
            >
              <img
                src={AI_SIM_GALLERY[activeSimIdx].src}
                alt={AI_SIM_GALLERY[activeSimIdx].title}
                className="w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-blue-200/15 bg-[#071330]/95 px-5 py-4 text-white">
                <div>
                  <span className="text-[11px] font-semibold text-sky-300">
                    {AI_SIM_GALLERY[activeSimIdx].categoryBadge}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold md:text-base">
                    {AI_SIM_GALLERY[activeSimIdx].title}
                  </h3>
                  <p className="mt-0.5 text-xs text-blue-100/75">
                    {AI_SIM_GALLERY[activeSimIdx].subtitle}
                  </p>
                </div>
                <span className="btn-cobalt-pill rounded-full px-4 py-1.5 text-xs font-semibold">
                  Phóng to giao diện
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 04: VISUAL DESIGN & PUBLICATIONS (Item 10) ================= */}
        <section id="chapter-04" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
                <Layers className="h-4 w-4" />
                <span>04 • Visual &amp; Publication Showcase</span>
              </div>
              <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
                Branding, Key Visual &amp; Ấn phẩm
              </h2>
            </div>

            {/* Item 10: "Tiêu biểu" shows 1 representative piece per category */}
            <div className="flex flex-wrap gap-1.5 rounded-full border border-blue-200/20 bg-[#06112b]/80 p-1.5">
              {[
                { id: 'featured', label: 'Tiêu biểu' },
                { id: 'brand', label: 'Brand & Mỹ phẩm (4)' },
                { id: 'sports', label: 'Poster Giải Thể thao (6)' },
                { id: 'event', label: 'Photobooth & Membership (6)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDesignTab(tab.id as DesignTab)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    designTab === tab.id
                      ? 'btn-cobalt-pill'
                      : 'text-blue-200/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="editorial-card mb-10 rounded-[2rem] p-5 md:p-7">
            <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {filteredDesigns.map((item, idx) => (
                <div
                  key={item.src}
                  onClick={() => openLightbox(filteredDesigns, idx)}
                  className="editorial-subcard group break-inside-avoid cursor-pointer overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-2xl"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    {item.categoryBadge && (
                      <span className="pill-tag mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                        {item.categoryBadge}
                      </span>
                    )}
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    {item.subtitle && (
                      <p className="mt-1 text-xs leading-relaxed text-blue-200/70">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CatalogViewer
            pages={DESIGN_COLLECTIONS.catalogPages}
            onOpenLightbox={openLightbox}
          />
        </section>

        {/* ================= CHAPTER 05: SERIES 21 DAYS (Item 11) ================= */}
        <section id="chapter-05" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Mic2 className="h-4 w-4" />
              <span>05 • Strong-System Team (11/2025 – 02/2026)</span>
            </div>
            <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
              Training Host — Series 21 Ngày Xây Kênh
            </h2>
            {/* Item 11: Exact updated wording + Removed 30+ Học viên badge */}
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-blue-100/85 md:text-base">
              Biên tập và thiết kế toàn bộ lộ trình &amp; học liệu (Roadmap, Schedule, Slide) đồng thời trực tiếp đứng lớp hỗ trợ hơn 30 học viên xây dựng kênh thương hiệu cá nhân từ con số 0.
            </p>
          </div>

          {/* Item 11: Grouped into 3 main clickable folders (Mẫu Slide, Lộ trình, Khoảnh khắc) */}
          <div className="grid gap-6 md:grid-cols-3">
            {TRAINING_GROUPS.map((group) => {
              const isSelected = activeTrainingGroup === group.id;
              return (
                <div
                  key={group.id}
                  onClick={() =>
                    setActiveTrainingGroup((prev) => (prev === group.id ? null : group.id))
                  }
                  className={` group cursor-pointer overflow-hidden rounded-[1.75rem] p-4 transition duration-300 hover:-translate-y-1.5 ${
                    isSelected ? 'editorial-card-highlight' : 'editorial-card'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-blue-200/15">
                    <img
                      src={group.cover}
                      alt={group.label}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/30 bg-[#06112b]/90 px-3 py-1 text-[11px] font-semibold text-blue-50 shadow-md backdrop-blur-md">
                        <FolderOpen className="h-3.5 w-3.5 text-sky-300" />
                        <span>{group.countLabel}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <h3 className="font-serif-art text-2xl font-semibold text-white">
                      {group.label}
                    </h3>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border border-blue-200/20 transition ${
                        isSelected
                          ? 'btn-cobalt-pill rotate-90'
                          : 'bg-blue-500/15 text-sky-200 group-hover:bg-blue-500 group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-1.5 px-1 text-xs leading-relaxed text-blue-200/75">
                    {group.description}
                  </p>
                  <div className="mt-3 px-1 text-[11px] font-semibold text-sky-300">
                    {isSelected ? '✦ Đang mở chi tiết bên dưới' : '✦ Nhấn để xem chi tiết mục này'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expanded Details When Partner Clicks One of the 3 Categories */}
          {selectedTrainingObj && (
            <div className="editorial-card-highlight mt-6 rounded-[2rem] p-6 md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-sky-300 uppercase">
                    ✦ Chi tiết hạng mục: {selectedTrainingObj.label}
                  </span>
                  <h4 className="font-serif-art mt-1 text-2xl font-semibold text-white">
                    {selectedTrainingObj.countLabel}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox(selectedTrainingObj.items, 0)}
                  className="btn-cobalt-pill cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
                >
                  Xem toàn màn hình ({selectedTrainingObj.items.length} ảnh)
                </button>
              </div>

              <div
                className={`grid gap-5 ${
                  selectedTrainingObj.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                }`}
              >
                {selectedTrainingObj.items.map((item, i) => (
                  <div
                    key={item.src}
                    onClick={() => openLightbox(selectedTrainingObj.items, i)}
                    className="editorial-subcard group cursor-pointer overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-sky-400/50"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h5 className="text-sm font-bold text-white">{item.title}</h5>
                      <p className="mt-1 text-xs text-blue-200/70">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ================= CHAPTER 06: TUTORING & MUSIC COMPOSITION (Item 12) ================= */}
        <section id="chapter-06" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <BookOpenCheck className="h-4 w-4" />
              <span>06 • Pedagogy &amp; Musical Artistry</span>
            </div>
            <h2 className="font-serif-art text-pearl-sheen mt-2 text-3xl font-semibold md:text-5xl">
              Giáo dục Cá nhân hóa &amp; Sáng tác Âm nhạc
            </h2>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <div className="editorial-card rounded-[2rem] p-6 md:p-7">
              <span className="text-xs font-semibold text-sky-300">
                2024 – Nay • Gia sư Học thuật 1-on-1
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-white">
                Gia sư Toán – Văn – Anh (Khối THCS Lớp 6, 7, 8, 9)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
                Phân tích lỗ hổng kiến thức của từng học sinh, chia nhỏ bài giảng giúp lấy lại gốc vững chắc. Chủ động biên soạn tài liệu ôn tập trực quan kết hợp <strong>mini-game tương tác số</strong> giúp giờ học sinh động và báo cáo tiến độ định kỳ cho phụ huynh.
              </p>
            </div>

            <div className="editorial-card rounded-[2rem] p-6 md:p-7">
              <span className="text-xs font-semibold text-sky-300">
                2022 – Nay • Huấn luyện Âm nhạc Cá nhân
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-white">
                Gia sư Guitar Đệm hát &amp; Nhạc lý Ứng dụng (1:1 &amp; Nhóm nhỏ)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
                Biên soạn giáo trình Guitar tinh gọn theo lộ trình cá nhân hóa cho người mới bắt đầu, kết hợp thực hành cảm âm và đệm hát giúp học viên nhanh chóng làm chủ nhạc cụ và tự tin biểu diễn sân khấu.
              </p>
            </div>
          </div>

          {/* Item 12: Includes Synced Scrolling Lyrics right below the player */}
          <AudioComposerStudio onOpenCover={openLightbox} />
        </section>

        {/* ================= FOOTER BOOKEND (Item 13) ================= */}
        <footer
          id="contact"
          className="relative mt-12 overflow-hidden border-t border-blue-200/15 px-4 py-24 text-center md:px-8"
        >
          <div
            className="pointer-events-none absolute bottom-[-180px] left-1/2 h-[440px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: 'var(--glow-cobalt)' }}
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="pill-tag inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>Ready for New Creative Collaborations</span>
            </span>

            <h2 className="font-serif-art text-pearl-sheen mt-4 text-6xl font-semibold tracking-tight italic sm:text-7xl md:text-8xl">
              Thank You!
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm text-blue-100/85 md:text-base">
              Cảm ơn bạn đã dành thời gian ghé thăm không gian trưng bày dự án của{' '}
              <strong className="text-white">{PROFILE.fullName}</strong>. Rất mong có cơ hội đồng hành cùng quý doanh nghiệp và đội ngũ trong các dự án sắp tới!
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-cobalt-pill inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition hover:scale-105"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-card inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:scale-105 hover:border-sky-300/60"
              >
                <Phone className="h-4 w-4 text-sky-300" />
                <span>SĐT / Zalo: {PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-card inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-105 hover:border-sky-300/60"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-4 w-4 text-sky-300" />
              </a>
            </div>

            {/* Item 13: Trimmed Messenger note & removed "Xã Hiệp Phước," */}
            <p className="mt-4 text-xs text-blue-200/70">
              Ưu tiên liên hệ công việc nhanh nhất qua{' '}
              <strong className="text-white">Zalo ({PROFILE.phone})</strong> hoặc{' '}
              <strong className="text-white">Email</strong>.
            </p>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-blue-200/15 pt-8 text-xs text-blue-200/65 sm:flex-row">
              <span>
                © 2026 {PROFILE.fullName} • {PROFILE.cityShort}
              </span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-sky-300 transition hover:text-white"
              >
                <span>Lên đầu trang</span>
                <ChevronUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </footer>
      </main>

      <LightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
export default App;
