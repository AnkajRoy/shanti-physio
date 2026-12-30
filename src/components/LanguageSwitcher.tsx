import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { LANGUAGE_OPTIONS } from '../i18n/types';

interface LanguageSwitcherProps {
  variant?: 'compact' | 'full';
}

export function LanguageSwitcher({ variant = 'compact' }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();

  if (variant === 'full') {
    return (
      <div
        role="group"
        aria-label={t.header.languageSwitcherLabel}
        className="flex flex-col gap-2"
      >
        <p className="flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted">
          <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {t.header.languageSwitcherLabel}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {LANGUAGE_OPTIONS.map((option) => {
            const active = lang === option.code;
            return (
              <button
                key={option.code}
                type="button"
                aria-pressed={active}
                onClick={() => setLang(option.code)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-center text-sm font-semibold transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white shadow-xs'
                    : 'border-hairline bg-surface text-ink hover:border-accent hover:text-accent'
                }`}
              >
                {option.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.header.languageSwitcherLabel}
      className="inline-flex shrink-0 items-center rounded-full border border-hairline bg-surface p-0.5"
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={active}
            title={option.nativeLabel}
            onClick={() => setLang(option.code)}
            className={`cursor-pointer rounded-full px-2 py-1 text-[11px] font-semibold leading-none transition-colors sm:px-2.5 sm:text-xs ${
              active ? 'bg-accent text-white' : 'text-body hover:text-accent'
            }`}
          >
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
