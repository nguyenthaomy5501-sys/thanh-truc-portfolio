import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import type { GalleryImage } from '../data/portfolioData';

interface LightboxModalProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, images.length, onClose, onNavigate]);

  if (currentIndex === null || !images[currentIndex]) return null;
  const current = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/25"
        aria-label="Đóng cửa sổ xem ảnh"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + images.length) % images.length);
            }}
            className="absolute left-4 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-amber-400 hover:bg-black/90 md:left-8"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % images.length);
            }}
            className="absolute right-4 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-amber-400 hover:bg-black/90 md:right-8"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/50 p-2 shadow-2xl">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-white backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <ZoomIn className="h-3.5 w-3.5" />
              <span>
                Ấn phẩm {currentIndex + 1} / {images.length}
              </span>
            </div>
            <h4 className="mt-0.5 text-base font-bold md:text-lg">{current.title}</h4>
            {current.subtitle && (
              <p className="mt-0.5 text-xs text-slate-300 md:text-sm">{current.subtitle}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
