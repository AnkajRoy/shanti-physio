import { useEffect, useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenBooking: (preset?: { condition?: string; visitType?: 'in-clinic' | 'home-visit' }) => void;
}

const NAV_LINKS = [
  { label: 'Conditions', href: '#conditions' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Practitioner', href: '#practitioner' },
  { label: 'Hours & Visit', href: '#hours-visit' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md border-b border-hairline shadow-xs'
          : 'bg-canvas/90 backdrop-blur-sm border-b border-hairline/70'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 group"
          aria-label={`${CLINIC.name} home`}
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="min-w-0">
            <p className="truncate font-display text-[17px] leading-tight font-medium tracking-[-0.01em] text-ink sm:text-lg">
              {CLINIC.name}
            </p>
            <p className="truncate font-mono-data text-[11px] uppercase tracking-[0.08em] text-muted">
              Raniganj · Est. {CLINIC.practitioner.practicingSince}
            </p>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-body transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={CLINIC.contacts.primaryTel}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-2 font-mono-data text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {CLINIC.contacts.primaryPhone}
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book Visit
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-dark sm:inline-flex"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Book Visit
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:bg-tint"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[65px] bottom-0 z-50 bg-ink/35 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full border-b border-hairline bg-surface px-5 py-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline/70">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </button>
              <a
                href={CLINIC.contacts.primaryTel}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-canvas px-5 py-3 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                Call {CLINIC.contacts.primaryPhone}
              </a>
              <p className="pt-1 text-center font-mono-data text-xs text-muted">
                Consultation languages: {CLINIC.practitioner.languages.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
