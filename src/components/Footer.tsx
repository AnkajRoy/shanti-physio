import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CLINIC, MAPS_DIRECTIONS_URL } from '../data/clinic';
import { BrandMark } from './BrandMark';
import type { PolicyKey } from './PolicyModal';

interface FooterProps {
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="footer-bottom-clearance border-t border-hairline bg-ink text-[#D8E5E3]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Clinic Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-display text-xl font-medium text-white">{CLINIC.name}</p>
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#9ED8D1]">
                  {CLINIC.category}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#BFD1CE]">
              Led by {CLINIC.practitioner.name}, {CLINIC.practitioner.qualification}, practicing
              since {CLINIC.practitioner.practicingSince}. Serving Raniganj with in-clinic care and
              home visits.
            </p>
            <p className="mt-3 font-mono-data text-xs text-[#9ED8D1]">
              Languages: {CLINIC.practitioner.languages.join(' · ')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#9ED8D1]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#conditions" className="transition-colors hover:text-white">
                  Conditions Treated
                </a>
              </li>
              <li>
                <a href="#equipment" className="transition-colors hover:text-white">
                  Treatments &amp; Equipment
                </a>
              </li>
              <li>
                <a href="#practitioner" className="transition-colors hover:text-white">
                  Meet Ranjeet Kumar
                </a>
              </li>
              <li>
                <a href="#hours-visit" className="transition-colors hover:text-white">
                  Ratings &amp; Best Times
                </a>
              </li>
              <li>
                <a href="#fees" className="transition-colors hover:text-white">
                  Fees &amp; Accessibility
                </a>
              </li>
              <li>
                <a href="#book" className="transition-colors hover:text-white">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#9ED8D1]">
              Contact &amp; Directions
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <p className="leading-relaxed text-[#BFD1CE]">{CLINIC.address.full}</p>
              <a
                href={CLINIC.contacts.primaryTel}
                className="flex items-center gap-2 font-mono-data text-white transition-colors hover:text-[#9ED8D1]"
              >
                <Phone className="h-3.5 w-3.5 text-[#6CC4BA]" aria-hidden="true" />
                {CLINIC.contacts.primaryPhone}
              </a>
              <a
                href={CLINIC.contacts.emailHref}
                className="flex items-center gap-2 break-all font-mono-data text-[#D8E5E3] transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#6CC4BA]" aria-hidden="true" />
                {CLINIC.contacts.email}
              </a>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-[#9ED8D1] transition-colors hover:text-white"
              >
                Google Maps Directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Compliance Row */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-xs leading-relaxed text-[#A8BFBC]">{CLINIC.legal.disclaimer}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-data text-xs text-[#9AB3B0]">
              © 2026 {CLINIC.legal.copyrightHolder}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#BFD1CE]">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('cancellation')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Appointment &amp; Cancellation Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
