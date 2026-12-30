import { Calendar, Globe, GraduationCap, MessageCircle, Phone } from 'lucide-react';
import { CLINIC } from '../data/clinic';

interface PractitionerSectionProps {
  onOpenBooking: (preset?: { visitType?: 'in-clinic' | 'home-visit' }) => void;
}

export function PractitionerSection({ onOpenBooking }: PractitionerSectionProps) {
  const { practitioner, contacts } = CLINIC;

  const directWhatsAppUrl = `${contacts.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello ${practitioner.name} (${CLINIC.name}), I would like to enquire about a physiotherapy consultation.`,
  )}`;

  return (
    <section id="practitioner" className="scroll-mt-20 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="editorial-panel overflow-hidden rounded-3xl">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Editorial Monogram / Photo Slot */}
            <div className="relative flex flex-col items-center justify-center bg-ink px-8 py-12 text-center text-white lg:col-span-5 lg:py-16">
              {practitioner.photoPath ? (
                <img
                  src={practitioner.photoPath}
                  alt={`${practitioner.name}, ${practitioner.qualification}`}
                  className="h-64 w-64 rounded-2xl object-cover shadow-lg sm:h-72 sm:w-72"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <div
                    className="flex h-44 w-44 items-center justify-center rounded-full border border-white/20 bg-white/6 shadow-inner sm:h-52 sm:w-52"
                    aria-label={`${practitioner.name} editorial monogram`}
                  >
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#6CC4BA]/35 bg-[#0E292D] sm:h-42 sm:w-42">
                      <span className="font-display text-5xl font-medium tracking-[0.04em] text-[#F7FAF9] sm:text-6xl">
                        {practitioner.initials}
                      </span>
                    </div>
                  </div>
                  <p className="mt-6 font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#9ED8D1]">
                    Lead Practitioner
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-white">
                    {practitioner.name}
                  </p>
                  <p className="mt-1 font-mono-data text-xs text-white/75">
                    {practitioner.qualification}
                  </p>
                </div>
              )}
              <div className="mt-8 w-full max-w-xs border-t border-white/15 pt-5">
                <p className="font-mono-data text-xs text-white/80">
                  Practicing since {practitioner.practicingSince} · {practitioner.yearsExperience}{' '}
                  years of clinical experience
                </p>
              </div>
            </div>

            {/* Credentials & Direct Actions */}
            <div className="flex flex-col justify-center bg-surface p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
                Meet the Practitioner
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
                {practitioner.name}
              </h2>
              <p className="mt-1.5 inline-flex items-center gap-2 font-mono-data text-sm font-medium text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {practitioner.qualification}
              </p>

              <p className="mt-5 text-base leading-relaxed text-body">{practitioner.summary}</p>

              <div className="mt-6 grid gap-4 border-y border-hairline py-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    Experience
                  </p>
                  <p className="mt-1 font-mono-data text-base font-medium text-ink">
                    Since {practitioner.practicingSince} ({practitioner.yearsExperience} years)
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Languages Spoken
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {practitioner.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-hairline bg-tint px-3 py-0.5 text-xs font-semibold text-ink"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => onOpenBooking({ visitType: 'in-clinic' })}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Consultation
                </button>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  WhatsApp Consultation
                </a>
                <a
                  href={contacts.primaryTel}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-canvas px-5 py-3 font-mono-data text-sm font-medium text-ink transition-colors hover:border-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {contacts.primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
