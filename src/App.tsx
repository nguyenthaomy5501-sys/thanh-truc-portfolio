import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Camera,
  Check,
  ChevronUp,
  Clapperboard,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Mic2,
  Phone,
  Plane,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  AI_SIM_GALLERY,
  CHAPTER_INDEX,
  DESIGN_COLLECTIONS,
  EXPERIENCES,
  NAVISURG_SHOT_FLOW,
  NOVAQUANT_GALLERY,
  PROFILE,
  TRAINING_GALLERY,
  type GalleryImage,
} from './data/portfolioData';
import { LightboxModal } from './components/LightboxModal';
import { CatalogViewer } from './components/CatalogViewer';
import { AudioComposerStudio } from './components/AudioComposerStudio';

type DesignTab = 'all' | 'brand' | 'sports' | 'event';

export function App() {
  const [portraitMode, setPortraitMode] = useState<'creator' | 'executive'>('creator');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [activeSimIdx, setActiveSimIdx] = useState(0);
  const [designTab, setDesignTab] = useState<DesignTab>('all');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'aero');
  }, []);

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

  const filteredDesigns: GalleryImage[] =
    designTab === 'brand'
      ? DESIGN_COLLECTIONS.brandingAndMkt
      : designTab === 'sports'
        ? DESIGN_COLLECTIONS.sportsPosters
        : designTab === 'event'
          ? DESIGN_COLLECTIONS.photoboothAndCard
          : [
              ...DESIGN_COLLECTIONS.brandingAndMkt,
              ...DESIGN_COLLECTIONS.photoboothAndCard.slice(0, 2),
              ...DESIGN_COLLECTIONS.sportsPosters.slice(0, 3),
              ...DESIGN_COLLECTIONS.photoboothAndCard.slice(4),
            ];

  return (
    <div className="bg-blueprint-grid relative min-h-screen selection:bg-amber-400 selection:text-slate-950">
      {/* Behance-Inspired Editorial Left Vertical Spine */}
      <aside
        className="fixed top-0 left-0 z-30 hidden h-screen w-11 flex-col items-center justify-between border-r py-8 xl:flex"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-card)',
          backdropFilter: 'blur(12px)',
        }}
        aria-hidden="true"
      >
        <span className="writing-vertical font-tech text-[10px] font-bold tracking-[0.28em] uppercase opacity-70">
          NGUYỄN THỊ THANH TRÚC
        </span>
        <div className="relative h-36 w-[2px] overflow-hidden rounded-full bg-slate-500/25">
          <div
            className="w-full rounded-full transition-all duration-150"
            style={{
              height: `${scrollProgress}%`,
              background: 'var(--accent-gradient)',
            }}
          />
        </div>
        <span className="writing-vertical font-tech text-[10px] font-bold tracking-[0.28em] uppercase opacity-70">
          PORTFOLIO • 2026
        </span>
      </aside>

      {/* Floating Navigation & Palette Switcher */}
      <header className="sticky top-0 z-40 px-4 pt-3 md:px-8 xl:pl-16">
        <div className="glass-panel mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 shadow-lg md:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span
              className="font-tech flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-slate-950"
              style={{ background: 'var(--accent-gradient)' }}
            >
              TT
            </span>
            <div className="leading-tight">
              <div className="text-sm font-extrabold">{PROFILE.shortName}</div>
              <div className="text-[10px] font-medium tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>
                Creative • AI • Media
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-xs font-semibold lg:flex" style={{ color: 'var(--text-secondary)' }}>
            <a href="#profile" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              Hồ sơ &amp; Kỹ năng
            </a>
            <a href="#index-map" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              Mục lục
            </a>
            <a href="#chapter-01" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              Media Y tế
            </a>
            <a href="#chapter-03" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              AI Mô phỏng
            </a>
            <a href="#chapter-04" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              Thiết kế
            </a>
            <a href="#chapter-06" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
              Âm nhạc
            </a>
          </nav>

          {/* Quick Direct Contact Actions */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition hover:border-sky-400"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)', color: 'var(--accent-secondary)' }}
              title="Nhắn tin trực tiếp qua Zalo 0979 638 614"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Zalo</span>
            </a>

            <a
              href="#contact"
              className="rounded-full px-4 py-2 text-xs font-bold text-slate-950 shadow-md transition hover:scale-105"
              style={{ background: 'var(--accent-gradient)' }}
            >
              Liên hệ ngay
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="xl:pl-11">
        {/* ================= HERO COVER ================= */}
        <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-4 pt-12 pb-20 text-center md:px-8">
          {/* Luminous Atmospheric Planet / Radar Horizon */}
          <div
            className="animate-orb pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[640px] md:w-[640px]"
            style={{ background: 'var(--hero-orb-1)' }}
          />
          <div
            className="pointer-events-none absolute top-[22%] right-[12%] h-72 w-72 rounded-full blur-3xl"
            style={{ background: 'var(--hero-orb-2)' }}
          />
          {/* Subtle Orbital Rings */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed opacity-25 md:h-[540px] md:w-[540px]"
            style={{ borderColor: 'var(--accent-secondary)' }}
          />
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-15 md:h-[720px] md:w-[720px]"
            style={{ borderColor: 'var(--accent-primary)' }}
          />

          <div className="relative z-10 mx-auto max-w-5xl">
            <div
              className="mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase shadow-sm"
              style={{
                backgroundColor: 'var(--accent-glow)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Creative Exhibition • Edition 2026</span>
            </div>

            <p
              className="mt-6 text-sm font-bold tracking-[0.34em] uppercase md:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              NGUYỄN THỊ THANH TRÚC
            </p>

            <h1 className="font-editorial text-metallic mt-2 text-6xl leading-[0.95] font-bold tracking-tight sm:text-8xl md:text-[7.5rem]">
              PORTFOLIO
            </h1>

            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-[1px] w-12 bg-current opacity-25" />
              <span className="font-editorial text-xl italic md:text-2xl" style={{ color: 'var(--accent-primary)' }}>
                {PROFILE.signature}
              </span>
              <span className="h-[1px] w-12 bg-current opacity-25" />
            </div>

            <p
              className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed md:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Giao thoa giữa <strong style={{ color: 'var(--text-primary)' }}>tư duy hệ thống chuẩn xác</strong> của ngành Quản lý Hoạt động bay và <strong style={{ color: 'var(--text-primary)' }}>sức sáng tạo đa phương tiện</strong>: Thiết kế Ấn phẩm, Sản xuất Video Y tế, AI Storytelling triệu view, Đào tạo Thương hiệu Cá nhân &amp; Sáng tác Âm nhạc.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {PROFILE.heroRoles.map((role) => (
                <span
                  key={role}
                  className="glass-panel rounded-full px-3.5 py-1.5 text-xs font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  #{role.replace(/\s+/g, '')}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#index-map"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl transition hover:scale-105"
                style={{ background: 'var(--accent-gradient)' }}
              >
                <span>Khám phá 6 Chuyên đề Dự án</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/assets/docs/navisurg-brief-script.pdf"
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition hover:scale-105"
              >
                <FileText className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                <span>Xem Kịch bản Quay dựng NAVISURG (PDF)</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================= BEHANCE-STYLE INFINITE MARQUEE TICKER ================= */}
        <div
          className="overflow-hidden border-y py-3"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <div className="animate-marquee flex items-center gap-8 text-xs font-bold tracking-[0.28em] uppercase">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-8">
                <span>NGUYỄN THỊ THANH TRÚC</span>
                <span style={{ color: 'var(--accent-primary)' }}>✦</span>
                <span>CONTENT CREATOR</span>
                <span style={{ color: 'var(--accent-secondary)' }}>✦</span>
                <span>VISUAL &amp; PUBLICATION DESIGN</span>
                <span style={{ color: 'var(--accent-primary)' }}>✦</span>
                <span>AI STORYTELLING &amp; SIMULATION</span>
                <span style={{ color: 'var(--accent-secondary)' }}>✦</span>
                <span>TRAINING HOST</span>
                <span style={{ color: 'var(--accent-primary)' }}>✦</span>
                <span>MUSIC COMPOSER</span>
                <span style={{ color: 'var(--accent-secondary)' }}>✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= PROFILE, HONORS, SKILLS & TIMELINE ================= */}
        <section id="profile" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            {/* Left Column: Dual Portrait + Contact + Honors */}
            <div className="space-y-6">
              <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-tech text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-primary)' }}>
                    Personal Identification
                  </span>
                  <div
                    className="flex rounded-full border p-1 text-xs font-semibold"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setPortraitMode('creator')}
                      className={`cursor-pointer rounded-full px-3 py-1 transition ${
                        portraitMode === 'creator' ? 'font-bold text-slate-950' : 'opacity-70'
                      }`}
                      style={portraitMode === 'creator' ? { background: 'var(--accent-gradient)' } : undefined}
                    >
                      Creator Lens
                    </button>
                    <button
                      type="button"
                      onClick={() => setPortraitMode('executive')}
                      className={`cursor-pointer rounded-full px-3 py-1 transition ${
                        portraitMode === 'executive' ? 'font-bold text-slate-950' : 'opacity-70'
                      }`}
                      style={portraitMode === 'executive' ? { background: 'var(--accent-gradient)' } : undefined}
                    >
                      Executive
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                  <img
                    src={
                      portraitMode === 'creator'
                        ? PROFILE.portraits.creator
                        : PROFILE.portraits.executive
                    }
                    alt={PROFILE.fullName}
                    className="h-full w-full object-cover object-top transition duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <Camera className="h-3.5 w-3.5" />
                      <span>Sinh năm {PROFILE.birthYear} • TP. Hồ Chí Minh</span>
                    </div>
                    <h2 className="mt-1 text-2xl font-extrabold">{PROFILE.fullName}</h2>
                    <p className="text-xs text-slate-200">
                      Multi-disciplinary Content Creator, Visual Designer &amp; AI Innovator
                    </p>
                  </div>
                </div>

                {/* Quick Contact Bar */}
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                    className="flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition hover:scale-[1.01]"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                    title="Nhấn để sao chép SĐT / Zalo"
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                      <span>
                        {PROFILE.phone}{' '}
                        <span className="text-[10px] font-bold" style={{ color: 'var(--accent-secondary)' }}>
                          (Có Zalo)
                        </span>
                      </span>
                    </span>
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 opacity-55" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition hover:scale-[1.01]"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                    title="Nhấn để sao chép Email"
                  >
                    <span className="flex items-center gap-2 truncate font-semibold">
                      <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                      <span className="truncate">{PROFILE.email}</span>
                    </span>
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 opacity-55" />
                    )}
                  </button>
                </div>

                {/* Zalo & Facebook Direct Channels */}
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={PROFILE.zaloUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition hover:border-sky-400/60"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                      <span>Nhắn tin Zalo trực tiếp</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
                  </a>

                  <a
                    href={PROFILE.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition hover:border-amber-400/60"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                  >
                    <span className="truncate">Facebook • Kết nối Messenger</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-65" />
                  </a>
                </div>

                <div
                  className="mt-2.5 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              {/* Education & Achievements */}
              <div className="glass-panel rounded-3xl p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>
                  <GraduationCap className="h-4 w-4" />
                  <span>Học vấn &amp; Thành tích Nổi bật</span>
                </div>
                <div className="mt-4 space-y-4">
                  {PROFILE.education.map((edu) => (
                    <div
                      key={edu.title}
                      className="rounded-2xl border p-4"
                      style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-tech text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                          {edu.period}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                          style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                        >
                          {edu.tag}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold md:text-base">{edu.title}</h3>
                      <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Hello Bio + Skills + Ecosystem Badges + Career Timeline */}
            <div className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 md:p-8">
                <span className="font-tech text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-primary)' }}>
                  HELLO! XIN CHÀO
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                  Mình là <span className="text-accent-gradient">Thanh Trúc</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed md:text-base" style={{ color: 'var(--text-secondary)' }}>
                  {PROFILE.bio}
                </p>

                {/* Skill Progress Bars */}
                <div className="mt-7">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-tech text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-secondary)' }}>
                      Năng lực Chuyên môn Định lượng
                    </span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      Core Competency
                    </span>
                  </div>
                  <div className="space-y-3.5">
                    {PROFILE.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                          <span>{skill.name}</span>
                          <span className="font-tech font-bold" style={{ color: 'var(--accent-primary)' }}>
                            {skill.percent}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-500/20">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${skill.percent}%`,
                              background: 'var(--accent-gradient)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Behance-Inspired Skill Badges */}
                <div className="mt-7">
                  <div className="mb-3 font-tech text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
                    Hệ sinh thái Công cụ &amp; Nền tảng
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {PROFILE.tools.map((tool) => (
                      <div
                        key={tool.code}
                        className="rounded-2xl border p-3 transition hover:scale-[1.03]"
                        style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                      >
                        <div
                          className="font-tech inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-2 text-xs font-extrabold text-slate-950"
                          style={{ background: 'var(--accent-gradient)' }}
                        >
                          {tool.code}
                        </div>
                        <div className="mt-2 text-xs font-bold">{tool.label}</div>
                        <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {tool.desc}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Experience Timeline */}
              <div className="glass-panel rounded-3xl p-6 md:p-8">
                <div className="mb-5 flex items-center gap-2 text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent-primary)' }}>
                  <Award className="h-4 w-4" />
                  <span>Hành trình Kinh nghiệm &amp; Hoạt động (6 Vai trò)</span>
                </div>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="group rounded-2xl border p-4 transition hover:border-amber-400/50"
                      style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-tech text-xs font-bold" style={{ color: 'var(--accent-secondary)' }}>
                          {exp.period}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                          style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                        >
                          {exp.badge}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <h3 className="text-base font-extrabold">
                          {exp.role} — <span style={{ color: 'var(--accent-primary)' }}>{exp.organization}</span>
                        </h3>
                        {exp.chapterAnchor && (
                          <a
                            href={exp.chapterAnchor}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold opacity-75 transition hover:opacity-100"
                            style={{ color: 'var(--accent-secondary)' }}
                          >
                            <span>Xem dự án</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <ul className="mt-2 space-y-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {exp.highlights.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span style={{ color: 'var(--accent-primary)' }}>▸</span>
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

        {/* ================= ZIG-ZAG INTERACTIVE CHAPTER MAP ================= */}
        <section id="index-map" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:px-8">
          <div className="glass-panel-strong relative overflow-hidden rounded-3xl px-6 py-12 md:px-12">
            <div className="text-center">
              <span className="font-tech text-xs font-bold tracking-[0.28em] uppercase" style={{ color: 'var(--accent-primary)' }}>
                Exhibition Map • Mục lục Tương tác
              </span>
              <h2 className="font-editorial text-metallic mt-2 text-4xl font-bold md:text-6xl">
                6 CHUYÊN ĐỀ SÁNG TẠO
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-xs md:text-sm" style={{ color: 'var(--text-muted)' }}>
                Bố cục ziczac lấy cảm hứng từ triển lãm nghệ thuật số — nhấn vào từng chuyên đề để di chuyển trực tiếp tới khu trưng bày.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTER_INDEX.map((ch, idx) => (
                <a
                  key={ch.num}
                  href={ch.href}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    idx % 2 === 1 ? 'lg:translate-y-5' : ''
                  }`}
                  style={{
                    borderColor: 'var(--border-subtle)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-accent-gradient text-4xl font-extrabold">
                      {ch.num}
                    </span>
                    <ArrowUpRight className="h-5 w-5 opacity-45 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-extrabold tracking-wide">{ch.title}</h3>
                    <p className="mt-1 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {ch.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 01: MEDICAL VIDEO & MEDIA TEAM ================= */}
        <section id="chapter-01" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Clapperboard className="h-4 w-4" />
                <span>Chapter 01 • 06/2026 – Nay</span>
              </div>
              <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
                MEDIA &amp; SẢN XUẤT VIDEO Y TẾ
              </h2>
            </div>
            <a
              href="/assets/docs/navisurg-brief-script.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:scale-105"
              style={{ background: 'var(--accent-gradient)' }}
            >
              <FileText className="h-4 w-4" />
              <span>Mở Toàn bộ Kịch bản NAVISURG (4 Trang PDF)</span>
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.36fr_0.64fr]">
            {/* Team Card */}
            <div className="glass-panel flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src="/assets/media-team/logo-ktt.webp"
                    alt="Kíp Truyền Thông Media Team"
                    className="h-20 w-20 rounded-2xl border border-white/15 object-cover shadow-lg"
                    loading="lazy"
                  />
                  <div>
                    <span className="font-tech text-xs font-bold uppercase" style={{ color: 'var(--accent-secondary)' }}>
                      Content Creator
                    </span>
                    <h3 className="text-xl font-extrabold">Kíp Truyền Thông Media</h3>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Sáng tạo – Chất lượng – Hiệu quả
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Lên ý tưởng kịch bản, điều phối góc máy và trực tiếp sản xuất bộ video hướng dẫn lâm sàng (IFU) &amp; giới thiệu giải pháp thiết bị phẫu thuật chỉnh hình <strong>NAVISURG — Công ty Cổ phần Novamed Global</strong>.
                </p>
              </div>

              {/* KPI Metrics Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { val: '07', label: 'Phân đoạn Shot-list' },
                  { val: '08', label: 'Bối cảnh CNC & Phòng mổ' },
                  { val: '13', label: 'Hạng mục Phẫu thuật' },
                  { val: '4K', label: 'Master 16:9 • 9:16 • 1:1' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border p-3.5 text-center"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                  >
                    <div className="font-tech text-accent-gradient text-2xl font-extrabold">{kpi.val}</div>
                    <div className="mt-0.5 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7-Stage Storyboard Flow */}
            <div className="glass-panel rounded-3xl p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-extrabold md:text-xl">
                  Cấu trúc 7 Phân đoạn Quay dựng Tiêu chuẩn — Dự án NAVISURG
                </h3>
                <span className="font-tech text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  12 Sản phẩm Thương mại
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {NAVISURG_SHOT_FLOW.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-2xl border p-4 transition hover:border-amber-400/40"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-tech text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                        SHOT {s.step}
                      </span>
                      <span className="text-[11px] font-medium" style={{ color: 'var(--accent-secondary)' }}>
                        {s.spec}
                      </span>
                    </div>
                    <h4 className="mt-1 font-bold">{s.name}</h4>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 02: NOVAQUANT STUDIO FANPAGE & AI STORY ================= */}
        <section id="chapter-02" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-secondary)' }}>
              <TrendingUp className="h-4 w-4" />
              <span>Chapter 02 • NovaQuant Studio (03/2026 – 10/2026)</span>
            </div>
            <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
              AI STORYTELLING &amp; HỆ THỐNG FANPAGE TRIỆU VIEW
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed md:text-base" style={{ color: 'var(--text-secondary)' }}>
              Sáng tác truyện tiếng Anh hướng tới độc giả quốc tế, đồng bộ hóa hình ảnh &amp; video minh họa bằng AI và trực tiếp vận hành hệ thống Fanpage điều hướng traffic chuyển đổi cao — ghi nhận hàng loạt Reels bùng nổ <strong>1.3M, 121K, 116K, 114K, 108K lượt xem</strong>.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-4 md:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {NOVAQUANT_GALLERY.map((item, idx) => (
                <div
                  key={item.src}
                  onClick={() => openLightbox(NOVAQUANT_GALLERY, idx)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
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
                    <div className="font-tech text-[11px] font-bold uppercase" style={{ color: 'var(--accent-primary)' }}>
                      Case Proof 0{idx + 1}
                    </div>
                    <h3 className="mt-0.5 text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 03: AVIATION × AI CODING SIMULATION ================= */}
        <section id="chapter-03" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-primary)' }}>
              <Plane className="h-4 w-4" />
              <span>Chapter 03 • Aviation Operations × AI Coding</span>
            </div>
            <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
              MÔ PHỎNG ĐỊNH TUYẾN NHÀ GA QUỐC TẾ TSN
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed md:text-base" style={{ color: 'var(--text-secondary)' }}>
              Ứng dụng AI Coding xây dựng giao diện mô phỏng thuật toán <strong>TDOPTW-STP</strong> cho đồ án nghiên cứu tại Cảng Hàng không Quốc tế Tân Sơn Nhất: tính toán lộ trình di chuyển đa tầng, thời gian thủ tục và kiểm soát mốc an toàn T-60 trước giờ bay.
            </p>
          </div>

          <div className="glass-panel-strong rounded-3xl p-5 md:p-8">
            <div className="mb-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {AI_SIM_GALLERY.map((sim, idx) => {
                const active = idx === activeSimIdx;
                return (
                  <button
                    key={sim.src}
                    type="button"
                    onClick={() => setActiveSimIdx(idx)}
                    className="cursor-pointer rounded-2xl border p-3.5 text-left transition"
                    style={{
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      background: active ? 'var(--accent-glow)' : 'var(--bg-secondary)',
                    }}
                  >
                    <div className="flex items-center gap-2 font-tech text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                      <Cpu className="h-3.5 w-3.5" />
                      <span>MODULE 0{idx + 1}</span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-bold">{sim.title}</div>
                  </button>
                );
              })}
            </div>

            <div
              onClick={() => openLightbox(AI_SIM_GALLERY, activeSimIdx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border"
              style={{ borderColor: 'var(--border-subtle)', background: '#070b14' }}
            >
              <img
                src={AI_SIM_GALLERY[activeSimIdx].src}
                alt={AI_SIM_GALLERY[activeSimIdx].title}
                className="w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/75 px-5 py-4 text-white">
                <div>
                  <h3 className="text-sm font-bold md:text-base">
                    {AI_SIM_GALLERY[activeSimIdx].title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {AI_SIM_GALLERY[activeSimIdx].subtitle}
                  </p>
                </div>
                <span className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950">
                  Nhấn để phóng to HD
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 04: VISUAL DESIGN & PUBLICATION EXHIBITION ================= */}
        <section id="chapter-04" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-secondary)' }}>
                <Layers className="h-4 w-4" />
                <span>Chapter 04 • Multi-Industry Graphic &amp; Print Showcase</span>
              </div>
              <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
                BRANDING, KEY VISUAL &amp; ẤN PHẨM
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-1.5 rounded-2xl border p-1.5"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
            >
              {[
                { id: 'all', label: 'Tất cả Tiêu biểu' },
                { id: 'brand', label: 'Brand & Mỹ phẩm' },
                { id: 'sports', label: 'Poster Giải Thể thao (6)' },
                { id: 'event', label: 'Photobooth & Membership' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDesignTab(tab.id as DesignTab)}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    designTab === tab.id ? 'text-slate-950 shadow-md' : 'opacity-75 hover:opacity-100'
                  }`}
                  style={designTab === tab.id ? { background: 'var(--accent-gradient)' } : undefined}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bento Exhibition Grid */}
          <div className="glass-panel mb-10 rounded-3xl p-5 md:p-7">
            <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {filteredDesigns.map((item, idx) => (
                <div
                  key={item.src}
                  onClick={() => openLightbox(filteredDesigns, idx)}
                  className="group break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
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
                    <h3 className="text-sm font-extrabold">{item.title}</h3>
                    {item.subtitle && (
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 29-Page Sports Drinks Catalog Flipbook */}
          <CatalogViewer
            pages={DESIGN_COLLECTIONS.catalogPages}
            onOpenLightbox={openLightbox}
          />
        </section>

        {/* ================= CHAPTER 05: TRAINING HOST & SERIES 21 DAYS ================= */}
        <section id="chapter-05" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Mic2 className="h-4 w-4" />
                <span>Chapter 05 • Strong-System Team (11/2025 – 02/2026)</span>
              </div>
              <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
                TRAINING HOST — SERIES 21 NGÀY XÂY KÊNH
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed md:text-base" style={{ color: 'var(--text-secondary)' }}>
                Thiết kế toàn bộ lộ trình học liệu (Roadmap, Schedule, Slide Deck <em>"Quay Phiêu – Chụp Cuốn"</em> &amp; <em>"Nhật ký Khám kênh"</em>) đồng thời trực tiếp đứng lớp dẫn dắt hơn <strong>30 học viên</strong> xây dựng kênh thương hiệu cá nhân thành công từ con số 0.
              </p>
            </div>
            <div
              className="flex items-center gap-3 rounded-2xl border px-5 py-3"
              style={{ borderColor: 'var(--border-strong)', background: 'var(--accent-glow)' }}
            >
              <Users className="h-6 w-6" style={{ color: 'var(--accent-primary)' }} />
              <div>
                <div className="font-tech text-xl font-extrabold">30+ Học viên</div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Xây kênh cá nhân thành công
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TRAINING_GALLERY.map((item, idx) => (
              <div
                key={item.src}
                onClick={() => openLightbox(TRAINING_GALLERY, idx)}
                className={`group cursor-pointer overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  idx < 2 ? 'lg:col-span-2' : ''
                }`}
                style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
              >
                <div className={idx < 2 ? 'aspect-[16/11] overflow-hidden' : 'aspect-[4/3] overflow-hidden'}>
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CHAPTER 06: TUTORING & MUSIC COMPOSITION ================= */}
        <section id="chapter-06" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 font-tech text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--accent-secondary)' }}>
              <BookOpenCheck className="h-4 w-4" />
              <span>Chapter 06 • Pedagogy &amp; Musical Artistry</span>
            </div>
            <h2 className="font-editorial text-metallic mt-1 text-4xl font-bold md:text-6xl">
              GIÁO DỤC CÁ NHÂN HÓA &amp; SÁNG TÁC ÂM NHẠC
            </h2>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-6 md:p-7">
              <span className="font-tech text-xs font-bold uppercase" style={{ color: 'var(--accent-primary)' }}>
                2024 – Nay • Gia sư Học thuật 1-on-1
              </span>
              <h3 className="mt-1.5 text-xl font-extrabold">
                Gia sư Toán – Văn – Anh (Khối THCS Lớp 6, 7, 8, 9)
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Phân tích lỗ hổng kiến thức của từng học sinh, chia nhỏ bài giảng giúp lấy lại gốc vững chắc. Chủ động biên soạn tài liệu ôn tập trực quan kết hợp <strong>mini-game tương tác số</strong> giúp giờ học sinh động và báo cáo tiến độ định kỳ cho phụ huynh.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 md:p-7">
              <span className="font-tech text-xs font-bold uppercase" style={{ color: 'var(--accent-secondary)' }}>
                2022 – Nay • Huấn luyện Âm nhạc Cá nhân
              </span>
              <h3 className="mt-1.5 text-xl font-extrabold">
                Gia sư Guitar Đệm hát &amp; Nhạc lý Ứng dụng (1:1 &amp; Nhóm nhỏ)
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Biên soạn giáo trình Guitar tinh gọn theo lộ trình cá nhân hóa cho người mới bắt đầu, kết hợp thực hành cảm âm và đệm hát giúp học viên nhanh chóng làm chủ nhạc cụ và tự tin biểu diễn sân khấu.
              </p>
            </div>
          </div>

          {/* Interactive Music Composer Turntable */}
          <AudioComposerStudio onOpenCover={openLightbox} />
        </section>

        {/* ================= THANK YOU BOOKEND & CONTACT FOOTER ================= */}
        <footer id="contact" className="relative mt-12 overflow-hidden border-t px-4 py-24 text-center md:px-8" style={{ borderColor: 'var(--border-subtle)' }}>
          <div
            className="pointer-events-none absolute bottom-[-160px] left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: 'var(--hero-orb-1)' }}
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="font-tech text-xs font-bold tracking-[0.3em] uppercase" style={{ color: 'var(--accent-primary)' }}>
              Ready for New Creative Collaborations
            </span>
            <h2 className="font-editorial text-metallic mt-3 text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl">
              THANK YOU!
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm md:text-base" style={{ color: 'var(--text-secondary)' }}>
              Cảm ơn bạn đã dành thời gian ghé thăm không gian trưng bày dự án của <strong>{PROFILE.fullName}</strong>. Rất mong có cơ hội đồng hành cùng quý doanh nghiệp và đội ngũ trong các dự án sắp tới!
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl transition hover:scale-105"
                style={{ background: 'var(--accent-gradient)' }}
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition hover:scale-105"
              >
                <Phone className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                <span>SĐT / Zalo: {PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition hover:scale-105"
              >
                <span>Facebook (Messenger)</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
              </a>
            </div>
            <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              Ưu tiên liên hệ công việc nhanh nhất qua <strong>Zalo ({PROFILE.phone})</strong> hoặc <strong>Email</strong> • Có thể kết nối qua Messenger Facebook cá nhân.
            </p>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
              <span>© 2026 {PROFILE.fullName} • {PROFILE.location}</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-1.5 font-bold transition hover:opacity-100"
                style={{ color: 'var(--accent-primary)' }}
              >
                <span>Lên đầu trang</span>
                <ChevronUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* Fullscreen Lightbox */}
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
