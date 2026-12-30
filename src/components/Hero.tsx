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
import { useLanguage } from '../i18n/useLanguage';
import { LANGUAGE_OPTIONS } from '../i18n/types';

interface HeroProps {
  onOpenBooking: (preset?: { condition?: string; visitType?: 'in-clinic' | 'home-visit' }) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <section id="top" className="hero-backdrop relative overflow-x-clip border-b border-hairline">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] font-medium text-ink"
                role="group"
                aria-label={t.header.languageSwitcherLabel}
              >
                <Globe className="mx-1 h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {LANGUAGE_OPTIONS.map((option, idx) => (
                  <span key={option.code} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => setLang(option.code)}
                      aria-pressed={lang === option.code}
                      className={`cursor-pointer rounded-full px-1.5 py-0.5 transition-colors ${
                        lang === option.code
                          ? 'bg-accent-soft font-semibold text-accent-dark'
                          : 'text-body hover:text-accent'
                      }`}
                    >
                      {option.nativeLabel}
                    </button>
                    {idx < LANGUAGE_OPTIONS.length - 1 && (
                      <span className="px-0.5 text-hairline-strong" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-[11px] font-medium text-body">
                {t.hero.category}
              </span>
            </div>

            <h1 className="font-display text-[2.2rem] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.4rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-[1.08rem]">
              {t.hero.subBeforeName}{' '}
              <span className="font-semibold text-ink">{CLINIC.practitioner.name}</span>,{' '}
              {CLINIC.practitioner.qualification}, {t.hero.subMiddle}{' '}
              <span className="whitespace-nowrap font-mono-data text-[0.95em] text-ink">
                {CLINIC.hours.homeVisits}
              </span>
              {t.hero.subAfterHome}
            </p>

            {/* Key Verified Summary Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                <Star className="h-3.5 w-3.5 fill-amber text-amber" aria-hidden="true" />
                {CLINIC.ratings.average.toFixed(1)} · {CLINIC.ratings.googleReviews}{' '}
                {t.hero.ratingReviewsLabel} · {CLINIC.ratings.justdialRatings}{' '}
                {t.hero.justdialRatingsLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 font-mono-data text-xs font-medium text-ink">
                {t.hero.sessionsFrom} {CLINIC.fees.startingAmount} · {t.hero.minutes}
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
                {t.hero.bookAppointment}
              </button>
              <a
                href={CLINIC.contacts.primaryTel}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {t.hero.callLabel} {CLINIC.contacts.primaryPhone}
              </a>
            </div>
          </div>

          {/* Right Calm Editorial Clinic Summary Panel */}
          <div className="min-w-0 lg:col-span-5">
            <aside aria-label={t.hero.glanceEyebrow} className="editorial-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.12em] text-accent">
                    {t.hero.glanceEyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium tracking-[-0.015em] text-ink">
                    {t.hero.glanceTitle}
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
                      {t.hero.clinicHoursLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono-data text-sm font-medium text-ink">
                      {CLINIC.hours.clinic}
                    </dd>
                    <dd className="text-xs text-muted">
                      {t.hero.clinicDays} · {t.hero.seniorHoursShort}{' '}
                      <span className="whitespace-nowrap font-mono-data text-body">
                        {CLINIC.hours.seniorHours}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                    <Home className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      {t.hero.homeVisitLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono-data text-sm font-medium text-ink">
                      {CLINIC.hours.homeVisits}
                    </dd>
                    <dd className="text-xs text-muted">{t.hero.homeVisitArea}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tint text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      {t.hero.locationLabel}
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
                  {t.hero.openMaps}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenBooking({ visitType: 'home-visit' })}
                  className="cursor-pointer rounded-full border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {t.hero.requestHomeVisit}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
