import { useEffect, useId, useRef, useState } from 'react';
import { X, CheckCircle2, Smartphone, Bell, ShieldCheck } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

interface GooglePlayModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible native <dialog closedby="any"> modal for Google Play Store downloads.
 * Includes Safari light-dismiss fallback and overscroll containment.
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

  // Safari fallback for closedby="any"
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
      <div className="relative rounded-3xl border border-[#EEF5FB]/25 bg-[#072766] text-[#EEF5FB] p-8 md:p-10 shadow-2xl">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close download modal"
          className="absolute top-4 right-4 h-9 w-9 rounded-full border border-[#EEF5FB]/25 flex items-center justify-center hover:bg-[#EEF5FB] hover:text-[#041536] transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <DooderaLogo variant="light" size="sm" />

        <h3 id={titleId} className="mt-6 font-serif-luxury text-3xl font-light text-[#EEF5FB]">
          Download on Google Play
        </h3>
        <p className="mt-2 text-sm text-[#EEF5FB]/75 leading-relaxed">
          Book doctors without queues, schedule verified property site visits, request contractor &
          interior quotes, and place wholesale MOQ orders directly from your phone.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-[#EEF5FB]/15 bg-[#041536]/55 p-3.5 flex items-start gap-2.5">
            <Smartphone className="h-4 w-4 text-[#EEF5FB] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#FFFFFF]">Android Ready</p>
              <p className="text-[#9DD6D0] mt-0.5">Smooth native experience</p>
            </div>
          </div>
          <div className="rounded-2xl border border-[#EEF5FB]/15 bg-[#041536]/55 p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#EEF5FB] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#FFFFFF]">Verified Network</p>
              <p className="text-[#9DD6D0] mt-0.5">Doctors, RERA & Factories</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#EEF5FB]/20 bg-[#0B3B91]/35 p-4 text-xs text-[#EEF5FB]/85">
          {notified ? (
            <div className="flex items-center gap-2.5 text-[#FFFFFF]">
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
              <p className="flex items-center gap-2 font-medium text-[#FFFFFF]">
                <Bell className="h-3.5 w-3.5" />
                Get instant Play Store launch link
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-[#EEF5FB]/30 bg-[#041536]/70 px-4 py-2.5 text-xs text-[#EEF5FB] placeholder:text-[#9DD6D0]/55 focus:border-[#EEF5FB] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#EEF5FB] text-[#041536] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#FFFFFF] transition cursor-pointer shrink-0"
                >
                  Notify Me
                </button>
              </div>
              <p className="text-[11px] text-[#9DD6D0]/80">
                Play Store listing rollout in progress. Connect your live store URL here anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
