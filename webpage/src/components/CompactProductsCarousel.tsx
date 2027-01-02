import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import type { FranchisePreviewItem } from '@/components/PosterLightboxModal';

interface CarouselProductItem {
  id: string;
  title: string;
  tag: string;
  detail: string;
  image: string;
}

const CAROUSEL_PRODUCTS: readonly CarouselProductItem[] = [
  {
    id: 'p01',
    title: 'Mint Kurti Set',
    tag: 'Ethnic Wear',
    detail: 'Embroidered mint pastel kurti & trouser dupatta set available for direct retail and boutique wholesale orders on Doodera.',
    image: '/products-img/carousel/p01.jpg',
  },
  {
    id: 'p02',
    title: 'Velvet Suit Set',
    tag: 'Festive Wear',
    detail: 'Rich emerald velvet embroidered suit crafted by verified dress & boutique manufacturers listed on Doodera.',
    image: '/products-img/carousel/p02.jpg',
  },
  {
    id: 'p03',
    title: 'Sneakers & Slides',
    tag: 'Footwear',
    detail: 'Minimalist white sneakers and buckle slides sourced straight from wholesale footwear suppliers.',
    image: '/products-img/carousel/p03.jpg',
  },
  {
    id: 'p04',
    title: 'Maroon Sharara',
    tag: 'Bridal Boutique',
    detail: 'Heavy zari embroidered bridal maroon sharara suit available for custom tailoring and retail purchase.',
    image: '/products-img/carousel/p04.jpg',
  },
  {
    id: 'p05',
    title: 'Blush Pink Lehanga',
    tag: 'Designer Lehanga',
    detail: 'Designer blush pink embellished bridal lehenga direct from verified fashion & bridal studios.',
    image: '/products-img/carousel/p05.jpg',
  },
  {
    id: 'p06',
    title: 'Polki Jewelry Set',
    tag: 'Bridal Jewelry',
    detail: 'Handcrafted royal kundan & polki necklace set with matching earrings and bangles for weddings.',
    image: '/products-img/carousel/p06.jpg',
  },
  {
    id: 'p07',
    title: 'Velvet Jewelry Set',
    tag: 'Wedding Collection',
    detail: 'Curated velvet tray bridal gold & pearl necklace combo for jewellery showrooms and bridal buyers.',
    image: '/products-img/carousel/p07.jpg',
  },
  {
    id: 'p08',
    title: 'Window Curtains',
    tag: 'Home Furnishings',
    detail: 'Premium jacquard and sheer embroidered curtains supplied direct by furniture & home decor partners.',
    image: '/products-img/carousel/p08.jpg',
  },
  {
    id: 'p09',
    title: 'Emerald Lehanga',
    tag: 'Bridal & Festive',
    detail: 'Deep emerald embroidered lehenga choli set available in custom sizes and wholesale showroom lots.',
    image: '/products-img/carousel/p09.jpg',
  },
  {
    id: 'p10',
    title: 'Crimson Bridal Saree',
    tag: 'Silk & Saree',
    detail: 'Classic crimson red bridal zari saree with embellished border direct from verified saree wholesalers.',
    image: '/products-img/carousel/p10.jpg',
  },
  {
    id: 'p11',
    title: 'Mules & Flats',
    tag: 'Women Footwear',
    detail: 'Pointed pastel flats and textured black mules supplied in bulk cartons and retail orders.',
    image: '/products-img/carousel/p11.jpg',
  },
  {
    id: 'p12',
    title: 'Royal Blue Saree',
    tag: 'Banarasi Silk',
    detail: 'Traditional royal blue zari Banarasi silk saree sourced straight from weaving hubs.',
    image: '/products-img/carousel/p12.jpg',
  },
  {
    id: 'p13',
    title: 'Mustard Kurti',
    tag: 'Daily Fashion',
    detail: 'Everyday mustard embroidered kurti paired with straight denim from verified apparel counters.',
    image: '/products-img/carousel/p13.jpg',
  },
  {
    id: 'p14',
    title: 'Pastel Bridal Saree',
    tag: 'Designer Wear',
    detail: 'Blush pastel embroidered net & silk saree tailored for receptions and festive occasions.',
    image: '/products-img/carousel/p14.jpg',
  },
  {
    id: 'p15',
    title: 'Jackets & Tees',
    tag: 'Menswear',
    detail: 'Leather & quilted jackets with cotton crew-neck tees direct from wholesale garment suppliers.',
    image: '/products-img/carousel/p15.jpg',
  },
  {
    id: 'p16',
    title: 'Denim Jeans Rack',
    tag: 'Wholesale Denim',
    detail: 'Full wash range of straight and slim-fit denim jeans ready for retail stores and bulk buyers.',
    image: '/products-img/carousel/p16.jpg',
  },
  {
    id: 'p17',
    title: 'Loafers & Sandals',
    tag: 'Footwear',
    detail: 'Suede buckle loafers and ethnic embellished flat sandals from verified footwear dealers.',
    image: '/products-img/carousel/p17.jpg',
  },
  {
    id: 'p18',
    title: 'Shirts & Jackets',
    tag: 'Men Boutique',
    detail: 'Denim, suede, and bomber jackets with folded essentials from verified menswear manufacturers.',
    image: '/products-img/carousel/p18.jpg',
  },
  {
    id: 'p19',
    title: 'Chikankari Kurti',
    tag: 'Ethnic Casuals',
    detail: 'Classic white embroidered chikankari cotton kurti available for retail and boutique buyers.',
    image: '/products-img/carousel/p19.jpg',
  },
  {
    id: 'p20',
    title: 'Classic Denim',
    tag: 'Apparel Lot',
    detail: 'Indigo, charcoal, and light-wash jeans stocked directly from factory wholesale distributors.',
    image: '/products-img/carousel/p20.jpg',
  },
  {
    id: 'p21',
    title: 'Kundan Choker',
    tag: 'Heritage Jewelry',
    detail: 'Intricate gold, pearl, and emerald kundan choker necklace with chandbalis and ring.',
    image: '/products-img/carousel/p21.jpg',
  },
  {
    id: 'p22',
    title: 'Modern Living Room',
    tag: 'Interior & Sofa',
    detail: 'Turnkey false ceiling, wall paneling, sofa, and lighting interior design executed via Doodera.',
    image: '/products-img/carousel/p22.jpg',
  },
  {
    id: 'p23',
    title: 'Emerald Kundan',
    tag: 'Party Jewelry',
    detail: 'Statement emerald & polki bridal choker necklace set crafted for festive and wedding retail.',
    image: '/products-img/carousel/p23.jpg',
  },
  {
    id: 'p24',
    title: 'Velvet Gift Box',
    tag: 'Fine Jewelry',
    detail: 'Luxury velvet box bracelet, ring, and pendant gift set available for retail counters and gifting.',
    image: '/products-img/carousel/p24.jpg',
  },
];

