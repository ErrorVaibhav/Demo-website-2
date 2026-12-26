import { HERO_IMAGE, KEY_STATS } from '../data/gymData';
import { GymImage } from './GymImage';

export function Hero() {
  return (
    <>
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center gap-6 items-start">
            <p className="font-mono text-xs tracking-wider text-[#FEB700] uppercase">
              Nagpur · Open 7 days · 05:00 AM – 11:00 PM
            </p>

            <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.04] tracking-[-0.03em] text-[#E3E2E7] text-balance">
              No Ego. Just Heavy Iron.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#C7C6CB] max-w-[54ch] text-pretty">
              Built for Nagpur&apos;s early-morning grinders and late-night lifters. Pro racks,
              60 kg dumbbells, sled turf, and zero pushy sales—scroll down for the monthly pass.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#equipment"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Equipment
              </a>

              <a
                href="#locations"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#343439] bg-[#1A1B20] text-[#E3E2E7] text-sm font-semibold hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Nagpur Map
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <figure className="w-full rounded-xl overflow-hidden border border-[#343439] bg-[#1A1B20] flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
                <GymImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackLabel={HERO_IMAGE.caption}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              </div>
              <figcaption className="px-6 py-4 bg-[#1F1F24] border-t border-[#343439] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#E3E2E7]">
                  {HERO_IMAGE.caption}
                </span>
                <span className="font-mono text-xs text-[#FF5A1F] tabular-nums">
                  {HERO_IMAGE.spec}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        aria-label="Gym highlights"
        className="border-y border-[#343439] bg-[#0D0E12] py-5"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {KEY_STATS.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <span
                className={`font-mono text-lg sm:text-xl font-bold tabular-nums ${
                  stat.accent === 'primary' ? 'text-[#FF5A1F]' : 'text-[#FEB700]'
                }`}
              >
                {stat.value}
              </span>
              <span className="text-xs font-semibold tracking-wide text-[#C7C6CB]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
