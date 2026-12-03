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
    <div className="editorial-card rounded-[2rem] p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="pill-tag inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
            <BookOpen className="h-3.5 w-3.5 text-sky-300" />
            <span>Interactive Lookbook • 29-Page Publication</span>
          </div>
          <h4 className="font-serif-art mt-2 text-2xl font-semibold md:text-3xl">
            Sports Drinks Catalog — Organic System
          </h4>
          <p className="mt-1 text-sm text-blue-100/75">
            Lật xem các trang tiêu biểu từ Bìa, Mục lục, Tiêu chí chất lượng đến các dòng TOP A PRO, VSportGel &amp; QUANTUM.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev - 1 + pages.length) % pages.length)}
            className="editorial-subcard flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-blue-100 transition hover:scale-105 hover:border-sky-400"
            aria-label="Trang trước"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[72px] text-center text-sm font-semibold text-blue-100 tabular-nums">
            {String(activeIdx + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % pages.length)}
            className="editorial-subcard flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-blue-100 transition hover:scale-105 hover:border-sky-400"
            aria-label="Trang sau"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div
          onClick={() => onOpenLightbox(pages, activeIdx)}
          className="editorial-subcard group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl p-4 transition hover:border-sky-400/50"
        >
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[520px] w-auto rounded-xl object-contain shadow-2xl transition duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="btn-cobalt-pill absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Phóng to toàn màn hình</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div className="editorial-subcard rounded-2xl p-5">
            <div className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
              ✦ Trang tiêu biểu {String(activeIdx + 1).padStart(2, '0')}
            </div>
            <h5 className="mt-1.5 text-lg font-bold text-white">{current.title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{current.subtitle}</p>
          </div>

          <div>
            <div className="mb-2.5 text-xs font-semibold text-blue-200/70">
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
                      isActive
                        ? 'scale-[1.03] border-sky-400 bg-blue-500/20 shadow-lg'
                        : 'border-blue-200/15 bg-[#071432]/60 opacity-65 hover:opacity-100'
                    }`}
                    title={p.title}
                  >
                    <img
                      src={p.src}
                      alt={p.title}
                      className="aspect-[3/4] w-full rounded-lg object-cover"
                      loading="lazy"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded bg-[#050d24]/85 px-1.5 py-0.5 text-[10px] font-bold text-blue-100 tabular-nums">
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
