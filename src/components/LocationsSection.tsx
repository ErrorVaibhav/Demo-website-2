import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { GYM_BRANCHES, type BranchId } from '../data/gymData';
import { GymImage } from './GymImage';
import { Reveal } from './ScrollPrimitives';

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
      id="branches"
      className="bg-[#0F0F12] border-y border-white/[0.09] py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-16">
        <div className="flex flex-col gap-3 max-w-2xl">
          <Reveal y={18}>
            <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
              Two Nagpur Locations
            </p>
          </Reveal>
          <Reveal delay={0.08} y={24}>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance">
              Choose your Ironhouse in Nagpur.
            </h2>
          </Reveal>
          <Reveal delay={0.14} y={18}>
            <p className="text-base text-[#A2A2AD]">
              One monthly pass opens both floors. Select either branch below or tap a pin on the map.
            </p>
          </Reveal>
        </div>

        {/* Fitness9 Alternating Branch Showcases */}
        <div className="flex flex-col gap-8">
          {BRANCH_LIST.map((branch, idx) => {
            const isSelected = branch.id === selectedBranch;
            const reversed = idx === 1;
            return (
              <Reveal key={branch.id} delay={idx * 0.08} y={26}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#16161A] border transition-colors duration-200 ${
                    isSelected ? 'border-[#EA1C26]' : 'border-white/[0.09]'
                  }`}
                >
                  <div
                    className={`lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] overflow-hidden ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <GymImage
                      src={branch.image}
                      alt={branch.imageAlt}
                      fallbackLabel={branch.shortName}
                      className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-4 left-5 font-cond text-xs uppercase tracking-[0.2em] text-white">
                      {branch.floorSize}
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-cond text-xs uppercase tracking-[0.22em] text-[#EA1C26]">
                          Branch {branch.code} · Nagpur
                        </span>
                        <span className="font-cond text-xs uppercase tracking-[0.16em] text-[#E9C46A]">
                          {isSelected ? 'Selected on Map' : '05:00 AM – 11:00 PM'}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {branch.shortName}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#C7C7CF]">
                        {branch.streetAddress}
                      </p>
                      <p className="text-xs text-[#A2A2AD]">
                        {branch.landmark} · {branch.parkingNote}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#C7C7CF]">
                        {branch.highlights.map((item, i) => (
                          <span key={item} className="inline-flex items-center gap-3">
                            {i > 0 && <span aria-hidden="true" className="text-[#EA1C26]">·</span>}
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.09]">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectBranch(branch.id);
                          document.getElementById('nagpur-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#EA1C26] text-white'
                            : 'bg-white/[0.06] text-white border border-white/15 hover:border-[#EA1C26]'
                        }`}
                      >
                        {isSelected ? 'Viewing on Map' : 'Pin on Map'}
                      </button>

                      <a
                        href={branch.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/15 text-sm font-semibold text-[#C7C7CF] hover:text-white hover:border-white/35 transition-colors duration-150"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Nagpur SVG Map + Timings Card */}
        <Reveal y={28}>
          <div id="nagpur-map" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-24">
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#16161A] overflow-hidden flex flex-col">
              <div className="px-5 py-3.5 bg-[#1D1D22] border-b border-white/[0.09] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#EA1C26]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">
                    Nagpur Branch Map
                  </span>
                </div>
                <span className="font-cond text-xs tracking-[0.14em] text-[#C7C7CF] tabular-nums">
                  {active.coords}
                </span>
              </div>

              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] bg-[#0A0A0B] overflow-hidden">
                <svg
                  viewBox="0 0 700 380"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-full absolute inset-0"
                  aria-hidden="true"
                >
                  <rect width="700" height="380" fill="#0F0F12" />
                  <path d="M20,40 Q90,20 130,90 T80,170 Q20,160 20,40 Z" fill="#1D1D22" />
                  <rect x="460" y="55" width="90" height="65" rx="8" fill="#1D1D22" />
                  <path d="M0,140 L700,195" stroke="#26262d" strokeWidth="10" fill="none" />
                  <path d="M0,300 L700,250" stroke="#26262d" strokeWidth="12" fill="none" />
                  <path d="M210,0 L260,380" stroke="#26262d" strokeWidth="9" fill="none" />
                  <path d="M470,0 L430,380" stroke="#26262d" strokeWidth="8" fill="none" />
                  <path d="M120,0 L150,380" stroke="#16161A" strokeWidth="4" fill="none" />
                  <path d="M0,220 L700,210" stroke="#16161A" strokeWidth="4" fill="none" />
                  <text x="275" y="156" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
                    South Ambazari Rd
                  </text>
                  <text x="445" y="264" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
                    Ring Road · Khamla Sq
                  </text>
                  <text x="470" y="92" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600">
                    Sitabuldi / Zero Mile
                  </text>
                  <text x="42" y="105" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600">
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
                          ? 'bg-[#EA1C26] text-white shadow-xl'
                          : 'bg-[#1D1D22] text-white border border-white/15 hover:border-[#EA1C26]'
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-white' : 'text-[#EA1C26]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        {branch.code} · {branch.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 bg-[#16161A] border-t border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-base font-bold text-white">{active.fullName}</span>
                  <span className="text-xs text-[#A2A2AD]">{active.streetAddress}</span>
                </div>
                <a
                  href={active.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <article className="lg:col-span-5 flex flex-col justify-between gap-5 p-7 rounded-2xl border border-white/[0.09] bg-[#16161A]">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#E9C46A]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">Gym Timings</h3>
                </div>
                <span className="font-cond text-xs uppercase tracking-[0.18em] text-[#E9C46A]">
                  Mon – Sun
                </span>
              </div>

              <dl className="flex flex-col gap-3">
                {active.timings.map((row, idx) => (
                  <div
                    key={row.shift}
                    className={`flex items-center justify-between gap-4 py-2 ${
                      idx < active.timings.length - 1 ? 'border-b border-white/[0.06]' : ''
                    }`}
                  >
                    <dt className="text-[15px] text-white">{row.shift}</dt>
                    <dd className="font-cond text-sm tracking-wider text-[#C7C7CF] tabular-nums whitespace-nowrap">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="text-xs leading-relaxed text-[#A2A2AD] pt-3 border-t border-white/[0.06]">
                {active.parkingNote}. Same timing schedule runs across both Bajaj Nagar and Pratap Nagar.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
