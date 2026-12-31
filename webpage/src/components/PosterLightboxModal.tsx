import { useEffect, useId, useRef } from 'react';
import { X, ArrowRight, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface FranchisePreviewItem {
  title: string;
  tag: string;
  detail: string;
  poster: string;
  href?: string;
}

interface PosterLightboxModalProps {
  item: FranchisePreviewItem | null;
  onClose: () => void;
  onApplyPartner: () => void;
}

/**
 * Interactive lightbox modal allowing visitors to inspect any Doodera
 * Franchise poster in full detail and apply as a Brand Partner immediately.
 */
export function PosterLightboxModal({
  item,
  onClose,
  onApplyPartner,
}: PosterLightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const onClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      const inside =
        r.top <= e.clientY &&
        e.clientY <= r.top + r.height &&
        r.left <= e.clientX &&
        e.clientX <= r.left + r.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      className="doodera-dialog"
      style={{ maxWidth: 'min(94vw, 840px)' }}
    >
      {item && (
        <div className="relative grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-[#CFE1F2] bg-[#FFFFFF] text-[#0F172A] shadow-2xl">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close franchise preview"
            className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] hover:border-[#0B3B91] transition cursor-pointer shadow-xs"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Full 3:4 Franchise Poster */}
          <div className="md:col-span-6 bg-[#F8FAFC] p-3.5 sm:p-5 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E2E8F0]">
            <div className="relative w-full max-w-[230px] sm:max-w-[280px] md:max-w-[320px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#CFE1F2] shadow-md bg-[#FFFFFF]">
              <img
                src={item.poster}
                alt={`${item.title} — Doodera Franchise`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Interactive Action & Highlights Panel */}
          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F0FC] text-[#0B3B91] px-3 py-1 text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                <ShieldCheck className="h-3.5 w-3.5 text-[#00A896]" />
                {item.tag} • Verification First
              </div>

              <h3 id={titleId} className="font-display-app text-xl sm:text-3xl font-extrabold text-[#0F172A]">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{item.detail}</p>

              <div className="rounded-2xl bg-[#EEF5FB] border border-[#CFE1F2] p-3.5 sm:p-4 space-y-2">
                <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0B3B91]">
                  Included with Doodera Franchise &amp; Brand Partner
                </p>
                {[
                  'Low Investment & High ROI Business Model',
                  'Doodera Co-Branded Identity & Verified Seal',
                  'Direct App Bookings, Orders & Sales Leads',
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#0F172A]">
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#00A896] shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onApplyPartner();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B91] text-[#FFFFFF] px-5 py-3 text-xs font-extrabold hover:bg-[#072766] transition cursor-pointer"
              >
                <Award className="h-4 w-4 text-[#5EEAD4]" />
                Apply for Brand Partner
              </button>
              {item.href && (
                <a
                  href={item.href}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#CFE1F2] bg-[#FFFFFF] px-5 py-3 text-xs font-bold text-[#0B3B91] hover:bg-[#EEF5FB] transition"
                >
                  <span>View Section</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