interface CompactProductsCarouselProps {
  onSelectProduct: (item: FranchisePreviewItem) => void;
}

/**
 * Compact horizontal carousel showcasing 24 curated Doodera products
 * directly below the Hero section with minimal vertical height.
 */
export function CompactProductsCarousel({ onSelectProduct }: CompactProductsCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = 240;
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 132, behavior: 'smooth' });
      }
    }, 2800);

    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="featured-products"
      aria-label="Featured Doodera Products"
      className="relative bg-[#FFFFFF] border-y border-[#E2E8F0] py-3.5 sm:py-4 px-4 sm:px-6 md:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        {/* Compact Single-Row Header */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-4 w-1 rounded-full bg-[#00A896] shrink-0" aria-hidden="true" />
            <ShoppingBag className="h-3.5 w-3.5 text-[#0B3B91] shrink-0" />
            <h2 className="font-display-app text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-[#0B3B91] truncate">
              Doodera Products
            </h2>
            <span className="hidden sm:inline-flex rounded-full bg-[#EEF5FB] border border-[#CFE1F2] px-2 py-0.5 text-[10px] font-bold text-[#00A896]">
              24+ Curated Items
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="#shopping"
              className="mr-1 text-[11px] font-bold text-[#00A896] hover:text-[#0B3B91] transition"
            >
              Shop All
            </a>
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll products left"
              className="h-7 w-7 rounded-full border border-[#CFE1F2] bg-[#F8FAFC] text-[#0B3B91] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll products right"
              className="h-7 w-7 rounded-full border border-[#CFE1F2] bg-[#F8FAFC] text-[#0B3B91] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] transition cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Ultra-Compact Horizontal Carousel (zero visible scrollbar) */}
        <div
          ref={trackRef}
          className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-0.5"
        >
          {CAROUSEL_PRODUCTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onSelectProduct({
                  title: item.title,
                  tag: item.tag,
                  detail: item.detail,
                  poster: item.image,
                })
              }
              className="group shrink-0 w-[96px] sm:w-[114px] md:w-[122px] snap-start rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden text-left shadow-2xs hover:border-[#0B3B91] hover:shadow-sm transition cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8FAFC]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-1.5 py-1.5 bg-[#FFFFFF]">
                <p className="text-[10.5px] sm:text-[11px] font-extrabold text-[#0F172A] truncate leading-tight">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
