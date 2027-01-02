import { useState } from 'react';
import {
  Droplets,
  Hotel,
  Wrench,
  Armchair,
  Sparkles,
  Scissors,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

interface EcosystemHubGraphicProps {
  onPartnerClick: () => void;
}

const PARTNER_NODES = [
  {
    id: 'perfume-water',
    label: 'Perfume & Water',
    metric: 'Direct Home & Retail Supply',
    growth: '+3.2× Repeat Orders',
    detail: 'Sell 500ml mineral water bottles & luxury perfumes with Doodera co-branded labels.',
    icon: Droplets,
    color: 'bg-[#00A896]',
    pos: 'top-4 left-3 sm:top-6 sm:left-6',
  },
  {
    id: 'hotels',
    label: 'Hotels & Resorts',
    metric: 'Direct Room Bookings',
    growth: '85%+ Occupancy Boost',
    detail: 'Display Doodera branding on your hotel & receive direct app guest bookings.',
    icon: Hotel,
    color: 'bg-[#0B3B91]',
    pos: 'top-4 right-3 sm:top-6 sm:right-6',
  },
  {
    id: 'hardware',
    label: 'Hardware & Furniture',
    metric: 'Factory & Showroom Leads',
    growth: 'Zero Middleman Fee',
    detail: 'Connect wholesale hardware & furniture directly with contractors and buyers.',
    icon: Wrench,
    color: 'bg-[#0B3B91]',
    pos: 'bottom-4 left-3 sm:bottom-6 sm:left-6',
  },
  {
    id: 'local',
    label: 'Salons, Tailors & Retail',
    metric: 'Verified Local Counters',
    growth: '24/7 Digital Storefront',
    detail: 'Beauticians, boutiques & retail counters get instant local discovery and slots.',
    icon: Sparkles,
    color: 'bg-[#00A896]',
    pos: 'bottom-4 right-3 sm:bottom-6 sm:right-6',
  },
] as const;

/**
 * Interactive vector hub-and-spoke diagram + growth analytics card showing how
 * businesses adopt Doodera's branding and receive direct sales & customer flow.
 */
export function EcosystemHubGraphic({ onPartnerClick }: EcosystemHubGraphicProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeNode = PARTNER_NODES[selectedIdx] ?? PARTNER_NODES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Animated Hub & Spoke Vector Ecosystem Diagram */}
      <div className="lg:col-span-7 relative rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] app-dot-grid p-5 sm:p-7 shadow-[0_14px_40px_rgba(11,59,145,0.08)] overflow-hidden min-h-[390px] sm:min-h-[430px] flex items-center justify-center">
        {/* Soft concentric radar halos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-72 w-72 sm:h-88 sm:w-88 rounded-full border border-[#0B3B91]/10 animate-orbit-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-48 w-48 sm:h-60 sm:w-60 rounded-full border border-dashed border-[#00A896]/35 animate-orbit-reverse"
        />

        {/* Animated SVG Data-Flow Connectors from Center Doodera Hub to 4 Quadrant Nodes */}
        <svg
          viewBox="0 0 600 400"
          className="pointer-events-none absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hubFlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B3B91" />
              <stop offset="100%" stopColor="#00A896" />
            </linearGradient>
          </defs>
          {/* Top-Left Curve */}
          <path
            d="M300,200 Q190,150 115,90"
            fill="none"
            stroke="url(#hubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          {/* Top-Right Curve */}
          <path
            d="M300,200 Q410,150 485,90"
            fill="none"
            stroke="url(#hubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          {/* Bottom-Left Curve */}
          <path
            d="M300,200 Q190,250 115,310"
            fill="none"
            stroke="url(#hubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          {/* Bottom-Right Curve */}
          <path
            d="M300,200 Q410,250 485,310"
            fill="none"
            stroke="url(#hubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
        </svg>

        {/* 4 Interactive Quadrant Partner Nodes */}
        {PARTNER_NODES.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`absolute ${node.pos} z-10 w-[44%] sm:w-auto sm:max-w-[195px] rounded-2xl border p-2.5 sm:p-3 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#EEF5FB] border-[#0B3B91] shadow-[0_10px_24px_rgba(11,59,145,0.16)] scale-[1.03]'
                  : 'bg-[#FFFFFF]/95 border-[#E2E8F0] shadow-sm hover:border-[#CFE1F2]'
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className={`h-8 w-8 rounded-xl ${node.color} text-[#FFFFFF] flex items-center justify-center shrink-0`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-extrabold text-[#0F172A] leading-tight">
                    {node.label}
                  </p>
                  <p className="text-[9.5px] font-bold text-[#00A896] truncate mt-0.5">
                    {node.growth}
                  </p>
                </div>
              </div>
            </button>
          );
        })}

        {/* Center Doodera Brand Hub */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl bg-[#00A896]/25 animate-pulse-ring"
            />
            <div className="relative rounded-3xl bg-[#FFFFFF] border-2 border-[#0B3B91] px-5 py-4 shadow-[0_18px_40px_rgba(11,59,145,0.2)] flex flex-col items-center">
              <img
                src="/images/logo.png"
                alt="Doodera Brand Core"
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[9.5px] font-extrabold">
                <ShieldCheck className="h-3 w-3" />
                Sales &amp; Trust Engine
              </span>
            </div>
          </div>
          <p className="mt-2.5 rounded-full bg-[#0B3B91] text-[#FFFFFF] px-3 py-1 text-[10px] font-bold tracking-wide shadow-xs">
            Tap any business node around the hub
          </p>
        </div>
      </div>

      {/* Right: Graphical Sales Growth & Partner Impact Card */}
      <div className="lg:col-span-5 rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_14px_40px_rgba(11,59,145,0.08)] flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FC] text-[#0B3B91] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5 text-[#00A896]" />
              Live Partner Spotlight
            </span>
            <span className="text-xs font-extrabold text-[#16A34A]">{activeNode.growth}</span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display-app text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                {activeNode.label}
              </h3>
              <p className="mt-1 text-xs font-bold text-[#00A896]">{activeNode.metric}</p>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                {activeNode.detail}
              </p>
            </div>
            {activeNode.id === 'perfume-water' && (
              <div className="flex items-center gap-1.5 shrink-0">
                <img
                  src="/images/products/perfume.jpg"
                  alt="Doodera Luxury Perfume Bottle"
                  className="h-16 w-16 rounded-2xl object-cover border border-[#CFE1F2] bg-[#F8FAFC] shadow-xs"
                />
                <img
                  src="/images/products/water-bottle.jpg"
                  alt="Doodera Pure Mineral Water 500ml"
                  className="h-16 w-16 rounded-2xl object-cover border border-[#CFE1F2] bg-[#F8FAFC] shadow-xs"
                />
              </div>
            )}
          </div>

          {/* Graphical Vector Bar & Growth Curve Widget */}
          <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-[#0F172A]">
              <span>Monthly Order &amp; Inquiry Trajectory</span>
              <span className="text-[#0B3B91]">With Doodera Branding</span>
            </div>

            <div className="relative h-24 w-full flex items-end gap-2 pt-3">
              {[28, 42, 56, 70, 84, 100].map((pct, i) => (
                <div key={pct} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      i >= 4
                        ? 'bg-gradient-to-t from-[#0B3B91] to-[#00A896]'
                        : 'bg-[#0B3B91]/25'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                  <span className="text-[9px] font-bold text-[#64748B]">M{i + 1}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[#CFE1F2] text-center">
              <div>
                <p className="text-sm font-black text-[#0B3B91]">12+</p>
                <p className="text-[9.5px] font-bold text-[#64748B]">Business Sectors</p>
              </div>
              <div>
                <p className="text-sm font-black text-[#00A896]">0%</p>
                <p className="text-[9.5px] font-bold text-[#64748B]">Middleman Cut</p>
              </div>
              <div>
                <p className="text-sm font-black text-[#16A34A]">100%</p>
                <p className="text-[9.5px] font-bold text-[#64748B]">Verified Seal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Sector Chips + Action */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5 text-[10.5px] font-bold text-[#334155]">
            {[
              { icon: Stethoscope, label: 'Clinics' },
              { icon: Armchair, label: 'Furniture' },
              { icon: Scissors, label: 'Tailors' },
              { icon: ShoppingBag, label: 'Retail Counters' },
            ].map((chip) => {
              const ChipIcon = chip.icon;
              return (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1"
                >
                  <ChipIcon className="h-3 w-3 text-[#0B3B91]" />
                  {chip.label}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onPartnerClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B91] text-[#FFFFFF] py-3 text-xs font-extrabold hover:bg-[#072766] shadow-sm transition cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4 text-[#5EEAD4]" />
            <span>Activate Doodera Branding for Your Business</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
