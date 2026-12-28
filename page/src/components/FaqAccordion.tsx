import { useState } from 'react';
import { APP_FAQS } from '@/data/appContent';

/**
 * Accessible FAQ Accordion built with native <details> / <summary>
 * following Modern Web Guidance:
 * - No heading elements inside <summary>
 * - Rotated chevron marker placed right beside label text for vertical scanning
 * - Smooth ::details-content transition via CSS interpolate-size progressive enhancement
 * - Synchronized Expand all / Collapse all control with aria-expanded
 */
export function FaqAccordion() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({
    'faq-1': true,
  });

  const allExpanded = APP_FAQS.every((item) => Boolean(openMap[item.id]));

  const toggleAll = () => {
    const next = !allExpanded;
    const updated: Record<string, boolean> = {};
    for (const item of APP_FAQS) {
      updated[item.id] = next;
    }
    setOpenMap(updated);
  };

  return (
    <section
      id="faqs"
      data-nav-tone="light"
      aria-labelledby="faq-heading"
      className="relative bg-[#E6D8C3] text-[#232B24] py-24 md:py-32 px-6 md:px-10 border-t border-[#3E4A3F]/15"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 scroll-reveal">
          <div>
            <p className="text-[11px] uppercase tracking-[0.36em] font-semibold text-[#3E4A3F]">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="mt-4 font-serif-luxury text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.04] text-[#232B24]"
            >
              Everything, <span className="italic">clarified.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            aria-expanded={allExpanded}
            className="self-start sm:self-auto rounded-full border border-[#3E4A3F]/35 px-5 py-2 text-[11px] uppercase tracking-[0.24em] font-semibold text-[#232B24] hover:bg-[#3E4A3F] hover:text-[#E6D8C3] transition cursor-pointer"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="doodera-faq-list divide-y divide-[#3E4A3F]/20 border-y border-[#3E4A3F]/20">
          {APP_FAQS.map((faq) => {
            const isOpen = Boolean(openMap[faq.id]);
            return (
              <details
                key={faq.id}
                open={isOpen}
                onToggle={(e) => {
                  const target = e.currentTarget;
                  setOpenMap((prev) =>
                    prev[faq.id] === target.open ? prev : { ...prev, [faq.id]: target.open },
                  );
                }}
                className="group"
              >
                <summary className="doodera-faq-summary py-6 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-offset-2 rounded-lg">
                  <span className="flex-1 font-serif-luxury text-xl sm:text-2xl font-medium text-[#232B24] leading-snug">
                    {faq.question}
                  </span>
                  <span className="hidden sm:inline-block rounded-full border border-[#3E4A3F]/25 px-3 py-1 text-[10px] font-sans uppercase tracking-[0.22em] text-[#3E4A3F] shrink-0">
                    {faq.category}
                  </span>
                </summary>
                <div className="pb-6 pl-7 pr-4 text-sm sm:text-[15px] leading-relaxed text-[#3E4A3F]">
                  {faq.answer}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
