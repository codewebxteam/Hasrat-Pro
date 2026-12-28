import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';
import { PlayStoreBadge } from './PlayStoreBadge';

interface NavbarProps {
  tone: 'dark' | 'light';
  onDownloadClick: () => void;
}

const NAV_LINKS = [
  { label: 'Doctors', href: '#doctors' },
  { label: 'Property', href: '#property' },
  { label: 'Contractors', href: '#contractors' },
  { label: 'Wholesale', href: '#wholesale' },
  { label: 'How It Works', href: '#app' },
  { label: 'FAQs', href: '#faqs' },
] as const;

export function Navbar({ tone, onDownloadClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightSurface = tone === 'light' && scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2.5 px-3 sm:px-6 md:px-8' : 'py-3.5 px-3.5 sm:px-6 md:px-10'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between gap-2 rounded-full transition-all duration-500 ${
            scrolled
              ? isLightSurface
                ? 'glass-champagne px-3.5 sm:px-5 py-2 shadow-[0_12px_40px_rgba(35,43,36,0.12)]'
                : 'glass-olive px-3.5 sm:px-5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.28)]'
              : 'px-1.5 sm:px-2 py-1'
          }`}
        >
          <a href="#top" aria-label="Doodera Home" className="shrink-0">
            <DooderaLogo variant={isLightSurface ? 'dark' : 'light'} size="sm" />
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.22em] font-medium transition-opacity duration-300 opacity-75 hover:opacity-100 whitespace-nowrap ${
                  isLightSurface ? 'text-[#232B24]' : 'text-[#E6D8C3]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Download App button for phone view */}
            <span className="sm:hidden">
              <PlayStoreBadge
                variant={isLightSurface ? 'dark' : 'light'}
                size="xs"
                onClick={onDownloadClick}
              />
            </span>

            {/* Play Store pill for tablet/desktop */}
            <span className="hidden sm:inline-flex">
              <PlayStoreBadge
                variant={isLightSurface ? 'dark' : 'light'}
                size="sm"
                onClick={onDownloadClick}
              />
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center border transition cursor-pointer shrink-0 ${
                isLightSurface
                  ? 'border-[#3E4A3F]/25 text-[#232B24]'
                  : 'border-[#E6D8C3]/25 text-[#E6D8C3]'
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3E4A3F] via-[#E6D8C3] to-[#C7B69E] z-[65]"
        />
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[80] bg-[#1B221C]/98 backdrop-blur-xl flex flex-col justify-between p-7 text-[#E6D8C3]">
          <div className="flex items-center justify-between">
            <DooderaLogo variant="light" size="sm" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="h-10 w-10 rounded-full border border-[#E6D8C3]/30 flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#E6D8C3]/15 pb-3.5 font-serif-luxury text-3xl font-light tracking-wide hover:text-[#F6EFE4]"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs tracking-[0.26em] text-[#C7B69E]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <PlayStoreBadge
              variant="light"
              size="md"
              onClick={() => {
                setMenuOpen(false);
                onDownloadClick();
              }}
              className="w-full justify-center"
            />
            <p className="text-center text-[11px] tracking-[0.18em] text-[#C7B69E]/80">
              Doodera — Doctors, Property, Contractors & Wholesale
            </p>
          </div>
        </div>
      )}
    </>
  );
}
