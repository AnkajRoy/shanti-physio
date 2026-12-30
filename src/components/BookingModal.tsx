import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';
import type { VisitType } from '../services/booking';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  open: boolean;
  initialCondition?: string;
  initialVisitType?: VisitType;
  onClose: () => void;
}

export function BookingModal({
  open,
  initialCondition,
  initialVisitType,
  onClose,
}: BookingModalProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-surface px-6 py-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
              {CLINIC.name}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-0.5 font-display text-2xl font-medium tracking-[-0.015em] text-ink"
            >
              {t.bookingModal.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.bookingModal.closeAria}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-tint"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pb-safe-mobile px-5 py-5 sm:p-6">
          <BookingForm
            key={`${initialVisitType ?? 'in-clinic'}-${initialCondition ?? 'default'}`}
            initialCondition={initialCondition}
            initialVisitType={initialVisitType}
            compact
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
