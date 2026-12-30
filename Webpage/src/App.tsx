import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Stethoscope,
  Building2,
  HardHat,
  Store,
  MapPin,
  ShieldCheck,
  Clock,
  FileText,
  Smartphone,
  CarFront,
  Video,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import {
  DOCTOR_FLOW_STEPS,
  DOCTOR_SPECIALTIES,
  DOCTOR_LIVE_STATUSES,
  DOCTOR_SAMPLE_HOSPITALS,
  PROPERTY_TYPES,
  PROPERTY_SAMPLE_LISTINGS,
  SITE_VISIT_MODES,
  CONTRACTOR_ROLES,
  QUOTE_FLOW_STEPS,
  WHOLESALE_HUBS,
  APP_TABS,
  TRUST_PILLARS,
} from '@/data/appContent';
import { DooderaLogo } from '@/components/DooderaLogo';
import { Navbar } from '@/components/Navbar';
import { Preloader } from '@/components/Preloader';
import { TiltCard3D } from '@/components/TiltCard3D';
import { DualSurfaceShowcase } from '@/components/DualSurfaceShowcase';
import { PlayStoreBadge } from '@/components/PlayStoreBadge';
import { GooglePlayModal } from '@/components/GooglePlayModal';
import { FaqAccordion } from '@/components/FaqAccordion';
import { AppPhonePreview } from '@/components/AppPhonePreview';

