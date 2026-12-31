import { useState } from 'react';
import { APP_FAQS } from '@/data/appContent';

/**
 * Accessible FAQ Accordion styled in the mobile app's clean card surface theme:
 * #F8FAFC page surface, #FFFFFF cards with #E8EFF7 borders, #0B3B91 & #00A896 accents.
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
      aria-labelledby="faq-heading"
      className="relative bg-[#F8FAFC] text-[#0F172A] py-20 md:py-28 px-5 sm:px-6 md:px-10 border-t border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 scroll-reveal">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-5 w-1 rounded-full bg-[#00A896]" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.18em] font-bold text-[#00A896]">
                Frequently Asked Questions
              </p>
            </div>
            <h2
              id="faq-heading"
              className="mt-3 font-display-app text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.08] text-[#0F172A]"
            >
              Everything, <span className="text-[#0B3B91]">clarified.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            aria-expanded={allExpanded}
            className="self-start sm:self-auto rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold tracking-wide text-[#0B3B91] hover:bg-[#0B3B91] hover:text-[#FFFFFF] hover:border-[#0B3B91] shadow-xs transition cursor-pointer"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="space-y-3">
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
                className="group rounded-2xl bg-[#FFFFFF] border border-[#E8EFF7] px-5 sm:px-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] open:border-[#CFE1F2] open:shadow-[0_8px_24px_rgba(11,59,145,0.07)] transition-all"
              >
                <summary className="doodera-faq-summary py-5 flex items-center gap-3.5 text-left cursor-pointer focus-visible:outline-offset-2 rounded-lg">
                  <span className="flex-1 font-display-app text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
                    {faq.question}
                  </span>
                  <span className="hidden sm:inline-block rounded-full bg-[#E8F0FC] px-3 py-1 text-[11px] font-bold text-[#0B3B91] shrink-0">
                    {faq.category}
                  </span>
                </summary>
                <div className="pb-5 pl-7 pr-2 text-sm leading-relaxed text-[#334155]">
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
