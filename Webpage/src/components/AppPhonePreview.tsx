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
  MapPin,
  CheckCircle2,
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
 * Crystal-clear interactive phone mockup showing exactly how the Doodera app
 * is organized inside across Home, Bookings, Orders, Chat, and Profile.
 */
export function AppPhonePreview({ activeTab, onSelectTab }: AppPhonePreviewProps) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[2.6rem] border-[6px] border-[#0B3B91] bg-[#041536] shadow-[0_36px_100px_rgba(0,0,0,0.55)] overflow-hidden">
      {/* Subtle phone top notch / status bar */}
      <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[10px] font-medium text-[#EEF5FB]/80 bg-[#072766]">
        <span>9:41</span>
        <span className="h-3.5 w-16 rounded-full bg-[#041536]" aria-hidden="true" />
        <span>5G</span>
      </div>

      {/* App Header */}
      <div className="px-4 py-3 bg-[#072766] border-b border-[#EEF5FB]/10 flex items-center justify-between">
        <DooderaLogo variant="light" size="sm" />
        <span className="inline-flex items-center gap-1 rounded-full bg-[#0B3B91]/80 px-2.5 py-1 text-[10px] text-[#EEF5FB]">
          <MapPin className="h-2.5 w-2.5" />
          Lucknow
        </span>
      </div>

      {/* Screen Body */}
      <div className="h-[360px] bg-[#EEF5FB] text-[#072766] p-4 overflow-hidden flex flex-col justify-between">
        {activeTab === 0 && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#072766] text-[#EEF5FB] p-4">
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#9DD6D0]">
                All-in-One Platform
              </p>
              <p className="mt-1 font-serif-luxury text-lg leading-snug">
                Book, Visit, Build & Buy Wholesale
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: 'Doctors & Clinics', sub: 'No-Queue OPD', icon: Stethoscope },
                { label: 'Real Estate', sub: 'Site Visits', icon: Building2 },
                { label: 'Contractors', sub: 'Get Quotes', icon: HardHat },
                { label: 'Wholesale', sub: 'MOQ & RFQ', icon: Store },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3 space-y-1.5"
                  >
                    <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-[#0B3B91] to-[#00A896] text-[#FFFFFF] flex items-center justify-center">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-[11px] font-semibold leading-tight text-[#072766]">
                      {card.label}
                    </p>
                    <p className="text-[9px] text-[#0B3B91]">{card.sub}</p>
                  </div>
                );
              })}
            </div>
            <div className="rounded-2xl bg-[#0B3B91]/12 border border-[#0B3B91]/18 px-3.5 py-2.5 flex items-center justify-between text-[10px]">
              <span className="font-semibold text-[#072766]">Live Slots & Verified Partners</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0B3B91]" />
            </div>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-2.5">
            <div className="flex gap-1.5 text-[9px] font-semibold">
              <span className="rounded-full bg-[#072766] text-[#EEF5FB] px-2.5 py-1">All</span>
              <span className="rounded-full border border-[#0B3B91]/25 px-2.5 py-1">Doctor</span>
              <span className="rounded-full border border-[#0B3B91]/25 px-2.5 py-1">Site Visit</span>
            </div>
            {[
              {
                tag: 'Doctor OPD',
                title: 'Dr. Aarav Verma',
                meta: 'Hasrat Medicity • Lucknow',
                status: 'Confirmed • Token Pending',
              },
              {
                tag: 'Site Visit',
                title: 'Green Meadows Plot',
                meta: 'In-Person Visit • RM Assigned',
                status: 'Scheduled • 11:00 AM',
              },
              {
                tag: 'Contractor',
                title: 'Aarohi Interior Studio',
                meta: 'Quote Request • 1,800 sq.ft',
                status: 'Callback Confirmed',
              },
            ].map((bk) => (
              <div
                key={bk.title}
                className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3"
              >
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#0B3B91] font-semibold">
                  {bk.tag}
                </p>
                <p className="text-xs font-bold text-[#072766] mt-0.5">{bk.title}</p>
                <p className="text-[10px] text-[#0B3B91]">{bk.meta}</p>
                <p className="text-[9px] font-semibold mt-1.5 text-[#072766]">{bk.status}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#0B3B91]">
              Wholesale Orders & Quotations
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3.5 space-y-1">
              <p className="text-[9px] font-semibold uppercase text-[#0B3B91]">MOQ Purchase</p>
              <p className="text-xs font-bold">Cotton Kurti Wholesale Lot</p>
              <p className="text-[10px] text-[#0B3B91]">Tiruppur • Assorted Size Lot</p>
              <p className="text-[11px] font-bold text-[#072766] pt-1">Order Placed • GST Bill Ready</p>
            </div>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3.5 space-y-1">
              <p className="text-[9px] font-semibold uppercase text-[#0B3B91]">Quotation (RFQ)</p>
              <p className="text-xs font-bold">Banarasi Zari Silk Sarees</p>
              <p className="text-[10px] text-[#0B3B91]">Surat Mill • Qty: 25 Sarees</p>
              <p className="text-[10px] font-semibold text-[#072766] pt-1">Quote Received • Review</p>
            </div>
          </div>
        )}

        {activeTab === 3 && (
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#0B3B91]">
              Direct Partner Messages
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3 text-[11px]">
              <p className="font-bold text-[#072766]">Hasrat Medicity Desk</p>
              <p className="text-[#0B3B91] mt-1">
                Your appointment for Dr. Aarav Verma is confirmed. Token will be shared shortly.
              </p>
            </div>
            <div className="rounded-2xl bg-[#072766] text-[#EEF5FB] p-3 text-[11px] ml-6">
              Thank you! Please confirm morning slot timing.
            </div>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#0B3B91]/15 p-3 text-[11px]">
              <p className="font-bold text-[#072766]">Shree Laxmi Saree Mills</p>
              <p className="text-[#0B3B91] mt-1">
                Box-packed 6-colour silk catalogue ready for dispatch from Surat.
              </p>
            </div>
          </div>
        )}

        {activeTab === 4 && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#072766] text-[#EEF5FB] p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#EEF5FB] text-[#072766] flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div>
                <p className="text-xs font-bold">Aditya Sharma</p>
                <p className="text-[10px] text-[#9DD6D0]">Lucknow • Verified User</p>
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
                className="rounded-xl bg-[#FFFFFF] border border-[#0B3B91]/15 px-3.5 py-2.5 text-[11px] font-medium text-[#072766]"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Interactive App Tab Bar */}
      <div className="bg-[#072766] border-t border-[#EEF5FB]/12 px-2 py-2 grid grid-cols-5 gap-1">
        {TABS.map((t, i) => {
          const Icon = t.icon;
          const active = activeTab === i;
          return (
            <button
              key={t.label}
              type="button"
              onClick={() => onSelectTab(i)}
              className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[9px] transition cursor-pointer ${
                active ? 'bg-[#0B3B91] text-[#FFFFFF] ring-1 ring-[#00A896]/70 font-semibold' : 'text-[#9DD6D0]/75 hover:text-[#EEF5FB]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
