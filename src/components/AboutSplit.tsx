import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/gymData';
import rackFloorImg from '../assets/images/gallery_rack_floor_1798266379290.jpg';
import demoDeadliftChalk from '../assets/images/demo_deadlift_chalk.jpg';
import { GymImage } from './GymImage';
import { Reveal } from './ScrollPrimitives';

export function AboutSplit() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const backImgY = useTransform(scrollYProgress, [0, 1], [-22, 26]);
  const frontImgY = useTransform(scrollYProgress, [0, 1], [36, -28]);

  return (
    <section id="about" className="bg-[#0A0A0B] py-20 lg:py-28 overflow-hidden">
      <div
        ref={containerRef}
        className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
      >
        {/* Overlapping parallax media stack */}
        <div className="lg:col-span-6 relative pb-10 sm:pb-16">
          <motion.div
            style={prefersReduced ? undefined : { y: backImgY }}
            className="rounded-2xl overflow-hidden border border-white/[0.09] bg-[#16161A] shadow-2xl w-[88%] will-change-transform"
          >
            <GymImage
              src={rackFloorImg}
              alt="Row of matte black Olympic power racks and adjustable benches inside Ironhouse Nagpur"
              fallbackLabel="Main Rack Floor"
              className="w-full aspect-[4/3] object-cover"
            />
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: frontImgY }}
            className="absolute right-0 bottom-0 w-[56%] sm:w-[52%] rounded-2xl overflow-hidden border-2 border-[#0A0A0B] bg-[#16161A] shadow-2xl will-change-transform"
          >
            <GymImage
              src={demoDeadliftChalk}
              alt="Heavy barbell deadlift setup with chalk footprints on black rubber gym flooring"
              fallbackLabel="Deadlift Zone"
              className="w-full aspect-[4/3] object-cover"
            />
          </motion.div>

          <div className="absolute top-5 right-4 sm:right-6 bg-[#EA1C26] text-white rounded-xl px-5 py-3.5 shadow-xl">
            <div className="font-cond text-3xl font-bold leading-none tabular-nums">₹500</div>
            <div className="font-cond text-[11px] uppercase tracking-[0.18em] text-white/90 mt-1">
              Monthly Pass
            </div>
          </div>
        </div>

        {/* Narrative column */}
        <div className="lg:col-span-6 flex flex-col gap-6 items-start">
          <Reveal y={20}>
            <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
              About Ironhouse Nagpur
            </p>
          </Reveal>

          <Reveal delay={0.08} y={24}>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-white text-balance">
              Serious iron for Nagpur&apos;s early risers and late-night lifters.
            </h2>
          </Reveal>

          <Reveal delay={0.14} y={20}>
            <p className="text-base leading-relaxed text-[#C7C7CF] max-w-[54ch]">
              No mirrors-only lounge or locked annual memberships. We built two full AC training
              floors around heavy racks, calibrated plates, and room to pull properly.
            </p>
          </Reveal>

          <div className="w-full flex flex-col divide-y divide-white/[0.09] border-t border-white/[0.09] pt-2">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={0.16 + idx * 0.08} y={18}>
                <div className="py-4 flex items-start gap-4">
                  <span className="font-cond text-sm font-semibold tracking-[0.14em] text-[#EA1C26] tabular-nums pt-0.5 shrink-0">
                    {pillar.index}.
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-[#A2A2AD]">{pillar.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28} y={16}>
            <a
              href="#branches"
              className="group inline-flex items-center gap-2 font-cond text-sm uppercase tracking-[0.16em] text-white hover:text-[#EA1C26] transition-colors"
            >
              <span>See Nagpur Branches</span>
              <ArrowRight
                className="w-4 h-4 text-[#EA1C26] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
