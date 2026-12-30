import { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Mail,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '../data/clinic';

export function LocationContactSection() {
  const [showMapEmbed, setShowMapEmbed] = useState(false);

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            Location, Hours &amp; Direct Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
            Opposite Marwari Hospital, Kumar Bazar, Raniganj.
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Contact Directory */}
          <div className="editorial-surface flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">Clinic Address</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {CLINIC.address.full}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-hairline pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Phone Numbers
                </p>
                {CLINIC.contacts.phones.map((phone) => (
                  <div
                    key={phone.tel}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-canvas px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">{phone.label}</p>
                      <a
                        href={phone.tel}
                        className="mt-0.5 inline-flex items-center gap-1.5 font-mono-data text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {phone.display}
                      </a>
                    </div>
                    {phone.isPrimary && (
                      <a
                        href={CLINIC.contacts.whatsappBaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-dark transition-colors hover:bg-accent hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-canvas px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Email</p>
                    <a
                      href={CLINIC.contacts.emailHref}
                      className="mt-0.5 inline-flex items-center gap-1.5 break-all font-mono-data text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {CLINIC.contacts.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setShowMapEmbed((prev) => !prev)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <MapIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                {showMapEmbed ? 'Hide Map View' : 'Show Map View'}
              </button>
            </div>
          </div>

          {/* Hours Summary & Optional Embedded Map */}
          <div className="editorial-surface flex flex-col rounded-3xl p-7 sm:p-8 lg:col-span-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-medium text-ink">Operating Hours</h3>
                <p className="mt-1 text-sm text-muted">
                  Please call ahead to confirm your appointment slot.
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-hairline rounded-2xl border border-hairline bg-canvas px-4">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <dt className="text-sm font-medium text-ink">Standard Clinic Hours</dt>
                <dd className="text-right">
                  <span className="block font-mono-data text-sm font-medium text-ink">
                    {CLINIC.hours.clinic}
                  </span>
                  <span className="text-xs text-muted">{CLINIC.hours.clinicDays}</span>
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <dt className="text-sm font-medium text-ink">Dedicated Senior Hours</dt>
                <dd className="font-mono-data text-sm font-medium text-accent-dark">
                  {CLINIC.hours.seniorHours}
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                <dt className="text-sm font-medium text-ink">Home Visit Availability</dt>
                <dd className="text-right">
                  <span className="block font-mono-data text-sm font-medium text-ink">
                    {CLINIC.hours.homeVisits}
                  </span>
                  <span className="text-xs text-muted">{CLINIC.hours.homeVisitsArea}</span>
                </dd>
              </div>
            </dl>

            <p className="mt-4 rounded-xl border border-amber/25 bg-amber-soft/60 px-4 py-3 text-xs leading-relaxed text-body">
              <strong className="font-semibold text-ink">Directory note:</strong>{' '}
              {CLINIC.hours.directoryNote}
            </p>

            <div className="mt-5 flex-1">
              {showMapEmbed ? (
                <div className="h-56 overflow-hidden rounded-2xl border border-hairline bg-tint">
                  <iframe
                    title="Google Map location for Shanti Physiotherapy Centre, Raniganj"
                    src={MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="flex h-full min-h-[168px] flex-col items-center justify-center rounded-2xl border border-dashed border-hairline-strong bg-tint/45 px-6 py-8 text-center">
                  <MapPin className="h-6 w-6 text-accent" aria-hidden="true" />
                  <p className="mt-2 font-display text-lg font-medium text-ink">
                    D.G. Complex, 30 NSB Road
                  </p>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">
                    By-lane near Ghosh Pharmacy, Opposite Marwari Hospital, Kumar Bazar area,
                    Raniganj 713347.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowMapEmbed(true)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <MapIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Load Interactive Map
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
