import { CLINIC } from '../data/clinic';

export type VisitType = 'in-clinic' | 'home-visit';
export type ConsultationLanguage = (typeof CLINIC.practitioner.languages)[number];

export interface BookingRequest {
  patientName: string;
  mobileNumber: string;
  visitType: VisitType;
  preferredLanguage: ConsultationLanguage;
  conditionOrTreatment: string;
  preferredDate: string;
  timeWindow: string;
  notes?: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingRequest, string>>;
}

export interface BookingSubmissionResult {
  channel: 'whatsapp' | 'razorpay-v2';
  whatsappUrl: string;
  formattedMessage: string;
}

export interface TimeWindowOption {
  id: string;
  label: string;
  visitTypes: VisitType[];
  hint: string;
}

export const TIME_WINDOWS: TimeWindowOption[] = [
  {
    id: 'early-morning',
    label: '06:30 AM – 08:30 AM',
    visitTypes: ['home-visit'],
    hint: 'Early home-visit slot',
  },
  {
    id: 'morning-clinic',
    label: '08:30 AM – 11:00 AM',
    visitTypes: ['in-clinic', 'home-visit'],
    hint: 'Generally quieter (except Wed)',
  },
  {
    id: 'senior-midday',
    label: '11:00 AM – 05:00 PM (Dedicated Senior Hours)',
    visitTypes: ['in-clinic', 'home-visit'],
    hint: 'Priority window for seniors; Wed & Thu–Sat afternoons may be busier',
  },
  {
    id: 'late-afternoon',
    label: '05:00 PM – 06:30 PM',
    visitTypes: ['in-clinic', 'home-visit'],
    hint: 'Quieter evening clinic window',
  },
  {
    id: 'evening-home',
    label: '06:30 PM – 09:30 PM',
    visitTypes: ['home-visit'],
    hint: 'Evening home-visit slot across Raniganj',
  },
];

export function getAvailableTimeWindows(visitType: VisitType): TimeWindowOption[] {
  return TIME_WINDOWS.filter((window) => window.visitTypes.includes(visitType));
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().split('T')[0];
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateBooking(request: BookingRequest): BookingValidationResult {
  const errors: Partial<Record<keyof BookingRequest, string>> = {};

  if (!request.patientName.trim() || request.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.';
  }

  const digits = request.mobileNumber.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!request.conditionOrTreatment.trim()) {
    errors.conditionOrTreatment = 'Please choose a condition, program, or treatment.';
  }

  if (!request.preferredDate) {
    errors.preferredDate = 'Please select a preferred date.';
  } else if (request.preferredDate < getTodayIsoDate()) {
    errors.preferredDate = 'Please choose today or an upcoming date.';
  }

  if (!request.timeWindow) {
    errors.timeWindow = 'Please select a preferred time window.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppMessage(request: BookingRequest): string {
  const visitLabel =
    request.visitType === 'in-clinic'
      ? 'In-Clinic Consultation (D.G. Complex, 30 NSB Road, Raniganj)'
      : 'Home Visit Physiotherapy (Raniganj)';

  const lines = [
    `Hello ${CLINIC.name},`,
    '',
    'I would like to request a physiotherapy appointment:',
    `• Patient Name: ${request.patientName.trim()}`,
    `• Mobile: ${request.mobileNumber.trim()}`,
    `• Visit Type: ${visitLabel}`,
    `• Preferred Language: ${request.preferredLanguage}`,
    `• Condition / Treatment: ${request.conditionOrTreatment}`,
    `• Preferred Date: ${formatReadableDate(request.preferredDate)}`,
    `• Time Window: ${request.timeWindow}`,
  ];

  if (request.notes && request.notes.trim()) {
    lines.push(`• Additional Notes: ${request.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and session details. Thank you.');
  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(request: BookingRequest): string {
  const message = formatWhatsAppMessage(request);
  return `${CLINIC.contacts.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * V1 No-Backend submission adapter.
 * Opens a pre-formatted WhatsApp request to +91 94345 78627.
 */
export function submitBookingV1(request: BookingRequest): BookingSubmissionResult {
  const formattedMessage = formatWhatsAppMessage(request);
  const whatsappUrl = `${CLINIC.contacts.whatsappBaseUrl}?text=${encodeURIComponent(formattedMessage)}`;
  return {
    channel: 'whatsapp',
    whatsappUrl,
    formattedMessage,
  };
}

/**
 * V2 Typed Integration Stub — Ready for Supabase + Razorpay Checkout.
 * No payment keys are included in this static V1 build.
 */
export interface V2BookingPaymentPayload {
  booking: BookingRequest;
  amountInPaise: number;
  currency: 'INR';
  receiptId: string;
}

export interface V2PaymentOrderResponse {
  orderId: string;
  amountInPaise: number;
  currency: 'INR';
  bookingId: string;
}

export async function createV2OnlineBookingOrder(
  _payload: V2BookingPaymentPayload,
): Promise<V2PaymentOrderResponse> {
  throw new Error(
    'V2 online payment backend (Supabase Edge Function + Razorpay Checkout) is not enabled in this V1 static release. Please use submitBookingV1() for WhatsApp booking.',
  );
}
