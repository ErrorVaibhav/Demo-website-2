import { Zap } from 'lucide-react';
import type { SavedPass } from '../data/gymData';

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
      className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-16 pt-2"
    >
      <div className="rounded-xl bg-[#FF5A1F] text-[#121317] p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
        <div className="flex flex-col gap-4 max-w-xl">
          <span className="font-mono text-xs font-bold tracking-wider uppercase text-[#121317]">
            The Drop · No Hidden Fees
          </span>

          <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.08] tracking-tight text-[#121317] text-balance">
            All This Iron. One Crazy Price.
          </h2>

          <p className="text-[15px] leading-relaxed text-[#121317]/90 text-pretty">
            Full access to every rack, dumbbell, cardio machine, and sled turf across both
            Nagpur locations. Zero annual lock-ins, zero pushy sales.
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[320px] flex flex-col items-start lg:items-end gap-4 bg-[#0D0E12] text-[#E3E2E7] p-8 rounded-xl border border-[#343439]">
          <span className="font-mono text-xs font-semibold text-[#FEB700] uppercase">
            Monthly Pass
          </span>

          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-5xl sm:text-[56px] leading-none text-[#FF5A1F] tabular-nums">
              ₹500
            </span>
            <span className="font-mono text-base text-[#C7C6CB]">
              / month
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenPassModal}
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>{savedPass ? `View Pass · ${savedPass.code}` : 'Lock In ₹500/mo'}</span>
          </button>

          {savedPass ? (
            <p className="text-xs text-[#FEB700] lg:text-right">
              Reserved for {savedPass.branchName}. Show pass code at the front desk.
            </p>
          ) : (
            <p className="text-xs text-[#C7C6CB] lg:text-right">
              Pay at the desk when you walk in. No online card needed.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
