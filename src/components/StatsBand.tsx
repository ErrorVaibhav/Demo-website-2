import { ANIMATED_STATS } from '../data/gymData';
import { CountUp, Reveal } from './ScrollPrimitives';

export function StatsBand() {
  return (
    <section
      aria-label="Gym numbers"
      className="bg-[#0F0F12] border-y border-white/[0.09] py-14 lg:py-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
        {ANIMATED_STATS.map((stat, idx) => (
          <Reveal key={stat.label} delay={idx * 0.08} y={20}>
            <div className="flex flex-col items-start md:items-center gap-1.5 md:text-center border-b md:border-b-0 md:border-r last:border-0 border-white/[0.09] pb-4 md:pb-0 md:pr-6">
              <CountUp
                target={stat.target}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="font-cond font-bold text-4xl sm:text-5xl lg:text-6xl leading-none text-white"
              />
              <span className="font-cond text-xs uppercase tracking-[0.2em] text-[#A2A2AD]">
                {stat.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
