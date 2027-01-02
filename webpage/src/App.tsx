import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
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
  Zap,
  Palette,
  Star,
  Hotel,
  Wrench,
  Sparkles,
  Scissors,
  ShoppingBag,
  Armchair,
  Droplets,
  Award,
  TrendingUp,
  Layers,
  Maximize2,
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
  ALL_BUSINESS_CATEGORIES,
  BRAND_PARTNER_EXAMPLES,
  BRAND_PARTNER_STEPS,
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
import { BrandPartnerModal } from '@/components/BrandPartnerModal';
import { EcosystemHubGraphic } from '@/components/EcosystemHubGraphic';
import { ShoppingHubGraphic } from '@/components/ShoppingHubGraphic';
import {
  DoctorJourneyGraphic,
  PropertyVerificationGraphic,
  ContractorScopeGraphic,
  WholesaleSupplyGraphic,
  WaveDivider,
} from '@/components/SectionGraphics';
import { PosterLightboxModal, type FranchisePreviewItem } from '@/components/PosterLightboxModal';
import { CompactProductsCarousel } from '@/components/CompactProductsCarousel';
import { ProductsShelf } from '@/components/ProductsShelf';
import { FaqAccordion } from '@/components/FaqAccordion';
import { AppPhonePreview } from '@/components/AppPhonePreview';

const MARQUEE_PHRASES = [
  'Perfume & Fragrances',
  'Water Supply',
  'Lehanga',
  'Saree',
  'Kurti',
  'Electronics',
  'Mobile',
  'Sofa',
  'Curtain',
  'Wallpaper',
  'Furniture',
  'Footwear & Shoes',
  'Mens Shirts & Jeans',
  'Modular Kitchen',
  'Home Decor & Lights',
  'Hardware & Sanitary',
  'Beauty & Cosmetics',
  'Grocery & Spices',
  'Tiles & Marble',
  'Bedsheet & Mattress',
  '& Much More',
];

const HERO_MODULE_CARDS = [
  {
    href: '#doctors',
    title: 'Hospital & Doctors',
    sub: 'No-Queue OPD Booking',
    img: '/images/franchise/hospital-doctor.jpg',
    icon: Stethoscope,
    iconBg: 'bg-[#00A896]',
    iconColor: 'text-[#FFFFFF]',
  },
  {
    href: '#property',
    title: 'Property & Real Estate',
    sub: 'Direct Deals & Site Visits',
    img: '/images/franchise/property-real-estate.jpg',
    icon: Building2,
    iconBg: 'bg-[#0B3B91]',
    iconColor: 'text-[#FFFFFF]',
  },
  {
    href: '#contractors',
    title: 'Interior & Construction',
    sub: 'Trusted Quotes & Engineers',
    img: '/images/franchise/interior-construction.jpg',
    icon: HardHat,
    iconBg: 'bg-[#0B3B91]',
    iconColor: 'text-[#FACC15]',
  },
  {
    href: '#wholesale',
    title: 'Fashion & Wholesale',
    sub: 'Factory Rates & Franchises',
    img: '/images/franchise/fashion-hub.jpg',
    icon: Store,
    iconBg: 'bg-[#00A896]',
    iconColor: 'text-[#FFFFFF]',
  },
] as const;

const DOCTOR_STATUS_PILLS = [
  'bg-[#DCFCE7] text-[#16A34A]',
  'bg-[#FEF3C7] text-[#D97706]',
  'bg-[#E0F2FE] text-[#0284C7]',
  'bg-[#F1F5F9] text-[#334155]',
  'bg-[#E8F0FC] text-[#0B3B91]',
] as const;

const BUSINESS_ICONS: Record<string, typeof Stethoscope> = {
  'hospital-doctor': Stethoscope,
  property: Building2,
  hotels: Hotel,
  'interior-designer': Palette,
  'civil-engineer-contractor': HardHat,
  'dress-fashion-manufacturer': Store,
  'hardware-manufacturer': Wrench,
  beautician: Sparkles,
  'tailor-boutique': Scissors,
  'retail-counter': ShoppingBag,
  'furniture-decor': Armchair,
  'perfume-water': Droplets,
};

const DIRECTORY_FILTERS = [
  { id: 'all', label: 'All Businesses (12)' },
  { id: 'health', label: 'Health & Hospitality' },
  { id: 'build', label: 'Property & Construction' },
  { id: 'fashion', label: 'Fashion, Salon & Retail' },
  { id: 'fmcg', label: 'Hardware, Furniture & FMCG' },
] as const;

type DirectoryFilterId = (typeof DIRECTORY_FILTERS)[number]['id'];

const CATEGORY_GROUP_MAP: Record<string, Exclude<DirectoryFilterId, 'all'>> = {
  'hospital-doctor': 'health',
  hotels: 'health',
  property: 'build',
  'interior-designer': 'build',
  'civil-engineer-contractor': 'build',
  'dress-fashion-manufacturer': 'fashion',
  beautician: 'fashion',
  'tailor-boutique': 'fashion',
  'retail-counter': 'fashion',
  'hardware-manufacturer': 'fmcg',
  'furniture-decor': 'fmcg',
  'perfume-water': 'fmcg',
};

