import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';
import { PlayStoreBadge } from './PlayStoreBadge';

interface NavbarProps {
  tone?: 'dark' | 'light';
  onDownloadClick: () => void;
}

const NAV_LINKS = [
  { label: 'Businesses', href: '#businesses' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Property', href: '#property' },
  { label: 'Contractors', href: '#contractors' },
  { label: 'Wholesale', href: '#wholesale' },
  { label: 'Products', href: '#products' },
  { label: 'Brand Partner', href: '#brand-partner' },
  { label: 'FAQs', href: '#faqs' },
] as const;

/**
 * Clean white app header bar inspired directly by mobile's HasratHeader:
 * Crisp white background (#FFFFFF), subtle #E2E8F0 border, and signature
 * top-right Teal (#00A896) + Royal Blue (#0B3B91) abstract wave accent.
 */
export function Navbar({ onDownloadClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E8F0] transition-shadow duration-300 overflow-hidden ${
          scrolled ? 'shadow-[0_6px_24px_rgba(15,23,42,0.07)]' : ''
        }`}
      >
        {/* Top-right Teal + Royal Blue decorative wave (matches mobile HasratHeader) */}
        <svg
          viewBox="0 0 210 72"
          className="pointer-events-none absolute top-0 right-0 h-full w-auto opacity-95 hidden sm:block"
          aria-hidden="true"
        >
          <path d="M55,0 Q105,48 210,22 L210,0 Z" fill="#00A896" opacity="0.22" />
          <path d="M112,0 Q145,48 210,64 L210,0 Z" fill="#0B3B91" opacity="0.14" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-10 h-16 sm:h-[70px] flex items-center justify-between gap-3">
          <a href="#top" aria-label="Doodera Home" className="shrink-0">
            <DooderaLogo variant="dark" size="sm" showTagline />
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-bold tracking-wide text-[#334155] hover:text-[#0B3B91] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="sm:hidden">
              <PlayStoreBadge variant="primary" size="xs" onClick={onDownloadClick} />
            </span>

            <span className="hidden sm:inline-flex">
              <PlayStoreBadge variant="primary" size="sm" onClick={onDownloadClick} />
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden h-9 w-9 rounded-xl flex items-center justify-center border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0B3B91]/40 hover:text-[#0B3B91] transition cursor-pointer shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hairline Royal Blue → Teal Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0B3B91] via-[#00A896] to-[#0EA5A4]"
        />
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[80] bg-[#F8FAFC] flex flex-col justify-between p-6 text-[#0F172A]">
          <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
            <DooderaLogo variant="dark" size="sm" showTagline />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="h-10 w-10 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-3 my-auto">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-2xl bg-[#FFFFFF] border border-[#E8EFF7] px-5 py-4 font-display-app text-lg font-bold text-[#0F172A] hover:border-[#0B3B91]/40 hover:text-[#0B3B91] shadow-sm transition"
              >
                <span>{link.label}</span>
                <span className="text-xs font-extrabold text-[#00A896]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <PlayStoreBadge
              variant="primary"
              size="md"
              onClick={() => {
                setMenuOpen(false);
                onDownloadClick();
              }}
              className="w-full justify-center"
            />
            <p className="text-center text-xs font-medium text-[#64748B]">
              Doodera — Doctors, Property, Contractors &amp; Wholesale
            </p>
          </div>
        </div>
      )}
    </>
  );
}
