import { useEffect, useId, useRef, useState } from 'react';
import { X, CheckCircle2, Award, TrendingUp } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

interface BrandPartnerModalProps {
  open: boolean;
  onClose: () => void;
}

const PARTNER_CATEGORIES = [
  'Mustard Oil / Water Supplies',
  'Hotel & Guest Stays',
  'Wholesale Hardware Manufacturer',
  'Dress & Fashion Manufacturer',
  'Furniture & Home Decor',
  'Beautician / Salon',
  'Tailor & Boutique',
  'Retail Counter / Seller',
  'Civil Engineer / Contractor / Interior',
  'Hospital / Clinic / Property',
] as const;

/**
 * Clean light modal allowing manufacturers, water/oil suppliers, hotels,
 * and local businesses to apply for Doodera co-branding & sales support.
 */
export function BrandPartnerModal({ open, onClose }: BrandPartnerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<string>(PARTNER_CATEGORIES[0]);
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setSubmitted(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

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
      style={{ maxWidth: 'min(92vw, 560px)' }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] text-[#0F172A] p-7 md:p-9 shadow-2xl">
        <svg
          viewBox="0 0 180 76"
          className="pointer-events-none absolute top-0 right-0 w-40 h-auto"
          aria-hidden="true"
        >
          <path d="M35,0 Q80,50 180,25 L180,0 Z" fill="#00A896" opacity="0.22" />
          <path d="M90,0 Q118,52 180,68 L180,0 Z" fill="#0B3B91" opacity="0.16" />
        </svg>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close partner modal"
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] hover:border-[#0B3B91] transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <DooderaLogo variant="dark" size="sm" />

        <h3 id={titleId} className="mt-5 font-display-app text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
          Sell Under the Doodera Brand
        </h3>
        <p className="mt-2 text-sm text-[#334155] leading-relaxed">
          Like OYO for hotels — put Doodera&apos;s trusted identity on your products, hotel, or
          retail counter and let our platform bring verified customers and bulk sales directly to you.
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-[#CFE1F2] bg-[#EEF5FB] p-3.5 flex items-start gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-[#0B3B91] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A]">Brand Identity</p>
              <p className="text-[#334155] mt-0.5">Co-branded packaging &amp; storefront seal</p>
            </div>
          </div>
          <div className="rounded-2xl border border-[#D0E7EF] bg-[#E4F7F5] p-3.5 flex items-start gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-[#00A896] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A]">Direct Sales Engine</p>
              <p className="text-[#334155] mt-0.5">App orders, bookings &amp; bulk RFQs</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
          {submitted ? (
            <div className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-[#16A34A]">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
              <span>
                Partner request received for <strong className="text-[#0F172A]">{businessName}</strong>{' '}
                ({category}). Our team will call <strong className="text-[#0F172A]">{phone}</strong>{' '}
                shortly to activate your Doodera brand onboarding.
              </span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!businessName.trim() || !phone.trim()) return;
                setSubmitted(true);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#334155] mb-1">
                  Business / Factory / Brand Name
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. PureDrop Water Supply / Kisan Mustard Oil"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3B91] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#334155] mb-1">
                    Business Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2.5 text-xs text-[#0F172A] focus:border-[#0B3B91] focus:outline-none"
                  >
                    {PARTNER_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#334155] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3B91] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#0B3B91] text-[#FFFFFF] py-2.5 text-xs font-bold tracking-wide hover:bg-[#072766] transition cursor-pointer"
              >
                Apply for Doodera Brand Partnership
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
