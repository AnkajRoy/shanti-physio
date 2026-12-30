export interface PhoneContact {
  label: string;
  display: string;
  tel: string;
  note: string;
  isPrimary?: boolean;
}

export interface ConditionCategory {
  id: 'orthopedic' | 'surgery' | 'neurological' | 'home-visits';
  label: string;
  shortLabel: string;
  description: string;
  items: string[];
}

export interface ModalityItem {
  name: string;
  code?: string;
  description: string;
}

export interface AccessibilityItem {
  label: string;
  available: boolean;
  detail: string;
}

export interface FeaturedQuote {
  id: string;
  author: string;
  source: 'Google' | 'Justdial';
  rating: number;
  text: string;
  date?: string;
}

export type GalleryCategory = 'clinic' | 'rehab' | 'electrotherapy';

export type GalleryItemId =
  | 'clinic-reception'
  | 'swiss-ball-ranjeet'
  | 'mid-thoracic-stretch'
  | 'wax-bath-therapy'
  | 'pelvic-traction'
  | 'guided-back-extension';

export interface GalleryItem {
  id: GalleryItemId;
  category: GalleryCategory;
  orientation: 'portrait' | 'wide';
  webpPath: string;
  jpgPath: string;
  width: number;
  height: number;
  relatedTreatment?: string;
}

