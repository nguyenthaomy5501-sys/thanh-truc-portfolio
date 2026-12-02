import { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { GalleryImage } from '../data/portfolioData';

interface CatalogViewerProps {
  pages: GalleryImage[];
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
}

export function CatalogViewer({ pages, onOpenLightbox }: CatalogViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = pages[activeIdx];

  return (
    <div className="glass-panel rounded-3xl p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase"
            style={{
              backgroundColor: 'var(--accent-glow)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Interactive Lookbook • 29-Page Publication</span>
          </div>
          <h4 className="mt-2 text-xl font-bold md:text-2xl">
            Sports Drinks Catalog — Organic System
          </h4>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            Lật xem các trang tiêu biểu từ Bìa, Mục lục, Tiêu chí chất lượng đến các dòng TOP A PRO, VSportGel &amp; QUANTUM.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev - 1 + pages.length) % pages.length)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition hover:scale-105"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
            aria-label="Trang trước"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-tech min-w-[72px] text-center text-sm font-bold">
            {String(activeIdx + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % pages.length)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition hover:scale-105"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
            aria-label="Trang sau"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Featured Spread */}
        <div
          onClick={() => onOpenLightbox(pages, activeIdx)}
          className="group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl border p-4 transition"
          style={{
            borderColor: 'var(--border-subtle)',
            background: 'var(--bg-secondary)',
          }}
        >
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[520px] w-auto rounded-xl object-contain shadow-2xl transition duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur-md transition group-hover:bg-amber-500 group-hover:text-slate-950">
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Phóng to toàn màn hình</span>
          </div>
        </div>

        {/* Page Info & Thumbnails */}
        <div className="flex flex-col justify-between gap-5">
          <div
            className="rounded-2xl border p-5"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
          >
            <div
              className="font-tech text-xs font-bold tracking-widest uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              Highlight Page {String(activeIdx + 1).padStart(2, '0')}
            </div>
            <h5 className="mt-1.5 text-lg font-bold">{current.title}</h5>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {current.subtitle}
            </p>
          </div>

          <div>
            <div className="mb-2.5 text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>
              Chọn nhanh trang ấn phẩm:
            </div>
            <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 lg:grid-cols-4">
              {pages.map((p, i) => {
                const isActive = i === activeIdx;
                return (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`group relative cursor-pointer overflow-hidden rounded-xl border p-1 transition ${
                      isActive ? 'scale-[1.03] shadow-lg' : 'opacity-65 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      background: 'var(--bg-secondary)',
                    }}
                    title={p.title}
                  >
                    <img
                      src={p.src}
                      alt={p.title}
                      className="aspect-[3/4] w-full rounded-lg object-cover"
                      loading="lazy"
                    />
                    <span className="font-tech absolute right-1.5 bottom-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
