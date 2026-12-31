import { useEffect, useId, useRef, useState } from 'react';
import { X, CheckCircle2, Smartphone, Bell, ShieldCheck } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

interface GooglePlayModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Clean light Royal Blue & Teal <dialog> modal matching the mobile app's
 * confirmation/quote modals (#FFFFFF surface, #EEF5FB soft cards, #0B3B91 CTA).
 */
export function GooglePlayModal({ open, onClose }: GooglePlayModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setNotified(false);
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
      style={{ maxWidth: 'min(92vw, 540px)' }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#CFE1F2] bg-[#FFFFFF] text-[#0F172A] p-7 md:p-9 shadow-2xl">
        {/* Top-right app signature wave */}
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
          aria-label="Close download modal"
          className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] flex items-center justify-center hover:bg-[#0B3B91] hover:text-[#FFFFFF] hover:border-[#0B3B91] transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <DooderaLogo variant="dark" size="sm" />

        <h3 id={titleId} className="mt-5 font-display-app text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
          Download on Google Play
        </h3>
        <p className="mt-2 text-sm text-[#334155] leading-relaxed">
          Book doctors without queues, schedule verified property site visits, request contractor &amp;
          interior quotes, and place wholesale MOQ orders directly from your phone.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-[#CFE1F2] bg-[#EEF5FB] p-3.5 flex items-start gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-[#0B3B91] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <Smartphone className="h-4 w-4" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A]">Android Ready</p>
              <p className="text-[#334155] mt-0.5">Smooth native experience</p>
            </div>
          </div>
          <div className="rounded-2xl border border-[#D0E7EF] bg-[#E4F7F5] p-3.5 flex items-start gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-[#00A896] text-[#FFFFFF] flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="font-bold text-[#0F172A]">Verified Network</p>
              <p className="text-[#334155] mt-0.5">Doctors, RERA &amp; Factories</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#334155]">
          {notified ? (
            <div className="flex items-center gap-2.5 font-semibold text-[#16A34A]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>We’ll notify {notifyEmail || 'you'} as soon as the Play Store link goes live.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!notifyEmail.trim()) return;
                setNotified(true);
              }}
              className="space-y-3"
            >
              <p className="flex items-center gap-2 font-bold text-[#0F172A]">
                <Bell className="h-3.5 w-3.5 text-[#0B3B91]" />
                Get instant Play Store launch link
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3B91] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#0B3B91] text-[#FFFFFF] px-5 py-2.5 text-xs font-bold tracking-wide hover:bg-[#072766] transition cursor-pointer shrink-0"
                >
                  Notify Me
                </button>
              </div>
              <p className="text-[11px] text-[#64748B]">
                Play Store listing rollout in progress. Connect your live store URL here anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
