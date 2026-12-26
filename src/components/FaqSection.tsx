import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/gymData';
import { EASE_OUT_EXPO, Reveal } from './ScrollPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#0F0F12] border-t border-white/[0.09] py-20 lg:py-28"
    >
      <div className="max-w-[920px] mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 text-center items-center">
          <Reveal y={16}>
            <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
              Quick Answers
            </p>
          </Reveal>
          <Reveal delay={0.06} y={22}>
            <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.2vw,2.6rem)] leading-tight tracking-[-0.025em] text-white">
              Frequently asked questions
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={24}>
          <div className="rounded-2xl border border-white/[0.09] bg-[#16161A] divide-y divide-white/[0.08] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <span className="text-base font-semibold text-white">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="text-[#EA1C26] shrink-0"
                    >
                      <Plus className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#A2A2AD] max-w-[68ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
