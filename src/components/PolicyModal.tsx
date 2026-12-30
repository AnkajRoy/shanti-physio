import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';

export type PolicyKey = 'privacy' | 'terms' | 'cancellation';

interface PolicyModalProps {
  policy: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useScrollLock(Boolean(policy));

  useEffect(() => {
    if (!policy) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [policy, onClose]);

  if (!policy || typeof document === 'undefined') return null;
  const content = t.policies[policy];

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-surface px-6 py-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
              {content.updated}
            </p>
            <h2
              id="policy-modal-title"
              className="mt-0.5 font-display text-2xl font-medium text-ink"
            >
              {content.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-tint"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pb-safe-mobile space-y-5 p-6">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-lg font-medium text-ink">{section.heading}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
