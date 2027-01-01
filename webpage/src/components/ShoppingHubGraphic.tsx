import { useState } from 'react';
import {
  ShoppingBag,
  Package,
  Store,
  Palette,
  ShieldCheck,
  Truck,
  Receipt,
  ArrowRight,
  Tag,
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
    badge: 'Direct Shopping',
    savings: 'Retail & App Deals',
    detail:
      'Shop bridal lehengas, silk sarees, kurtis, signature perfumes, electronics, sofas, and curtains directly on the Doodera app with verified quality.',
    thumb: '/images/products/silk-sarees.jpg',
    icon: ShoppingBag,
    accent: 'bg-[#00A896]',
    pos: 'top-3.5 left-3.5 sm:top-5 sm:left-5',
    items: [
      { name: 'Silk Sarees', tag: 'Direct Retail', img: '/images/products/silk-sarees.jpg' },
      { name: 'Signature Perfume', tag: 'Doodera Pick', img: '/images/products/perfume.jpg' },
    ],
    savingsPct: 90,
  },
  {
    id: 'wholesaler',
    title: 'Wholesaler',
    sub: 'Bulk Lots • Factory Rate',
    badge: 'Wholesale Network',
    savings: 'Bulk Margin',
    detail:
      'Connect straight with factory wholesalers for bulk textiles, hardware, LED lights, perfumes, and FMCG crates with full GST invoicing.',
    thumb: '/images/products/door-hardware.jpg',
    icon: Package,
    accent: 'bg-[#0B3B91]',
    pos: 'top-3.5 right-3.5 sm:top-5 sm:right-5',
    items: [
      { name: 'Wholesale Hardware', tag: 'Bulk Crate', img: '/images/products/door-hardware.jpg' },
      { name: 'LED & Electricals', tag: 'Distributor Rate', img: '/images/products/led-lights.jpg' },
    ],
    savingsPct: 86,
  },
  {
    id: 'vendor',
    title: 'Vendor',
    sub: 'Local Counters • Sellers',
    badge: 'Verified Vendors',
    savings: 'Zero Middleman',
    detail:
      'Verified neighborhood sellers, retail counters, packaged water suppliers, and daily essentials vendors fulfilling fast local & pan-India orders.',
    thumb: '/images/products/water-cans.jpg',
    icon: Store,
    accent: 'bg-[#0B3B91]',
    pos: 'bottom-3.5 left-3.5 sm:bottom-5 sm:left-5',
    items: [
      { name: 'Water & Daily Needs', tag: 'City Vendor', img: '/images/products/water-cans.jpg' },
      { name: 'Spices & Retail', tag: 'Counter Direct', img: '/images/products/spices-fmcg.jpg' },
    ],
    savingsPct: 88,
  },
  {
    id: 'designer',
    title: 'Designer',
    sub: 'Boutique • Interior • Decor',
    badge: 'Studio & Bespoke',
    savings: 'Custom Craft',
    detail:
      'Hire and shop custom bridal boutique tailors, curtain & wallpaper stylists, wooden sofa makers, and residential interior designers.',
    thumb: '/images/products/bridal-wear.jpg',
    icon: Palette,
    accent: 'bg-[#00A896]',
    pos: 'bottom-3.5 right-3.5 sm:bottom-5 sm:right-5',
    items: [
      { name: 'Bridal & Boutique', tag: 'Custom Fit', img: '/images/products/bridal-wear.jpg' },
      { name: 'Sofa & Interiors', tag: 'Designer Studio', img: '/images/products/wooden-sofa.jpg' },
    ],
    savingsPct: 92,
  },
] as const;

/**
 * Interactive Smart Shopping Hub graphic featuring real product thumbnails,
 * animated SVG curved flow paths, and a live spotlight quick-shop card.
 */