const DOCTOR_SLOT_METERS = [
  { pct: 78, bar: 'bg-[#16A34A]', label: '11 / 15 Slots Open Today' },
  { pct: 24, bar: 'bg-[#D97706]', label: 'Only 3 Slots Remaining' },
  { pct: 100, bar: 'bg-[#0284C7]', label: 'Next Available Tomorrow 10:00 AM' },
  { pct: 0, bar: 'bg-[#64748B]', label: 'Clinic Weekly Off Today' },
  { pct: 0, bar: 'bg-[#0B3B91]', label: 'Doctor Returns Next OPD Day' },
] as const;

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [playModalOpen, setPlayModalOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<FranchisePreviewItem | null>(null);
  const [businessFilter, setBusinessFilter] = useState<DirectoryFilterId>('all');
  const [activeDocStatus, setActiveDocStatus] = useState(0);
  const [activePhoneTab, setActivePhoneTab] = useState(0);
  const [heroActiveIdx, setHeroActiveIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const handlePreloaderDone = useCallback(() => setLoaded(true), []);
  const openPlayModal = () => setPlayModalOpen(true);
  const openPartnerModal = () => setPartnerModalOpen(true);

  const activeHeroCard = HERO_MODULE_CARDS[heroActiveIdx] ?? HERO_MODULE_CARDS[0];

  useEffect(() => {
    if (heroPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setHeroActiveIdx((prev) => (prev + 1) % HERO_MODULE_CARDS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [heroPaused]);

  const filteredCategories = ALL_BUSINESS_CATEGORIES.filter(
    (c) => businessFilter === 'all' || CATEGORY_GROUP_MAP[c.id] === businessFilter,
  );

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
  const selectedDocMeter = DOCTOR_SLOT_METERS[activeDocStatus] ?? DOCTOR_SLOT_METERS[0];

  return (
    <div id="top" className="relative min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {!loaded && <Preloader onComplete={handlePreloaderDone} />}

      <Navbar onDownloadClick={openPlayModal} />

      <main>
        {/* Top Auto-Scroll Products Marquee Strip (Just Below Navbar) */}
        <div
          aria-label="Popular product categories on Doodera"
          className="relative overflow-hidden bg-[#FFFFFF] text-[#0B3B91] border-b border-[#E2E8F0] py-2.5 sm:py-3"
        >
          <div className="animate-marquee items-center">
            {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className="inline-flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 font-display-app text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap"
              >
                <span>{phrase}</span>
                <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#00A896]" />
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            HERO — MINIMAL TEXT, ADVANCED 3D INTERACTIVE SHOWCASE
           ══════════════════════════════════════════════════════ */}
        <section className="relative bg-[#F8FAFC] app-dot-grid pt-5 sm:pt-8 pb-8 sm:pb-12 px-4 sm:px-6 md:px-10">
          <div className="mx-auto max-w-7xl space-y-4">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#DCE8F5] app-hero-gradient shadow-[0_18px_50px_rgba(11,59,145,0.1)] p-5 sm:p-8 lg:p-11">
              {/* Soft Ambient Blobs + Orbital Rings + App Wave */}
              <div
                aria-hidden="true"
                className="pointer-events-none -top-24 -right-24 absolute h-80 w-80 rounded-full bg-[#00A896]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none -bottom-28 -left-20 absolute h-80 w-80 rounded-full bg-[#0B3B91]/12 blur-3xl"
              />
              <svg
                viewBox="0 0 900 380"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <rect x="470" y="125" width="28" height="200" rx="4" fill="#CBD5E1" opacity="0.28" />
                <rect x="506" y="82" width="38" height="243" rx="4" fill="#CBD5E1" opacity="0.28" />
                <rect x="552" y="142" width="28" height="183" rx="4" fill="#CBD5E1" opacity="0.24" />
                <path d="M350,380 Q590,250 900,180 L900,380 Z" fill="#00A896" opacity="0.18" />
                <path d="M535,380 Q720,305 900,248 L900,380 Z" fill="#0B3B91" opacity="0.15" />
              </svg>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                {/* Left: Clean Minimal Copy */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="hero-rise inline-flex items-center gap-2 rounded-full border border-[#CFE1F2] bg-[#FFFFFF]/95 px-3.5 py-1.5 text-[11px] font-extrabold text-[#0B3B91] shadow-xs">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-[#00A896] opacity-75 animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00A896]" />
                    </span>
                    Doodera • 100+ Services &amp; Businesses
                  </div>

                  <h1
                    className="hero-rise font-display-app text-[clamp(1.75rem,3.4vw,2.9rem)] font-black leading-[1.12] tracking-tight"
                    style={{ animationDelay: '0.08s' }}
                  >
                    <span className="text-[#0F172A]">Doodera Releases the </span>
                    <span className="bg-gradient-to-r from-[#00A896] via-[#0B3B91] to-[#072766] bg-clip-text text-transparent">
                      Best Businesses &amp; Professionals
                    </span>
                    <span className="text-[#0F172A]"> for Everyone.</span>
                  </h1>

                  <p
                    className="hero-rise text-sm sm:text-base font-bold text-[#334155]"
                    style={{ animationDelay: '0.15s' }}
                  >
                    Book • Consult • Shop • Sell under Doodera
                  </p>

                  <div
                    className="hero-rise flex flex-wrap items-center gap-3 pt-1"
                    style={{ animationDelay: '0.22s' }}
                  >
                    <PlayStoreBadge variant="primary" size="md" onClick={openPlayModal} />
                    <button
                      type="button"
                      onClick={openPartnerModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#00A896] px-5 py-3 text-xs font-extrabold tracking-wide text-[#FFFFFF] hover:bg-[#0B7A70] shadow-[0_8px_22px_rgba(0,168,150,0.28)] transition cursor-pointer"
                    >
                      <Award className="h-4 w-4" />
                      Become a Brand Partner
                    </button>
                  </div>

                  {/* Ultra-Compact 3-Metric Strip */}
                  <div
                    className="hero-rise grid grid-cols-3 gap-2.5 max-w-md pt-2"
                    style={{ animationDelay: '0.28s' }}
                  >
                    {[
                      { val: '100+', lbl: 'Business Sectors', tone: 'text-[#0B3B91]' },
                      { val: '0 Wait', lbl: 'Direct OPD Token', tone: 'text-[#00A896]' },
                      { val: 'Verified', lbl: 'Trusted Brand', tone: 'text-[#16A34A]' },
                    ].map((m) => (
                      <div
                        key={m.lbl}
                        className="rounded-2xl bg-[#FFFFFF]/90 border border-[#CFE1F2] px-3 py-2.5 text-center shadow-2xs"
                      >
                        <p className={`font-display-app text-sm sm:text-base font-black ${m.tone}`}>
                          {m.val}
                        </p>
                        <p className="text-[10px] font-bold text-[#64748B]">{m.lbl}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Advanced Interactive 3D Showcase Stage */}
                <div
                  className="lg:col-span-6 hero-rise relative"
                  style={{ animationDelay: '0.32s' }}
                  onMouseEnter={() => setHeroPaused(true)}
                  onMouseLeave={() => setHeroPaused(false)}
                >
                  {/* Orbital decorative ring behind stage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[370px] w-[370px] rounded-full border border-dashed border-[#0B3B91]/20 animate-orbit-slow"
                  />

                  <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
                    {/* Focal 3D Spotlight Poster */}
                    <div className="sm:col-span-7 relative">
                      <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-[#CFE1F2] px-3 py-1 text-[10px] font-extrabold text-[#0B3B91] shadow-md absolute -top-3 left-3 z-20 animate-float-gentle">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#00A896]" />
                        Verification First
                      </div>

                      <TiltCard3D
                        maxTilt={6}
                        glareOpacity={0.18}
                        className="rounded-3xl overflow-hidden bg-[#FFFFFF] border-2 border-[#FFFFFF] shadow-[0_22px_50px_rgba(11,59,145,0.2)]"
                      >
                        <div className="relative aspect-[3/4] w-full bg-[#F8FAFC]">
                          <img
                            key={activeHeroCard.img}
                            src={activeHeroCard.img}
                            alt={activeHeroCard.title}
                            className="w-full h-full object-cover transition-opacity duration-500"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxItem({
                                title: activeHeroCard.title,
                                tag: 'Flagship Module',
                                detail: activeHeroCard.sub,
                                poster: activeHeroCard.img,
                                href: activeHeroCard.href,
                              })
                            }
                            aria-label={`Zoom ${activeHeroCard.title} poster`}
                            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-[#FFFFFF]/95 border border-[#CFE1F2] text-[#0B3B91] flex items-center justify-center shadow-sm hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition cursor-pointer"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </TiltCard3D>
                    </div>

                    {/* Right / Bottom Interactive 2×2 Thumbnail Dock (2 cols on phone!) */}
                    <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-2">
                      {HERO_MODULE_CARDS.map((tile, idx) => {
                        const Icon = tile.icon;
                        const active = heroActiveIdx === idx;
                        return (
                          <button
                            key={tile.href}
                            type="button"
                            onClick={() => {
                              setHeroPaused(true);
                              setHeroActiveIdx(idx);
                            }}
                            className={`group w-full text-left rounded-2xl border p-2 sm:p-2.5 flex items-center gap-2.5 transition-all cursor-pointer ${
                              active
                                ? 'bg-[#FFFFFF] border-[#0B3B91] shadow-[0_10px_24px_rgba(11,59,145,0.14)] scale-[1.02]'
                                : 'bg-[#FFFFFF]/80 border-[#CFE1F2]/80 hover:bg-[#FFFFFF] hover:border-[#0B3B91]/40'
                            }`}
                          >
                            <div className="h-11 w-9 rounded-lg overflow-hidden border border-[#E8EFF7] bg-[#F8FAFC] shrink-0">
                              <img
                                src={tile.img}
                                alt={tile.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[11px] sm:text-xs font-extrabold text-[#0F172A] truncate">
                                {tile.title}
                              </p>
                              <div className="mt-0.5 flex items-center gap-1">
                                <span
                                  className={`h-4 w-4 rounded-full ${tile.iconBg} ${tile.iconColor} flex items-center justify-center shrink-0`}
                                >
                                  <Icon className="h-2.5 w-2.5" />
                                </span>
                                <span className="text-[9.5px] font-bold text-[#64748B] truncate">
                                  {tile.sub}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                      <a
                        href="#businesses"
                        className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B3B91]/8 border border-[#CFE1F2] py-2 text-[11px] font-extrabold text-[#0B3B91] hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition"
                      >
                        <span>View All 12 Services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Bottom Hero Bar */}
            <div className="flex items-center justify-between gap-3 px-1 text-xs font-semibold text-[#64748B]">
              <span>100+ Sectors • Live App &amp; Franchise Network</span>
              <a
                href="#businesses"
                className="inline-flex items-center gap-1.5 font-bold text-[#0B3B91] hover:text-[#00A896] transition shrink-0"
              >
                <span>Explore</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            COMPACT 24-PRODUCT CAROUSEL (DIRECT BELOW HERO)
           ══════════════════════════════════════════════════════ */}
        <CompactProductsCarousel onSelectProduct={setLightboxItem} />

        {/* ══════════════════════════════════════════════════════
            ALL 12+ BUSINESS CATEGORIES & SERVICES ECOSYSTEM
           ══════════════════════════════════════════════════════ */}
        <section
          id="businesses"
          className="relative bg-[#FFFFFF] border-b border-[#E2E8F0] text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 scroll-reveal">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
                  <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                    <Layers className="h-3.5 w-3.5" />
                    Complete Business Directory
                  </p>
                </div>
                <h2 className="mt-3 font-display-app text-[clamp(1.85rem,3.8vw,2.9rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                  Every service &amp; business,{' '}
                  <span className="text-[#0B3B91]">under one trusted roof.</span>
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  Hospitals, property, hotels, contractors, hardware, fashion, furniture, salons,
                  boutiques, retail counters, and perfume &amp; water supplies — all 12+
                  business sectors connected directly with customers.
                </p>
              </div>
              <button
                type="button"
                onClick={openPartnerModal}
                className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#0B3B91] px-5 py-2.5 text-xs font-bold text-[#FFFFFF] hover:bg-[#072766] shadow-xs transition cursor-pointer shrink-0"
              >
                <Award className="h-4 w-4 text-[#5EEAD4]" />
                List Your Business
              </button>
            </div>

            {/* Interactive Category Filter Chips (matched to mobile app filter chips) */}
            <div className="flex flex-wrap items-center gap-2 scroll-reveal">
              {DIRECTORY_FILTERS.map((f) => {
                const active = businessFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBusinessFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border ${
                      active
                        ? 'bg-[#0B3B91] text-[#FFFFFF] border-[#0B3B91] shadow-xs'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#CFE1F2] hover:bg-[#EEF5FB]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 scroll-reveal">
              {filteredCategories.map((cat, idx) => {
                const Icon = BUSINESS_ICONS[cat.id] ?? Store;
                const isTeal = idx % 2 === 0;
                return (
                  <div
                    key={cat.id}
                    className="group app-card app-card-hover rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-3"
                  >
                    <div className="space-y-2 sm:space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            title: cat.title,
                            tag: cat.tag,
                            detail: cat.detail,
                            poster: cat.poster,
                            href: cat.href,
                          })
                        }
                        aria-label={`Preview ${cat.title} franchise poster`}
                        className="relative block aspect-[3/4] w-full rounded-lg sm:rounded-xl overflow-hidden bg-[#F8FAFC] border border-[#E8EFF7] cursor-pointer"
                      >
                        <img
                          src={cat.poster}
                          alt={`${cat.title} — Doodera Franchise`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2 right-2 h-6 w-6 sm:h-7 sm:w-7 rounded-full bg-[#FFFFFF]/92 border border-[#CFE1F2] text-[#0B3B91] flex items-center justify-center shadow-xs opacity-90 group-hover:bg-[#0B3B91] group-hover:text-[#FFFFFF] transition">
                          <Maximize2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </span>
                      </button>

                      <div className="flex items-center justify-between gap-1.5 pt-0.5">
                        <div
                          className={`h-7 w-7 sm:h-9 sm:w-9 rounded-full flex items-center justify-center shrink-0 ${
                            isTeal
                              ? 'bg-[#00A896] text-[#FFFFFF]'
                              : 'bg-[#0B3B91] text-[#FFFFFF]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-bold truncate max-w-[96px] sm:max-w-none ${
                            isTeal
                              ? 'bg-[#E4F7F5] text-[#00A896]'
                              : 'bg-[#E8F0FC] text-[#0B3B91]'
                          }`}
                        >
                          {cat.tag}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display-app text-xs sm:text-base font-extrabold text-[#0F172A] leading-snug group-hover:text-[#0B3B91] transition-colors">
                          {cat.title}
                        </h3>
                        <p className="mt-1 text-[10.5px] sm:text-xs text-[#475569] leading-relaxed line-clamp-2 sm:line-clamp-none">
                          {cat.detail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-[10px] sm:text-[11px] font-bold">
                      <a
                        href={cat.href}
                        className="text-[#0B3B91] hover:text-[#00A896] transition-colors truncate"
                      >
                        Explore
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            title: cat.title,
                            tag: cat.tag,
                            detail: cat.detail,
                            poster: cat.poster,
                            href: cat.href,
                          })
                        }
                        className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-[#EEF5FB] text-[#0B3B91] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                        aria-label={`Open ${cat.title} details`}
                      >
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            INTERACTIVE SHOPPING HUB (SHOPPING, WHOLESALER, VENDOR & DESIGNER)
           ══════════════════════════════════════════════════════ */}
        <section
          id="shopping"
          className="relative bg-[#EEF5FB] app-dot-grid text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10 border-b border-[#CFE1F2]"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 scroll-reveal">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-[#0B3B91]" aria-hidden="true" />
                  <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#0B3B91]">
                    <ShoppingBag className="h-3.5 w-3.5 text-[#00A896]" />
                    Smart Shopping Network
                  </p>
                </div>
                <h2 className="mt-2.5 font-display-app text-[clamp(1.85rem,3.8vw,2.85rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                  Connecting{' '}
                  <span className="text-[#00A896]">Shopping, Wholesalers, Vendors &amp; Designers.</span>
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-[#334155] max-w-2xl">
                  From everyday shopping and bulk wholesale supply to verified city vendors and
                  custom fashion &amp; interior designers — explore every commerce link inside Doodera.
                </p>
              </div>
            </div>

            <div className="scroll-reveal">
              <ShoppingHubGraphic onShopClick={openPlayModal} onSellClick={openPartnerModal} />
            </div>
          </div>
        </section>

        <WaveDivider from="#EEF5FB" to="#F8FAFC" />

        {/* ══════════════════════════════════════════════════════
            SECTION 1 — DOCTORS & CLINICS (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="doctors"
          className="relative bg-[#F8FAFC] text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Doctor Franchise Poster & Clinic Card */}
              <div className="lg:col-span-5 scroll-reveal space-y-4">
                <TiltCard3D
                  maxTilt={4}
                  glareOpacity={0.14}
                  className="rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E8EFF7] shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
                >
                  <div className="relative aspect-[3/4] bg-[#FFFFFF]">
                    <img
                      src="/images/franchise/hospital-doctor.jpg"
                      alt="Doodera Hospital & Doctor Franchise poster"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TiltCard3D>

                <div className="app-card rounded-2xl overflow-hidden grid grid-cols-12">
                  <div className="col-span-5 relative min-h-[115px] bg-[#EEF5FB]">
                    <img
                      src="/images/real/doctor-clinic.jpg"
                      alt="Doctor checking patient appointments on smartphone"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 p-4 flex flex-col justify-center">
                    <span className="inline-block self-start rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      No-Queue OPD Token
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] mt-1.5">
                      Patient address &amp; visit type saved in one tap.
                    </p>
                    <p className="text-[11px] font-medium text-[#64748B] mt-1">
                      Track status from Token Pending → Token Assigned.
                    </p>
                  </div>
                </div>
              </div>

              {/* In-Depth Description + 4-Step Flow */}
              <div className="lg:col-span-7 space-y-6 scroll-reveal">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
                    <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                      <Stethoscope className="h-3.5 w-3.5" />
                      01 / Doctors &amp; Clinics
                    </p>
                  </div>
                  <h2 className="mt-3 font-display-app text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                    No waiting outside clinics.{' '}
                    <span className="text-[#0B3B91]">Book tokens directly.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                    Most people waste hours waiting at hospitals only to discover the doctor is on
                    leave or bookings are full. Doodera solves this cleanly: see hospital addresses,
                    live Open/Closed status, exact consultation fees, and remaining slots{' '}
                    <strong className="font-bold text-[#0F172A]">before</strong> you book.
                  </p>
                </div>

                <DoctorJourneyGraphic />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DOCTOR_FLOW_STEPS.map((s) => (
                    <div key={s.step} className="app-card app-card-hover rounded-2xl p-4">
                      <span className="inline-block rounded-full bg-[#E8F0FC] text-[#0B3B91] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider">
                        STEP {s.step}
                      </span>
                      <h3 className="mt-2 font-display-app text-base font-extrabold text-[#0F172A]">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">{s.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Live Availability Status Interactive Explainer */}
                <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-extrabold text-[#0B3B91] uppercase tracking-wider">
                      Tap a live status to see how the app protects your time
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFF] border border-[#CFE1F2] px-2.5 py-1 text-[11px] font-bold text-[#334155]">
                      <Clock className="h-3 w-3 text-[#00A896]" />
                      First Visit &amp; Follow-up
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DOCTOR_LIVE_STATUSES.map((st, idx) => {
                      const active = activeDocStatus === idx;
                      const pillTone = DOCTOR_STATUS_PILLS[idx] ?? 'bg-[#E8F0FC] text-[#0B3B91]';
                      return (
                        <button
                          key={st.label}
                          type="button"
                          onClick={() => setActiveDocStatus(idx)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer border ${
                            active
                              ? 'bg-[#0B3B91] text-[#FFFFFF] border-[#0B3B91] shadow-xs'
                              : `${pillTone} border-transparent hover:border-[#0B3B91]/35`
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-xl bg-[#FFFFFF] border border-[#CFE1F2] p-3.5 space-y-2.5 text-xs text-[#334155] leading-relaxed">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0F172A]">
                        <span className={`h-2 w-2 rounded-full ${selectedDocMeter.bar}`} />
                        {selectedDocStatus.label}
                      </span>
                      <span className="text-[11px] font-bold text-[#0B3B91]">
                        {selectedDocMeter.label}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${selectedDocMeter.bar}`}
                        style={{ width: `${selectedDocMeter.pct}%` }}
                      />
                    </div>
                    <p>{selectedDocStatus.note}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Specialties + Sample Hospitals Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#E2E8F0] pt-10 scroll-reveal">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-[0.16em] font-extrabold text-[#0B3B91] mb-3">
                  Specialties Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {DOCTOR_SPECIALTIES.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {DOCTOR_SAMPLE_HOSPITALS.map((h) => (
                  <div key={h.name} className="app-card app-card-hover rounded-2xl p-4 space-y-2">
                    <span className="inline-block rounded-full bg-[#E8F0FC] text-[#0B3B91] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                      {h.city}
                    </span>
                    <p className="text-sm font-extrabold text-[#0F172A] leading-snug">{h.name}</p>
                    <p className="text-[11px] font-medium text-[#64748B]">{h.area}</p>
                    <p className="text-[11px] font-semibold text-[#00A896] pt-1">{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <WaveDivider from="#F8FAFC" to="#EEF5FB" />

        {/* ══════════════════════════════════════════════════════
            SECTION 2 — PROPERTY & REAL ESTATE (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="property"
          className="relative bg-[#EEF5FB] app-dot-grid text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-6 scroll-reveal">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#0B3B91]" aria-hidden="true" />
                    <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#0B3B91]">
                      <Building2 className="h-3.5 w-3.5" />
                      02 / Property &amp; Real Estate
                    </p>
                  </div>
                  <h2 className="mt-3 font-display-app text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                    Verified RERA plots &amp; homes.{' '}
                    <span className="text-[#00A896]">Book site visits directly.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                    Explore residential plots, 2 &amp; 3 BHK apartments, duplex villas, and commercial
                    showrooms with full transparency — builder name, RERA ID, exact area, facing
                    direction, rate per sq.ft, and possession status shown right on every card.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {PROPERTY_TYPES.map((item) => (
                    <div
                      key={item.type}
                      className="app-card app-card-hover rounded-2xl p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B3B91]">
                          {item.type}
                        </span>
                        <span className="rounded-full bg-[#E4F7F5] text-[#00A896] px-2.5 py-0.5 text-[10px] font-bold">
                          {item.area}
                        </span>
                      </div>
                      <p className="font-display-app text-lg font-extrabold text-[#0F172A]">
                        {item.priceRange}
                      </p>
                      <p className="text-xs text-[#475569] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Graphical RERA & Visit Verification Flow */}
                <PropertyVerificationGraphic />

                {/* 3 Site Visit Modes */}
                <div className="space-y-3 pt-1">
                  <p className="text-xs uppercase tracking-[0.16em] font-extrabold text-[#0B3B91]">
                    How Site Visits Work (Relationship Manager Assigned)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SITE_VISIT_MODES.map((m, idx) => {
                      const Icon = idx === 0 ? MapPin : idx === 1 ? CarFront : Video;
                      const iconBg = idx === 1 ? 'bg-[#00A896]' : 'bg-[#0B3B91]';
                      return (
                        <div
                          key={m.title}
                          className="rounded-2xl border border-[#CFE1F2] bg-[#FFFFFF] p-3.5 shadow-2xs"
                        >
                          <div
                            className={`h-8 w-8 rounded-xl ${iconBg} text-[#FFFFFF] flex items-center justify-center`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <p className="mt-2.5 text-xs font-extrabold text-[#0F172A]">{m.title}</p>
                          <p className="mt-1 text-[11px] text-[#475569] leading-relaxed">
                            {m.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Property Franchise Poster & Real Estate Grid */}
              <div className="lg:col-span-6 order-1 lg:order-2 scroll-reveal space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
                  <div className="sm:col-span-6">
                    <TiltCard3D
                      maxTilt={4}
                      glareOpacity={0.14}
                      className="h-full rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#CFE1F2] shadow-[0_14px_36px_rgba(11,59,145,0.12)]"
                    >
                      <div className="relative aspect-[3/4] h-full">
                        <img
                          src="/images/franchise/property-real-estate.jpg"
                          alt="Doodera Property & Real Estate Franchise poster"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </TiltCard3D>
                  </div>

                  <div className="sm:col-span-6 flex flex-col gap-3">
                    <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] min-h-[150px] shadow-xs">
                      <img
                        src="/images/real/property-villa.jpg"
                        alt="Luxury Duplex Villa"
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2.5 left-3 text-xs font-extrabold text-[#FFFFFF]">
                        Duplex Villas &amp; Floors
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { img: '/images/real/property-apt.jpg', label: 'Apartments' },
                        { img: '/images/real/property-plot.jpg', label: 'Plots & Land' },
                      ].map((p) => (
                        <div
                          key={p.label}
                          className="relative rounded-2xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] aspect-[4/3] shadow-xs"
                        >
                          <img src={p.img} alt={p.label} className="w-full h-full object-cover" />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"
                          />
                          <span className="absolute bottom-2 left-2.5 text-[10.5px] font-bold text-[#FFFFFF]">
                            {p.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Sample Listings Strip */}
            <div className="border-t border-[#CFE1F2] pt-10 scroll-reveal">
              <p className="text-xs uppercase tracking-[0.16em] font-extrabold text-[#0B3B91] mb-4">
                Sample Listings Inside the App
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {PROPERTY_SAMPLE_LISTINGS.map((listing, idx) => (
                  <div
                    key={listing.title}
                    className="app-card app-card-hover rounded-2xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          idx % 2 === 0
                            ? 'bg-[#DCFCE7] text-[#16A34A]'
                            : 'bg-[#E0F2FE] text-[#0284C7]'
                        }`}
                      >
                        {listing.price}
                      </span>
                      <p className="mt-2 text-sm font-extrabold text-[#0F172A] leading-snug">
                        {listing.title}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#00A896]">
                        {listing.location}
                      </p>
                    </div>
                    <p className="text-[11px] font-medium text-[#64748B] border-t border-[#F1F5F9] pt-2.5">
                      {listing.meta}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <WaveDivider from="#EEF5FB" to="#F8FAFC" />

        {/* ══════════════════════════════════════════════════════
            SECTION 3 — CONTRACTORS & INTERIOR (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="contractors"
          className="relative bg-[#F8FAFC] text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Franchise Posters for Interior & Civil Contractors */}
            <div className="lg:col-span-5 scroll-reveal grid grid-cols-2 gap-3.5">
              <div className="rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E8EFF7] shadow-[0_12px_32px_rgba(15,23,42,0.08)] aspect-[3/4]">
                <img
                  src="/images/franchise/interior-construction.jpg"
                  alt="Doodera Interior & Construction Franchise poster"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E8EFF7] shadow-[0_12px_32px_rgba(15,23,42,0.08)] aspect-[3/4]">
                <img
                  src="/images/franchise/civil-contractors.jpg"
                  alt="Doodera Civil Engineer & Contractor Franchise poster"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8EFF7] aspect-[4/3] relative shadow-xs">
                <img
                  src="/images/real/interior-main.jpg"
                  alt="Completed luxury modern living room interior design"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2 left-2.5 text-[11px] font-bold text-[#FFFFFF]">
                  Living Interiors
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8EFF7] aspect-[4/3] relative shadow-xs">
                <img
                  src="/images/real/interior-kitchen.jpg"
                  alt="Modern modular kitchen renovation"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2 left-2.5 text-[11px] font-bold text-[#FFFFFF]">
                  Modular Kitchens
                </span>
              </div>
            </div>

            {/* In-Depth Scope + Simple 4-Step Quote Flow */}
            <div className="lg:col-span-7 space-y-6 scroll-reveal">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
                  <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                    <HardHat className="h-3.5 w-3.5" />
                    03 / Contractors &amp; Interior
                  </p>
                </div>
                <h2 className="mt-3 font-display-app text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                  Direct &amp; transparent quotes from{' '}
                  <span className="text-[#0B3B91]">contractors &amp; designers.</span>
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  Check real contractor profiles before you call — see years of experience, number
                  of completed projects, team size, ratings, past site photos, and transparent
                  per-sq.ft rates. No confusing cart: just tap{' '}
                  <strong className="font-bold text-[#0B3B91]">Get Quotes</strong>.
                </p>
              </div>

              <ContractorScopeGraphic />

              <div className="space-y-3">
                {CONTRACTOR_ROLES.map((role, idx) => {
                  const isInterior = idx === 1;
                  return (
                    <div
                      key={role.title}
                      className="app-card app-card-hover rounded-2xl p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                              isInterior
                                ? 'bg-[#00A896] text-[#FFFFFF]'
                                : 'bg-[#0B3B91] text-[#FFFFFF]'
                            }`}
                          >
                            {isInterior ? (
                              <Palette className="h-5 w-5" />
                            ) : (
                              <HardHat className="h-5 w-5 text-[#FACC15]" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-display-app text-base sm:text-lg font-extrabold text-[#0F172A]">
                              {role.title}
                            </h3>
                            <p className="text-xs font-bold text-[#00A896]">{role.sub}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#D97706] px-2.5 py-1 text-[11px] font-bold">
                            <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                            4.8+
                          </span>
                          <span className="rounded-full bg-[#0B3B91] text-[#FFFFFF] px-3.5 py-1.5 text-xs font-bold">
                            {role.rate}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-[#475569]">{role.detail}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {role.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#CFE1F2] bg-[#EEF5FB] px-2.5 py-0.5 text-[11px] font-bold text-[#0B3B91]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Royal Blue -> Teal Gradient Promo Card (matches mobile promoCard) */}
              <div className="rounded-2xl app-promo-gradient text-[#FFFFFF] p-5 sm:p-6 shadow-[0_12px_32px_rgba(11,59,145,0.22)]">
                <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-extrabold text-[#99F6E4] mb-3">
                  <Zap className="h-3.5 w-3.5 text-[#FACC15] fill-[#FACC15]" />
                  Simple 4-Step Quote Process
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {QUOTE_FLOW_STEPS.map((q) => (
                    <div key={q.num} className="flex items-start gap-2.5 text-xs leading-relaxed">
                      <span className="h-5 w-5 rounded-full bg-[#FFFFFF] text-[#0B3B91] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {q.num}
                      </span>
                      <span className="text-white/95 font-medium">{q.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <WaveDivider from="#F8FAFC" to="#EEF5FB" />

        {/* ══════════════════════════════════════════════════════
            SECTION 4 — SHOPS & MANUFACTURERS (IN-DEPTH)
           ══════════════════════════════════════════════════════ */}
        <section
          id="wholesale"
          className="relative bg-[#EEF5FB] app-dot-grid text-[#0F172A] py-16 md:py-22 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 space-y-6 scroll-reveal">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#0B3B91]" aria-hidden="true" />
                    <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#0B3B91]">
                      <Store className="h-3.5 w-3.5" />
                      04 / Shops &amp; Manufacturers (Wholesale)
                    </p>
                  </div>
                  <h2 className="mt-3 font-display-app text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                    Direct factory &amp; wholesale rates.{' '}
                    <span className="text-[#00A896]">Zero middlemen.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                    Whether you run a retail shop or buy in bulk, browse verified manufacturers and
                    wholesale dealers across India&apos;s top hubs. Every listing clearly shows the
                    owner name, phone number, market address, MOQ (Minimum Order Quantity), unit
                    price, and GST — so you can{' '}
                    <strong className="font-bold text-[#0F172A]">buy directly</strong> or{' '}
                    <strong className="font-bold text-[#0B3B91]">request a quotation (RFQ)</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 text-xs font-bold text-[#0F172A]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-4 py-2 shadow-2xs">
                    <Phone className="h-3.5 w-3.5 text-[#0B3B91]" />
                    Verified Owner Phone
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-4 py-2 shadow-2xs">
                    <FileText className="h-3.5 w-3.5 text-[#00A896]" />
                    Direct MOQ Order &amp; RFQ
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-4 py-2 shadow-2xs">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                    Clear GST Breakdown
                  </span>
                </div>
              </div>

              {/* Franchise Posters for Fashion Hub & Wholesale Hardware */}
              <div className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-2 gap-3.5 scroll-reveal">
                <div className="rounded-3xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] aspect-[3/4] shadow-md">
                  <img
                    src="/images/franchise/fashion-hub.jpg"
                    alt="Doodera Fashion Hub Franchise poster"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] aspect-[3/4] shadow-md">
                  <img
                    src="/images/franchise/wholesale-hardware.jpg"
                    alt="Doodera Wholesale Hardware Franchise poster"
                    className="w-full h-full object-cover"
                  />
                </div>
                {[
                  { img: '/images/real/wholesale-mens.jpg', title: 'Mens Wear & Shirts', hub: 'Delhi Tank Road' },
                  { img: '/images/real/wholesale-saree.jpg', title: 'Silk & Daily Sarees', hub: 'Surat Textile Market' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="relative rounded-2xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] aspect-[4/3] shadow-sm"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/15 to-transparent"
                    />
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <span className="inline-block rounded-full bg-[#00A896] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                        {item.hub}
                      </span>
                      <p className="mt-1 text-xs sm:text-sm font-extrabold text-[#FFFFFF]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Graphical India Factory-to-Shop Supply Network & Profit Margin Bars */}
            <div className="scroll-reveal">
              <WholesaleSupplyGraphic />
            </div>

            {/* Detailed Dealer & MOQ Cards matching mobile shops/index.tsx */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 scroll-reveal">
              {WHOLESALE_HUBS.map((hub) => (
                <div
                  key={hub.hub}
                  className="app-card app-card-hover rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-[#0B3B91] text-[#FFFFFF] flex items-center justify-center shrink-0">
                        <Store className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display-app text-base sm:text-lg font-extrabold text-[#0F172A]">
                          {hub.shop}
                        </h3>
                        <p className="text-xs font-semibold text-[#64748B]">
                          {hub.owner} • {hub.type}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#E8F0FC] text-[#0B3B91] px-2.5 py-1 text-[11px] font-extrabold shrink-0">
                      {hub.hub}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#E0F2FE] text-[#0284C7] px-2.5 py-0.5 text-[11px] font-bold">
                      {hub.category}
                    </span>
                    <span className="rounded-full bg-[#FEF3C7] text-[#D97706] px-2.5 py-0.5 text-[11px] font-bold">
                      {hub.moq}
                    </span>
                    <span className="rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[11px] font-bold">
                      {hub.price}
                    </span>
                  </div>

                  <p className="text-xs text-[#334155] leading-relaxed">{hub.detail}</p>

                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-xs font-semibold text-[#0B3B91]">
                    {hub.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            HORIZONTAL ICON PRODUCTS SHELF (BUY & SELL PRODUCTS)
           ══════════════════════════════════════════════════════ */}
        <ProductsShelf onBuyClick={openPlayModal} onSellClick={openPartnerModal} />

        {/* ══════════════════════════════════════════════════════
            BRAND PARTNER — CO-BRANDING & DIRECT SALES ENGINE
           ══════════════════════════════════════════════════════ */}
        <section
          id="brand-partner"
          className="relative bg-[#F8FAFC] text-[#0F172A] py-20 md:py-24 px-4 sm:px-6 md:px-10 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            {/* Hero Gradient Partner Card */}
            <div className="relative overflow-hidden rounded-[2rem] app-promo-gradient text-[#FFFFFF] p-7 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(11,59,145,0.2)] scroll-reveal">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#99F6E4]">
                    <Award className="h-3.5 w-3.5 text-[#FACC15]" />
                    Doodera Co-Branded Partner Model
                  </div>
                  <h2 className="font-display-app text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.1] text-[#FFFFFF]">
                    Sell your products under the{' '}
                    <span className="text-[#99F6E4]">Doodera brand</span> &amp; grow sales.
                  </h2>
                  <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-2xl">
                    Adopt <strong>Doodera&apos;s trusted branding</strong> across your products,
                    storefront, or hospitality property to gain instant buyer confidence. Whether
                    you run <strong>perfume, water supplies, hotels, wholesale hardware,
                    furniture, salons, boutiques, or retail counters</strong> — sell under the
                    Doodera identity and receive direct customer bookings and orders.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={openPartnerModal}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3 text-xs font-extrabold text-[#0B3B91] hover:bg-[#EEF5FB] shadow-md transition cursor-pointer"
                    >
                      <TrendingUp className="h-4 w-4 text-[#00A896]" />
                      Become a Brand Partner
                    </button>
                    <span className="text-xs font-semibold text-white/85">
                      Zero middlemen • Co-branded packaging &amp; storefronts • Direct leads
                    </span>
                  </div>
                </div>

                {/* Right: 3-Step Partner Flow */}
                <div className="lg:col-span-5 space-y-3">
                  {BRAND_PARTNER_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs p-4 flex items-start gap-3.5"
                    >
                      <span className="h-8 w-8 rounded-full bg-[#FFFFFF] text-[#0B3B91] font-extrabold text-xs flex items-center justify-center shrink-0">
                        {st.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#FFFFFF]">{st.title}</h3>
                        <p className="mt-1 text-xs text-white/85 leading-relaxed">{st.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Hub-and-Spoke Ecosystem Graphic & Growth Widget */}
            <div className="scroll-reveal">
              <EcosystemHubGraphic onPartnerClick={openPartnerModal} />
            </div>

            {/* Real Sector Co-Branding Cards with Franchise Posters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 scroll-reveal">
              {BRAND_PARTNER_EXAMPLES.map((ex, idx) => (
                <div
                  key={ex.sector}
                  className="app-card app-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#F8FAFC] border border-[#E8EFF7]">
                      <img
                        src={ex.poster}
                        alt={ex.sector}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                          idx === 0
                            ? 'bg-[#DCFCE7] text-[#16A34A]'
                            : idx === 1
                              ? 'bg-[#E0F2FE] text-[#0284C7]'
                              : 'bg-[#E8F0FC] text-[#0B3B91]'
                        }`}
                      >
                        {ex.badge}
                      </span>
                      <span className="text-[11px] font-bold text-[#00A896]">{ex.sector}</span>
                    </div>
                    <h3 className="font-display-app text-lg font-extrabold text-[#0F172A] leading-snug">
                      {ex.headline}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{ex.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={openPartnerModal}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B3B91] hover:text-[#00A896] transition cursor-pointer self-start"
                  >
                    <span>Partner with Doodera</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Additional Brand Partner Posters (Beauty, Boutique, Furniture, Retail Counter) */}
            <div className="space-y-4 scroll-reveal">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs uppercase tracking-[0.16em] font-extrabold text-[#0B3B91]">
                  More Verified Doodera Brand Partner Categories
                </p>
                <button
                  type="button"
                  onClick={openPartnerModal}
                  className="text-xs font-extrabold text-[#00A896] hover:text-[#0B3B91] transition cursor-pointer"
                >
                  Apply for your sector →
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: 'Beauty Salon',
                    tag: 'Beauty & Wellness',
                    detail: 'Bridal makeup, skincare, hair styling & verified salon slot bookings under Doodera branding.',
                    poster: '/images/franchise/beauty-salon.jpg',
                  },
                  {
                    title: 'Boutique & Tailor',
                    tag: 'Custom Fashion',
                    detail: 'Designer stitching, bridal lehengas, bespoke ethnic wear & doorstep fitting orders.',
                    poster: '/images/franchise/boutique-tailor.jpg',
                  },
                  {
                    title: 'Furniture & Decor',
                    tag: 'Living & Craft',
                    detail: 'Solid wood beds, sofas, dining sets, office furniture & curated home decor.',
                    poster: '/images/franchise/furniture-decor.jpg',
                  },
                  {
                    title: 'Retail Counter & Sellers',
                    tag: 'Local Retail',
                    detail: 'Neighborhood shops, showrooms & multi-category counters selling directly on Doodera.',
                    poster: '/images/franchise/retail-counter.jpg',
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group app-card app-card-hover rounded-2xl p-3 text-left cursor-pointer space-y-2.5"
                  >
                    <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#F8FAFC] border border-[#E8EFF7]">
                      <img
                        src={item.poster}
                        alt={`Doodera ${item.title} Franchise poster`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-[#FFFFFF]/92 border border-[#CFE1F2] text-[#0B3B91] flex items-center justify-center shadow-xs opacity-90 group-hover:bg-[#0B3B91] group-hover:text-[#FFFFFF] transition">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-extrabold text-[#0F172A] group-hover:text-[#0B3B91] transition-colors">
                        {item.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#00A896]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 5 — INTERACTIVE APP WALKTHROUGH & TRUST
           ══════════════════════════════════════════════════════ */}
        <section
          id="app"
          className="relative bg-[#FFFFFF] text-[#0F172A] py-20 md:py-24 px-4 sm:px-6 md:px-10 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-7xl space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 scroll-reveal relative flex flex-col items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#00A896]/12 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[390px] w-[390px] rounded-full border border-dashed border-[#0B3B91]/18 animate-orbit-slow"
                />
                <div className="relative z-10 w-full">
                  <AppPhonePreview activeTab={activePhoneTab} onSelectTab={setActivePhoneTab} />
                </div>
                <p className="relative z-10 mt-4 text-center text-xs font-semibold text-[#64748B]">
                  Tap any bottom tab on the phone above to preview how the app works.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6 scroll-reveal">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
                    <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                      <Smartphone className="h-3.5 w-3.5" />
                      How the App Works
                    </p>
                  </div>
                  <h2 className="mt-3 font-display-app text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-[#0F172A]">
                    Five clean tabs.{' '}
                    <span className="text-[#0B3B91]">Zero confusion.</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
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
                            ? 'bg-[#EEF5FB] border-[#0B3B91] shadow-[0_6px_18px_rgba(11,59,145,0.08)]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CFE1F2] hover:bg-[#FFFFFF]'
                        }`}
                      >
                        <span
                          className={`h-7 w-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                            active
                              ? 'bg-[#0B3B91] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] border border-[#E2E8F0] text-[#00A896]'
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#0F172A] uppercase tracking-wider">
                            {tab.name}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                            {tab.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <PlayStoreBadge variant="primary" size="lg" onClick={openPlayModal} />
                </div>
              </div>
            </div>

            {/* Why Choose Doodera — matching mobile whyCard (#E8F4F8 / #D0E7EF / #00A896 shield) */}
            <div className="border-t border-[#E2E8F0] pt-12 scroll-reveal">
              <div className="text-center mb-8">
                <p className="text-xs uppercase tracking-[0.2em] font-extrabold text-[#00A896]">
                  Trusted • Transparent • Technology Driven
                </p>
                <h3 className="mt-2 font-display-app text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  Why Families &amp; Businesses Choose Doodera
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#D0E7EF] bg-[#E8F4F8] p-5 space-y-2.5"
                  >
                    <div className="h-10 w-10 rounded-full bg-[#00A896] text-[#FFFFFF] flex items-center justify-center shadow-xs">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h4 className="font-display-app text-base font-extrabold text-[#0F172A]">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-[#334155] leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 6 — DOODERA APP SIGNATURE IDENTITY
           ══════════════════════════════════════════════════════ */}
        <section
          id="identity"
          className="relative bg-[#F8FAFC] py-20 md:py-24 px-4 sm:px-6 md:px-10"
        >
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 scroll-reveal">
              <TiltCard3D
                maxTilt={5}
                glareOpacity={0.16}
                className="relative rounded-3xl overflow-hidden border border-[#CFE1F2] shadow-[0_20px_50px_rgba(11,59,145,0.16)] aspect-square flex flex-col items-center justify-center p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #072766 0%, #0B3B91 56%, #00A896 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[74%] w-[74%] rounded-full border border-[#FFFFFF]/20 animate-orbit-slow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[58%] w-[58%] rounded-full border border-dashed border-[#99F6E4]/50 animate-orbit-reverse"
                />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <DooderaLogo variant="light" size="xl" />
                  <p className="mt-5 text-[11px] uppercase tracking-[0.2em] font-bold text-[#99F6E4]">
                    Royal Blue &amp; Teal App Theme
                  </p>
                </div>
              </TiltCard3D>
            </div>
            <div className="lg:col-span-7 space-y-5 scroll-reveal">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                  App Signature Identity
                </p>
              </div>
              <h2 className="font-display-app text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight">
                Clean light surfaces,{' '}
                <span className="text-[#0B3B91]">built to match the app.</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-xl">
                Slide across below to preview the Doodera mark across both our Ice Light and Royal
                Blue &amp; Teal app surfaces — mirroring the clarity and consistency of the mobile
                experience.
              </p>
              <DualSurfaceShowcase />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            SECTION 7 — FREQUENTLY ASKED QUESTIONS
           ══════════════════════════════════════════════════════ */}
        <FaqAccordion />

        {/* ══════════════════════════════════════════════════════
            COMPACT FOUNDER & CEO STRIP (CENTERED)
           ══════════════════════════════════════════════════════ */}
        <section
          aria-label="Founder and CEO"
          className="bg-[#FFFFFF] border-t border-[#E2E8F0] py-4 sm:py-5 px-4 sm:px-6 md:px-10"
        >
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#CFE1F2] bg-gradient-to-r from-[#EEF5FB] via-[#FFFFFF] to-[#E4F7F5]/75 px-5 sm:px-10 py-4 sm:py-5 text-center shadow-[0_6px_22px_rgba(11,59,145,0.06)]">
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div>
                <h2 className="font-display-app text-xl sm:text-2xl font-black uppercase tracking-[0.06em] text-[#0F172A] leading-tight">
                  HASARAT ALI
                </h2>
                <p className="mt-0.5 font-display-app text-sm sm:text-base font-extrabold text-[#0F172A]">
                  Founder &amp; CEO
                </p>
              </div>

              <p className="mt-2 text-xs sm:text-[13px] font-semibold text-[#334155] max-w-md leading-snug">
                Doodera — Giving every business and service one trusted digital identity.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════════════════════════
          DOWNLOAD CTA & LIGHT APP FOOTER
         ══════════════════════════════════════════════════════ */}
      <footer
        id="download"
        className="relative bg-[#EEF5FB] text-[#0F172A] border-t border-[#CFE1F2] pt-16 pb-10 px-4 sm:px-6 md:px-10 overflow-clip"
      >
        <div className="mx-auto max-w-7xl">
          {/* App Gradient Promo CTA Banner */}
          <div className="relative overflow-hidden rounded-[2rem] app-promo-gradient text-[#FFFFFF] p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7 mb-14 shadow-[0_18px_44px_rgba(11,59,145,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 app-dot-grid-light opacity-80"
            />
            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-20"
              aria-hidden="true"
            >
              <path d="M180,220 Q340,120 600,30 L600,220 Z" fill="#FFFFFF" />
              <circle cx="480" cy="70" r="65" fill="#99F6E4" opacity="0.35" />
            </svg>
            <div className="relative z-10">
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-bold text-[#99F6E4]">
                <Zap className="h-3.5 w-3.5 text-[#FACC15] fill-[#FACC15]" />
                Available on Android
              </p>
              <h2 className="mt-2 font-display-app text-3xl sm:text-5xl font-extrabold text-[#FFFFFF]">
                Download Doodera today.
              </h2>
              <p className="mt-2 text-sm text-white/85 max-w-lg">
                Doctors, properties, contractors, wholesale markets &amp; brand partnerships — all
                inside one easy-to-use app on Google Play.
              </p>
            </div>
            <PlayStoreBadge
              variant="light"
              size="lg"
              onClick={openPlayModal}
              className="relative z-10 self-start lg:self-center shrink-0"
            />
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#CFE1F2]">
            <DooderaLogo variant="dark" size="md" showTagline />
            <div className="flex flex-wrap items-center gap-6 text-xs font-bold tracking-wide text-[#334155]">
              <a href="#businesses" className="hover:text-[#0B3B91] transition">Businesses</a>
              <a href="#doctors" className="hover:text-[#0B3B91] transition">Doctors</a>
              <a href="#property" className="hover:text-[#0B3B91] transition">Property</a>
              <a href="#contractors" className="hover:text-[#0B3B91] transition">Contractors</a>
              <a href="#wholesale" className="hover:text-[#0B3B91] transition">Wholesale</a>
              <a href="#products" className="hover:text-[#0B3B91] transition">Products</a>
              <a href="#brand-partner" className="hover:text-[#0B3B91] transition">Brand Partner</a>
              <a href="#faqs" className="hover:text-[#0B3B91] transition">FAQs</a>
            </div>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#0B3B91] hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition shadow-2xs"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="py-8 md:py-10 text-center overflow-hidden select-none">
            <p
              aria-hidden="true"
              className="font-display-app font-black uppercase text-[clamp(3.2rem,15vw,11.5rem)] leading-none tracking-[0.12em] bg-gradient-to-r from-[#0B3B91] via-[#0D57A6] to-[#00A896] bg-clip-text text-transparent opacity-90"
            >
              Doodera
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#64748B]">
            <p>© 2027 DOODERA. All rights reserved.</p>
            <p>Doctors • Real Estate • Contractors • Wholesale Manufacturers</p>
          </div>
        </div>
      </footer>

      <GooglePlayModal open={playModalOpen} onClose={() => setPlayModalOpen(false)} />
      <BrandPartnerModal open={partnerModalOpen} onClose={() => setPartnerModalOpen(false)} />
      <PosterLightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onApplyPartner={openPartnerModal}
      />
    </div>
  );
}
