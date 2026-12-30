import { Clock, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { BookingForm } from './BookingForm';

export function InlineBookingSection() {
  return (
    <section id="book" className="section-band-white scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              Appointment Request
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Request your clinic or home-visit slot in under a minute.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              Share your preferred date, time window, and consultation language. We will prepare a
              clean WhatsApp message ready to send directly to{' '}
              <span className="font-mono-data font-medium text-ink">
                {CLINIC.contacts.primaryPhone}
              </span>
              .
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="text-sm leading-snug text-body">
                  <p className="font-semibold text-ink">Dedicated Senior Hours</p>
                  <p className="mt-0.5 font-mono-data text-xs text-muted">
                    {CLINIC.hours.seniorHours} daily
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="text-sm leading-snug text-body">
                  <p className="font-semibold text-ink">Prefer to call directly?</p>
                  <a
                    href={CLINIC.contacts.primaryTel}
                    className="mt-0.5 inline-block font-mono-data text-xs font-medium text-accent hover:underline"
                  >
                    {CLINIC.contacts.primaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-muted">
                  No data is stored on external servers in V1 — your booking details are formatted
                  locally and opened directly inside WhatsApp.
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="editorial-panel rounded-3xl p-6 sm:p-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
