import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/gymData';
import { EASE_OUT_EXPO } from './ScrollPrimitives';
import { GymImage } from './GymImage';

interface HeroProps {
  onOpenPassModal: () => void;
}

export function Hero({ onOpenPassModal }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[92svh] w-full flex flex-col justify-center overflow-hidden bg-[#0A0A0B]"
    >
      {/* Full-bleed parallax background */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        initial={prefersReduced ? undefined : { scale: 1.12, opacity: 0.5 }}
        animate={prefersReduced ? undefined : { scale: 1.06, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <GymImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackLabel={HERO_IMAGE.caption}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast gradient scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-[#0A0A0B]/75 via-[#0A0A0B]/55 to-[#0A0A0B]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0A0A0B]/88 via-[#0A0A0B]/45 to-transparent"
      />

      {/* Foreground hero copy */}
      <motion.div
        style={prefersReduced ? undefined : { y: copyY }}
        className="relative z-20 max-w-[1280px] w-full mx-auto px-6 pt-28 pb-24 flex flex-col items-start gap-6"
      >
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-cond text-sm tracking-[0.22em] uppercase text-[#E9C46A]"
        >
          Nagpur · Bajaj Nagar &amp; Pratap Nagar
        </motion.p>

        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="font-display font-extrabold text-[clamp(2.5rem,5.8vw,4.75rem)] leading-[1.03] tracking-[-0.03em] text-white max-w-3xl text-balance"
        >
          No Ego.
          <br />
          Just <span className="text-[#EA1C26]">Heavy Iron.</span>
        </motion.h1>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="text-base sm:text-lg leading-relaxed text-[#C7C7CF] max-w-[52ch] text-pretty"
        >
          Built for Nagpur&apos;s early-morning grinders and late-night lifters. Pro Olympic racks,
          60 kg dumbbells, 25m sled turf, and a straight ₹500/month walk-in pass.
        </motion.p>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.38, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <button
            type="button"
            onClick={onOpenPassModal}
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Lock In ₹500/mo</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <a
            href="#programs"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-sm text-white text-sm font-semibold hover:border-white/40 hover:bg-white/[0.1] transition-colors duration-150 whitespace-nowrap"
          >
            Explore Floor
          </a>
        </motion.div>

        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pt-6 border-t border-white/[0.12] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-cond tracking-[0.16em] uppercase text-[#C7C7CF]"
        >
          <span className="tabular-nums">Open 05:00 AM – 11:00 PM</span>
          <span aria-hidden="true" className="text-[#EA1C26]">·</span>
          <span className="tabular-nums">6,500 Sq Ft AC Floor</span>
          <span aria-hidden="true" className="text-[#EA1C26]">·</span>
          <span>No Lock-In Contracts</span>
        </motion.div>
      </motion.div>

      {/* Scroll Cue Mouse */}
      <motion.a
        href="#about"
        style={prefersReduced ? undefined : { opacity: cueOpacity }}
        aria-label="Scroll to about section"
        className="absolute left-1/2 -translate-x-1/2 bottom-7 z-20 hidden sm:flex flex-col items-center gap-2 text-[#A2A2AD] hover:text-white transition-colors"
      >
        <span className="w-[24px] h-[38px] rounded-[14px] border-2 border-white/25 relative block">
          <span className="absolute left-1/2 top-[7px] w-[3px] h-[7px] rounded-full bg-[#EA1C26] animate-scroll-dot" />
        </span>
        <span className="font-cond text-[11px] uppercase tracking-[0.26em]">Scroll</span>
      </motion.a>
    </section>
  );
}
