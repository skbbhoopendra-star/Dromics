import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DromicsLogo } from './DromicsLogo';

interface NavbarProps {
  onOpenBooking: (sourcePlan?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#111111]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Custom Geometric D Logo + DROMICS Wordmark */}
        <a
          href="#"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100] rounded-lg py-1"
          aria-label="DROMICS Home"
        >
          <DromicsLogo />
        </a>

        {/* Center: 4 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#111111] hover:text-[#FA4100] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#FA4100] hover:after:w-full after:transition-all after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Availability Badge + Book a Call CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F8F8F8] border border-[#111111]/8 text-[13px] font-medium text-[#111111] whitespace-nowrap shrink-0">
            <span
              className="w-2 h-2 rounded-full bg-[#81F002] animate-pulse-lime shrink-0"
              aria-hidden="true"
            />
            <span>2 Spots Open — Q1</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FA4100] hover:bg-[#e13a00] active:scale-[0.98] text-white text-[14px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100] focus-visible:ring-offset-2"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Right Action & Hamburger */}
        <div className="flex md:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FA4100] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#111111]/12 text-[#111111] hover:bg-[#F7F7F7] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-white border-t border-[#111111]/8 px-5 py-5 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-3 rounded-lg text-base font-semibold text-[#111111] hover:bg-[#FA4100]/8 hover:text-[#FA4100] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#111111]/8 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8F8F8] border border-[#111111]/8 text-xs font-medium text-[#111111]">
                <span className="w-2 h-2 rounded-full bg-[#81F002] animate-pulse-lime" />
                <span>2 Spots Open — Q1</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FA4100] text-white text-sm font-semibold cursor-pointer"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
