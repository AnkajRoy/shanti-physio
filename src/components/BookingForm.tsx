import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  Home,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { ALL_CONDITIONS_FLAT, ALL_EQUIPMENT_FLAT, CLINIC } from '../data/clinic';
import {
  formatReadableDate,
  getAvailableTimeWindows,
  getTodayIsoDate,
  submitBookingV1,
  validateBooking,
  type BookingRequest,
  type BookingSubmissionResult,
  type ConsultationLanguage,
  type VisitType,
} from '../services/booking';

interface BookingFormProps {
  initialCondition?: string;
  initialVisitType?: VisitType;
  compact?: boolean;
}

export function BookingForm({
  initialCondition = '',
  initialVisitType = 'in-clinic',
  compact = false,
}: BookingFormProps) {
  const uid = useId();
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [visitType, setVisitType] = useState<VisitType>(initialVisitType);
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<ConsultationLanguage>('English');
  const [conditionOrTreatment, setConditionOrTreatment] = useState(
    initialCondition || ALL_CONDITIONS_FLAT[0],
  );
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate());
  const availableWindows = useMemo(() => getAvailableTimeWindows(visitType), [visitType]);
  const [timeWindow, setTimeWindow] = useState(
    () => getAvailableTimeWindows(initialVisitType)[0]?.label ?? '',
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof BookingRequest, string>>>({});
  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(null);

  function handleVisitTypeChange(nextType: VisitType) {
    setVisitType(nextType);
    const windows = getAvailableTimeWindows(nextType);
    if (!windows.some((w) => w.label === timeWindow)) {
      setTimeWindow(windows[0]?.label ?? '');
    }
    setSubmission(null);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const request: BookingRequest = {
      patientName,
      mobileNumber,
      visitType,
      preferredLanguage,
      conditionOrTreatment,
      preferredDate,
      timeWindow,
      notes,
    };

    const result = validateBooking(request);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmission(null);
      return;
    }

    setErrors({});
    const submitted = submitBookingV1(request);
    setSubmission(submitted);
    requestAnimationFrame(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function handleReset() {
    setSubmission(null);
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Visit Type Toggle */}
      <fieldset>
        <legend className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          Visit Type
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleVisitTypeChange('in-clinic')}
            aria-pressed={visitType === 'in-clinic'}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
              visitType === 'in-clinic'
                ? 'border-accent bg-accent-soft/75 text-ink shadow-xs'
                : 'border-hairline bg-canvas text-body hover:border-hairline-strong'
            }`}
          >
            <Building2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">In-Clinic Visit</p>
              <p className="font-mono-data text-[11px] text-muted">{CLINIC.hours.clinic}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleVisitTypeChange('home-visit')}
            aria-pressed={visitType === 'home-visit'}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
              visitType === 'home-visit'
                ? 'border-accent bg-accent-soft/75 text-ink shadow-xs'
                : 'border-hairline bg-canvas text-body hover:border-hairline-strong'
            }`}
          >
            <Home className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Home Visit (Raniganj)</p>
              <p className="font-mono-data text-[11px] text-muted">{CLINIC.hours.homeVisits}</p>
            </div>
          </button>
        </div>
      </fieldset>

      {/* Name & Mobile */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-medium text-ink">
            Patient Name <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={patientName}
            onChange={(e) => {
              setPatientName(e.target.value);
              if (errors.patientName) setErrors((prev) => ({ ...prev, patientName: undefined }));
              setSubmission(null);
            }}
            aria-invalid={Boolean(errors.patientName)}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.patientName && (
            <p className="mt-1 text-xs font-medium text-[#A33A2E]" role="alert">
              {errors.patientName}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-mobile`} className="mb-1.5 block text-sm font-medium text-ink">
            Mobile Number <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-mobile`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              if (errors.mobileNumber) setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              setSubmission(null);
            }}
            aria-invalid={Boolean(errors.mobileNumber)}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 font-mono-data text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs font-medium text-[#A33A2E]" role="alert">
              {errors.mobileNumber}
            </p>
          )}
        </div>
      </div>

      {/* Preferred Language & Condition */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-language`} className="mb-1.5 block text-sm font-medium text-ink">
            Preferred Language
          </label>
          <select
            id={`${uid}-language`}
            value={preferredLanguage}
            onChange={(e) => {
              setPreferredLanguage(e.target.value as ConsultationLanguage);
              setSubmission(null);
            }}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          >
            {CLINIC.practitioner.languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-condition`} className="mb-1.5 block text-sm font-medium text-ink">
            Condition / Treatment <span className="text-accent">*</span>
          </label>
          <select
            id={`${uid}-condition`}
            value={conditionOrTreatment}
            onChange={(e) => {
              setConditionOrTreatment(e.target.value);
              if (errors.conditionOrTreatment) {
                setErrors((prev) => ({ ...prev, conditionOrTreatment: undefined }));
              }
              setSubmission(null);
            }}
            aria-invalid={Boolean(errors.conditionOrTreatment)}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          >
            <optgroup label="Conditions & Programs">
              {ALL_CONDITIONS_FLAT.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
            <optgroup label="Modalities & Equipment">
              {ALL_EQUIPMENT_FLAT.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
            <option value="General Physiotherapy Consultation">
              General Physiotherapy Consultation
            </option>
          </select>
          {errors.conditionOrTreatment && (
            <p className="mt-1 text-xs font-medium text-[#A33A2E]" role="alert">
              {errors.conditionOrTreatment}
            </p>
          )}
        </div>
      </div>

      {/* Date & Time Window */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium text-ink">
            Preferred Date <span className="text-accent">*</span>
          </label>
          <input
            id={`${uid}-date`}
            type="date"
            min={getTodayIsoDate()}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              if (errors.preferredDate) {
                setErrors((prev) => ({ ...prev, preferredDate: undefined }));
              }
              setSubmission(null);
            }}
            aria-invalid={Boolean(errors.preferredDate)}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 font-mono-data text-base text-ink transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-[#A33A2E]" role="alert">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-window`} className="mb-1.5 block text-sm font-medium text-ink">
            Preferred Time Window <span className="text-accent">*</span>
          </label>
          <select
            id={`${uid}-window`}
            value={timeWindow}
            onChange={(e) => {
              setTimeWindow(e.target.value);
              if (errors.timeWindow) setErrors((prev) => ({ ...prev, timeWindow: undefined }));
              setSubmission(null);
            }}
            aria-invalid={Boolean(errors.timeWindow)}
            className="min-h-[44px] w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink transition-colors focus:border-accent focus:bg-surface sm:text-sm"
          >
            {availableWindows.map((w) => (
              <option key={w.id} value={w.label}>
                {w.label}
              </option>
            ))}
          </select>
          {errors.timeWindow && (
            <p className="mt-1 text-xs font-medium text-[#A33A2E]" role="alert">
              {errors.timeWindow}
            </p>
          )}
        </div>
      </div>

      {/* Optional Notes */}
      <div className="min-w-0">
        <label htmlFor={`${uid}-notes`} className="mb-1.5 block text-sm font-medium text-ink">
          Brief Note <span className="text-xs font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={2}
          placeholder={
            visitType === 'home-visit'
              ? 'Locality in Raniganj or mobility details for home visit'
              : 'Pain duration, recent surgery date, or referral notes'
          }
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setSubmission(null);
          }}
          className="w-full resize-none rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:bg-surface sm:text-sm"
        />
      </div>

      {/* Instant Summary & Action */}
      {!submission ? (
        <div className="rounded-2xl border border-hairline bg-tint/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span className="font-mono-data uppercase tracking-[0.06em]">
              Request Summary
            </span>
            <span className="font-mono-data text-ink">
              Starting fee: {CLINIC.fees.startingAmount} / 45 min
            </span>
          </div>
          <p className="mt-1.5 text-sm text-ink">
            <span className="font-semibold">
              {visitType === 'in-clinic' ? 'In-Clinic' : 'Home Visit'}
            </span>{' '}
            · {conditionOrTreatment} ·{' '}
            <span className="font-mono-data">{formatReadableDate(preferredDate)}</span>
          </p>
          <button
            type="submit"
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Prepare WhatsApp Booking Request
          </button>
          <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted">
            Sends via WhatsApp to{' '}
            <span className="font-mono-data text-body">{CLINIC.contacts.primaryPhone}</span>. No
            online payment is collected on this page.
          </p>
        </div>
      ) : (
        <div
          ref={confirmationRef}
          className="rounded-2xl border border-accent/35 bg-accent-soft/80 p-5"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-medium text-ink">
                Appointment request ready
              </p>
              <p className="mt-1 text-sm text-body">
                Tap below to open WhatsApp with your pre-formatted details addressed to{' '}
                <span className="font-mono-data font-medium text-ink">
                  {CLINIC.contacts.primaryPhone}
                </span>
                .
              </p>
            </div>
          </div>

          <pre className="mt-4 max-h-44 overflow-auto whitespace-pre-wrap rounded-xl border border-hairline bg-surface p-3.5 font-mono-data text-[11px] leading-relaxed text-body">
            {submission.formattedMessage}
          </pre>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={submission.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Booking on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-canvas"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
