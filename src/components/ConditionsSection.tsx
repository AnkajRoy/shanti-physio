import { useState } from 'react';
import { ArrowRight, Home, Stethoscope } from 'lucide-react';
import { CLINIC, type ConditionCategory } from '../data/clinic';
import { useLanguage } from '../i18n/useLanguage';

interface ConditionsSectionProps {
  onSelectCondition: (condition: string, visitType: 'in-clinic' | 'home-visit') => void;
}

type TabFilter = 'all' | ConditionCategory['id'];

export function ConditionsSection({ onSelectCondition }: ConditionsSectionProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabFilter>('all');

  const filterTabs: { id: TabFilter; label: string }[] = [
    { id: 'all', label: t.conditions.tabs.all },
    { id: 'orthopedic', label: t.conditions.tabs.orthopedic },
    { id: 'surgery', label: t.conditions.tabs.surgery },
    { id: 'neurological', label: t.conditions.tabs.neurological },
    { id: 'home-visits', label: t.conditions.tabs.homeVisits },
  ];

  const visibleCategories =
    activeTab === 'all'
      ? CLINIC.conditionCategories
      : CLINIC.conditionCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="conditions" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              {t.conditions.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              {t.conditions.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.conditions.subtitle}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.conditions.eyebrow}
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-white'
                    : 'border-hairline bg-surface text-body hover:border-accent hover:text-accent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Condition Groups */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {visibleCategories.map((category) => {
            const isHomeVisit = category.id === 'home-visits';
            const localizedCat = t.conditions.categories[category.id];
            return (
              <article
                key={category.id}
                className={`editorial-surface flex flex-col rounded-2xl p-6 sm:p-7 ${
                  activeTab !== 'all' || isHomeVisit ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tint text-accent">
                        {isHomeVisit ? (
                          <Home className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Stethoscope className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                      <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-ink sm:text-2xl">
                        {localizedCat.label}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {localizedCat.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-tint px-2.5 py-1 font-mono-data text-xs font-medium text-ink">
                    {isHomeVisit
                      ? t.conditions.raniganjBadge
                      : `${category.items.length} ${t.conditions.areasLabel}`}
                  </span>
                </div>

                <ul
                  className={`mt-5 grid gap-2.5 ${
                    activeTab !== 'all' && !isHomeVisit
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : isHomeVisit
                        ? 'sm:grid-cols-1'
                        : 'sm:grid-cols-2'
                  }`}
                >
                  {category.items.map((item) => {
                    const bookingLabel = isHomeVisit
                      ? 'Home Visit Physiotherapy (Raniganj)'
                      : item;
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCondition(
                              bookingLabel,
                              isHomeVisit ? 'home-visit' : 'in-clinic',
                            )
                          }
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 py-3 text-left text-sm font-medium text-ink transition-all hover:border-accent hover:bg-accent-soft/50"
                        >
                          <span className="min-w-0 leading-snug">
                            {isHomeVisit ? (
                              <>
                                {t.conditions.homeVisitAvailablePrefix}{' '}
                                <span className="whitespace-nowrap font-mono-data text-xs text-muted">
                                  ({CLINIC.hours.homeVisits})
                                </span>
                              </>
                            ) : (
                              item
                            )}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono-data text-[11px] font-medium text-accent opacity-85 transition-opacity group-hover:opacity-100">
                            {t.conditions.bookShort}
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
