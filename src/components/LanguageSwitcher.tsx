import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { LANGUAGE_OPTIONS } from '../i18n/types';

interface LanguageSwitcherProps {
  variant?: 'inline' | 'dropdown';
}

export function LanguageSwitcher({ variant = 'inline' }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeOption = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open || variant !== 'dropdown') return;

    function handlePointerDown(event: PointerEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  if (variant === 'dropdown') {
    return (
      <div ref={wrapperRef} className="relative shrink-0">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={`${t.header.languageSwitcherLabel}: ${activeOption.nativeLabel}`}
          className={`relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-surface text-ink transition-colors hover:bg-tint ${
            open ? 'border-accent text-accent' : 'border-hairline'
          }`}
        >
          <Globe className="h-[18px] w-[18px]" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 rounded-full border border-surface bg-accent px-1 font-mono-data text-[8px] leading-[13px] font-semibold text-white"
          >
            {activeOption.shortLabel}
          </span>
        </button>

        {open && (
          <div
            role="menu"
            aria-label={t.header.languageSwitcherLabel}
            className="absolute top-[calc(100%+10px)] right-0 z-50 w-44 rounded-2xl border border-hairline bg-surface p-1.5 shadow-[0_18px_40px_-14px_rgba(14,41,45,0.22)]"
          >
            {/* Subtle tooltip pointer */}
            <span
              aria-hidden="true"
              className="absolute -top-[6px] right-3.5 h-3 w-3 rotate-45 border-t border-l border-hairline bg-surface"
            />
            <div className="relative flex flex-col gap-0.5">
              {LANGUAGE_OPTIONS.map((option) => {
                const active = lang === option.code;
                return (
                  <button
                    key={option.code}
                    role="menuitemradio"
                    type="button"
                    aria-checked={active}
                    onClick={() => {
                      setLang(option.code);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'bg-accent-soft text-accent-dark'
                        : 'text-ink hover:bg-canvas'
                    }`}
                  >
                    <span>{option.nativeLabel}</span>
                    {active && <Check className="h-4 w-4 text-accent" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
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
            className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold leading-none transition-colors ${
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
