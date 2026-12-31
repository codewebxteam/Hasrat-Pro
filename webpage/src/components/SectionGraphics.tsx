import {
  MapPin,
  Clock,
  CheckCircle2,
  Ticket,
  ShieldCheck,
  CarFront,
  UserCheck,
  HardHat,
  Palette,
  FileSpreadsheet,
  Factory,
  Store,
  TrendingUp,
} from 'lucide-react';

/**
 * Graphical OPD Journey Pipeline + Radial Time-Saved Gauge for Doctors section.
 */
export function DoctorJourneyGraphic() {
  const nodes = [
    { label: 'Pick City', icon: MapPin, bg: 'bg-[#0B3B91]' },
    { label: 'Live Slots', icon: Clock, bg: 'bg-[#00A896]' },
    { label: 'Confirm', icon: CheckCircle2, bg: 'bg-[#0B3B91]' },
    { label: 'OPD Token', icon: Ticket, bg: 'bg-[#16A34A]' },
  ] as const;

  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#CFE1F2] p-4 sm:p-5 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
      {/* 4-Node Animated Pipeline */}
      <div className="sm:col-span-8 relative">
        <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B3B91] mb-3">
          Instant No-Queue OPD Flow
        </p>
        <div className="relative grid grid-cols-4 gap-2 items-center">
          <svg
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-5 left-[12%] right-[12%] w-[76%] h-4"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="10"
              x2="300"
              y2="10"
              stroke="#00A896"
              strokeWidth="2.5"
              className="animate-dash-flow"
              opacity="0.65"
            />
          </svg>
          {nodes.map((n) => {
            const Icon = n.icon;
            return (
              <div key={n.label} className="relative z-10 flex flex-col items-center text-center gap-1.5">
                <div
                  className={`h-10 w-10 rounded-full ${n.bg} text-[#FFFFFF] flex items-center justify-center shadow-sm ring-4 ring-[#FFFFFF]`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[10.5px] font-extrabold text-[#0F172A] leading-tight">
                  {n.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Radial Time-Saved SVG Gauge */}
      <div className="sm:col-span-4 rounded-xl bg-[#EEF5FB] border border-[#CFE1F2] p-3 flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0">
          <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#CFE1F2" strokeWidth="6" />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#00A896"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="163"
              strokeDashoffset="36"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-[#0B3B91]">
            90m
          </span>
        </div>
        <div>
          <p className="text-xs font-extrabold text-[#0F172A]">Avg. Wait Saved</p>
          <p className="text-[10px] font-semibold text-[#475569] mt-0.5">
            Live status before leaving home
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Graphical RERA & Guided Site Visit Flow Ribbon for Property section.
 */
export function PropertyVerificationGraphic() {
  const steps = [
    { label: 'RERA & Title Checked', sub: '100% Verified', icon: ShieldCheck, color: 'bg-[#16A34A]' },
    { label: 'RM Assigned', sub: 'Dedicated Guide', icon: UserCheck, color: 'bg-[#0B3B91]' },
    { label: 'Cab / Video Visit', sub: 'Your Choice', icon: CarFront, color: 'bg-[#00A896]' },
  ] as const;

  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#CFE1F2] p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B3B91]">
          Verified Buyer Protection Flow
        </span>
        <span className="rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold">
          Zero Brokerage Spam
        </span>
      </div>
      <div className="relative grid grid-cols-3 gap-2.5 items-start">
        <svg
          viewBox="0 0 300 20"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-4 left-[16%] w-[68%] h-4"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="10"
            x2="300"
            y2="10"
            stroke="#0B3B91"
            strokeWidth="2"
            className="animate-dash-flow"
            opacity="0.45"
          />
        </svg>
        {steps.map((st) => {
          const Icon = st.icon;
          return (
            <div key={st.label} className="relative z-10 flex flex-col items-center text-center gap-1.5">
              <div
                className={`h-9 w-9 rounded-xl ${st.color} text-[#FFFFFF] flex items-center justify-center shadow-xs ring-4 ring-[#FFFFFF]`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-[11px] font-extrabold text-[#0F172A] leading-tight">{st.label}</p>
              <p className="text-[9.5px] font-semibold text-[#64748B]">{st.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Graphical Quality & Execution Meter Card for Contractors & Interior section.
 */
export function ContractorScopeGraphic() {
  const meters = [
    { label: 'BOQ & Per-Sq.Ft Rate Clarity', val: '100%', pct: 100, bar: 'bg-[#0B3B91]', icon: FileSpreadsheet },
    { label: '3D Walkthrough & Material Spec', val: '45 Days', pct: 88, bar: 'bg-[#00A896]', icon: Palette },
    { label: 'Civil Structure & Site Supervision', val: '16+ Yrs', pct: 94, bar: 'bg-[#16A34A]', icon: HardHat },
  ] as const;

  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8EFF7] p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B3B91]">
          Verified Execution Benchmarks
        </span>
        <span className="rounded-full bg-[#E4F7F5] text-[#00A896] px-2.5 py-0.5 text-[10px] font-bold">
          Direct Quote Ready
        </span>
      </div>
      <div className="space-y-2.5">
        {meters.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#0F172A]">
                  <Icon className="h-3.5 w-3.5 text-[#0B3B91]" />
                  {m.label}
                </span>
                <span className="text-[#00A896] font-extrabold">{m.val}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                <div className={`h-full rounded-full ${m.bar}`} style={{ width: `${m.pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Graphical India Factory-to-Shop Supply Network + Margin Bar Comparison for Wholesale.
 */
export function WholesaleSupplyGraphic() {
  const hubs = [
    { city: 'Surat', item: 'Sarees & Mills', badge: 'bg-[#00A896]' },
    { city: 'Delhi', item: 'Mens & Denim', badge: 'bg-[#0B3B91]' },
    { city: 'Tiruppur', item: 'Kurtis & Knit', badge: 'bg-[#00A896]' },
    { city: 'Agra', item: 'Footwear Hub', badge: 'bg-[#0B3B91]' },
  ] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left: Connected Hub Network Flow */}
      <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border border-[#CFE1F2] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B3B91]">
            Direct Factory-to-Counter Supply Grid
          </span>
          <span className="rounded-full bg-[#E8F0FC] text-[#0B3B91] px-2.5 py-0.5 text-[10px] font-bold">
            PAN-India Dispatch
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-7 grid grid-cols-2 gap-2.5">
            {hubs.map((h) => (
              <div
                key={h.city}
                className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 flex items-center gap-2"
              >
                <div
                  className={`h-8 w-8 rounded-lg ${h.badge} text-[#FFFFFF] flex items-center justify-center shrink-0`}
                >
                  <Factory className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#0F172A] truncate">{h.city}</p>
                  <p className="text-[10px] font-semibold text-[#64748B] truncate">{h.item}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Animated Arrow Connector */}
          <div className="sm:col-span-1 flex items-center justify-center">
            <svg viewBox="0 0 40 24" className="w-8 h-5 rotate-90 sm:rotate-0" aria-hidden="true">
              <line
                x1="2"
                y1="12"
                x2="34"
                y2="12"
                stroke="#00A896"
                strokeWidth="2.5"
                className="animate-dash-flow"
              />
              <path d="M28 6l8 6-8 6" fill="none" stroke="#0B3B91" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="sm:col-span-4 rounded-2xl app-promo-gradient text-[#FFFFFF] p-3.5 text-center space-y-1 shadow-sm">
            <div className="mx-auto h-9 w-9 rounded-full bg-white/15 flex items-center justify-center">
              <Store className="h-4 w-4 text-[#99F6E4]" />
            </div>
            <p className="text-xs font-extrabold">Your Retail Shop</p>
            <p className="text-[10px] text-white/85 font-semibold">GST Bill + MOQ Order</p>
          </div>
        </div>
      </div>

      {/* Right: Margin Comparison Bars */}
      <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#CFE1F2] p-5 shadow-xs flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#00A896]">
            <TrendingUp className="h-3.5 w-3.5" />
            Retailer Profit Advantage
          </span>
          <span className="rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[10px] font-extrabold">
            Up to 35% More Margin
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-[11px] font-bold text-[#64748B] mb-1">
              <span>Traditional Multi-Broker Supply</span>
              <span>65% Net Value</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div className="h-full w-[65%] rounded-full bg-[#94A3B8]" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-extrabold text-[#0B3B91] mb-1">
              <span>Doodera Direct Factory Wholesale</span>
              <span className="text-[#16A34A]">100% Direct Rate</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E8F0FC] overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#0B3B91] to-[#00A896]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean curved app wave separator matching the Royal Blue & Teal app header.
 */
export function WaveDivider({
  from = '#F8FAFC',
  to = '#EEF5FB',
}: {
  from?: string;
  to?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-8 sm:h-12 overflow-hidden leading-none"
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,24 C360,72 1080,-12 1440,36 L1440,72 L0,72 Z"
          fill="#00A896"
          opacity="0.14"
        />
        <path
          d="M0,40 C420,8 1020,76 1440,26 L1440,72 L0,72 Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
