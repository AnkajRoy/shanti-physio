import { BadgeCheck, Clock, Star, Users } from 'lucide-react';
import { CLINIC } from '../data/clinic';

type CrowdLevel = 'quieter' | 'senior' | 'peak';

const CELL_STYLES: Record<CrowdLevel, { label: string; className: string }> = {
  quieter: {
    label: 'Quieter',
    className: 'bg-accent-soft text-accent-dark border border-accent/20',
  },
  senior: {
    label: 'Senior',
    className: 'bg-tint text-ink border border-hairline-strong',
  },
  peak: {
    label: 'Busier',
    className: 'bg-amber-soft text-[#7B5215] border border-amber/30',
  },
};

export function RatingsCrowdSection() {
  const { ratings, crowdInsights, onlinePresence, hours } = CLINIC;

  return (
    <section id="hours-visit" className="section-band-white scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Verified Ratings & Directory Presence */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              Ratings &amp; Trust
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Consistently rated 5.0 by local patients.
            </h2>

            <div className="editorial-surface mt-6 rounded-2xl p-6">
              <div className="flex items-end justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono-data text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
                    {ratings.average.toFixed(1)}
                    <span className="text-xl text-muted"> / 5.0</span>
                  </p>
                  <div className="mt-2 flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="h-4 w-4 fill-amber text-amber"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-right font-mono-data text-xs text-muted">
                  <span className="block text-sm font-medium text-ink">
                    {ratings.totalCount} total
                  </span>
                  ratings &amp; reviews
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-hairline bg-canvas p-4">
                  <p className="font-mono-data text-2xl font-medium text-ink">
                    {ratings.googleReviews}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-muted">Google Reviews</p>
                </div>
                <div className="rounded-xl border border-hairline bg-canvas p-4">
                  <p className="font-mono-data text-2xl font-medium text-ink">
                    {ratings.justdialRatings}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-muted">Justdial Ratings</p>
                </div>
              </div>
            </div>

            {/* Verified Online Presence Badges (no fabricated URLs) */}
            <div className="mt-5">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Verified Online Presence
              </p>
              <ul className="space-y-2">
                {onlinePresence.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 py-3"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="shrink-0 font-mono-data text-[11px] text-muted">
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Renders only if verified real quotes are later appended to src/data/clinic.ts */}
            {ratings.featuredQuotes.length > 0 && (
              <div className="mt-6 space-y-3">
                {ratings.featuredQuotes.map((quote) => (
                  <blockquote
                    key={quote.id}
                    className="rounded-2xl border border-hairline bg-canvas p-5"
                  >
                    <p className="text-sm leading-relaxed text-body">“{quote.text}”</p>
                    <footer className="mt-2 font-mono-data text-xs text-muted">
                      — {quote.author} · {quote.source} ({quote.rating.toFixed(1)}★)
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>

          {/* Right: Best Time to Visit & Crowd Planner */}
          <div className="min-w-0 lg:col-span-7">
            <div className="editorial-surface h-full rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
                    Crowd-Timing Planner
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-3xl">
                    Best time to visit
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-tint px-3 py-1 font-mono-data text-xs font-medium text-ink">
                  <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {hours.clinic}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-accent/20 bg-accent-soft/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-accent-dark">
                    Quieter Times
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-ink">
                    {crowdInsights.quieterTimes}
                  </p>
                </div>
                <div className="rounded-xl border border-amber/30 bg-amber-soft/80 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7B5215]">
                    Peak Times
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-ink">{crowdInsights.peakTimes}</p>
                </div>
                <div className="rounded-xl border border-hairline-strong bg-tint p-4">
                  <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                    <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Senior Hours
                  </p>
                  <p className="mt-1.5 font-mono-data text-sm font-medium text-ink">
                    {crowdInsights.seniorWindow}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">Dedicated daily window</p>
                </div>
              </div>

              {/* Weekly Visual Grid */}
              <div className="mt-7">
                <p className="mb-2 font-mono-data text-[11px] text-muted sm:hidden">
                  Swipe table horizontally to view all time windows →
                </p>
                <div className="overflow-x-auto overscroll-x-contain">
                <table className="w-full min-w-[460px] border-separate border-spacing-y-2 text-left">
                  <thead>
                    <tr className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-muted">
                      <th className="pb-1 pr-3 font-medium">Day</th>
                      <th className="pb-1 px-1.5 font-medium">Morning (08:30–11:00)</th>
                      <th className="pb-1 px-1.5 font-medium">Senior / Midday (11:00–05:00)</th>
                      <th className="pb-1 pl-1.5 font-medium">Evening (05:00–06:30)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {crowdInsights.weeklySchedule.map((row) => (
                      <tr key={row.day}>
                        <td className="py-0.5 pr-3 font-mono-data text-xs font-medium text-ink">
                          {row.day}
                        </td>
                        {(['morning', 'midday', 'evening'] as const).map((slot) => {
                          const style = CELL_STYLES[row[slot]];
                          return (
                            <td key={slot} className="px-1.5 py-0.5 first:pl-0 last:pr-0">
                              <span
                                className={`block rounded-lg px-2.5 py-2 text-center font-mono-data text-[11px] font-medium ${style.className}`}
                              >
                                {style.label}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-hairline pt-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  Quieter (lower wait)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/40" aria-hidden="true" />
                  Dedicated senior window
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden="true" />
                  Typically busier
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                <strong className="font-semibold text-body">Note:</strong> {hours.directoryNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
