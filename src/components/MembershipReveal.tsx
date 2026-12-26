import { ArrowRight } from 'lucide-react';
import type { SavedPass } from '../data/gymData';
import { Reveal } from './ScrollPrimitives';

interface MembershipRevealProps {
  savedPass: SavedPass | null;
  onOpenPassModal: () => void;
}

export function MembershipReveal({
  savedPass,
  onOpenPassModal,
}: MembershipRevealProps) {
  return (
    <section
      id="membership"
      className="bg-[#0A0A0B] py-20 lg:py-24 px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        <Reveal y={30}>
          <div className="rounded-3xl bg-[#EA1C26] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 shadow-2xl">
            <div className="flex flex-col gap-4 max-w-xl">
              <span className="font-cond text-xs uppercase tracking-[0.22em] text-white/90">
                No Hidden Fees · Month-to-Month
              </span>

              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.03em] text-white text-balance">
                All This Iron. One Unbeatable Price.
              </h2>

              <p className="text-[15px] leading-relaxed text-white/90 text-pretty">
                Full access to every rack, dumbbell, deadlift platform, cardio machine, and sled
                turf across both Nagpur locations. Zero annual lock-in.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[330px] flex flex-col items-start lg:items-end gap-4 bg-[#0A0A0B] text-white p-8 rounded-2xl border border-white/10">
              <span className="font-cond text-xs uppercase tracking-[0.22em] text-[#E9C46A]">
                Monthly Pass
              </span>

              <div className="flex items-baseline gap-2">
                <span className="font-cond font-bold text-6xl sm:text-[68px] leading-none text-white tabular-nums">
                  ₹500
                </span>
                <span className="font-cond text-lg uppercase tracking-wider text-[#A2A2AD]">
                  / month
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenPassModal}
                className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>{savedPass ? `View Pass · ${savedPass.code}` : 'Lock In ₹500/mo'}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <p className="text-xs text-[#A2A2AD] lg:text-right">
                {savedPass
                  ? `Reserved for ${savedPass.branchName}. Show pass code at the desk.`
                  : 'Pay at the front desk on your first visit. No card required.'}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
