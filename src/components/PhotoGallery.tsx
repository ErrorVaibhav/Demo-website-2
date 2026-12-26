import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/gymData';
import { GymImage } from './GymImage';

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="photos"
      className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16 flex flex-col gap-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-[#E3E2E7]">
            Inside the Gym
          </h2>
          <p className="text-[15px] text-[#C7C6CB]">
            Clean racks, loud playlists, AC floor—click any photo to inspect zone specs.
          </p>
        </div>
        <span className="font-mono text-xs text-[#FF5A1F] tabular-nums whitespace-nowrap shrink-0">
          Photo Gallery · 01–04
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group text-left rounded-xl overflow-hidden border border-[#343439] bg-[#1A1B20] flex flex-col hover:border-[#FF5A1F] transition-colors duration-150 cursor-pointer"
          >
            <div className="w-full h-56 overflow-hidden bg-[#0D0E12]">
              <GymImage
                src={photo.src}
                alt={photo.alt}
                fallbackLabel={photo.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 border-t border-[#343439] flex flex-col gap-1 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-[#E3E2E7] group-hover:text-[#FF5A1F] transition-colors duration-150">
                  {photo.title}
                </span>
                <span className="font-mono text-xs text-[#919095] tabular-nums shrink-0">
                  {photo.index}
                </span>
              </div>
              <span className="text-[13px] text-[#C7C6CB]">
                {photo.subtitle}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={close}
          className="fixed inset-0 z-50 bg-[#0D0E12]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-xl border border-[#343439] bg-[#1A1B20] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 bg-[#0D0E12] border-b border-[#343439] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#FF5A1F] tabular-nums shrink-0">
                  {activePhoto.index} / 0{GALLERY_PHOTOS.length}
                </span>
                <span className="text-sm font-semibold text-[#E3E2E7] truncate">
                  {activePhoto.title}
                </span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#343439] bg-[#1F1F24] text-[#E3E2E7] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors duration-150 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0D0E12] aspect-[16/10] w-full overflow-hidden">
              <GymImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0D0E12]/80 border border-[#343439] text-[#E3E2E7] hover:border-[#FF5A1F] hover:text-[#FF5A1F] flex items-center justify-center transition-colors duration-150"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0D0E12]/80 border border-[#343439] text-[#E3E2E7] hover:border-[#FF5A1F] hover:text-[#FF5A1F] flex items-center justify-center transition-colors duration-150"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-5 bg-[#1F1F24] border-t border-[#343439]">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs text-[#FEB700]">
                  {activePhoto.zoneLabel}
                </span>
                <h3 className="font-display text-xl font-bold text-[#E3E2E7]">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#C7C6CB]">{activePhoto.subtitle}</p>
              </div>
              <ul className="flex flex-col gap-1.5 text-[13px] text-[#C7C6CB] sm:max-w-sm">
                {activePhoto.specs.map((spec) => (
                  <li key={spec} className="leading-snug">
                    · {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
