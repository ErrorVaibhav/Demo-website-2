import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { GYM_BRANCHES, type BranchId } from '../data/gymData';

interface LocationsSectionProps {
  selectedBranch: BranchId;
  onSelectBranch: (branchId: BranchId) => void;
}

const BRANCH_LIST = [GYM_BRANCHES.bajaj, GYM_BRANCHES.pratap];

export function LocationsSection({
  selectedBranch,
  onSelectBranch,
}: LocationsSectionProps) {
  const active = GYM_BRANCHES[selectedBranch];

  return (
    <section
      id="locations"
      className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-16 flex flex-col gap-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-[#E3E2E7]">
            Nagpur Locations &amp; Gym Timings
          </h2>
          <p className="text-[15px] text-[#C7C6CB]">
            Select a pin on the Nagpur map to switch branches and view daily timings.
          </p>
        </div>
        <span className="font-mono text-xs text-[#FEB700] tabular-nums whitespace-nowrap shrink-0">
          Open 7 days a week
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-xl border border-[#343439] bg-[#1A1B20] overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 bg-[#1F1F24] border-b border-[#343439] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#E3E2E7]">
                Google Maps · Nagpur
              </span>
            </div>
            <span className="font-mono text-xs text-[#C7C6CB] tabular-nums">
              {active.coords}
            </span>
          </div>

          <div className="relative flex-1 min-h-[320px] sm:min-h-[360px] bg-[#0D0E12] overflow-hidden">
            <svg
              viewBox="0 0 700 380"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full absolute inset-0"
              aria-hidden="true"
            >
              <rect width="700" height="380" fill="#121317" />
              <path
                d="M20,40 Q90,20 130,90 T80,170 Q20,160 20,40 Z"
                fill="#1F1F24"
              />
              <rect x="460" y="55" width="90" height="65" rx="8" fill="#1F1F24" />
              <path d="M0,140 L700,195" stroke="#292A2E" strokeWidth="10" fill="none" />
              <path d="M0,300 L700,250" stroke="#292A2E" strokeWidth="12" fill="none" />
              <path d="M210,0 L260,380" stroke="#292A2E" strokeWidth="9" fill="none" />
              <path d="M470,0 L430,380" stroke="#292A2E" strokeWidth="8" fill="none" />
              <path d="M120,0 L150,380" stroke="#1A1B20" strokeWidth="4" fill="none" />
              <path d="M0,220 L700,210" stroke="#1A1B20" strokeWidth="4" fill="none" />
              <text
                x="275"
                y="156"
                fill="#C7C6CB"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                South Ambazari Rd
              </text>
              <text
                x="445"
                y="264"
                fill="#C7C6CB"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11"
                fontWeight="600"
              >
                Ring Road · Khamla Sq
              </text>
              <text
                x="470"
                y="92"
                fill="#C7C6CB"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
              >
                Sitabuldi / Zero Mile
              </text>
              <text
                x="42"
                y="105"
                fill="#C7C6CB"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
              >
                Ambazari Lake
              </text>
            </svg>

            {BRANCH_LIST.map((branch) => {
              const isSelected = branch.id === selectedBranch;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  aria-pressed={isSelected}
                  className={`absolute ${branch.pinPositionClass} flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-transform duration-150 hover:scale-105 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#FF5A1F] text-[#121317] shadow-lg'
                      : 'bg-[#292A2E] text-[#E3E2E7] border border-[#343439] hover:border-[#FF5A1F]'
                  }`}
                >
                  <MapPin
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? 'text-[#121317]' : 'text-[#FF5A1F]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Location {branch.code} · {branch.shortName}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-5 bg-[#1F1F24] border-t border-[#343439] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-base font-bold text-[#E3E2E7]">
                {active.fullName}
              </span>
              <span className="text-[13px] text-[#C7C6CB]">
                {active.streetAddress}
              </span>
              <span className="text-xs text-[#919095]">
                {active.landmark} · {active.floorSize}
              </span>
            </div>

            <a
              href={active.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Open Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BRANCH_LIST.map((branch) => {
              const isSelected = branch.id === selectedBranch;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  aria-pressed={isSelected}
                  className={`text-left flex flex-col gap-1.5 p-4 rounded-lg bg-[#1F1F24] transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#FF5A1F]'
                      : 'border border-[#343439] hover:border-[#FF5A1F]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <h3 className="text-base font-bold text-[#E3E2E7]">
                      {branch.code} · {branch.shortName}
                    </h3>
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isSelected ? 'text-[#FF5A1F]' : 'text-[#919095]'
                      }`}
                    >
                      {isSelected ? 'ACTIVE' : 'SELECT'}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#C7C6CB] leading-snug">
                    {branch.streetAddress}
                  </p>
                </button>
              );
            })}
          </div>

          <article className="flex-1 flex flex-col justify-between gap-5 p-6 rounded-lg border border-[#343439] bg-[#1F1F24]">
            <div className="flex items-center justify-between gap-3 border-b border-[#343439] pb-3.5">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FEB700]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#E3E2E7]">Gym Timings</h3>
              </div>
              <span className="font-mono text-xs text-[#FEB700]">MON – SUN</span>
            </div>

            <dl className="flex flex-col gap-3">
              {active.timings.map((row, idx) => (
                <div
                  key={row.shift}
                  className={`flex items-center justify-between gap-4 py-1.5 ${
                    idx < active.timings.length - 1 ? 'border-b border-[#292A2E]' : ''
                  }`}
                >
                  <dt className="text-[15px] text-[#E3E2E7]">{row.shift}</dt>
                  <dd className="font-mono text-xs text-[#E3E2E7] tabular-nums whitespace-nowrap">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-xs text-[#C7C6CB] pt-1 border-t border-[#292A2E]">
              {active.parkingNote}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