export function ShoppingHubGraphic({ onShopClick, onSellClick }: ShoppingHubGraphicProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SHOPPING_NODES[activeIdx] ?? SHOPPING_NODES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Fresh Curved Shopping Hub Stage */}
      <div className="lg:col-span-7 relative rounded-3xl border border-[#CFE1F2] app-hero-gradient p-4 sm:p-6 shadow-[0_14px_40px_rgba(11,59,145,0.09)] overflow-hidden min-h-[410px] sm:min-h-[450px] flex items-center justify-center">
        {/* Soft Glowing Backdrop Orbs + Concentric Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none -top-16 -left-16 absolute h-56 w-56 rounded-full bg-[#00A896]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none -bottom-16 -right-16 absolute h-56 w-56 rounded-full bg-[#0B3B91]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-72 w-72 sm:h-88 sm:w-88 rounded-full border border-[#00A896]/25 animate-orbit-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-48 w-48 sm:h-60 sm:w-60 rounded-full border border-dashed border-[#0B3B91]/25 animate-orbit-slow"
        />

        {/* Animated S-Curve SVG Flow Lines */}
        <svg
          viewBox="0 0 600 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="shopFlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00A896" />
              <stop offset="100%" stopColor="#0B3B91" />
            </linearGradient>
          </defs>
          <path
            d="M125,90 C210,90 225,195 300,210"
            fill="none"
            stroke="url(#shopFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.6"
          />
          <path
            d="M475,90 C390,90 375,195 300,210"
            fill="none"
            stroke="url(#shopFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.6"
          />
          <path
            d="M125,330 C210,330 225,225 300,210"
            fill="none"
            stroke="url(#shopFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.6"
          />
          <path
            d="M475,330 C390,330 375,225 300,210"
            fill="none"
            stroke="url(#shopFlowGrad)"
            strokeWidth="2.5"
            className="animate-dash-flow"
            opacity="0.6"
          />
        </svg>

        {/* 4 Interactive Shopping Category Nodes with Real Product Thumbnails */}
        {SHOPPING_NODES.map((node, idx) => {
          const isSelected = activeIdx === idx;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`absolute ${node.pos} z-10 max-w-[162px] sm:max-w-[205px] rounded-2xl border p-2 sm:p-2.5 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#FFFFFF] border-[#0B3B91] shadow-[0_12px_28px_rgba(11,59,145,0.18)] scale-[1.04]'
                  : 'bg-[#FFFFFF]/92 border-[#CFE1F2] shadow-sm hover:bg-[#FFFFFF] hover:border-[#0B3B91]/40'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
                  <img
                    src={node.thumb}
                    alt={node.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-extrabold text-[#0F172A] truncate leading-tight">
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

        {/* Center Doodera Smart Shopping Core */}
        <div className="relative z-20 flex flex-col items-center">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] bg-[#0B3B91]/20 animate-pulse-ring"
            />
            <div className="relative rounded-[2rem] bg-[#FFFFFF] border-2 border-[#00A896] px-5 py-4 shadow-[0_20px_44px_rgba(11,59,145,0.2)] flex flex-col items-center">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/logo.png"
                  alt="Doodera Shopping Hub"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
                <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#0B3B91] to-[#00A896] text-[#FFFFFF] flex items-center justify-center shadow-xs">
                  <ShoppingBag className="h-4 w-4" />
                </span>
              </div>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E4F7F5] text-[#00A896] px-3 py-0.5 text-[10px] font-extrabold">
                <ShieldCheck className="h-3 w-3" />
                Smart Shopping Cart
              </span>
            </div>
          </div>

          <p className="mt-3 rounded-full bg-[#072766] text-[#FFFFFF] px-3.5 py-1 text-[10px] font-bold tracking-wide shadow-xs">
            Tap Shopping, Wholesaler, Vendor or Designer
          </p>
        </div>
      </div>

      {/* Right: Live Category Shopping Spotlight Panel */}
      <div className="lg:col-span-5 rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_14px_40px_rgba(11,59,145,0.08)] flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F7F5] text-[#00A896] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider">
              <Tag className="h-3.5 w-3.5" />
              {current.badge}
            </span>
            <span className="rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[11px] font-extrabold">
              {current.savings}
            </span>
          </div>

          <div>
            <h3 className="font-display-app text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              {current.title}
            </h3>
            <p className="mt-1 text-xs font-bold text-[#0B3B91]">{current.sub}</p>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {current.detail}
            </p>
          </div>

          {/* Featured 2-Up Real Product Preview Cards */}
          <div className="grid grid-cols-2 gap-3">
            {current.items.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#E8EFF7] bg-[#F8FAFC] p-2.5 flex items-center gap-2.5"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-12 w-12 rounded-xl object-cover border border-[#E2E8F0] bg-[#FFFFFF] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#0F172A] truncate">{item.name}</p>
                  <p className="text-[10px] font-bold text-[#00A896] truncate">{item.tag}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Graphical Buyer Savings Bar */}
          <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-extrabold">
              <span className="text-[#0F172A]">Direct Buyer Value Index</span>
              <span className="text-[#0B3B91]">{current.savingsPct}% Direct Value</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#FFFFFF] overflow-hidden border border-[#CFE1F2]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0B3B91] to-[#00A896] transition-all duration-500"
                style={{ width: `${current.savingsPct}%` }}
              />
            </div>
          </div>
        </div>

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
              <ShoppingBag className="h-4 w-4 text-[#5EEAD4]" />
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
