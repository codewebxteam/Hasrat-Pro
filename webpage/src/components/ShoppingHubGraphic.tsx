import { useState } from 'react';
import {
  ShoppingBag,
  Package,
  Store,
  Palette,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Receipt,
  Truck,
} from 'lucide-react';

interface ShoppingHubGraphicProps {
  onShopClick: () => void;
  onSellClick: () => void;
}

const SHOPPING_NODES = [
  {
    id: 'shopping',
    title: 'Shopping',
    sub: 'Lehanga • Saree • Perfume',
    savings: 'Retail & App Deals',
    detail:
      'Shop bridal lehengas, silk sarees, kurtis, signature perfumes, electronics, sofas, and curtains directly on the Doodera app with verified quality.',
    icon: ShoppingBag,
    color: 'bg-[#00A896]',
    pos: 'top-4 left-3 sm:top-6 sm:left-6',
    items: [
      { name: 'Silk Sarees', tag: 'Direct Retail', img: '/images/products/silk-sarees.jpg' },
      { name: 'Signature Perfume', tag: 'Doodera Pick', img: '/images/products/perfume.jpg' },
    ],
  },
  {
    id: 'wholesaler',
    title: 'Wholesaler',
    sub: 'Bulk Lots • Factory Rate',
    savings: 'Direct Bulk Margin',
    detail:
      'Connect straight with factory wholesalers for bulk textiles, hardware, LED lights, perfumes, and FMCG crates with full GST invoicing.',
    icon: Package,
    color: 'bg-[#0B3B91]',
    pos: 'top-4 right-3 sm:top-6 sm:right-6',
    items: [
      { name: 'Wholesale Hardware', tag: 'Bulk Crate', img: '/images/products/door-hardware.jpg' },
      { name: 'LED & Electricals', tag: 'Distributor Rate', img: '/images/products/led-lights.jpg' },
    ],
  },
  {
    id: 'vendor',
    title: 'Vendor',
    sub: 'Local Counters • Sellers',
    savings: 'Zero Middleman',
    detail:
      'Verified neighborhood sellers, retail counters, mineral water suppliers, and daily essentials vendors fulfilling fast local & pan-India orders.',
    icon: Store,
    color: 'bg-[#0B3B91]',
    pos: 'bottom-4 left-3 sm:bottom-6 sm:left-6',
    items: [
      { name: 'Doodera Mineral Water', tag: '500ml Pure Spring', img: '/images/products/water-bottle.jpg' },
      { name: 'Spices & Retail', tag: 'Counter Direct', img: '/images/products/spices-fmcg.jpg' },
    ],
  },
  {
    id: 'designer',
    title: 'Designer',
    sub: 'Boutique • Interior • Decor',
    savings: 'Custom Studio Craft',
    detail:
      'Hire and shop custom bridal boutique tailors, curtain & wallpaper stylists, wooden sofa makers, and residential interior designers.',
    icon: Palette,
    color: 'bg-[#00A896]',
    pos: 'bottom-4 right-3 sm:bottom-6 sm:right-6',
    items: [
      { name: 'Bridal & Boutique', tag: 'Custom Fit', img: '/images/products/bridal-wear.jpg' },
      { name: 'Sofa & Interiors', tag: 'Designer Studio', img: '/images/products/wooden-sofa.jpg' },
    ],
  },
] as const;

/**
 * Interactive hub-and-spoke diagram + live spotlight card matching EcosystemHubGraphic,
 * dedicated to Doodera's 4 commerce links: Shopping, Wholesaler, Vendor, and Designer.
 */
