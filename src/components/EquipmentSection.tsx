import { useState } from 'react';
import { Activity, ArrowUpRight, Zap } from 'lucide-react';
import { CLINIC } from '../data/clinic';

interface EquipmentSectionProps {
  onSelectTreatment: (treatment: string) => void;
}

type EquipmentTab = 'electrotherapy' | 'exercise';

export function EquipmentSection({ onSelectTreatment }: EquipmentSectionProps) {
  const [activeTab, setActiveTab] = useState<EquipmentTab>('electrotherapy');

  const items =
    activeTab === 'electrotherapy'
      ? CLINIC.modalities.electrotherapy
      : CLINIC.modalities.exerciseAndManual;

  return (
    <section id="equipment" className="section-band-white scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              Treatments &amp; Clinic Equipment
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              Complete electrotherapy, exercise, and manual care on-site.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Every session is selected after direct clinical assessment. Modality descriptions are
              general clinical overviews rather than guarantees of outcome.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Treatment equipment categories"
            className="inline-flex w-full flex-col rounded-2xl border border-hairline bg-canvas p-1 sm:w-auto sm:flex-row sm:rounded-full"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'electrotherapy'}
              onClick={() => setActiveTab('electrotherapy')}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors sm:rounded-full ${
                activeTab === 'electrotherapy'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-body hover:text-ink'
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              Electrotherapy &amp; Modalities (10)
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'exercise'}
              onClick={() => setActiveTab('exercise')}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors sm:rounded-full ${
                activeTab === 'exercise'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-body hover:text-ink'
              }`}
            >
              <Activity className="h-4 w-4" aria-hidden="true" />
              Exercise &amp; Manual Therapy (10)
            </button>
          </div>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {items.map((item, idx) => (
            <article
              key={item.name}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-5 transition-colors hover:border-hairline-strong hover:bg-surface sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface font-mono-data text-xs font-medium text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[1.18rem]">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 pl-11 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 pl-11">
                <button
                  type="button"
                  onClick={() => onSelectTreatment(item.name)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-dark"
                >
                  Enquire about this treatment
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-hairline bg-tint/60 px-5 py-4 text-sm text-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            Standard electrotherapy sessions start at{' '}
            <span className="font-mono-data font-medium text-ink">
              {CLINIC.fees.startingAmount}
            </span>{' '}
            for <span className="font-mono-data font-medium text-ink">{CLINIC.fees.duration}</span>.
          </p>
          <span className="font-mono-data text-xs text-muted">
            All 20 modalities verified at clinic
          </span>
        </div>
      </div>
    </section>
  );
}