const MARQUEE_PHRASES = [
  'No-Queue Doctor Booking',
  'RERA-Verified Properties',
  'Civil Contractors & Interior Quotes',
  'Direct Factory Wholesale MOQ',
  'Lucknow • Delhi NCR • Kanpur • Varanasi',
  'Surat • Tiruppur • Delhi • Agra',
];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [navTone, setNavTone] = useState<'dark' | 'light'>('dark');
  const [playModalOpen, setPlayModalOpen] = useState(false);
  const [activeDocStatus, setActiveDocStatus] = useState(0);
  const [activePhoneTab, setActivePhoneTab] = useState(0);

  const handlePreloaderDone = useCallback(() => setLoaded(true), []);
  const openPlayModal = () => setPlayModalOpen(true);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-nav-tone]');
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const tone = entry.target.getAttribute('data-nav-tone');
            if (tone === 'light' || tone === 'dark') setNavTone(tone);
          }
        }
      },
      { rootMargin: '-12% 0px -80% 0px', threshold: 0 },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (supportsScrollTimeline || reduced) return;

    const els = document.querySelectorAll<HTMLElement>('.scroll-reveal');
    els.forEach((el) => el.classList.add('reveal-fallback'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const selectedDocStatus = DOCTOR_LIVE_STATUSES[activeDocStatus] ?? DOCTOR_LIVE_STATUSES[0];

  return (
    <div id="top" className="relative min-h-screen bg-[#072766] text-[#EEF5FB]">
      <div className="film-grain" aria-hidden="true" />
      {!loaded && <Preloader onComplete={handlePreloaderDone} />}

      <Navbar tone={navTone} onDownloadClick={openPlayModal} />

      <main>
        {/* ══════════════════════════════════════════════════════
            HERO — CRYSTAL CLEAR REAL-WORLD MODERN ARCHITECTURE
           ══════════════════════════════════════════════════════ */}
        <section
          data-nav-tone="dark"
          className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-clip bg-[#051C47]"
        >
          <div className="absolute inset-0">
            <img
              src="/images/real/interior-main.jpg"
              alt="Sunlit luxury modern home interior"
              className="w-full h-full object-cover object-center brightness-[0.62] saturate-[0.9]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#041536]/95 via-[#072766]/78 to-[#041536]/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#072766] via-transparent to-[#041536]/60"
            />
          </div>

          <div className="h-20 shrink-0" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-[#EEF5FB]/30 bg-[#041536]/65 backdrop-blur-md px-4 py-1.5 text-[10px] uppercase tracking-[0.28em] text-[#EEF5FB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00A896]" />
                All-in-One Android Platform
              </div>

              <h1
                className="hero-rise mt-6 font-serif-luxury text-[clamp(2.9rem,7.2vw,5.8rem)] font-light leading-[0.98] tracking-[-0.02em]"
                style={{ animationDelay: '0.15s' }}
              >
                <span className="block text-champagne-metallic">One Simple App</span>
                <span className="block italic text-[#EEF5FB]">for Life & Business.</span>
              </h1>

              <p
                className="hero-rise mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#EEF5FB]/88 font-light"
                style={{ animationDelay: '0.28s' }}
              >
                Book specialist doctors without clinic queues, explore RERA-verified properties
                with guided site visits, get simple quotes from civil contractors & interior
                designers, and buy directly from wholesale manufacturers — all inside{' '}
                <strong className="font-semibold text-[#FFFFFF]">Doodera</strong>.
              </p>

              <div
                className="hero-rise mt-8 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: '0.4s' }}
              >
                <PlayStoreBadge variant="light" size="md" onClick={openPlayModal} />
                <a
                  href="#doctors"
                  className="inline-flex items-center gap-2 rounded-full border border-[#EEF5FB]/40 bg-[#041536]/55 backdrop-blur-md px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#EEF5FB] hover:bg-[#0B3B91] transition"
                >
                  See What’s Inside
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right: Instant Visual Summary of the 4 Real Modules */}
            <div
              className="lg:col-span-5 hero-rise grid grid-cols-2 gap-3.5"
              style={{ animationDelay: '0.48s' }}
            >
              {[
                {
                  href: '#doctors',
                  title: 'Doctors & Clinics',
                  sub: 'Queue token & live slots',
                  img: '/images/real/doctor-main.jpg',
                  icon: Stethoscope,
                },
                {
                  href: '#property',
                  title: 'Property & Estates',
                  sub: 'Plots, flats & site visits',
                  img: '/images/real/property-villa.jpg',
                  icon: Building2,
                },
                {
                  href: '#contractors',
                  title: 'Contractors & Interior',
                  sub: 'Simple SQ.ft quotes',
                  img: '/images/real/contractor-civil.jpg',
                  icon: HardHat,
                },
                {
                  href: '#wholesale',
                  title: 'Wholesale Markets',
                  sub: 'MOQ & factory pricing',
                  img: '/images/real/wholesale-mens.jpg',
                  icon: Store,
                },
              ].map((tile) => {
                const Icon = tile.icon;
                return (
                  <a
                    key={tile.href}
                    href={tile.href}
                    className="group relative rounded-2xl overflow-hidden border border-[#EEF5FB]/25 bg-[#041536] aspect-[4/3.6] shadow-xl"
                  >
                    <img
                      src={tile.img}
                      alt={tile.title}
                      className="w-full h-full object-cover brightness-[0.88] saturate-[0.9] transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041536]/92 via-[#041536]/30 to-transparent"
                    />
                    <div className="absolute top-2.5 left-2.5 h-7 w-7 rounded-lg bg-[#EEF5FB] text-[#041536] flex items-center justify-center">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs sm:text-sm font-semibold text-[#FFFFFF] leading-tight">
                        {tile.title}
                      </p>
                      <p className="text-[10px] text-[#EEF5FB]/80 mt-0.5">{tile.sub}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 md:px-10 pb-7 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.28em] text-[#EEF5FB]/80">
            <span>Doctors • Real Estate • Construction • Wholesale</span>
            <a href="#doctors" className="hidden sm:inline-flex items-center gap-2 hover:text-[#FFFFFF]">
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Kinetic Marquee */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden bg-[#EEF5FB] text-[#072766] border-y border-[#0B3B91]/15 py-3.5"
        >
          <div className="animate-marquee items-center">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className="inline-flex items-center gap-10 pr-10 font-serif-luxury text-lg md:text-xl italic whitespace-nowrap"
              >
                <span>{phrase}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#00A896]" />
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            SECTION 1 — DOCTORS & CLINICS (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="doctors"
          data-nav-tone="light"
          className="relative bg-[#EEF5FB] text-[#072766] py-20 md:py-28 px-5 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Clear Real Doctor Photography Mosaic */}
              <div className="lg:col-span-5 scroll-reveal space-y-4">
                <TiltCard3D maxTilt={5} glareOpacity={0.12} className="rounded-3xl overflow-hidden border border-[#0B3B91]/20 shadow-xl">
                  <div className="relative aspect-[4/3.2] bg-[#072766]">
                    <img
                      src="/images/real/doctor-main.jpg"
                      alt="Friendly specialist doctor wearing white coat and stethoscope"
                      className="w-full h-full object-cover object-top saturate-[0.92]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041536]/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 text-[#EEF5FB]">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#9DD6D0]">
                        No-Queue OPD Booking
                      </p>
                      <p className="font-serif-luxury text-xl">
                        Verified Specialists & Clear Timings
                      </p>
                    </div>
                  </div>
                </TiltCard3D>

                <div className="rounded-2xl overflow-hidden border border-[#0B3B91]/20 grid grid-cols-12 bg-[#FFFFFF]">
                  <div className="col-span-5 relative min-h-[110px]">
                    <img
                      src="/images/real/doctor-clinic.jpg"
                      alt="Doctor checking patient appointments on smartphone"
                      className="w-full h-full object-cover saturate-[0.88]"
                    />
                  </div>
                  <div className="col-span-7 p-4 flex flex-col justify-center">
                    <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#0B3B91]">
                      Token System
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#072766] mt-1">
                      Patient address + Visit type saved in one quick tap.
                    </p>
                    <p className="text-[11px] text-[#0B3B91] mt-1">
                      Track status from Token Pending → Token Assigned.
                    </p>
                  </div>
                </div>
              </div>

              {/* In-Depth Description + 4-Step Flow */}
              <div className="lg:col-span-7 space-y-6 scroll-reveal">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-semibold text-[#0B3B91]">
                    <Stethoscope className="h-3.5 w-3.5" />
                    01 / Doctors & Clinics
                  </p>
                  <h2 className="mt-3 font-serif-luxury text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.05]">
                    No waiting outside clinics. <span className="italic">Book with clarity.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#0B3B91]">
                    Most people waste hours waiting at hospitals only to discover the doctor is on
                    leave or bookings are full. Doodera solves this cleanly: see hospital addresses,
                    live Open/Closed status, exact consultation fees, and remaining slots{' '}
                    <strong>before</strong> you book.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DOCTOR_FLOW_STEPS.map((s) => (
                    <div
                      key={s.step}
                      className="rounded-2xl border border-[#0B3B91]/18 bg-[#FFFFFF]/75 p-4"
                    >
                      <span className="font-display-luxury text-[10px] font-semibold tracking-[0.26em] text-[#0B3B91]">
                        STEP {s.step}
                      </span>
                      <h3 className="mt-1 font-serif-luxury text-xl font-medium text-[#072766]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#0B3B91]">{s.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Live Availability Status Interactive Explainer */}
                <div className="rounded-2xl bg-[#072766] text-[#EEF5FB] p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[#9DD6D0]">
                      Tap a status to see how the app protects your time
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#EEF5FB]/80">
                      <Clock className="h-3 w-3" />
                      First Visit & Follow-up
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DOCTOR_LIVE_STATUSES.map((st, idx) => (
                      <button
                        key={st.label}
                        type="button"
                        onClick={() => setActiveDocStatus(idx)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-medium border transition cursor-pointer ${
                          activeDocStatus === idx
                            ? 'bg-[#EEF5FB] text-[#041536] border-[#EEF5FB]'
                            : 'border-[#EEF5FB]/28 text-[#EEF5FB]/85 hover:border-[#EEF5FB]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#EEF5FB]/88 pt-1 leading-relaxed">
                    <strong className="text-[#FFFFFF]">{selectedDocStatus.label}:</strong>{' '}
                    {selectedDocStatus.note}
                  </p>
                </div>
              </div>
            </div>

            {/* Specialties + Sample Hospitals Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#0B3B91]/20 pt-10 scroll-reveal">
              <div className="lg:col-span-5">
                <p className="text-[10px] uppercase tracking-[0.26em] font-semibold text-[#0B3B91] mb-3">
                  Specialties Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {DOCTOR_SPECIALTIES.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-full border border-[#0B3B91]/25 bg-[#FFFFFF]/70 px-3 py-1 text-xs text-[#072766]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {DOCTOR_SAMPLE_HOSPITALS.map((h) => (
                  <div
                    key={h.name}
                    className="rounded-2xl border border-[#0B3B91]/18 bg-[#FFFFFF]/65 p-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#0B3B91]">
                      {h.city}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#072766] leading-snug">{h.name}</p>
                    <p className="mt-1 text-[11px] text-[#0B3B91]">{h.area}</p>
                    <p className="mt-2 text-[11px] font-medium text-[#072766]">{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 2 — PROPERTY & REAL ESTATE (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="property"
          data-nav-tone="dark"
          className="relative bg-gradient-to-b from-[#072766] via-[#0A3587] to-[#0B3B91] py-20 md:py-28 px-5 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-6 scroll-reveal">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-medium text-[#9DD6D0]">
                    <Building2 className="h-3.5 w-3.5" />
                    02 / Property & Real Estate
                  </p>
                  <h2 className="mt-3 font-serif-luxury text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.05] text-champagne-metallic">
                    Verified homes & plots. <span className="italic text-[#EEF5FB]">Book visits directly.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EEF5FB]/84">
                    Explore residential plots, 2 & 3 BHK apartments, duplex villas, and commercial
                    showrooms with full transparency — builder name, RERA ID, exact area, facing
                    direction, rate per sq.ft, and possession status shown right on every card.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {PROPERTY_TYPES.map((item) => (
                    <div
                      key={item.type}
                      className="rounded-2xl border border-[#EEF5FB]/18 bg-[#041536]/50 p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#9DD6D0]">
                        <span>{item.type}</span>
                        <span>{item.area}</span>
                      </div>
                      <p className="font-serif-luxury text-xl text-[#FFFFFF]">{item.priceRange}</p>
                      <p className="text-xs text-[#EEF5FB]/75 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                {/* 3 Site Visit Modes */}
                <div className="space-y-3 pt-1">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#9DD6D0]">
                    How Site Visits Work (Relationship Manager Assigned)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SITE_VISIT_MODES.map((m, idx) => {
                      const Icon = idx === 0 ? MapPin : idx === 1 ? CarFront : Video;
                      return (
                        <div
                          key={m.title}
                          className="rounded-2xl border border-[#EEF5FB]/20 bg-[#072766]/65 p-3.5"
                        >
                          <Icon className="h-4 w-4 text-[#EEF5FB]" />
                          <p className="mt-2 text-xs font-semibold text-[#FFFFFF]">{m.title}</p>
                          <p className="mt-1 text-[11px] text-[#EEF5FB]/72 leading-relaxed">
                            {m.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Clear Real Estate Photo Grid */}
              <div className="lg:col-span-6 order-1 lg:order-2 scroll-reveal space-y-3.5">
                <TiltCard3D maxTilt={5} glareOpacity={0.14} className="rounded-3xl overflow-hidden border border-[#EEF5FB]/22 shadow-2xl">
                  <div className="relative aspect-[16/10]">
                    <img
                      src="/images/real/property-villa.jpg"
                      alt="Modern luxury duplex villa with pool and sunlit facade"
                      className="w-full h-full object-cover saturate-[0.9]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041536]/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-4 text-xs font-semibold text-[#FFFFFF]">
                      Luxury Duplex Villas & Builder Floors
                    </span>
                  </div>
                </TiltCard3D>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { img: '/images/real/property-apt.jpg', label: 'Apartments' },
                    { img: '/images/real/property-plot.jpg', label: 'Plots & Land' },
                    { img: '/images/real/property-commercial.jpg', label: 'Commercial' },
                  ].map((p) => (
                    <div
                      key={p.label}
                      className="relative rounded-2xl overflow-hidden border border-[#EEF5FB]/20 aspect-[4/3]"
                    >
                      <img
                        src={p.img}
                        alt={p.label}
                        className="w-full h-full object-cover saturate-[0.88]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#041536]/82 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-[#FFFFFF]">
                        {p.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Sample Listings Strip */}
            <div className="border-t border-[#EEF5FB]/15 pt-10 scroll-reveal">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#9DD6D0] mb-4">
                Sample Listings Inside the App
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {PROPERTY_SAMPLE_LISTINGS.map((listing) => (
                  <div
                    key={listing.title}
                    className="rounded-2xl border border-[#EEF5FB]/18 bg-[#041536]/55 p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#FFFFFF] leading-snug">
                        {listing.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#9DD6D0]">{listing.location}</p>
                    </div>
                    <div>
                      <p className="font-serif-luxury text-2xl text-[#EEF5FB]">{listing.price}</p>
                      <p className="text-[10px] text-[#EEF5FB]/75 mt-0.5">{listing.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 3 — CONTRACTORS & INTERIOR (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="contractors"
          data-nav-tone="light"
          className="relative bg-[#EEF5FB] text-[#072766] py-20 md:py-28 px-5 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Real Construction & Interior Photography Grid */}
            <div className="lg:col-span-5 scroll-reveal grid grid-cols-2 gap-3.5">
              <div className="col-span-2 rounded-3xl overflow-hidden border border-[#0B3B91]/20 shadow-xl aspect-[16/10] relative">
                <img
                  src="/images/real/interior-main.jpg"
                  alt="Completed luxury modern living room interior design"
                  className="w-full h-full object-cover saturate-[0.94]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041536]/70 via-transparent to-transparent"
                />
                <span className="absolute bottom-3.5 left-4 text-xs font-semibold text-[#FFFFFF]">
                  End-to-End Interior Design & Execution
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#0B3B91]/20 aspect-[4/3] relative">
                <img
                  src="/images/real/contractor-civil.jpg"
                  alt="Civil construction site engineers and contractors inspecting structure"
                  className="w-full h-full object-cover saturate-[0.9]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041536]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-[#FFFFFF]">
                  Civil Construction
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#0B3B91]/20 aspect-[4/3] relative">
                <img
                  src="/images/real/interior-kitchen.jpg"
                  alt="Modern modular kitchen renovation"
                  className="w-full h-full object-cover saturate-[0.9]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041536]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-[#FFFFFF]">
                  Modular Kitchens
                </span>
              </div>
            </div>

            {/* In-Depth Scope + Simple 4-Step Quote Flow */}
            <div className="lg:col-span-7 space-y-6 scroll-reveal">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-semibold text-[#0B3B91]">
                  <HardHat className="h-3.5 w-3.5" />
                  03 / Contractors & Interior
                </p>
                <h2 className="mt-3 font-serif-luxury text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.05]">
                  Build or renovate with <span className="italic">trusted experts.</span>
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#0B3B91]">
                  Check real contractor profiles before you call — see years of experience, number
                  of completed projects, team size, ratings, past site photos, and transparent
                  per-sq.ft rates. No confusing cart: just tap <strong>Get Quotes</strong>.
                </p>
              </div>

              <div className="space-y-3">
                {CONTRACTOR_ROLES.map((role) => (
                  <div
                    key={role.title}
                    className="rounded-2xl border border-[#0B3B91]/18 bg-[#FFFFFF]/75 p-4 sm:p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-serif-luxury text-2xl font-medium text-[#072766]">
                          {role.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#0B3B91]">{role.sub}</p>
                      </div>
                      <span className="rounded-full bg-[#072766] text-[#EEF5FB] px-3.5 py-1 text-xs font-semibold">
                        {role.rate}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#0B3B91]">{role.detail}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {role.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#0B3B91]/20 bg-[#EEF5FB]/65 px-2.5 py-0.5 text-[10px] font-medium text-[#072766]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#072766] text-[#EEF5FB] p-5">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#9DD6D0] mb-3">
                  Simple 4-Step Quote Process
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {QUOTE_FLOW_STEPS.map((q) => (
                    <div key={q.num} className="flex items-start gap-2.5 text-xs leading-relaxed">
                      <span className="h-5 w-5 rounded-full bg-[#EEF5FB] text-[#041536] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {q.num}
                      </span>
                      <span className="text-[#EEF5FB]/90">{q.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 4 — SHOPS & MANUFACTURERS (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="wholesale"
          data-nav-tone="dark"
          className="relative bg-gradient-to-b from-[#072766] via-[#0A3587] to-[#0B3B91] py-20 md:py-28 px-5 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-6 scroll-reveal">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-medium text-[#9DD6D0]">
                    <Store className="h-3.5 w-3.5" />
                    04 / Shops & Manufacturers (Wholesale)
                  </p>
                  <h2 className="mt-3 font-serif-luxury text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.05] text-champagne-metallic">
                    Direct thok market rates. <span className="italic text-[#EEF5FB]">Straight from factories.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EEF5FB]/84">
                    Whether you run a retail shop or buy in bulk, browse verified manufacturers and
                    wholesale dealers across India’s top hubs. Every listing clearly shows the owner
                    name, phone number, market address, MOQ (Minimum Order Quantity), unit price,
                    and GST — so you can <strong>buy directly</strong> or{' '}
                    <strong>request a quotation (RFQ)</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 text-xs text-[#EEF5FB]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEF5FB]/28 bg-[#041536]/55 px-3.5 py-2">
                    <Phone className="h-3.5 w-3.5" />
                    Verified Owner Phone
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEF5FB]/28 bg-[#041536]/55 px-3.5 py-2">
                    <FileText className="h-3.5 w-3.5" />
                    Direct MOQ Order & RFQ
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEF5FB]/28 bg-[#041536]/55 px-3.5 py-2">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Clear GST Breakdown
                  </span>
                </div>
              </div>

              {/* Real Apparel & Footwear Photo Grid */}
              <div className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-2 gap-3.5 scroll-reveal">
                {[
                  { img: '/images/real/wholesale-mens.jpg', title: 'Mens Wear & Shirts', hub: 'Delhi Tank Road' },
                  { img: '/images/real/wholesale-saree.jpg', title: 'Silk & Daily Sarees', hub: 'Surat Textile Market' },
                  { img: '/images/real/wholesale-denim.jpg', title: 'Denim Jeans Lots', hub: 'Delhi Wholesale' },
                  { img: '/images/real/wholesale-leather.jpg', title: 'Formal & Sports Shoes', hub: 'Agra Footwear Hub' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="relative rounded-2xl overflow-hidden border border-[#EEF5FB]/22 aspect-[4/3.1] shadow-lg"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-top saturate-[0.88]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041536]/88 via-[#041536]/18 to-transparent"
                    />
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-[#9DD6D0]">{item.hub}</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#FFFFFF]">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Dealer & MOQ Example Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 scroll-reveal">
              {WHOLESALE_HUBS.map((hub) => (
                <div
                  key={hub.hub}
                  className="rounded-2xl border border-[#EEF5FB]/18 bg-[#041536]/55 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-[#9DD6D0]">
                    <span>
                      {hub.hub} • {hub.type}
                    </span>
                    <span className="rounded-full bg-[#0B3B91] text-[#EEF5FB] px-2.5 py-0.5 font-semibold">
                      {hub.moq}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif-luxury text-2xl text-[#FFFFFF]">
                      {hub.shop} ({hub.category})
                    </h3>
                    <span className="text-xs font-semibold text-[#EEF5FB]">{hub.price}</span>
                  </div>
                  <p className="text-xs text-[#EEF5FB]/78 leading-relaxed">{hub.detail}</p>
                  <p className="text-[11px] text-[#9DD6D0]">Owner: {hub.owner}</p>
                  <div className="rounded-xl bg-[#0A3587]/80 border border-[#EEF5FB]/15 px-3.5 py-2 text-[11px] text-[#FFFFFF]">
                    {hub.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 5 — INTERACTIVE APP WALKTHROUGH & TRUST
           ══════════════════════════════════════════════════════ */}
        <section
          id="app"
          data-nav-tone="dark"
          className="relative bg-[#051C47] py-20 md:py-28 px-5 sm:px-6 md:px-10 border-t border-[#EEF5FB]/10"
        >
          <div className="mx-auto max-w-7xl space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 scroll-reveal">
                <AppPhonePreview activeTab={activePhoneTab} onSelectTab={setActivePhoneTab} />
                <p className="mt-4 text-center text-[11px] text-[#9DD6D0]">
                  Tap any bottom tab on the phone above to preview how the app works.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6 scroll-reveal">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-medium text-[#9DD6D0]">
                    <Smartphone className="h-3.5 w-3.5" />
                    How the App Works
                  </p>
                  <h2 className="mt-3 font-serif-luxury text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.05] text-[#EEF5FB]">
                    Five clean tabs. <span className="italic text-[#FFFFFF]">Zero confusion.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EEF5FB]/80">
                    Anyone can pick up Doodera and use it effortlessly from the very first minute.
                    Select any tab below to highlight it on the live phone preview.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {APP_TABS.map((tab, i) => {
                    const active = activePhoneTab === i;
                    return (
                      <button
                        key={tab.name}
                        type="button"
                        onClick={() => setActivePhoneTab(i)}
                        className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer flex items-start gap-4 ${
                          active
                            ? 'bg-[#0B3B91]/60 border-[#EEF5FB]/55'
                            : 'bg-[#072766]/55 border-[#EEF5FB]/15 hover:border-[#EEF5FB]/35'
                        }`}
                      >
                        <span className="font-display-luxury text-xs font-semibold text-[#9DD6D0] mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-[#FFFFFF] uppercase tracking-[0.16em]">
                            {tab.name}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#EEF5FB]/78 leading-relaxed">
                            {tab.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <PlayStoreBadge variant="light" size="lg" onClick={openPlayModal} />
                </div>
              </div>
            </div>

            {/* Why Choose Doodera */}
            <div className="border-t border-[#EEF5FB]/12 pt-12 scroll-reveal">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9DD6D0] mb-6 text-center">
                Why Families & Businesses Choose Doodera
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#EEF5FB]/18 bg-[#072766]/70 p-5 space-y-2"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#EEF5FB]" />
                    <h3 className="font-serif-luxury text-xl text-[#FFFFFF]">{pillar.title}</h3>
                    <p className="text-xs text-[#EEF5FB]/76 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 6 — DOODERA BRAND MARK (NO HEX CODES)
           ══════════════════════════════════════════════════════ */}
        <section
          id="identity"
          data-nav-tone="dark"
          className="relative bg-[#082D75] py-20 md:py-24 px-5 sm:px-6 md:px-10 border-t border-[#EEF5FB]/10"
        >
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 scroll-reveal">
              <TiltCard3D
                maxTilt={6}
                glareOpacity={0.18}
                className="relative rounded-3xl overflow-hidden border border-[#EEF5FB]/20 shadow-2xl aspect-square flex flex-col items-center justify-center p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 28%, rgba(0, 168, 150, 0.34) 0%, rgba(11, 59, 145, 0.92) 48%, #041536 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border border-[#EEF5FB]/15 animate-orbit-slow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[58%] w-[58%] rounded-full border border-dashed border-[#00A896]/45 animate-orbit-reverse"
                />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <DooderaLogo variant="light" size="xl" showWordmark={false} />
                  <p className="mt-6 font-display-luxury text-lg sm:text-xl font-medium uppercase tracking-[0.42em] text-[#EEF5FB] pl-[0.42em]">
                    Doodera
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#9DD6D0]">
                    Royal Blue &amp; Teal Signature
                  </p>
                </div>
              </TiltCard3D>
            </div>
            <div className="lg:col-span-7 space-y-5 scroll-reveal">
              <p className="text-[11px] uppercase tracking-[0.32em] font-medium text-[#9DD6D0]">
                Our Signature Identity
              </p>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#EEF5FB]">
                Designed to feel calm, <span className="italic">built to be trusted.</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#EEF5FB]/78 leading-relaxed max-w-xl">
                Slide across below to see the Doodera emblem in both our ice light and royal blue
                editions — matching the exact look and clarity of the mobile app.
              </p>
              <DualSurfaceShowcase />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 7 — FREQUENTLY ASKED QUESTIONS
           ══════════════════════════════════════════════════════ */}
        <FaqAccordion />
      </main>

      {/* ══════════════════════════════════════════════════════
          DOWNLOAD CTA & FOOTER (ZERO HEX CODES)
         ══════════════════════════════════════════════════════ */}
      <footer
        id="download"
        className="relative bg-[#041536] text-[#EEF5FB] border-t border-[#EEF5FB]/15 pt-16 pb-10 px-5 sm:px-6 md:px-10 overflow-clip"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-[#EEF5FB]/20 bg-gradient-to-br from-[#0A3587] to-[#0B3B91]/75 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#9DD6D0]">
                Available on Android
              </p>
              <h2 className="mt-2 font-serif-luxury text-3xl sm:text-5xl font-light text-[#EEF5FB]">
                Download <span className="italic text-[#FFFFFF]">Doodera</span> today.
              </h2>
              <p className="mt-2 text-sm text-[#EEF5FB]/80 max-w-lg">
                Doctors, Properties, Contractors & Wholesale Manufacturers — all ready inside one
                easy-to-use app on Google Play Store.
              </p>
            </div>
            <PlayStoreBadge
              variant="light"
              size="lg"
              onClick={openPlayModal}
              className="self-start lg:self-center shrink-0"
            />
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#EEF5FB]/12">
            <DooderaLogo variant="light" size="md" showTagline />
            <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.24em] text-[#9DD6D0]">
              <a href="#doctors" className="hover:text-[#FFFFFF] transition">Doctors</a>
              <a href="#property" className="hover:text-[#FFFFFF] transition">Property</a>
              <a href="#contractors" className="hover:text-[#FFFFFF] transition">Contractors</a>
              <a href="#wholesale" className="hover:text-[#FFFFFF] transition">Wholesale</a>
              <a href="#faqs" className="hover:text-[#FFFFFF] transition">FAQs</a>
            </div>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-[#EEF5FB]/25 px-4 py-2 text-[10px] uppercase tracking-[0.26em] text-[#EEF5FB] hover:bg-[#EEF5FB] hover:text-[#041536] transition"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="py-8 md:py-10 text-center overflow-hidden select-none">
            <p
              aria-hidden="true"
              className="font-display-luxury font-medium uppercase text-[clamp(3.2rem,16vw,13rem)] leading-none tracking-[0.14em] text-champagne-metallic opacity-90"
            >
              Doodera
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.12em] text-[#9DD6D0]/75">
            <p>© {new Date().getFullYear()} DOODERA. All rights reserved.</p>
            <p>Doctors • Real Estate • Contractors • Wholesale Manufacturers</p>
          </div>
        </div>
      </footer>

      <GooglePlayModal open={playModalOpen} onClose={() => setPlayModalOpen(false)} />
    </div>
  );
}
