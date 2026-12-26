import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#photos', label: 'Photos' },
  { href: '#equipment', label: 'Equipment' },
  { href: '#locations', label: 'Locations' },
  { href: '#membership', label: 'Membership' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0D0E12]/95 backdrop-blur-sm border-b border-[#343439]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#E3E2E7] hover:text-[#FF5A1F] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          IRONHOUSE
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#C7C6CB] hover:text-[#E3E2E7] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#locations"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Visit Nagpur
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#343439] bg-[#1F1F24] text-[#E3E2E7] hover:border-[#FF5A1F] transition-colors duration-150 shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#343439] bg-[#0D0E12] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="py-3 text-base font-medium text-[#E3E2E7] border-b border-[#1F1F24] hover:text-[#FF5A1F] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#locations"
            onClick={handleLinkClick}
            className="mt-3 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150"
          >
            Visit Nagpur
          </a>
        </nav>
      )}
    </header>
  );
}
