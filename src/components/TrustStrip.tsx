import { Award, Home, Layers, Star } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

export function TrustStrip() {
  const { t } = useLanguage();

  const items = [
    { icon: Award, value: t.trust.sinceValue, label: t.trust.sinceLabel, amber: false },
    { icon: Star, value: t.trust.ratedValue, label: t.trust.ratedLabel, amber: true },
    { icon: Layers, value: t.trust.modalitiesValue, label: t.trust.modalitiesLabel, amber: false },
    { icon: Home, value: t.trust.homeVisitsValue, label: t.trust.homeVisitsLabel, amber: false },
  ];

  return (
    <section aria-label="Clinic highlights" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map(({ icon: Icon, value, label, amber }) => (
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
