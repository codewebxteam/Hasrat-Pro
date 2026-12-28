import { useEffect, useId, useRef, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { DooderaArtifact } from '@/data/artifacts';

interface ArtifactInspectorModalProps {
  artifact: DooderaArtifact | null;
  onClose: () => void;
  onRequestAccess: (artifactTitle: string) => void;
}

/**
 * Accessible native <dialog closedby="any"> modal with top-layer animation,
 * overscroll containment, and Safari click-outside fallback.
 */
export function ArtifactInspectorModal({
  artifact,
  onClose,
  onRequestAccess,
}: ArtifactInspectorModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [surface, setSurface] = useState<'olive' | 'champagne'>('olive');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (artifact) {
      setSurface('olive');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [artifact]);

  // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  const isLight = surface === 'champagne';

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      className="doodera-dialog"
    >
      {artifact && (
        <div
          className={`relative grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border shadow-2xl transition-colors duration-500 ${
            isLight
              ? 'bg-[#E6D8C3] text-[#232B24] border-[#3E4A3F]/20'
              : 'bg-[#232B24] text-[#E6D8C3] border-[#E6D8C3]/20'
          }`}
        >
          {/* Close button always visible */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close artifact preview"
            className={`absolute top-4 right-4 z-20 h-10 w-10 rounded-full flex items-center justify-center border transition cursor-pointer ${
              isLight
                ? 'border-[#3E4A3F]/25 bg-[#E6D8C3]/80 text-[#232B24] hover:bg-[#3E4A3F] hover:text-[#E6D8C3]'
                : 'border-[#E6D8C3]/25 bg-[#232B24]/75 text-[#E6D8C3] hover:bg-[#E6D8C3] hover:text-[#232B24]'
            }`}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Visual Stage */}
          <div className="md:col-span-6 relative bg-[#2A332B] min-h-[320px] md:min-h-[500px] overflow-hidden">
            <img
              src={artifact.image}
              alt={artifact.alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B221C]/65 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-[#E6D8C3]/85">
              <span>{artifact.edition}</span>
              <span>Artifact {artifact.index}</span>
            </div>
          </div>

          {/* Specification Panel */}
          <div className="md:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <p
                className={`text-[11px] uppercase tracking-[0.34em] font-medium ${
                  isLight ? 'text-[#3E4A3F]' : 'text-[#C7B69E]'
                }`}
              >
                {artifact.subtitle}
              </p>
              <h3
                id={titleId}
                className="mt-2 font-serif-luxury text-3xl md:text-4xl font-light tracking-tight"
              >
                {artifact.title}
              </h3>
              <p
                className={`mt-4 text-sm leading-relaxed ${
                  isLight ? 'text-[#2C352D]' : 'text-[#E6D8C3]/80'
                }`}
              >
                {artifact.summary}
              </p>

              {/* Surface Tone Preview Switcher */}
              <div className="mt-6">
                <p
                  className={`text-[10px] uppercase tracking-[0.3em] font-medium mb-2.5 ${
                    isLight ? 'text-[#3E4A3F]/80' : 'text-[#C7B69E]/80'
                  }`}
                >
                  Inspect Surface Tone
                </p>
                <div className="inline-flex items-center gap-2 rounded-full p-1 border border-current/20">
                  <button
                    type="button"
                    onClick={() => setSurface('olive')}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider transition cursor-pointer ${
                      surface === 'olive'
                        ? 'bg-[#3E4A3F] text-[#E6D8C3]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3E4A3F] ring-1 ring-[#E6D8C3]/60" />
                    Deep Olive
                  </button>
                  <button
                    type="button"
                    onClick={() => setSurface('champagne')}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider transition cursor-pointer ${
                      surface === 'champagne'
                        ? 'bg-[#232B24] text-[#E6D8C3]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E6D8C3] ring-1 ring-[#3E4A3F]/50" />
                    Champagne
                  </button>
                </div>
              </div>

              {/* Specifications */}
              <dl
                className={`mt-6 divide-y text-xs ${
                  isLight ? 'divide-[#3E4A3F]/15' : 'divide-[#E6D8C3]/15'
                }`}
              >
                <div className="py-3 flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.2em] opacity-65">Primary</dt>
                  <dd className="text-right font-medium">{artifact.materialPrimary}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.2em] opacity-65">Accent</dt>
                  <dd className="text-right font-medium">{artifact.materialAccent}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.2em] opacity-65">Dimensions</dt>
                  <dd className="text-right font-medium">{artifact.dimensions}</dd>
                </div>
              </dl>

              <blockquote
                className={`mt-5 pl-4 border-l text-sm font-serif-luxury italic leading-relaxed ${
                  isLight
                    ? 'border-[#3E4A3F]/40 text-[#232B24]/85'
                    : 'border-[#E6D8C3]/40 text-[#E6D8C3]/80'
                }`}
              >
                “{artifact.philosophy}”
              </blockquote>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = artifact.title;
                dialogRef.current?.close();
                onRequestAccess(title);
              }}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs font-medium uppercase tracking-[0.28em] transition cursor-pointer ${
                isLight
                  ? 'bg-[#232B24] text-[#E6D8C3] hover:bg-[#3E4A3F]'
                  : 'bg-[#E6D8C3] text-[#232B24] hover:bg-[#F6EFE4]'
              }`}
            >
              Request Private Viewing
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
