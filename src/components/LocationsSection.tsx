import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { GYM_LOCATION } from '../data/gymData';
import { GymImage } from './GymImage';
import { Reveal } from './ScrollPrimitives';

export function LocationsSection() {
  return (
    <section
      id="location"
      className="bg-[#0F0F12] border-y border-white/[0.09] py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <Reveal y={18}>
            <p className="font-cond text-sm uppercase tracking-[0.22em] text-[#EA1C26]">
              Nagpur Location
            </p>
          </Reveal>
          <Reveal delay={0.08} y={24}>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance">
              Visit Ironhouse in Nagpur.
            </h2>
          </Reveal>
          <Reveal delay={0.14} y={18}>
            <p className="text-base text-[#A2A2AD]">
              Walk in any day of the week—open 05:00 AM to 11:00 PM with parking on site.
            </p>
          </Reveal>
        </div>

        <Reveal y={26}>
          <article className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#16161A] border border-white/[0.09]">
            <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[360px] overflow-hidden">
              <GymImage
                src={GYM_LOCATION.image}
                alt={GYM_LOCATION.imageAlt}
                fallbackLabel={GYM_LOCATION.name}
                className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-5 font-cond text-xs uppercase tracking-[0.2em] text-white">
                {GYM_LOCATION.floorSize}
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-cond text-xs uppercase tracking-[0.22em] text-[#EA1C26]">
                    Flagship Floor · Nagpur
                  </span>
                  <span className="font-cond text-xs uppercase tracking-[0.16em] text-[#E9C46A]">
                    05:00 AM – 11:00 PM
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {GYM_LOCATION.name}
                </h3>

                <p className="text-sm leading-relaxed text-[#C7C7CF]">
                  {GYM_LOCATION.streetAddress}
                </p>
                <p className="text-xs text-[#A2A2AD]">
                  {GYM_LOCATION.landmark} · {GYM_LOCATION.parkingNote}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#C7C7CF]">
                  {GYM_LOCATION.highlights.map((item, i) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      {i > 0 && <span aria-hidden="true" className="text-[#EA1C26]">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.09]">
                <a
                  href={GYM_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal y={28}>
          <div id="nagpur-map" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-24">
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#16161A] overflow-hidden flex flex-col">
              <div className="px-5 py-3.5 bg-[#1D1D22] border-b border-white/[0.09] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#EA1C26]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Nagpur Map</span>
                </div>
                <span className="font-cond text-xs tracking-[0.14em] text-[#C7C7CF] tabular-nums">
                  {GYM_LOCATION.coords}
                </span>
              </div>

              <div className="relative flex-1 min-h-[300px] sm:min-h-[320px] bg-[#0A0A0B] overflow-hidden">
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
                  <text x="470" y="92" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600">
                    Sitabuldi / Zero Mile
                  </text>
                  <text x="42" y="105" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600">
                    Ambazari Lake
                  </text>
                  <text x="315" y="275" fill="#A2A2AD" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
                    Nagpur Main Road
                  </text>
                </svg>

                <a
                  href={GYM_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EA1C26] text-white text-xs font-semibold shadow-xl hover:bg-[#ff3b3b] transition-transform duration-150 hover:scale-105 whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-white" aria-hidden="true" />
                  <span>{GYM_LOCATION.name}</span>
                </a>
              </div>

              <div className="p-5 bg-[#16161A] border-t border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-base font-bold text-white">{GYM_LOCATION.name}</span>
                  <span className="text-xs text-[#A2A2AD]">{GYM_LOCATION.streetAddress}</span>
                </div>
                <a
                  href={GYM_LOCATION.mapsUrl}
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
                {GYM_LOCATION.timings.map((row, idx) => (
                  <div
                    key={row.shift}
                    className={`flex items-center justify-between gap-4 py-2 ${
                      idx < GYM_LOCATION.timings.length - 1 ? 'border-b border-white/[0.06]' : ''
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
                {GYM_LOCATION.parkingNote}. Walk-ins welcome during all open hours.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
