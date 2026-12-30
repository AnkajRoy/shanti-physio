import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronRight, Menu, Phone, X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { useScrollLock } from '../hooks/useScrollLock';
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    mediaQuery.addEventListener('change', handleResize);
    return () => mediaQuery.removeEventListener('change', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function handleNavClick(href: string) {
    setMobileOpen(false);
    // Defer scrolling until after body scroll-lock cleanup restores normal layout
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function handleBookFromDrawer() {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      onOpenBooking();
    });
  }

  const mobileDrawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-[70] flex flex-col bg-ink/45 lg:hidden"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <div
              className="flex max-h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain border-b border-hairline bg-surface shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Drawer top bar matching header cleanly */}
              <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => handleNavClick('#top')}
                  className="flex min-w-0 cursor-pointer items-center gap-3 text-left"
                  aria-label={`${CLINIC.name} home`}
                >
                  <BrandMark className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[17px] leading-tight font-medium tracking-[-0.01em] text-ink sm:text-lg">
                      {CLINIC.name}
                    </p>
                    <p className="truncate font-mono-data text-[11px] uppercase tracking-[0.08em] text-muted">
                      Raniganj · Est. {CLINIC.practitioner.practicingSince}
                    </p>
                  </div>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-tint"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav aria-label="Mobile navigation" className="px-5 pt-2">
                <ul className="divide-y divide-hairline/75">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => {
                          event.preventDefault();
                          handleNavClick(link.href);
                        }}
                        className="flex items-center justify-between py-3.5 text-base font-medium text-ink transition-colors hover:text-accent active:text-accent"
                      >
                        <span>{link.label}</span>
                        <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Drawer Actions */}
              <div className="pb-safe-mobile mt-3 flex flex-col gap-3 border-t border-hairline bg-canvas/60 px-5 pt-5">
                <button
                  type="button"
                  onClick={handleBookFromDrawer}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </button>
                <a
                  href={CLINIC.contacts.primaryTel}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-5 py-3 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  Call {CLINIC.contacts.primaryPhone}
                </a>
                <p className="pt-1 pb-2 text-center font-mono-data text-xs text-muted">
                  Consultation languages: {CLINIC.practitioner.languages.join(' · ')}
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled
            ? 'border-hairline bg-surface shadow-xs'
            : 'border-hairline/75 bg-canvas'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('#top');
            }}
            className="group flex min-w-0 items-center gap-3"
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
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:bg-tint"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileDrawer}
    </>
  );
}