export const CLINIC = {
  name: 'Shanti Physiotherapy Centre',
  category: 'Physiotherapy and Rehabilitation Clinic',
  shortTagline: 'Evidence-informed physiotherapy & rehabilitation in Raniganj since 2006.',
  practitioner: {
    name: 'Ranjeet Kumar',
    initials: 'RK',
    qualification: 'DPT (Dhakuria, Kolkata)',
    practicingSince: 2006,
    yearsExperience: 20,
    languages: ['Hindi', 'English', 'Bengali'] as const,
    imagePath: '/images/ranjeet-kumar.webp',
    imageFallbackPath: '/images/ranjeet-kumar.jpg',
    summary:
      'Leading Shanti Physiotherapy Centre since 2006, Ranjeet Kumar provides focused one-on-one rehabilitation care for orthopedic pain, post-surgical recovery, neurological mobility, and senior fitness in Raniganj.',
  },
  address: {
    line1: 'Ground Floor, D.G. Complex, 30 NSB Road',
    landmark: 'By-lane near Ghosh Pharmacy, Opposite Marwari Hospital',
    area: 'Kumar Bazar area',
    city: 'Raniganj',
    district: 'Paschim Bardhaman',
    state: 'West Bengal',
    postalCode: '713347',
    country: 'India',
    full: 'Ground Floor, D.G. Complex, 30 NSB Road (By-lane near Ghosh Pharmacy, Opposite Marwari Hospital), Kumar Bazar area, Raniganj, Paschim Bardhaman, West Bengal 713347, India',
  },
  contacts: {
    primaryPhone: '+91 94345 78627',
    primaryTel: 'tel:+919434578627',
    whatsappNumber: '919434578627',
    whatsappBaseUrl: 'https://wa.me/919434578627',
    email: 'ranjeetphysio1@gmail.com',
    emailHref: 'mailto:ranjeetphysio1@gmail.com',
    phones: [
      {
        label: 'Primary Phone & WhatsApp',
        display: '+91 94345 78627',
        tel: 'tel:+919434578627',
        note: 'Direct appointments & WhatsApp booking',
        isPrimary: true,
      },
      {
        label: 'Alternate Phone (Facebook)',
        display: '+91 79086 80259',
        tel: 'tel:+917908680259',
        note: 'Secondary clinic contact number',
      },
      {
        label: 'Justdial Helpline',
        display: '+91 70432 31411',
        tel: 'tel:+917043231411',
        note: 'Listed helpline for directory callers',
      },
    ] satisfies PhoneContact[],
  },
  onlinePresence: [
    {
      label: 'Official Grexa Site',
      platform: 'Grexa',
      status: 'Verified listing',
    },
    {
      label: 'Shanti Physiotherapy Centre Facebook Page',
      platform: 'Facebook',
      status: 'Verified listing',
    },
    {
      label: 'Shanti Physiotherapy Centre Justdial Listing',
      platform: 'Justdial',
      status: 'Verified listing',
    },
  ],
  hours: {
    clinic: '08:30 AM – 06:30 PM',
    clinicDays: 'Monday to Sunday',
    seniorHours: '11:00 AM – 05:00 PM',
    homeVisits: '06:30 AM – 09:30 PM',
    homeVisitsArea: 'Across Raniganj',
    directoryNote:
      'Some third-party directories list 09:00 AM – 04:00 PM or 10:00 AM – 10:00 PM; calling ahead to confirm an appointment is recommended.',
  },
  fees: {
    startingAmount: '₹250',
    startingAmountNumber: 250,
    duration: '45 minutes',
    note: 'Starting rate applies to standard electrotherapy sessions; home-visit charges may vary by distance.',
    paymentMethods: [
      {
        name: 'Google Pay',
        detail: 'Fast contactless UPI confirmation',
      },
      {
        name: 'NFC Mobile Payments',
        detail: 'Tap-to-pay supported at the clinic',
      },
      {
        name: 'Cash & Standard UPI',
        detail: 'All major UPI apps and cash accepted',
      },
    ],
  },
  ratings: {
    average: 5.0,
    averageDisplay: '5.0 / 5.0',
    googleReviews: 142,
    justdialRatings: 238,
    totalCount: 380,
    /**
     * Intentionally empty — append only real, verified patient quotes later.
     * No UI change is required when verified quotes are added here.
     */
    featuredQuotes: [] as FeaturedQuote[],
  },
  crowdInsights: {
    peakTimes: 'Wednesday mornings/afternoons and Thursday to Saturday afternoons',
    quieterTimes: 'Mornings (except Wednesday) and evenings',
    seniorWindow: '11:00 AM – 05:00 PM',
    weeklySchedule: [
      {
        day: 'Mon',
        morning: 'quieter',
        midday: 'senior',
        evening: 'quieter',
      },
      {
        day: 'Tue',
        morning: 'quieter',
        midday: 'senior',
        evening: 'quieter',
      },
      {
        day: 'Wed',
        morning: 'peak',
        midday: 'peak',
        evening: 'quieter',
      },
      {
        day: 'Thu',
        morning: 'quieter',
        midday: 'peak',
        evening: 'quieter',
      },
      {
        day: 'Fri',
        morning: 'quieter',
        midday: 'peak',
        evening: 'quieter',
      },
      {
        day: 'Sat',
        morning: 'quieter',
        midday: 'peak',
        evening: 'quieter',
      },
      {
        day: 'Sun',
        morning: 'quieter',
        midday: 'senior',
        evening: 'quieter',
      },
    ] as const,
  },
  accessibility: [
    {
      label: 'Wheelchair-accessible entrance',
      available: true,
      detail: 'Ground-floor access at D.G. Complex',
    },
    {
      label: 'Wheelchair-accessible seating',
      available: true,
      detail: 'Accessible waiting and seating area',
    },
    {
      label: 'Wheelchair-accessible parking',
      available: false,
      detail: 'No dedicated accessible parking bay on-site',
    },
    {
      label: 'Wheelchair-accessible restroom',
      available: false,
      detail: 'Not available on-site',
    },
    {
      label: 'Public restroom on-site',
      available: false,
      detail: 'No public restroom facility on-site',
    },
  ] satisfies AccessibilityItem[],
  conditionCategories: [
    {
      id: 'orthopedic',
      label: 'Orthopedic & Spine',
      shortLabel: 'Orthopedic & Spine',
      description:
        'Targeted assessment, pain relief modalities, and progressive strengthening for spine, joint, and muscle concerns.',
      items: [
        'Cervical Spondylosis',
        'Lumbar Spondylosis',
        'Prolapsed Intervertebral Disc (PIVD / Slip Disc)',
        'Lower Back Pain (Lumbago)',
        'Neck Pain',
        'Shoulder Rehabilitation',
        'Knee Osteoarthritis',
        'General Joint and Muscle Pain',
        'Sports Injury Rehabilitation',
      ],
    },
    {
      id: 'surgery',
      label: 'Pre- & Post-Surgery Rehab',
      shortLabel: 'Pre & Post-Surgery',
      description:
        'Structured rehabilitation programs designed to support safe recovery before and after orthopedic procedures or fractures.',
      items: [
        'Range-of-Motion Recovery',
        'Post-Fracture Rehabilitation',
        'Joint Replacement Rehabilitation',
        'Pain and Swelling Control',
        'Muscle Strengthening',
        'Breathing Exercises',
        'Gait and Walking Training',
      ],
    },
    {
      id: 'neurological',
      label: 'Neurological & Geriatric',
      shortLabel: 'Neuro & Geriatric',
      description:
        'Patient, paced rehabilitation supporting mobility, stability, coordination, and everyday independence for adults and seniors.',
      items: [
        'Paralysis Recovery',
        'Stroke Rehabilitation',
        'Balance Training',
        'Fall-Risk Reduction',
        'Senior Mobility and Geriatric Fitness Programs',
      ],
    },
    {
      id: 'home-visits',
      label: 'Home Visits',
      shortLabel: 'Home Visits',
      description:
        'For patients who cannot travel to the clinic easily, home-visit physiotherapy is available across Raniganj.',
      items: ['Available across Raniganj (06:30 AM – 09:30 PM)'],
    },
  ] satisfies ConditionCategory[],
  modalities: {
    electrotherapy: [
      {
        name: 'Ultrasound Therapy (UST)',
        code: 'UST',
        description:
          'Deep acoustic wave therapy commonly used to support soft-tissue recovery and localized joint discomfort.',
      },
      {
        name: 'Short-Wave Diathermy (SWD)',
        code: 'SWD',
        description:
          'Therapeutic deep heating modality aimed at easing deep muscular stiffness and improving local circulation.',
      },
      {
        name: 'Interferential Therapy (IFT)',
        code: 'IFT',
        description:
          'Medium-frequency electrical current used to help manage acute or chronic musculoskeletal pain and spasm.',
      },
      {
        name: 'Transcutaneous Electrical Nerve Stimulation (TENS)',
        code: 'TENS',
        description:
          'Gentle surface electrical stimulation commonly applied for non-invasive pain modulation.',
      },
      {
        name: 'Galvanic Muscle Stimulation',
        description:
          'Direct-current stimulation used in clinical protocols to activate specific denervated or weak muscles.',
      },
      {
        name: 'Faradic Muscle Stimulation',
        description:
          'Interrupted current stimulation intended to assist muscle re-education and contraction control.',
      },
      {
        name: 'Computerized Pelvic Traction',
        description:
          'Controlled mechanical traction for the lower spine, often included in lumbar and disc-related care plans.',
      },
      {
        name: 'Computerized Cervical Traction',
        description:
          'Calibrated traction for the neck region used to help relieve mechanical tension and cervical compression.',
      },
      {
        name: 'Wax Bath Therapy',
        description:
          'Warm paraffin heat application well suited for stiffness in small joints such as hands, wrists, and feet.',
      },
      {
        name: 'Infrared Heat Therapy',
        description:
          'Superficial radiant heat therapy used to relax tight muscles prior to manual work or guided exercise.',
      },
    ] satisfies ModalityItem[],
    exerciseAndManual: [
      {
        name: 'Shoulder Wheel',
        description:
          'Progressive rotational apparatus used to help restore shoulder range of motion and joint mobility.',
      },
      {
        name: 'Shoulder T-Pulley',
        description:
          'Overhead pulley system supporting gentle assisted stretching and post-injury shoulder flexibility.',
      },
      {
        name: 'Quadriceps Chair',
        description:
          'Targeted resistance seating for progressive knee-extensor strengthening and lower-limb rehabilitation.',
      },
      {
        name: 'Ankle Exerciser',
        description:
          'Guided mobility and resistance tool for ankle flexibility, stability, and post-injury recovery.',
      },
      {
        name: 'Finger Exerciser',
        description:
          'Fine-motor resistance trainer supporting hand grip, finger mobility, and post-fracture rehabilitation.',
      },
      {
        name: 'TheraBand Resistance Gear',
        description:
          'Graded elastic resistance bands for controlled strength building across upper and lower extremities.',
      },
      {
        name: 'Dry Needling',
        description:
          'Targeted clinical technique directed at myofascial trigger points to help release persistent muscular tension.',
      },
      {
        name: 'Therapeutic Tape Stripping',
        description:
          'Supportive taping techniques designed to assist joint awareness, movement comfort, and swelling management.',
      },
      {
        name: 'Reflexology',
        description:
          'Focused manual pressure therapy supporting relaxation, sensory comfort, and general well-being.',
      },
      {
        name: 'Manual Massage',
        description:
          'Hands-on soft-tissue mobilization aimed at easing tightness and preparing tissues for active movement.',
      },
    ] satisfies ModalityItem[],
  },
  gallery: [
    {
      id: 'clinic-reception',
      category: 'clinic',
      orientation: 'portrait',
      webpPath: '/images/gallery/clinic-reception.webp',
      jpgPath: '/images/gallery/clinic-reception.jpg',
      width: 720,
      height: 900,
    },
    {
      id: 'swiss-ball-ranjeet',
      category: 'rehab',
      orientation: 'portrait',
      webpPath: '/images/gallery/swiss-ball-ranjeet.webp',
      jpgPath: '/images/gallery/swiss-ball-ranjeet.jpg',
      width: 720,
      height: 900,
      relatedTreatment: 'Lower Back Pain (Lumbago)',
    },
    {
      id: 'mid-thoracic-stretch',
      category: 'rehab',
      orientation: 'portrait',
      webpPath: '/images/gallery/mid-thoracic-stretch.webp',
      jpgPath: '/images/gallery/mid-thoracic-stretch.jpg',
      width: 720,
      height: 900,
      relatedTreatment: 'Shoulder T-Pulley',
    },
    {
      id: 'wax-bath-therapy',
      category: 'electrotherapy',
      orientation: 'portrait',
      webpPath: '/images/gallery/wax-bath-therapy.webp',
      jpgPath: '/images/gallery/wax-bath-therapy.jpg',
      width: 720,
      height: 900,
      relatedTreatment: 'Wax Bath Therapy',
    },
    {
      id: 'pelvic-traction',
      category: 'electrotherapy',
      orientation: 'wide',
      webpPath: '/images/gallery/pelvic-traction.webp',
      jpgPath: '/images/gallery/pelvic-traction.jpg',
      width: 1024,
      height: 410,
      relatedTreatment: 'Computerized Pelvic Traction',
    },
    {
      id: 'guided-back-extension',
      category: 'rehab',
      orientation: 'wide',
      webpPath: '/images/gallery/guided-back-extension.webp',
      jpgPath: '/images/gallery/guided-back-extension.jpg',
      width: 1024,
      height: 410,
      relatedTreatment: 'Prolapsed Intervertebral Disc (PIVD / Slip Disc)',
    },
  ] satisfies GalleryItem[],
  legal: {
    disclaimer:
      'Information on this website is provided for general informational purposes only and does not constitute medical advice, diagnosis, or a guarantee of treatment outcome. Clinical advice and personalized physiotherapy plans require an in-person or direct consultation.',
    copyrightHolder: 'Shanti Physiotherapy Centre',
  },
  urls: {
    canonicalSite: 'https://ankajroy.github.io/shanti-physio/',
    mapsQuery:
      'Shanti Physiotherapy Centre, Ground Floor, D.G. Complex, 30 NSB Road, Near Ghosh Pharmacy, Opposite Marwari Hospital, Kumar Bazar, Raniganj, West Bengal 713347, India',
  },
} as const;

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC.urls.mapsQuery,
)}`;

export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  CLINIC.urls.mapsQuery,
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

export const ALL_CONDITIONS_FLAT = CLINIC.conditionCategories.flatMap((cat) =>
  cat.id === 'home-visits'
    ? ['Home Visit Physiotherapy (Raniganj)']
    : cat.items,
);

export const ALL_EQUIPMENT_FLAT = [
  ...CLINIC.modalities.electrotherapy.map((m) => m.name),
  ...CLINIC.modalities.exerciseAndManual.map((m) => m.name),
];