export function ShoppingHubGraphic({ onShopClick, onSellClick }: ShoppingHubGraphicProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SHOPPING_NODES[activeIdx] ?? SHOPPING_NODES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Animated Hub & Spoke Vector Commerce Diagram */}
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
            <linearGradient id="shopHubFlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B3B91" />
              <stop offset="100%" stopColor="#00A896" />
            </linearGradient>
          </defs>
          <path
            d="M300,200 Q190,150 115,90"
            fill="none"
            stroke="url(#shopHubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          <path
            d="M300,200 Q410,150 485,90"
            fill="none"
            stroke="url(#shopHubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          <path
            d="M300,200 Q190,250 115,310"
            fill="none"
            stroke="url(#shopHubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
          <path
            d="M300,200 Q410,250 485,310"
            fill="none"
            stroke="url(#shopHubFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.55"
          />
        </svg>

        {/* 4 Interactive Quadrant Shopping Connection Nodes */}
        {SHOPPING_NODES.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = activeIdx === idx;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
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
                  <p className="text-[11px] sm:text-xs font-extrabold text-[#0F172A] leading-tight truncate">
                    {node.title}
                  </p>
                  <p className="text-[9.5px] font-bold text-[#00A896] truncate mt-0.5">
                    {node.sub}
                  </p>
                </div>
              </div>
            </button>
          );
        })}

        {/* Center Doodera Hub */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl bg-[#00A896]/25 animate-pulse-ring"
            />
            <div className="relative rounded-3xl bg-[#FFFFFF] border-2 border-[#0B3B91] px-5 py-4 shadow-[0_18px_40px_rgba(11,59,145,0.2)] flex flex-col items-center">
              <img
                src="/images/logo.png"
                alt="Doodera Shopping Core"
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[9.5px] font-extrabold">
                <ShieldCheck className="h-3 w-3" />
                Smart Shopping Engine
              </span>
            </div>
          </div>
          <p className="mt-2.5 rounded-full bg-[#0B3B91] text-[#FFFFFF] px-3 py-1 text-[10px] font-bold tracking-wide shadow-xs text-center">
            Tap Shopping, Wholesaler, Vendor or Designer
          </p>
        </div>
      </div>

      {/* Right: Live Shopping Connection Spotlight Card */}
      <div className="lg:col-span-5 rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_14px_40px_rgba(11,59,145,0.08)] flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FC] text-[#0B3B91] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5 text-[#00A896]" />
              Live Shopping Spotlight
            </span>
            <span className="text-xs font-extrabold text-[#16A34A]">{current.savings}</span>
          </div>

          <div>
            <h3 className="font-display-app text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              {current.title}
            </h3>
            <p className="mt-1 text-xs font-bold text-[#00A896]">{current.sub}</p>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {current.detail}
            </p>
          </div>

          {/* Highlighted Products & Value Metrics Widget */}
          <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-[#0F172A]">
              <span>Featured {current.title} Catalog</span>
              <span className="text-[#0B3B91]">Verified Doodera Rate</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {current.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#CFE1F2] bg-[#FFFFFF] p-2 flex items-center gap-2 shadow-2xs"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-11 w-11 rounded-lg object-cover border border-[#E2E8F0] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-[#0F172A] truncate">
                      {item.name}
                    </p>
                    <p className="text-[9.5px] font-bold text-[#00A896] truncate">{item.tag}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[#CFE1F2] text-center">
              <div>
                <p className="text-sm font-black text-[#0B3B91]">4 Hubs</p>
                <p className="text-[9.5px] font-bold text-[#64748B]">Direct Links</p>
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

        {/* Mini Trust Chips + Action Buttons */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5 text-[10.5px] font-bold text-[#334155]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1">
              <Receipt className="h-3 w-3 text-[#0B3B91]" />
              GST Invoice
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1">
              <Truck className="h-3 w-3 text-[#00A896]" />
              Pan-India Dispatch
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1">
              <ShieldCheck className="h-3 w-3 text-[#16A34A]" />
              Verified Sellers
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onShopClick}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B91] text-[#FFFFFF] px-4 py-3 text-xs font-extrabold hover:bg-[#072766] shadow-sm transition cursor-pointer"
            >
              <span>Shop in App</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onSellClick}
              className="inline-flex items-center justify-center rounded-full border border-[#CFE1F2] bg-[#EEF5FB] text-[#0B3B91] px-4 py-3 text-xs font-extrabold hover:bg-[#00A896] hover:text-[#FFFFFF] hover:border-[#00A896] transition cursor-pointer"
            >
              Sell Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
