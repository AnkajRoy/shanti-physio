import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { useScrollLock } from '../hooks/useScrollLock';

export type PolicyKey = 'privacy' | 'terms' | 'cancellation';

interface PolicyModalProps {
  policy: PolicyKey | null;
  onClose: () => void;
}

const POLICY_CONTENT: Record<
  PolicyKey,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Information Handling (V1 Static Website)',
        body: `This version of the ${CLINIC.name} website does not store patient records, form entries, or payment credentials on a remote database. Appointment details entered in the booking form are formatted locally in your browser so you can send them directly via WhatsApp to ${CLINIC.contacts.primaryPhone}.`,
      },
      {
        heading: '2. Direct Communication',
        body: `When you call, email (${CLINIC.contacts.email}), or message the clinic on WhatsApp, your contact details are used solely to coordinate appointments, respond to clinical queries, or schedule home visits in Raniganj.`,
      },
      {
        heading: '3. Future Online Payments & Records',
        body: 'If online booking and payment processing (for example via Razorpay) are introduced in a future update, this policy will be updated to describe payment gateway handling, encryption, and data retention before online payments go live.',
      },
      {
        heading: '4. Contact for Privacy Queries',
        body: `For questions regarding your contact information, please reach out to ${CLINIC.name} at ${CLINIC.contacts.email} or ${CLINIC.contacts.primaryPhone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Informational Purpose Only',
        body: CLINIC.legal.disclaimer,
      },
      {
        heading: '2. Appointments & Confirmation',
        body: 'Submitting a WhatsApp appointment request does not automatically confirm a slot until the clinic replies to confirm availability. Calling ahead is recommended, especially during peak hours (Wednesday mornings/afternoons and Thursday to Saturday afternoons).',
      },
      {
        heading: '3. Fees & Scope of Services',
        body: `Starting rates listed on this website (${CLINIC.fees.startingAmount} for ${CLINIC.fees.duration}) apply to standard electrotherapy sessions. Final session plans and home-visit charges depend on clinical assessment and travel distance within Raniganj.`,
      },
      {
        heading: '4. Emergency Guidance',
        body: 'This website is not intended for medical emergencies. For acute trauma, severe chest pain, sudden loss of consciousness, or urgent emergencies, please seek immediate hospital emergency care.',
      },
    ],
  },
  cancellation: {
    title: 'Appointment & Cancellation Policy',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: '1. Rescheduling In-Clinic Appointments',
        body: `Patients wishing to reschedule or cancel an in-clinic appointment are kindly requested to notify the clinic in advance by calling or messaging ${CLINIC.contacts.primaryPhone} so the time window can be offered to other patients, including seniors during dedicated senior hours (${CLINIC.hours.seniorHours}).`,
      },
      {
        heading: '2. Home-Visit Cancellations',
        body: 'For home visits across Raniganj, please inform the clinic as early as possible before the scheduled travel window (06:30 AM – 09:30 PM) if you need to postpone or cancel.',
      },
      {
        heading: '3. Refund Policy (Current V1 & Future Online Payments)',
        body: 'No advance online payments are collected on this V1 website. Sessions are paid directly at the clinic or upon visit via Google Pay, NFC mobile payments, UPI, or cash. Should online advance payments be enabled in V2, eligible cancellations and refunds will be processed to the original payment method as per Razorpay settlement timelines.',
      },
      {
        heading: '4. Clinic Contact',
        body: `For rescheduling assistance, call ${CLINIC.contacts.primaryPhone} or email ${CLINIC.contacts.email}.`,
      },
    ],
  },
};

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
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
  const content = POLICY_CONTENT[policy];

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
