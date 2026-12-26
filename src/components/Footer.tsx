export function Footer() {
  return (
    <footer className="border-t border-white/[0.09] bg-[#0F0F12]">
      <div className="max-w-[1280px] mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            IRON<span className="text-[#EA1C26]">HOUSE</span>
          </span>
          <span className="text-xs text-[#A2A2AD]">
            Bajaj Nagar &amp; Pratap Nagar, Nagpur · Open 05:00 AM – 11:00 PM
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-[13px] text-[#A2A2AD]"
        >
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#programs" className="hover:text-white transition-colors">Programs</a>
          <a href="#branches" className="hover:text-white transition-colors">Branches</a>
          <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </nav>

        <span className="font-cond text-sm font-semibold tracking-[0.16em] text-[#EA1C26] tabular-nums whitespace-nowrap shrink-0">
          ₹500 / MONTH
        </span>
      </div>
    </footer>
  );
}
