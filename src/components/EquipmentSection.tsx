import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import {
  EQUIPMENT_ITEMS,
  PROGRAM_CARDS,
  type EquipmentFilter,
  type EquipmentItem,
} from '../data/gymData';
import { GymImage } from './GymImage';
import { EASE_OUT_EXPO, Reveal } from './ScrollPrimitives';

interface ScrollEquipmentCardProps {
  item: EquipmentItem;
  index: number;
  onSelect: (item: EquipmentItem) => void;
}

function ScrollEquipmentCard({ item, index, onSelect }: ScrollEquipmentCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 99%', 'end 4%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    mass: 0.35,
  });

  const colOffset = (index % 4) * 0.035;
  const opacity = useTransform(
    smoothProgress,
    [0, 0.16 + colOffset, 0.86, 1],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    smoothProgress,
    [0, 0.22 + colOffset, 0.86, 1],
    [36, 0, 0, -18]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.22 + colOffset, 0.86, 1],
    [0.94, 1, 1, 0.96]
  );

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -12 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className="h-full"
    >
      <motion.button
        type="button"
        style={prefersReduced ? undefined : { opacity, y, scale }}
        whileHover={prefersReduced ? undefined : { y: -5 }}
        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
        onClick={() => onSelect(item)}
        className="group w-full text-left flex flex-col gap-3 p-6 rounded-xl border border-white/[0.09] bg-[#16161A] hover:border-[#EA1C26]/70 hover:bg-[#1D1D22] transition-colors duration-200 h-full cursor-pointer will-change-transform"
      >
        <div className="flex items-start justify-between gap-3 w-full">
          <h4 className="text-base font-bold text-white group-hover:text-[#EA1C26] transition-colors duration-150">
            {item.name}
          </h4>
          <span className="font-cond text-xs tracking-wider text-[#EA1C26] tabular-nums whitespace-nowrap shrink-0">
            {item.countLabel}
          </span>
        </div>
        <p className="text-[13px] leading-relaxed text-[#A2A2AD]">
          {item.description}
        </p>
        <span className="mt-auto pt-2 inline-flex items-center gap-1 font-cond text-xs uppercase tracking-[0.14em] text-[#C7C7CF] group-hover:text-white transition-colors">
          <span>Specs</span>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#EA1C26] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </motion.button>
    </motion.div>
  );
}

const TABS: { id: EquipmentFilter; label: string }[] = [
  { id: 'all', label: 'All Zones' },
  { id: 'strength', label: 'Strength' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'functional', label: 'Functional' },
];

export function EquipmentSection() {
  const [activeTab, setActiveTab] = useState<EquipmentFilter>('all');
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem]);

  const filteredItems =
    activeTab === 'all'
      ? EQUIPMENT_ITEMS
      : EQUIPMENT_ITEMS.filter((item) => item.zone === activeTab);

  const handleProgramClick = (zone: EquipmentFilter) => {
    setActiveTab(zone);
    document.getElementById('equipment-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(index + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(index - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <section id="programs" className="bg-[#0A0A0B] py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-16">
        {/* Heading + 3 Dramatic Overlay Program Cards */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <Reveal y={18}>
              <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
                Training Zones &amp; Programs
              </p>
            </Reveal>
            <Reveal delay={0.08} y={24}>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance">
                Zones built for heavy strength and high-output conditioning.
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PROGRAM_CARDS.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 0.1} y={28} className="h-full">
                <button
                  type="button"
                  onClick={() => handleProgramClick(card.filterTarget)}
                  className="group relative w-full h-[380px] sm:h-[420px] rounded-2xl overflow-hidden border border-white/[0.09] hover:border-white/25 text-left flex flex-col justify-end transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer"
                >
                  <div className="absolute inset-0 z-0">
                    <GymImage
                      src={card.image}
                      alt={card.alt}
                      fallbackLabel={card.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-gradient-to-b from-[#0A0A0B]/15 via-[#0A0A0B]/55 to-[#0A0A0B]/95"
                  />

                  <div className="relative z-20 p-6 flex flex-col gap-2">
                    <span className="font-cond text-xs uppercase tracking-[0.22em] text-[#EA1C26] tabular-nums">
                      {card.index} · Zone
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C7C7CF] line-clamp-2">
                      {card.description}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A2A2AD]">
                      {card.highlights.map((h, i) => (
                        <span key={h} className="inline-flex items-center gap-3">
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                    <span className="pt-2 inline-flex items-center gap-1.5 font-cond text-xs uppercase tracking-[0.18em] text-white">
                      <span>Inspect Equipment</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#EA1C26] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interactive Filterable Equipment Lineup */}
        <div
          id="equipment-grid"
          className="pt-14 border-t border-white/[0.09] flex flex-col gap-8 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <Reveal y={18}>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Complete Equipment Lineup
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A2A2AD]">
                  Filter by zone and select any station for floor specifications.
                </p>
              </div>
            </Reveal>

            <div
              role="tablist"
              aria-label="Equipment zones"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#16161A] border border-white/[0.09] w-fit"
            >
              {TABS.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected ? 'text-white' : 'text-[#A2A2AD] hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="equipment-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#EA1C26]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <ScrollEquipmentCard
                  key={`${activeTab}-${item.id}`}
                  item={item}
                  index={idx}
                  onSelect={setSelectedItem}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Animated Specs Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.name} specifications`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#0A0A0B]/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#16161A] overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 bg-[#0F0F12] border-b border-white/[0.09] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-cond text-xs tracking-[0.16em] text-[#EA1C26] tabular-nums shrink-0">
                    {selectedItem.countLabel}
                  </span>
                  <span className="text-xs text-[#A2A2AD] capitalize">
                    {selectedItem.zone} zone
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close specifications"
                  className="w-9 h-9 rounded-full border border-white/15 bg-[#1D1D22] text-white hover:border-[#EA1C26] hover:text-[#EA1C26] flex items-center justify-center transition-colors duration-150 shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedItem.name}
                  </h3>
                  <p className="font-cond text-xs uppercase tracking-[0.16em] text-[#E9C46A]">
                    {selectedItem.brandNote}
                  </p>
                  <p className="text-sm leading-relaxed text-[#C7C7CF] pt-1">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="border-t border-white/[0.09] pt-4 flex flex-col gap-2">
                  <h4 className="font-cond text-xs uppercase tracking-[0.18em] text-white">
                    Floor Specifications
                  </h4>
                  <ul className="flex flex-col gap-1.5 text-sm text-[#C7C7CF]">
                    {selectedItem.details.map((detail) => (
                      <li key={detail} className="leading-snug">
                        · {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#0F0F12] border border-white/[0.09] px-4 py-3 text-xs leading-relaxed text-[#C7C7CF]">
                  <span className="font-semibold text-[#E9C46A]">Peak-hour tip: </span>
                  {selectedItem.peakTip}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
