import { Award, Home, Layers, Star } from 'lucide-react';
import { CLINIC } from '../data/clinic';

const TRUST_ITEMS = [
  {
    icon: Award,
    value: `Since ${CLINIC.practitioner.practicingSince}`,
    label: `${CLINIC.practitioner.yearsExperience} years of clinical experience in Raniganj`,
  },
  {
    icon: Star,
    value: `${CLINIC.ratings.average.toFixed(1)}★ Rated`,
    label: `${CLINIC.ratings.googleReviews} Google · ${CLINIC.ratings.justdialRatings} Justdial ratings`,
    amber: true,
  },
  {
    icon: Layers,
    value: '20 Modalities',
    label: '10 electrotherapy & 10 exercise/manual tools',
  },
  {
    icon: Home,
    value: 'Home Visits',
    label: `Across Raniganj · ${CLINIC.hours.homeVisits}`,
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Clinic highlights" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TRUST_ITEMS.map(({ icon: Icon, value, label, amber }) => (
            <div key={value} className="flex items-start gap-3.5">
              <div
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  amber ? 'bg-amber-soft text-amber' : 'bg-tint text-accent'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${amber ? 'fill-amber text-amber' : ''}`}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono-data text-base font-medium tracking-[-0.01em] text-ink">
                  {value}
                </p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
