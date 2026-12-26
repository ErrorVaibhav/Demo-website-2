import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/gymData';
import { GymImage } from './GymImage';
import { EASE_OUT_EXPO, Reveal } from './ScrollPrimitives';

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
    <section id="gallery" className="bg-[#0A0A0B] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Reveal y={16}>
              <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
                Floor Tour
              </p>
            </Reveal>
            <Reveal delay={0.06} y={22}>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white">
                Step inside.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} y={16}>
            <span className="font-cond text-xs uppercase tracking-[0.2em] text-[#A2A2AD] tabular-nums whitespace-nowrap shrink-0">
              Gallery · 01–04
            </span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {GALLERY_PHOTOS.map((photo, index) => (
            <Reveal key={photo.id} delay={index * 0.08} y={26} className="h-full">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/[0.09] hover:border-[#EA1C26]/70 text-left flex flex-col justify-end transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="absolute inset-0 z-0">
                  <GymImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.title}
                    className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-110`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0A0B]/92 via-[#0A0A0B]/25 to-transparent"
                />
                <div className="relative z-20 p-5 flex flex-col gap-0.5">
                  <span className="font-cond text-[11px] uppercase tracking-[0.2em] text-[#EA1C26] tabular-nums">
                    {photo.index} · {photo.zoneLabel}
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    {photo.title}
                  </span>
                  <span className="text-xs text-[#C7C7CF]">{photo.subtitle}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-[#0A0A0B]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#16161A] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-[#0F0F12] border-b border-white/[0.09] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-cond text-xs tracking-[0.18em] text-[#EA1C26] tabular-nums shrink-0">
                    {activePhoto.index} / 0{GALLERY_PHOTOS.length}
                  </span>
                  <span className="text-sm font-semibold text-white truncate">
                    {activePhoto.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close photo preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-[#1D1D22] text-white hover:border-[#EA1C26] hover:text-[#EA1C26] transition-colors duration-150 shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#0A0A0B] aspect-[16/10] w-full overflow-hidden">
                <GymImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fallbackLabel={activePhoto.title}
                  className={`w-full h-full object-cover ${activePhoto.objectPosition || 'object-center'}`}
                />
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0A0B]/80 border border-white/15 text-white hover:border-[#EA1C26] hover:text-[#EA1C26] flex items-center justify-center transition-colors duration-150"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A0A0B]/80 border border-white/15 text-white hover:border-[#EA1C26] hover:text-[#EA1C26] flex items-center justify-center transition-colors duration-150"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-5 bg-[#16161A] border-t border-white/[0.09]">
                <div className="flex flex-col gap-1">
                  <span className="font-cond text-xs uppercase tracking-[0.18em] text-[#E9C46A]">
                    {activePhoto.zoneLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-[#A2A2AD]">{activePhoto.subtitle}</p>
                </div>
                <ul className="flex flex-col gap-1.5 text-[13px] text-[#C7C7CF] sm:max-w-sm">
                  {activePhoto.specs.map((spec) => (
                    <li key={spec} className="leading-snug">
                      · {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
