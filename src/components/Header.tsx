import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenPassModal: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Programs' },
  { href: '#location', label: 'Location' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ onOpenPassModal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0A0A0B]/92 backdrop-blur-md border-b border-white/[0.09]'
          : 'bg-gradient-to-b from-[#0A0A0B]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-white hover:text-[#EA1C26] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          IRON<span className="text-[#EA1C26]">HOUSE</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#C7C7CF] hover:text-white transition-colors duration-150 underline-offset-8 hover:underline decoration-[#EA1C26] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPassModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Claim ₹500 Pass
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-[#16161A]/80 text-white hover:border-[#EA1C26] transition-colors duration-150 shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-white/[0.09] bg-[#0A0A0B]"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="py-3 text-base font-medium text-white border-b border-white/[0.06] hover:text-[#EA1C26] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPassModal();
                }}
                className="mt-3 w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 cursor-pointer"
              >
                Claim ₹500 Pass
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
