export function Footer() {
  return (
    <footer className="border-t border-[#343439] bg-[#0D0E12]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-display text-base font-bold text-[#E3E2E7]">
            IRONHOUSE — NAGPUR
          </span>
          <span className="text-[13px] text-[#C7C6CB]">
            Open Daily 05:00 AM – 11:00 PM · Walk-ins Welcome
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-[13px] text-[#C7C6CB]">
          <a href="#photos" className="hover:text-[#E3E2E7] transition-colors">Photos</a>
          <a href="#equipment" className="hover:text-[#E3E2E7] transition-colors">Equipment</a>
          <a href="#locations" className="hover:text-[#E3E2E7] transition-colors">Locations</a>
          <a href="#membership" className="hover:text-[#E3E2E7] transition-colors">Membership</a>
        </nav>

        <span className="font-mono text-xs font-bold text-[#FF5A1F] tabular-nums whitespace-nowrap shrink-0">
          ₹500 / MONTH
        </span>
      </div>
    </footer>
  );
}
