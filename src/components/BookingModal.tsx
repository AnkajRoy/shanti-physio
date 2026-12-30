import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-surface/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
              {CLINIC.name}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-0.5 font-display text-2xl font-medium tracking-[-0.015em] text-ink"
            >
              Book an Appointment
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-tint"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <BookingForm
            key={`${initialVisitType ?? 'in-clinic'}-${initialCondition ?? 'default'}`}
            initialCondition={initialCondition}
            initialVisitType={initialVisitType}
            compact
          />
        </div>
      </div>
    </div>
  );
}
