import { MARQUEE_WORDS } from '../data/gymData';

export function MarqueeStrip() {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrap border-y border-white/[0.09] bg-[#0F0F12] py-5 overflow-hidden select-none"
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center gap-10 font-cond text-2xl sm:text-[26px] uppercase tracking-[0.06em] whitespace-nowrap"
          >
            <strong
              className={
                idx % 2 === 0
                  ? 'text-white font-semibold'
                  : 'text-white/30 font-medium'
              }
            >
              {word}
            </strong>
            <span className="text-[#EA1C26] text-sm">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
