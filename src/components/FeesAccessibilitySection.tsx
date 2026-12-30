import { Check, CreditCard, Home, IndianRupee, Smartphone, Wallet, X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { useLanguage } from '../i18n/useLanguage';

const PAYMENT_ICONS = [Smartphone, CreditCard, Wallet];

export function FeesAccessibilitySection() {
  const { t } = useLanguage();
  const { fees, accessibility, hours } = CLINIC;

  return (
    <section id="fees" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
            {t.fees.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
            {t.fees.heading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Pricing & Payments Card */}
          <div className="editorial-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono-data text-xs font-medium text-accent-dark">
                <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                {t.fees.badge}
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                <p className="font-mono-data text-5xl font-medium tracking-[-0.03em] text-ink">
                  {fees.startingAmount}
                </p>
                <p className="font-mono-data text-sm text-muted">{t.fees.startingFeeLabel}</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-body">{t.fees.feeNote}</p>

              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                <Home className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-sm leading-snug text-body">
                  <strong className="font-semibold text-ink">{t.fees.homeVisitBold}</strong>{' '}
                  <span className="whitespace-nowrap font-mono-data text-ink">
                    {hours.homeVisits}
                  </span>
                  . {t.fees.homeVisitAfterTime}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-hairline pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                {t.fees.paymentsHeading}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {t.fees.paymentDetails.map((method, idx) => {
                  const Icon = PAYMENT_ICONS[idx] ?? Wallet;
                  return (
                    <div
                      key={method.name}
                      className="rounded-xl border border-hairline bg-canvas p-3.5"
                    >
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <p className="mt-2 text-xs font-semibold text-ink">{method.name}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted">{method.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Honest Accessibility Matrix */}
          <div className="editorial-surface rounded-3xl p-7 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-ink">
              {t.fees.accessibilityHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.fees.accessibilitySubtitle}
            </p>

            <ul className="mt-6 divide-y divide-hairline">
              {accessibility.map((item, idx) => {
                const localized = t.fees.accessibilityItems[idx] ?? item;
                return (
                  <li
                    key={item.label}
                    className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{localized.label}</p>
                      <p className="mt-0.5 text-xs text-muted">{localized.detail}</p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-mono-data text-xs font-medium ${
                        item.available
                          ? 'border border-accent/25 bg-accent-soft text-accent-dark'
                          : 'border border-hairline bg-canvas text-muted'
                      }`}
                    >
                      {item.available ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.fees.yes}
                        </>
                      ) : (
                        <>
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.fees.no}
                        </>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
