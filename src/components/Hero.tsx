import {
  ArrowUpRight,
  Calendar,
  Clock,
  Globe,
  Home,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { CLINIC, MAPS_DIRECTIONS_URL } from '../data/clinic';

interface HeroProps {
  onOpenBooking: (preset?: { condition?: string; visitType?: 'in-clinic' | 'home-visit' }) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="top" className="hero-backdrop relative overflow-x-clip border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1 font-mono-data text-[11px] font-medium text-ink">
                <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {CLINIC.practitioner.languages.join(' · ')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-[11px] font-medium text-body">
                {CLINIC.category}
              </span>
            </div>

            <h1 className="font-display text-[2.35rem] leading-[1.08] font-medium tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.5rem]">
              20 years of trusted physiotherapy &amp; rehabilitation in Raniganj.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-[1.08rem]">
              Led by{' '}
              <span className="font-semibold text-ink">{CLINIC.practitioner.name}</span>,{' '}
              {CLINIC.practitioner.qualification}, since {CLINIC.practitioner.practicingSince}.
              Thoughtful in-clinic care at Ground Floor, D.G. Complex (opposite Marwari Hospital)
              and home visits across Raniganj from{' '}
              <span className="font-mono-data text-[0.95em] text-ink">
                {CLINIC.hours.homeVisits}
              </span>
              .
            </p>

            {/* Key Verified Summary Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                <Star
                  className="h-3.5 w-3.5 fill-amber text-amber"
                  aria-hidden="true"
                />
                {CLINIC.ratings.average.toFixed(1)} · {CLINIC.ratings.googleReviews} Google Reviews ·{' '}
                {CLINIC.ratings.justdialRatings} Justdial Ratings
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                Sessions from {CLINIC.fees.startingAmount} · 45 mins
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking({ visitType: 'in-clinic' })}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </button>
              <a
                href={CLINIC.contacts.primaryTel}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                Call {CLINIC.contacts.primaryPhone}
              </a>
            </div>
          </div>

          {/* Right Calm Editorial Clinic Summary Panel */}
          <div className="min-w-0 lg:col-span-5">
            <aside
              aria-label="Clinic at a glance"
              className="editorial-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
                    Clinic at a Glance
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.015em] text-ink">
                    Plan your visit
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-soft px-3 py-1 font-mono-data text-xs font-medium text-ink">
                  <Star className="h-3.5 w-3.5 fill-amber text-amber" aria-hidden="true" />
                  5.0
                </span>
              </div>

              <dl className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      Standard Clinic Hours
                    </dt>
                    <dd className="mt-0.5 font-mono-data text-sm font-medium text-ink">
                      {CLINIC.hours.clinic}
                    </dd>
                    <dd className="text-xs text-muted">
                      {CLINIC.hours.clinicDays} · Senior hours{' '}
                      <span className="font-mono-data text-body">{CLINIC.hours.seniorHours}</span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                    <Home className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      Home Visit Availability
                    </dt>
                    <dd className="mt-0.5 font-mono-data text-sm font-medium text-ink">
                      {CLINIC.hours.homeVisits}
                    </dd>
                    <dd className="text-xs text-muted">{CLINIC.hours.homeVisitsArea}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      Clinic Location
                    </dt>
                    <dd className="mt-0.5 text-sm leading-snug text-ink">
                      {CLINIC.address.line1}
                    </dd>
                    <dd className="text-xs leading-snug text-muted">
                      {CLINIC.address.landmark}, {CLINIC.address.area}, {CLINIC.address.city}{' '}
                      <span className="font-mono-data">{CLINIC.address.postalCode}</span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenBooking({ visitType: 'home-visit' })}
                  className="cursor-pointer rounded-full border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Request Home Visit
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
