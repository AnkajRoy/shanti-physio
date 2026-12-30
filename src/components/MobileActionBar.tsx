import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC, MAPS_DIRECTIONS_URL } from '../data/clinic';

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick mobile actions"
      className="pb-safe-mobile fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/96 px-3 pt-2 shadow-[0_-8px_24px_-12px_rgba(14,41,45,0.18)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC.contacts.primaryTel}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink transition-colors active:bg-accent-soft"
        >
          <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          Call
        </a>
        <a
          href={CLINIC.contacts.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-accent py-2 text-xs font-semibold text-white transition-colors active:bg-accent-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-tint py-2 text-xs font-semibold text-ink transition-colors active:bg-accent-soft"
        >
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          Directions
        </a>
      </div>
    </nav>
  );
}
