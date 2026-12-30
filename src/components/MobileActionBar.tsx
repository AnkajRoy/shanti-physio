import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC, MAPS_DIRECTIONS_URL } from '../data/clinic';
import { useLanguage } from '../i18n/useLanguage';

export function MobileActionBar() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t.mobileBar.ariaLabel}
      className="pb-safe-mobile fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface px-3 pt-2 shadow-[0_-8px_24px_-12px_rgba(14,41,45,0.18)] md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC.contacts.primaryTel}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink transition-colors active:bg-accent-soft"
        >
          <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          {t.mobileBar.call}
        </a>
        <a
          href={CLINIC.contacts.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-accent py-2 text-xs font-semibold text-white transition-colors active:bg-accent-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t.mobileBar.whatsapp}
        </a>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink transition-colors active:bg-accent-soft"
        >
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          {t.mobileBar.directions}
        </a>
      </div>
    </nav>
  );
}
