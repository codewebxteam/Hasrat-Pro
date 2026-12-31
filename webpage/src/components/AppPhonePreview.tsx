import {
  Home,
  CalendarCheck,
  ShoppingBag,
  MessageSquare,
  User,
  Stethoscope,
  Building2,
  HardHat,
  Store,
  ArrowRight,
  Bell,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

interface AppPhonePreviewProps {
  activeTab: number;
  onSelectTab: (index: number) => void;
}

const TABS = [
  { label: 'Home', icon: Home },
  { label: 'Bookings', icon: CalendarCheck },
  { label: 'Orders', icon: ShoppingBag },
  { label: 'Chat', icon: MessageSquare },
  { label: 'Profile', icon: User },
] as const;

/**
 * Interactive phone mockup styled 1:1 after the mobile app screens:
 * - White header with top-right Teal + Royal Blue SVG wave
 * - Soft Ice Blue hero card + 2x2 white category grid + Royal-to-Teal promo strip
 * - White bottom tab bar with Royal Blue top indicator bar
 */
export function AppPhonePreview({ activeTab, onSelectTab }: AppPhonePreviewProps) {
  return (
    <div className="mx-auto w-full max-w-[330px] rounded-[2.6rem] border-[6px] border-[#0F172A] bg-[#FFFFFF] shadow-[0_24px_70px_rgba(11,59,145,0.18)] overflow-hidden">
      {/* Phone Status Bar */}
      <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-bold text-[#0F172A] bg-[#FFFFFF]">
        <span>9:41</span>
        <span className="h-3.5 w-16 rounded-full bg-[#0F172A]" aria-hidden="true" />
        <span>5G</span>
      </div>

      {/* App Header (matches HasratHeader.tsx) */}
      <div className="relative px-3.5 py-2.5 bg-[#FFFFFF] border-b border-[#F1F5F9] flex items-center justify-between overflow-hidden">
        <svg
          viewBox="0 0 165 72"
          className="pointer-events-none absolute top-0 right-0 h-full w-auto"
          aria-hidden="true"
        >
          <path d="M35,0 Q75,48 165,24 L165,0 Z" fill="#00A896" opacity="0.9" />
          <path d="M84,0 Q108,48 165,64 L165,0 Z" fill="#0B3B91" />
        </svg>

        <div className="relative z-10">
          <DooderaLogo variant="dark" size="xs" />
        </div>

        <div className="relative z-10 flex items-center gap-2">
          <span className="relative p-1">
            <Bell className="h-4 w-4 text-[#FFFFFF]" />
            <span className="absolute top-0.5 right-0.5 h-2 w-2 rounded-full bg-[#EF4444] border border-[#0B3B91]" />
          </span>
          <span className="h-7 w-7 rounded-full bg-[#E2E8F0] border border-[#FFFFFF] text-[#0B3B91] flex items-center justify-center">
            <User className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Screen Body (#F8FAFC matching mobile COLORS.background) */}
      <div className="h-[372px] bg-[#F8FAFC] text-[#0F172A] p-3.5 overflow-hidden flex flex-col justify-between">
        {activeTab === 0 && (
          <div className="space-y-2.5">
            {/* Hero Banner Card matching BuyerHomeScreen */}
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE8F5] app-hero-gradient p-3.5 shadow-sm">
              <svg
                viewBox="0 0 360 120"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <path d="M150,120 Q235,78 360,56 L360,120 Z" fill="#00A896" opacity="0.88" />
                <path d="M235,120 Q298,100 360,80 L360,120 Z" fill="#0B3B91" />
              </svg>
              <div className="relative z-10 max-w-[74%]">
                <p className="text-[11px] font-extrabold text-[#0F172A] leading-tight">
                  India&apos;s Trusted
                </p>
                <p className="text-[13px] font-black text-[#00A896] leading-tight">
                  All-in-One
                </p>
                <p className="text-[12.5px] font-black text-[#0B3B91] leading-tight">
                  Digital Platform
                </p>
                <p className="text-[9px] font-semibold text-[#334155] mt-1">
                  Book • Consult • Shop • Grow
                </p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0B3B91] px-2.5 py-1 text-[9px] font-extrabold text-[#FFFFFF]">
                  Explore Services
                  <ArrowRight className="h-2.5 w-2.5" />
                </span>
              </div>
            </div>

            {/* 2x2 Main Category Grid matching MAIN_GRID_CARDS */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Doctors & Clinics', sub: 'No-Queue Booking', bg: 'bg-[#00A896]', icon: Stethoscope },
                { label: 'Property & Estates', sub: 'Direct Site Visits', bg: 'bg-[#0B3B91]', icon: Building2 },
                { label: 'Contractors & Interior', sub: 'Trusted Quotes', bg: 'bg-[#0B3B91]', icon: HardHat, accent: 'text-[#FACC15]' },
                { label: 'Shops & Factories', sub: 'Wholesale MOQ', bg: 'bg-[#00A896]', icon: Store },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-2.5 shadow-[0_2px_6px_rgba(15,23,42,0.04)] space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className={`h-7 w-7 rounded-full ${card.bg} ${card.accent ?? 'text-[#FFFFFF]'} flex items-center justify-center shrink-0`}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <p className="text-[10px] font-extrabold leading-tight text-[#0F172A] flex-1">
                        {card.label}
                      </p>
                      <span className="h-4 w-4 rounded-full bg-[#EEF5FB] text-[#0B3B91] flex items-center justify-center shrink-0">
                        <ArrowRight className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <p className="text-[9px] font-semibold text-[#64748B]">{card.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Promo Banner Card matching promoCard */}
            <div className="rounded-xl app-promo-gradient px-3 py-2.5 text-[#FFFFFF] flex items-center justify-between gap-2 shadow-sm">
              <div>
                <p className="flex items-center gap-1 text-[10.5px] font-extrabold leading-tight">
                  <Zap className="h-3 w-3 text-[#FACC15] fill-[#FACC15] shrink-0" />
                  Direct Booking &amp; Fast Quotes
                </p>
                <p className="text-[8.5px] font-semibold text-white/85 mt-0.5">
                  Secure • Simple • Super Fast
                </p>
              </div>
              <span className="rounded-full border border-white/60 bg-white/15 px-2.5 py-1 text-[9px] font-extrabold whitespace-nowrap">
                Book Now
              </span>
            </div>

            {/* Why Choose strip */}
            <div className="rounded-xl bg-[#E8F4F8] border border-[#D0E7EF] px-3 py-2 flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-full bg-[#00A896] text-[#FFFFFF] flex items-center justify-center shrink-0">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-extrabold text-[#0F172A]">Why Choose Doodera?</p>
                <p className="text-[8.5px] font-semibold text-[#475569] truncate">
                  Trusted • Transparent • Technology Driven
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-2.5">
            <div className="flex gap-1.5 text-[9px] font-bold">
              <span className="rounded-full bg-[#0B3B91] text-[#FFFFFF] px-2.5 py-1">All</span>
              <span className="rounded-full bg-[#FFFFFF] border border-[#E2E8F0] text-[#334155] px-2.5 py-1">Doctor</span>
              <span className="rounded-full bg-[#FFFFFF] border border-[#E2E8F0] text-[#334155] px-2.5 py-1">Site Visit</span>
            </div>
            {[
              {
                tag: 'Doctor OPD',
                title: 'Dr. Aarav Verma',
                meta: 'Hasrat Medicity • Lucknow',
                status: 'Confirmed • Token Pending',
                tone: 'bg-[#DCFCE7] text-[#16A34A]',
              },
              {
                tag: 'Site Visit',
                title: 'Green Meadows Plot',
                meta: 'In-Person Visit • RM Assigned',
                status: 'Scheduled • 11:00 AM',
                tone: 'bg-[#E0F2FE] text-[#0284C7]',
              },
              {
                tag: 'Contractor',
                title: 'Aarohi Interior Studio',
                meta: 'Quote Request • 1,800 sq.ft',
                status: 'Callback Confirmed',
                tone: 'bg-[#FEF3C7] text-[#D97706]',
              },
            ].map((bk) => (
              <div
                key={bk.title}
                className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-3 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[9px] uppercase tracking-wider text-[#0B3B91] font-extrabold">
                    {bk.tag}
                  </p>
                  <span className={`rounded-full px-2 py-0.5 text-[8.5px] font-bold ${bk.tone}`}>
                    {bk.status}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-[#0F172A] mt-1">{bk.title}</p>
                <p className="text-[10px] font-medium text-[#64748B]">{bk.meta}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-1 rounded-full bg-[#00A896]" />
              <p className="text-xs font-extrabold text-[#0F172A]">
                Wholesale Orders &amp; Quotations
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-3.5 space-y-1.5 shadow-xs">
              <span className="inline-block rounded-full bg-[#E8F0FC] text-[#0B3B91] px-2 py-0.5 text-[9px] font-bold">
                MOQ Purchase
              </span>
              <p className="text-xs font-extrabold text-[#0F172A]">Cotton Kurti Wholesale Lot</p>
              <p className="text-[10px] text-[#64748B]">Tiruppur • Assorted Size Lot</p>
              <p className="text-[10px] font-bold text-[#16A34A] pt-0.5">Order Placed • GST Bill Ready</p>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-3.5 space-y-1.5 shadow-xs">
              <span className="inline-block rounded-full bg-[#E4F7F5] text-[#00A896] px-2 py-0.5 text-[9px] font-bold">
                Quotation (RFQ)
              </span>
              <p className="text-xs font-extrabold text-[#0F172A]">Banarasi Zari Silk Sarees</p>
              <p className="text-[10px] text-[#64748B]">Surat Mill • Qty: 25 Sarees</p>
              <p className="text-[10px] font-bold text-[#0284C7] pt-0.5">Quote Received • Review</p>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-1 rounded-full bg-[#00A896]" />
              <p className="text-xs font-extrabold text-[#0F172A]">
                Direct Partner Messages
              </p>
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-3 text-[11px] shadow-xs">
              <p className="font-extrabold text-[#0F172A]">Hasrat Medicity Desk</p>
              <p className="text-[#334155] mt-1">
                Your appointment for Dr. Aarav Verma is confirmed. Token will be shared shortly.
              </p>
            </div>
            <div className="rounded-xl bg-[#0B3B91] text-[#FFFFFF] p-3 text-[11px] ml-6 shadow-xs">
              Thank you! Please confirm morning slot timing.
            </div>
            <div className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] p-3 text-[11px] shadow-xs">
              <p className="font-extrabold text-[#0F172A]">Shree Laxmi Saree Mills</p>
              <p className="text-[#334155] mt-1">
                Box-packed 6-colour silk catalogue ready for dispatch from Surat.
              </p>
            </div>
          </div>
        )}

        {activeTab === 4 && (
          <div className="space-y-2.5">
            <div className="rounded-xl app-promo-gradient text-[#FFFFFF] p-3.5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#FFFFFF] text-[#0B3B91] flex items-center justify-center font-extrabold text-sm">
                A
              </div>
              <div>
                <p className="text-xs font-extrabold">Aditya Sharma</p>
                <p className="text-[10px] text-[#99F6E4] font-semibold">Lucknow • Verified User</p>
              </div>
            </div>
            {[
              'Saved Patient & Delivery Addresses',
              'My Doctor & Site Visit Bookings',
              'Wholesale Orders & Quotations',
              'Default City & Preferences',
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-[#FFFFFF] border border-[#E8EFF7] px-3.5 py-2.5 text-[11px] font-bold text-[#0F172A] flex items-center justify-between"
              >
                <span>{item}</span>
                <ArrowRight className="h-3 w-3 text-[#0B3B91]" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Interactive App Tab Bar (matches mobile BuyerLayout.tsx) */}
      <div className="bg-[#FFFFFF] border-t border-[#E2E8F0] px-2 pt-1.5 pb-2 grid grid-cols-5 gap-1">
        {TABS.map((t, i) => {
          const Icon = t.icon;
          const active = activeTab === i;
          return (
            <button
              key={t.label}
              type="button"
              onClick={() => onSelectTab(i)}
              className={`relative flex flex-col items-center gap-0.5 rounded-lg py-1 text-[9.5px] font-bold transition cursor-pointer ${
                active ? 'text-[#0B3B91]' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 w-6 h-[2.5px] rounded-full bg-[#0B3B91]"
                />
              )}
              <Icon className="h-4 w-4" strokeWidth={active ? 2.4 : 1.9} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
