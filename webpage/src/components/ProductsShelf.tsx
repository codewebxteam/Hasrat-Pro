import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Award, ArrowRight } from 'lucide-react';
import { SELLABLE_ICON_PRODUCTS } from '@/data/appContent';

interface ProductsShelfProps {
  onBuyClick: () => void;
  onSellClick: () => void;
}

/**
 * Horizontal scrolling real-image products shelf where users &
 * businesses can browse, order, or sell products under Doodera.
 */
export function ProductsShelf({ onBuyClick, onSellClick }: ProductsShelfProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>(SELLABLE_ICON_PRODUCTS[0].id);

  const selectedProduct =
    SELLABLE_ICON_PRODUCTS.find((p) => p.id === selectedId) ?? SELLABLE_ICON_PRODUCTS[0];

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section
      id="products"
      className="relative bg-[#FFFFFF] text-[#0F172A] py-20 md:py-24 px-4 sm:px-6 md:px-10 border-y border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header with Scroll Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                <ShoppingBag className="h-3.5 w-3.5" />
                Doodera Product Store • Buy &amp; Sell
              </p>
            </div>
            <h2 className="mt-2.5 font-display-app text-[clamp(1.85rem,3.8vw,2.85rem)] font-extrabold leading-[1.1] text-[#0F172A]">
              Every product big or small,{' '}
              <span className="text-[#0B3B91]">order or sell directly.</span>
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#475569] max-w-2xl">
              From perfume and drinking water to apparel, footwear, hardware, furniture, and
              salon kits — buy or sell wholesale and retail directly on Doodera.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll products left"
              className="h-10 w-10 rounded-full border border-[#CFE1F2] bg-[#F8FAFC] text-[#0B3B91] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] shadow-2xs transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll products right"
              className="h-10 w-10 rounded-full border border-[#CFE1F2] bg-[#F8FAFC] text-[#0B3B91] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] shadow-2xs transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Product Strip (zero visible scrollbar) */}
        <div
          ref={trackRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory py-2"
        >
          {SELLABLE_ICON_PRODUCTS.map((item) => {
            const isSelected = selectedId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group shrink-0 w-[144px] sm:w-[168px] md:w-[180px] snap-start rounded-2xl border p-3.5 sm:p-4 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#EEF5FB] border-[#0B3B91] shadow-[0_12px_28px_rgba(11,59,145,0.14)] -translate-y-1'
                    : 'bg-[#FFFFFF] border-[#E8EFF7] hover:border-[#CFE1F2] hover:-translate-y-1 shadow-[0_4px_14px_rgba(15,23,42,0.04)]'
                }`}
              >
                <div className="relative">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] shadow-xs">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#16A34A] border-2 border-[#FFFFFF]"
                  />
                </div>

                <div className="w-full">
                  <p className="text-xs sm:text-sm font-extrabold text-[#0F172A] leading-tight truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#64748B] mt-0.5 truncate">
                    {item.sub}
                  </p>
                </div>

                <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-0.5 text-[10px] font-bold text-[#0B3B91] whitespace-nowrap">
                  {item.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Product Action Card */}
        <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="h-14 w-14 rounded-2xl object-cover border border-[#CFE1F2] bg-[#FFFFFF] shrink-0 shadow-xs"
            />
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-[#0B3B91] text-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                {selectedProduct.tag}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                {selectedProduct.name}{' '}
                <span className="font-semibold text-[#475569]">({selectedProduct.sub})</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBuyClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3B91] text-[#FFFFFF] px-5 py-2.5 text-xs font-extrabold hover:bg-[#072766] shadow-xs transition cursor-pointer"
            >
              <span>Order in App</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onSellClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00A896] text-[#FFFFFF] px-5 py-2.5 text-xs font-extrabold hover:bg-[#0B7A70] shadow-xs transition cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              <span>Sell Under Doodera</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
