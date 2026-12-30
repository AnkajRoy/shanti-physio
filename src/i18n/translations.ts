import type { GalleryItemId } from '../data/clinic';
import type { AppLanguage } from './types';

export interface PolicySectionCopy {
  heading: string;
  body: string;
}

export interface GalleryItemCopy {
  title: string;
  caption: string;
  alt: string;
  tag: string;
}

export interface TranslationBundle {
  header: {
    skipToContent: string;
    subtitle: string;
    nav: {
      conditions: string;
      equipment: string;
      practitioner: string;
      gallery: string;
      hoursVisit: string;
      contact: string;
    };
    bookVisit: string;
    bookAppointment: string;
    callPrefix: string;
    openMenu: string;
    closeMenu: string;
    mobileNavAria: string;
    languagesLine: string;
    languageSwitcherLabel: string;
  };
  hero: {
    category: string;
    headline: string;
    subBeforeName: string;
    subMiddle: string;
    subAfterHome: string;
    ratingReviewsLabel: string;
    justdialRatingsLabel: string;
    sessionsFrom: string;
    minutes: string;
    bookAppointment: string;
    callLabel: string;
    glanceEyebrow: string;
    glanceTitle: string;
    clinicHoursLabel: string;
    clinicDays: string;
    seniorHoursShort: string;
    homeVisitLabel: string;
    homeVisitArea: string;
    locationLabel: string;
    openMaps: string;
    requestHomeVisit: string;
  };
  trust: {
    sinceValue: string;
    sinceLabel: string;
    ratedValue: string;
    ratedLabel: string;
    modalitiesValue: string;
    modalitiesLabel: string;
    homeVisitsValue: string;
    homeVisitsLabel: string;
  };
  conditions: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    bookShort: string;
    areasLabel: string;
    raniganjBadge: string;
    homeVisitAvailablePrefix: string;
    tabs: {
      all: string;
      orthopedic: string;
      surgery: string;
      neurological: string;
      homeVisits: string;
    };
    categories: Record<
      'orthopedic' | 'surgery' | 'neurological' | 'home-visits',
      { label: string; description: string }
    >;
  };
  equipment: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabElectrotherapy: string;
    tabExercise: string;
    enquire: string;
    feeBannerPrefix: string;
    feeBannerFor: string;
    verifiedBadge: string;
    electrotherapyDescriptions: Record<string, string>;
    exerciseDescriptions: Record<string, string>;
  };
  practitioner: {
    leadLabel: string;
    experienceLine: string;
    eyebrow: string;
    summary: string;
    experienceHeading: string;
    experienceValue: string;
    languagesHeading: string;
    bookConsultation: string;
    whatsappConsultation: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    realPhotosNote: string;
    tabs: {
      all: string;
      clinic: string;
      rehab: string;
      electrotherapy: string;
    };
    viewLarger: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    enquireCta: string;
    items: Record<GalleryItemId, GalleryItemCopy>;
  };
  ratings: {
    eyebrow: string;
    heading: string;
    totalLabel: string;
    totalSub: string;
    googleReviews: string;
    justdialRatings: string;
    presenceHeading: string;
    verifiedListing: string;
    plannerEyebrow: string;
    plannerHeading: string;
    quieterHeading: string;
    quieterText: string;
    peakHeading: string;
    peakText: string;
    seniorHeading: string;
    seniorSub: string;
    swipeHint: string;
    tableDay: string;
    tableMorning: string;
    tableMidday: string;
    tableEvening: string;
    cellQuieter: string;
    cellSenior: string;
    cellPeak: string;
    legendQuieter: string;
    legendSenior: string;
    legendPeak: string;
    noteLabel: string;
    directoryNote: string;
  };
  fees: {
    eyebrow: string;
    heading: string;
    badge: string;
    startingFeeLabel: string;
    feeNote: string;
    homeVisitBold: string;
    homeVisitAfterTime: string;
    paymentsHeading: string;
    paymentDetails: { name: string; detail: string }[];
    accessibilityHeading: string;
    accessibilitySubtitle: string;
    yes: string;
    no: string;
    accessibilityItems: { label: string; detail: string }[];
  };
  inlineBooking: {
    eyebrow: string;
    heading: string;
    bodyBeforePhone: string;
    bodyAfterPhone: string;
    seniorTitle: string;
    seniorSub: string;
    callTitle: string;
    privacyNote: string;
  };
  bookingForm: {
    visitTypeLegend: string;
    inClinicTitle: string;
    homeVisitTitle: string;
    patientNameLabel: string;
    patientNamePlaceholder: string;
    mobileLabel: string;
    languageLabel: string;
    conditionLabel: string;
    groupConditions: string;
    groupEquipment: string;
    generalConsultation: string;
    dateLabel: string;
    timeWindowLabel: string;
    notesLabel: string;
    optionalTag: string;
    notesPlaceholderHome: string;
    notesPlaceholderClinic: string;
    summaryHeading: string;
    startingFeeInline: string;
    inClinicShort: string;
    homeVisitShort: string;
    prepareBtn: string;
    sendNoteBeforePhone: string;
    sendNoteAfterPhone: string;
    readyHeading: string;
    readyBodyBeforePhone: string;
    readyBodyAfterPhone: string;
    sendWhatsAppBtn: string;
    editBtn: string;
    errName: string;
    errMobile: string;
    errCondition: string;
    errDateMissing: string;
    errDatePast: string;
    errWindow: string;
  };
  bookingModal: {
    title: string;
    closeAria: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    addressHeading: string;
    phonesHeading: string;
    emailLabel: string;
    whatsappBadge: string;
    phoneLabels: string[];
    openMaps: string;
    showMap: string;
    hideMap: string;
    hoursHeading: string;
    hoursSub: string;
    standardHoursLabel: string;
    clinicDays: string;
    seniorHoursLabel: string;
    homeVisitHoursLabel: string;
    homeVisitArea: string;
    directoryNoteLabel: string;
    directoryNote: string;
    loadMap: string;
  };
  mobileBar: {
    ariaLabel: string;
    call: string;
    whatsapp: string;
    directions: string;
  };
  footer: {
    summary: string;
    languagesPrefix: string;
    exploreHeading: string;
    contactHeading: string;
    links: {
      conditions: string;
      equipment: string;
      practitioner: string;
      gallery: string;
      ratings: string;
      fees: string;
      book: string;
    };
    mapsDirections: string;
    disclaimer: string;
    rights: string;
    privacy: string;
    terms: string;
    cancellation: string;
  };
  policies: Record<
    'privacy' | 'terms' | 'cancellation',
    { title: string; updated: string; sections: PolicySectionCopy[] }
  >;
}

export const translations: Record<AppLanguage, TranslationBundle> = {
  en: {
    header: {
      skipToContent: 'Skip to main content',
      subtitle: 'Raniganj · Est. 2006',
      nav: {
        conditions: 'Conditions',
        equipment: 'Equipment',
        practitioner: 'Practitioner',
        gallery: 'Gallery',
        hoursVisit: 'Hours & Visit',
        contact: 'Contact',
      },
      bookVisit: 'Book Visit',
      bookAppointment: 'Book Appointment',
      callPrefix: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      mobileNavAria: 'Mobile navigation',
      languagesLine: 'Consultation languages:',
      languageSwitcherLabel: 'Website language',
    },
    hero: {
      category: 'Physiotherapy and Rehabilitation Clinic',
      headline: '20 years of trusted physiotherapy & rehabilitation in Raniganj.',
      subBeforeName: 'Led by',
      subMiddle:
        'since 2006. Thoughtful in-clinic care at Ground Floor, D.G. Complex (opposite Marwari Hospital) and home visits across Raniganj from',
      subAfterHome: '.',
      ratingReviewsLabel: 'Google Reviews',
      justdialRatingsLabel: 'Justdial Ratings',
      sessionsFrom: 'Sessions from',
      minutes: '45 mins',
      bookAppointment: 'Book Appointment',
      callLabel: 'Call',
      glanceEyebrow: 'Clinic at a Glance',
      glanceTitle: 'Plan your visit',
      clinicHoursLabel: 'Standard Clinic Hours',
      clinicDays: 'Monday to Sunday',
      seniorHoursShort: 'Senior hours',
      homeVisitLabel: 'Home Visit Availability',
      homeVisitArea: 'Across Raniganj',
      locationLabel: 'Clinic Location',
      openMaps: 'Open in Google Maps',
      requestHomeVisit: 'Request Home Visit',
    },
    trust: {
      sinceValue: 'Since 2006',
      sinceLabel: '20 years of clinical experience in Raniganj',
      ratedValue: '5.0★ Rated',
      ratedLabel: '142 Google · 238 Justdial ratings',
      modalitiesValue: '20 Modalities',
      modalitiesLabel: '10 electrotherapy & 10 exercise/manual tools',
      homeVisitsValue: 'Home Visits',
      homeVisitsLabel: 'Across Raniganj · 06:30 AM – 09:30 PM',
    },
    conditions: {
      eyebrow: 'Conditions Treated & Programs',
      heading: 'Focused rehabilitation tailored to your stage of recovery.',
      subtitle: 'Select any condition or program below to start a pre-filled appointment request in two taps.',
      bookShort: 'Book',
      areasLabel: 'areas',
      raniganjBadge: 'Raniganj',
      homeVisitAvailablePrefix: 'Available across Raniganj',
      tabs: {
        all: 'All Programs',
        orthopedic: 'Orthopedic & Spine',
        surgery: 'Pre & Post-Surgery',
        neurological: 'Neurological & Geriatric',
        homeVisits: 'Home Visits',
      },
      categories: {
        orthopedic: {
          label: 'Orthopedic & Spine',
          description:
            'Targeted assessment, pain relief modalities, and progressive strengthening for spine, joint, and muscle concerns.',
        },
        surgery: {
          label: 'Pre- & Post-Surgery Rehab',
          description:
            'Structured rehabilitation programs designed to support safe recovery before and after orthopedic procedures or fractures.',
        },
        neurological: {
          label: 'Neurological & Geriatric',
          description:
            'Patient, paced rehabilitation supporting mobility, stability, coordination, and everyday independence for adults and seniors.',
        },
        'home-visits': {
          label: 'Home Visits',
          description:
            'For patients who cannot travel to the clinic easily, home-visit physiotherapy is available across Raniganj.',
        },
      },
    },
    equipment: {
      eyebrow: 'Treatments & Clinic Equipment',
      heading: 'Complete electrotherapy, exercise, and manual care on-site.',
      subtitle:
        'Every session is selected after direct clinical assessment. Modality descriptions are general clinical overviews rather than guarantees of outcome.',
      tabElectrotherapy: 'Electrotherapy & Modalities (10)',
      tabExercise: 'Exercise & Manual Therapy (10)',
      enquire: 'Enquire about this treatment',
      feeBannerPrefix: 'Standard electrotherapy sessions start at',
      feeBannerFor: 'for',
      verifiedBadge: 'All 20 modalities verified at clinic',
      electrotherapyDescriptions: {
        'Ultrasound Therapy (UST)':
          'Deep acoustic wave therapy commonly used to support soft-tissue recovery and localized joint discomfort.',
        'Short-Wave Diathermy (SWD)':
          'Therapeutic deep heating modality aimed at easing deep muscular stiffness and improving local circulation.',
        'Interferential Therapy (IFT)':
          'Medium-frequency electrical current used to help manage acute or chronic musculoskeletal pain and spasm.',
        'Transcutaneous Electrical Nerve Stimulation (TENS)':
          'Gentle surface electrical stimulation commonly applied for non-invasive pain modulation.',
        'Galvanic Muscle Stimulation':
          'Direct-current stimulation used in clinical protocols to activate specific denervated or weak muscles.',
        'Faradic Muscle Stimulation':
          'Interrupted current stimulation intended to assist muscle re-education and contraction control.',
        'Computerized Pelvic Traction':
          'Controlled mechanical traction for the lower spine, often included in lumbar and disc-related care plans.',
        'Computerized Cervical Traction':
          'Calibrated traction for the neck region used to help relieve mechanical tension and cervical compression.',
        'Wax Bath Therapy':
          'Warm paraffin heat application well suited for stiffness in small joints such as hands, wrists, and feet.',
        'Infrared Heat Therapy':
          'Superficial radiant heat therapy used to relax tight muscles prior to manual work or guided exercise.',
      },
      exerciseDescriptions: {
        'Shoulder Wheel':
          'Progressive rotational apparatus used to help restore shoulder range of motion and joint mobility.',
        'Shoulder T-Pulley':
          'Overhead pulley system supporting gentle assisted stretching and post-injury shoulder flexibility.',
        'Quadriceps Chair':
          'Targeted resistance seating for progressive knee-extensor strengthening and lower-limb rehabilitation.',
        'Ankle Exerciser':
          'Guided mobility and resistance tool for ankle flexibility, stability, and post-injury recovery.',
        'Finger Exerciser':
          'Fine-motor resistance trainer supporting hand grip, finger mobility, and post-fracture rehabilitation.',
        'TheraBand Resistance Gear':
          'Graded elastic resistance bands for controlled strength building across upper and lower extremities.',
        'Dry Needling':
          'Targeted clinical technique directed at myofascial trigger points to help release persistent muscular tension.',
        'Therapeutic Tape Stripping':
          'Supportive taping techniques designed to assist joint awareness, movement comfort, and swelling management.',
        Reflexology:
          'Focused manual pressure therapy supporting relaxation, sensory comfort, and general well-being.',
        'Manual Massage':
          'Hands-on soft-tissue mobilization aimed at easing tightness and preparing tissues for active movement.',
      },
    },
    practitioner: {
      leadLabel: 'Lead Practitioner',
      experienceLine: 'Practicing since 2006 · 20 years of clinical experience',
      eyebrow: 'Meet the Practitioner',
      summary:
        'Leading Shanti Physiotherapy Centre since 2006, Ranjeet Kumar provides focused one-on-one rehabilitation care for orthopedic pain, post-surgical recovery, neurological mobility, and senior fitness in Raniganj.',
      experienceHeading: 'Experience',
      experienceValue: 'Since 2006 (20 years)',
      languagesHeading: 'Languages Spoken',
      bookConsultation: 'Book Consultation',
      whatsappConsultation: 'WhatsApp Consultation',
    },
    gallery: {
      eyebrow: 'Clinic Gallery & Real Work',
      heading: 'Inside Shanti Physiotherapy Centre.',
      subtitle:
        'Actual photographs from our ground-floor clinic in Raniganj showing guided mobility care, electrotherapy equipment, and rehabilitation sessions.',
      realPhotosNote: 'Real clinic photos · No stock images',
      tabs: {
        all: 'All Photos',
        clinic: 'Inside the Clinic',
        rehab: 'Guided Rehab',
        electrotherapy: 'Electrotherapy',
      },
      viewLarger: 'View larger photo',
      closeLightbox: 'Close photo viewer',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      enquireCta: 'Enquire about this',
      items: {
        'clinic-reception': {
          tag: 'Clinic Interior',
          title: 'Reception Desk — D.G. Complex',
          caption:
            'Our ground-floor reception at 30 NSB Road, opposite Marwari Hospital, Kumar Bazar, Raniganj, with easy entry and QR payment desk.',
          alt: 'Reception desk and wooden signage wall inside Shanti Physiotherapy Centre in Raniganj',
        },
        'swiss-ball-ranjeet': {
          tag: 'Guided Rehab',
          title: 'Swiss Ball Spinal Mobility',
          caption:
            'Ranjeet Kumar guiding a patient through controlled spinal extension and shoulder opening exercises on a therapy ball.',
          alt: 'Ranjeet Kumar guiding a patient through a Swiss Ball back extension stretch at Shanti Physiotherapy Centre',
        },
        'mid-thoracic-stretch': {
          tag: 'Guided Rehab',
          title: 'Mid-Thoracic Mobility Stretch',
          caption:
            'Gentle guided mobility stretching for mid-back stiffness beneath the wall-mounted Shoulder T-Pulley.',
          alt: 'Ranjeet Kumar assisting a seated mid-thoracic mobility stretch with a Shoulder T-Pulley mounted overhead',
        },
        'wax-bath-therapy': {
          tag: 'Electrotherapy',
          title: 'Wax Bath Therapy (Hand Rehab)',
          caption:
            'Warm paraffin wax application supporting small-joint stiffness relief, including post-fracture hand and wrist recovery.',
          alt: 'Left hand dipped during warm paraffin Wax Bath Therapy at Shanti Physiotherapy Centre',
        },
        'pelvic-traction': {
          tag: 'Electrotherapy',
          title: 'Computerized Pelvic Traction',
          caption:
            'Controlled digital mechanical traction for lower-back and lumbar disc-related care plans at the clinic.',
          alt: 'Patient resting comfortably during an in-clinic Computerized Pelvic Traction session',
        },
        'guided-back-extension': {
          tag: 'Guided Rehab',
          title: 'Assisted Back Extension Exercise',
          caption:
            'Supervised extension mobility work on a therapy ball as part of progressive spine rehabilitation.',
          alt: 'Supervised assisted back extension exercise on a pink therapy ball in the clinic',
        },
      },
    },
    ratings: {
      eyebrow: 'Ratings & Trust',
      heading: 'Consistently rated 5.0 by local patients.',
      totalLabel: '380 total',
      totalSub: 'ratings & reviews',
      googleReviews: 'Google Reviews',
      justdialRatings: 'Justdial Ratings',
      presenceHeading: 'Verified Online Presence',
      verifiedListing: 'Verified listing',
      plannerEyebrow: 'Crowd-Timing Planner',
      plannerHeading: 'Best time to visit',
      quieterHeading: 'Quieter Times',
      quieterText: 'Mornings (except Wednesday) and evenings',
      peakHeading: 'Peak Times',
      peakText: 'Wednesday mornings/afternoons and Thursday to Saturday afternoons',
      seniorHeading: 'Senior Hours',
      seniorSub: 'Dedicated daily window',
      swipeHint: 'Swipe table horizontally to view all time windows →',
      tableDay: 'Day',
      tableMorning: 'Morning (08:30–11:00)',
      tableMidday: 'Senior / Midday (11:00–05:00)',
      tableEvening: 'Evening (05:00–06:30)',
      cellQuieter: 'Quieter',
      cellSenior: 'Senior',
      cellPeak: 'Busier',
      legendQuieter: 'Quieter (lower wait)',
      legendSenior: 'Dedicated senior window',
      legendPeak: 'Typically busier',
      noteLabel: 'Note:',
      directoryNote:
        'Some third-party directories list 09:00 AM – 04:00 PM or 10:00 AM – 10:00 PM; calling ahead to confirm an appointment is recommended.',
    },
    fees: {
      eyebrow: 'Fees, Payments & Accessibility',
      heading: 'Clear starting pricing and honest facility details.',
      badge: 'Transparent Starting Rate',
      startingFeeLabel: 'starting fee · 45 minutes',
      feeNote:
        'Starting rate applies to standard electrotherapy sessions; home-visit charges may vary by distance.',
      homeVisitBold: 'Home visits across Raniganj:',
      homeVisitAfterTime: 'Final charges depend on distance and session plan.',
      paymentsHeading: 'Accepted Payment Methods',
      paymentDetails: [
        { name: 'Google Pay', detail: 'Fast contactless UPI confirmation' },
        { name: 'NFC Mobile Payments', detail: 'Tap-to-pay supported at the clinic' },
        { name: 'Cash & Standard UPI', detail: 'All major UPI apps and cash accepted' },
      ],
      accessibilityHeading: 'Accessibility & Amenities',
      accessibilitySubtitle:
        'Listed accurately so patients and caregivers can plan their visit with no surprises.',
      yes: 'Yes',
      no: 'No',
      accessibilityItems: [
        { label: 'Wheelchair-accessible entrance', detail: 'Ground-floor access at D.G. Complex' },
        { label: 'Wheelchair-accessible seating', detail: 'Accessible waiting and seating area' },
        { label: 'Wheelchair-accessible parking', detail: 'No dedicated accessible parking bay on-site' },
        { label: 'Wheelchair-accessible restroom', detail: 'Not available on-site' },
        { label: 'Public restroom on-site', detail: 'No public restroom facility on-site' },
      ],
    },
    inlineBooking: {
      eyebrow: 'Appointment Request',
      heading: 'Request your clinic or home-visit slot in under a minute.',
      bodyBeforePhone:
        'Share your preferred date, time window, and consultation language. We will prepare a clean WhatsApp message ready to send directly to',
      bodyAfterPhone: '.',
      seniorTitle: 'Dedicated Senior Hours',
      seniorSub: '11:00 AM – 05:00 PM daily',
      callTitle: 'Prefer to call directly?',
      privacyNote:
        'No data is stored on external servers in V1 — your booking details are formatted locally and opened directly inside WhatsApp.',
    },
    bookingForm: {
      visitTypeLegend: 'Visit Type',
      inClinicTitle: 'In-Clinic Visit',
      homeVisitTitle: 'Home Visit (Raniganj)',
      patientNameLabel: 'Patient Name',
      patientNamePlaceholder: 'Full name',
      mobileLabel: 'Mobile Number',
      languageLabel: 'Preferred Language',
      conditionLabel: 'Condition / Treatment',
      groupConditions: 'Conditions & Programs',
      groupEquipment: 'Modalities & Equipment',
      generalConsultation: 'General Physiotherapy Consultation',
      dateLabel: 'Preferred Date',
      timeWindowLabel: 'Preferred Time Window',
      notesLabel: 'Brief Note',
      optionalTag: '(optional)',
      notesPlaceholderHome: 'Locality in Raniganj or mobility details for home visit',
      notesPlaceholderClinic: 'Pain duration, recent surgery date, or referral notes',
      summaryHeading: 'Request Summary',
      startingFeeInline: 'Starting fee: ₹250 / 45 min',
      inClinicShort: 'In-Clinic',
      homeVisitShort: 'Home Visit',
      prepareBtn: 'Prepare WhatsApp Booking Request',
      sendNoteBeforePhone: 'Sends via WhatsApp to',
      sendNoteAfterPhone: '. No online payment is collected on this page.',
      readyHeading: 'Appointment request ready',
      readyBodyBeforePhone:
        'Tap below to open WhatsApp with your pre-formatted details addressed to',
      readyBodyAfterPhone: '.',
      sendWhatsAppBtn: 'Send Booking on WhatsApp',
      editBtn: 'Edit',
      errName: 'Please enter the patient’s full name.',
      errMobile: 'Please enter a valid 10-digit Indian mobile number.',
      errCondition: 'Please choose a condition, program, or treatment.',
      errDateMissing: 'Please select a preferred date.',
      errDatePast: 'Please choose today or an upcoming date.',
      errWindow: 'Please select a preferred time window.',
    },
    bookingModal: {
      title: 'Book an Appointment',
      closeAria: 'Close booking dialog',
    },
    contact: {
      eyebrow: 'Location, Hours & Direct Contact',
      heading: 'Opposite Marwari Hospital, Kumar Bazar, Raniganj.',
      addressHeading: 'Clinic Address',
      phonesHeading: 'Phone Numbers',
      emailLabel: 'Email',
      whatsappBadge: 'WhatsApp',
      phoneLabels: [
        'Primary Phone & WhatsApp',
        'Alternate Phone (Facebook)',
        'Justdial Helpline',
      ],
      openMaps: 'Open in Google Maps',
      showMap: 'Show Map View',
      hideMap: 'Hide Map View',
      hoursHeading: 'Operating Hours',
      hoursSub: 'Please call ahead to confirm your appointment slot.',
      standardHoursLabel: 'Standard Clinic Hours',
      clinicDays: 'Monday to Sunday',
      seniorHoursLabel: 'Dedicated Senior Hours',
      homeVisitHoursLabel: 'Home Visit Availability',
      homeVisitArea: 'Across Raniganj',
      directoryNoteLabel: 'Directory note:',
      directoryNote:
        'Some third-party directories list 09:00 AM – 04:00 PM or 10:00 AM – 10:00 PM; calling ahead to confirm an appointment is recommended.',
      loadMap: 'Load Interactive Map',
    },
    mobileBar: {
      ariaLabel: 'Quick mobile actions',
      call: 'Call',
      whatsapp: 'WhatsApp',
      directions: 'Directions',
    },
    footer: {
      summary:
        'Led by Ranjeet Kumar, DPT (Dhakuria, Kolkata), practicing since 2006. Serving Raniganj with in-clinic care and home visits.',
      languagesPrefix: 'Languages:',
      exploreHeading: 'Explore',
      contactHeading: 'Contact & Directions',
      links: {
        conditions: 'Conditions Treated',
        equipment: 'Treatments & Equipment',
        practitioner: 'Meet Ranjeet Kumar',
        gallery: 'Clinic Gallery',
        ratings: 'Ratings & Best Times',
        fees: 'Fees & Accessibility',
        book: 'Book Appointment',
      },
      mapsDirections: 'Google Maps Directions',
      disclaimer:
        'Information on this website is provided for general informational purposes only and does not constitute medical advice, diagnosis, or a guarantee of treatment outcome. Clinical advice and personalized physiotherapy plans require an in-person or direct consultation.',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Appointment & Cancellation Policy',
    },
    policies: {
      privacy: {
        title: 'Privacy Policy',
        updated: 'Effective December 2026',
        sections: [
          {
            heading: '1. Information Handling (V1 Static Website)',
            body: 'This version of the Shanti Physiotherapy Centre website does not store patient records, form entries, or payment credentials on a remote database. Appointment details entered in the booking form are formatted locally in your browser so you can send them directly via WhatsApp to +91 94345 78627.',
          },
          {
            heading: '2. Direct Communication',
            body: 'When you call, email (ranjeetphysio1@gmail.com), or message the clinic on WhatsApp, your contact details are used solely to coordinate appointments, respond to clinical queries, or schedule home visits in Raniganj.',
          },
          {
            heading: '3. Future Online Payments & Records',
            body: 'If online booking and payment processing (for example via Razorpay) are introduced in a future update, this policy will be updated to describe payment gateway handling, encryption, and data retention before online payments go live.',
          },
          {
            heading: '4. Contact for Privacy Queries',
            body: 'For questions regarding your contact information, please reach out to Shanti Physiotherapy Centre at ranjeetphysio1@gmail.com or +91 94345 78627.',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions',
        updated: 'Effective December 2026',
        sections: [
          {
            heading: '1. Informational Purpose Only',
            body: 'Information on this website is provided for general informational purposes only and does not constitute medical advice, diagnosis, or a guarantee of treatment outcome. Clinical advice and personalized physiotherapy plans require an in-person or direct consultation.',
          },
          {
            heading: '2. Appointments & Confirmation',
            body: 'Submitting a WhatsApp appointment request does not automatically confirm a slot until the clinic replies to confirm availability. Calling ahead is recommended, especially during peak hours (Wednesday mornings/afternoons and Thursday to Saturday afternoons).',
          },
          {
            heading: '3. Fees & Scope of Services',
            body: 'Starting rates listed on this website (₹250 for 45 minutes) apply to standard electrotherapy sessions. Final session plans and home-visit charges depend on clinical assessment and travel distance within Raniganj.',
          },
          {
            heading: '4. Emergency Guidance',
            body: 'This website is not intended for medical emergencies. For acute trauma, severe chest pain, sudden loss of consciousness, or urgent emergencies, please seek immediate hospital emergency care.',
          },
        ],
      },
      cancellation: {
        title: 'Appointment & Cancellation Policy',
        updated: 'Effective December 2026',
        sections: [
          {
            heading: '1. Rescheduling In-Clinic Appointments',
            body: 'Patients wishing to reschedule or cancel an in-clinic appointment are kindly requested to notify the clinic in advance by calling or messaging +91 94345 78627 so the time window can be offered to other patients, including seniors during dedicated senior hours (11:00 AM – 05:00 PM).',
          },
          {
            heading: '2. Home-Visit Cancellations',
            body: 'For home visits across Raniganj, please inform the clinic as early as possible before the scheduled travel window (06:30 AM – 09:30 PM) if you need to postpone or cancel.',
          },
          {
            heading: '3. Refund Policy (Current V1 & Future Online Payments)',
            body: 'No advance online payments are collected on this V1 website. Sessions are paid directly at the clinic or upon visit via Google Pay, NFC mobile payments, UPI, or cash. Should online advance payments be enabled in V2, eligible cancellations and refunds will be processed to the original payment method as per Razorpay settlement timelines.',
          },
          {
            heading: '4. Clinic Contact',
            body: 'For rescheduling assistance, call +91 94345 78627 or email ranjeetphysio1@gmail.com.',
          },
        ],
      },
    },
  },

  hi: {
    header: {
      skipToContent: 'मुख्य सामग्री पर जाएं',
      subtitle: 'रानीगंज · 2006 से',
      nav: {
        conditions: 'समस्याएँ',
        equipment: 'उपकरण',
        practitioner: 'चिकित्सक',
        gallery: 'गैलरी',
        hoursVisit: 'समय और विज़िट',
        contact: 'संपर्क',
      },
      bookVisit: 'बुक करें',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      callPrefix: 'कॉल',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      mobileNavAria: 'मोबाइल नेविगेशन',
      languagesLine: 'परामर्श भाषाएँ:',
      languageSwitcherLabel: 'वेबसाइट की भाषा',
    },
    hero: {
      category: 'Physiotherapy & Rehabilitation Clinic',
      headline: 'रानीगंज में 20 वर्षों से भरोसेमंद Physiotherapy और Rehabilitation देखभाल।',
      subBeforeName: '2006 से',
      subMiddle:
        'के नेतृत्व में। D.G. Complex, Ground Floor (Marwari Hospital के सामने) पर क्लिनिक सेवा और पूरे रानीगंज में Home Visit उपलब्ध:',
      subAfterHome: '।',
      ratingReviewsLabel: 'Google रिव्यू',
      justdialRatingsLabel: 'Justdial रेटिंग',
      sessionsFrom: 'सेशन शुरू:',
      minutes: '45 मिनट',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      callLabel: 'कॉल करें',
      glanceEyebrow: 'क्लिनिक एक नज़र में',
      glanceTitle: 'अपनी विज़िट प्लान करें',
      clinicHoursLabel: 'क्लिनिक का सामान्य समय',
      clinicDays: 'सोमवार से रविवार',
      seniorHoursShort: 'वरिष्ठ नागरिक समय',
      homeVisitLabel: 'Home Visit उपलब्धता',
      homeVisitArea: 'पूरे रानीगंज में',
      locationLabel: 'क्लिनिक का पता',
      openMaps: 'Google Maps में खोलें',
      requestHomeVisit: 'Home Visit बुक करें',
    },
    trust: {
      sinceValue: '2006 से',
      sinceLabel: 'रानीगंज में 20 वर्षों का क्लिनिकल अनुभव',
      ratedValue: '5.0★ रेटिंग',
      ratedLabel: '142 Google · 238 Justdial रेटिंग',
      modalitiesValue: '20 उपचार उपकरण',
      modalitiesLabel: '10 Electrotherapy और 10 Exercise/Manual उपकरण',
      homeVisitsValue: 'Home Visits',
      homeVisitsLabel: 'पूरे रानीगंज में · 06:30 AM – 09:30 PM',
    },
    conditions: {
      eyebrow: 'इलाज की जाने वाली समस्याएँ और प्रोग्राम',
      heading: 'आपकी रिकवरी के अनुसार केंद्रित Rehabilitation देखभाल।',
      subtitle: 'सिर्फ दो टैप में अपॉइंटमेंट अनुरोध शुरू करने के लिए नीचे किसी भी समस्या या प्रोग्राम को चुनें।',
      bookShort: 'बुक करें',
      areasLabel: 'सेवाएँ',
      raniganjBadge: 'रानीगंज',
      homeVisitAvailablePrefix: 'पूरे रानीगंज में उपलब्ध',
      tabs: {
        all: 'सभी प्रोग्राम',
        orthopedic: 'Orthopedic और रीढ़',
        surgery: 'सर्जरी से पहले/बाद',
        neurological: 'Neurological और बुज़ुर्ग',
        homeVisits: 'Home Visits',
      },
      categories: {
        orthopedic: {
          label: 'Orthopedic & Spine (हड्डी और रीढ़)',
          description:
            'रीढ़, जोड़ों और मांसपेशियों के दर्द के लिए सटीक जांच, दर्द राहत थेरेपी और ताकत बढ़ाने वाले व्यायाम।',
        },
        surgery: {
          label: 'Pre- & Post-Surgery Rehab',
          description:
            'फ्रैक्चर या ऑर्थोपेडिक सर्जरी से पहले और बाद सुरक्षित रिकवरी के लिए व्यवस्थित Rehabilitation प्रोग्राम।',
        },
        neurological: {
          label: 'Neurological & Geriatric',
          description:
            'वयस्कों और वरिष्ठ नागरिकों में चलने-फिरने, संतुलन (Balance) और रोज़मर्रा की आत्मनिर्भरता के लिए धैर्यपूर्ण रिहैब।',
        },
        'home-visits': {
          label: 'Home Visits (घर पर सेवा)',
          description:
            'जो मरीज़ क्लिनिक आने में असमर्थ हैं, उनके लिए पूरे रानीगंज में घर पर Physiotherapy उपलब्ध है।',
        },
      },
    },
    equipment: {
      eyebrow: 'उपचार और क्लिनिक उपकरण',
      heading: 'क्लिनिक में संपूर्ण Electrotherapy, Exercise और Manual Therapy सुविधा।',
      subtitle:
        'हर सेशन सीधी क्लिनिकल जांच के बाद तय किया जाता है। नीचे दी गई जानकारी सामान्य परिचय है, किसी निश्चित परिणाम की गारंटी नहीं।',
      tabElectrotherapy: 'Electrotherapy & Modalities (10)',
      tabExercise: 'Exercise & Manual Therapy (10)',
      enquire: 'इस उपचार के बारे में पूछें',
      feeBannerPrefix: 'सामान्य Electrotherapy सेशन शुरू होते हैं',
      feeBannerFor: '— अवधि',
      verifiedBadge: 'क्लिनिक में सभी 20 उपकरण उपलब्ध',
      electrotherapyDescriptions: {
        'Ultrasound Therapy (UST)':
          'गहरे सॉफ्ट-टिश्यू की रिकवरी और किसी हिस्से के जोड़ों के दर्द में सहायता के लिए उपयोगी थेरेपी।',
        'Short-Wave Diathermy (SWD)':
          'मांसपेशियों की गहरी जकड़न कम करने और रक्त संचार बढ़ाने के लिए गहरी सिंकाई थेरेपी।',
        'Interferential Therapy (IFT)':
          'पुराने या ताज़ा दर्द और मांसपेशियों की ऐंठन (spasm) को कम करने में मददगार मध्यम-फ़्रीक्वेंसी करंट थेरेपी।',
        'Transcutaneous Electrical Nerve Stimulation (TENS)':
          'बिना दवा के दर्द नियंत्रित करने के लिए हल्की सतही इलेक्ट्रिकल स्टिमुलेशन थेरेपी।',
        'Galvanic Muscle Stimulation':
          'कमज़ोर या निष्क्रिय मांसपेशियों को सक्रिय करने के लिए क्लिनिकल प्रोटोकॉल में उपयोग की जाने वाली स्टिमुलेशन।',
        'Faradic Muscle Stimulation':
          'मांसपेशियों के दोबारा सक्रियण और मूवमेंट कंट्रोल में सहायता के लिए।',
        'Computerized Pelvic Traction':
          'कमर के निचले हिस्से और डिस्क से जुड़ी समस्याओं में नियंत्रित ट्रैक्शन सहायता।',
        'Computerized Cervical Traction':
          'गर्दन के तनाव और Cervical दबाव को आराम देने के लिए सटीक ट्रैक्शन थेरेपी।',
        'Wax Bath Therapy':
          'हाथ, कलाई और पैरों के छोटे जोड़ों की जकड़न में आराम के लिए गुनगुनी पैराफिन सिंकाई।',
        'Infrared Heat Therapy':
          'व्यायाम या Manual Therapy से पहले जकड़ी मांसपेशियों को ढीला करने के लिए सतही हीट थेरेपी।',
      },
      exerciseDescriptions: {
        'Shoulder Wheel':
          'कंधे के मूवमेंट और जोड़ों की गतिशीलता (range of motion) वापस लाने वाला उपकरण।',
        'Shoulder T-Pulley':
          'कंधे में हल्की स्ट्रेचिंग और चोट के बाद लचीलापन बढ़ाने के लिए पुली सिस्टम।',
        'Quadriceps Chair':
          'घुटनों की ताकत और पैर की मांसपेशियों को मजबूत करने के लिए रेज़िस्टेंस चेयर।',
        'Ankle Exerciser':
          'टखने (ankle) के लचीलेपन, संतुलन और चोट के बाद रिकवरी के लिए।',
        'Finger Exerciser':
          'फ्रैक्चर के बाद उंगलियों की गतिशीलता और हाथ की पकड़ (grip) बेहतर बनाने के लिए।',
        'TheraBand Resistance Gear':
          'हाथ और पैर की मांसपेशियों को सुरक्षित रूप से मजबूत करने के लिए इलास्टिक रेज़िस्टेंस बैंड।',
        'Dry Needling':
          'लगातार जकड़ी मांसपेशियों और ट्रिगर पॉइंट्स को आराम देने की क्लिनिकल तकनीक।',
        'Therapeutic Tape Stripping':
          'जोड़ों के सहारे, आरामदायक मूवमेंट और सूजन प्रबंधन में मददगार टेपिंग तकनीक।',
        Reflexology:
          'आराम, तनाव में कमी और बेहतर महसूस कराने के लिए मैनुअल प्रेशर थेरेपी।',
        'Manual Massage':
          'मांसपेशियों की जकड़न दूर करने और शरीर को व्यायाम के लिए तैयार करने हेतु हैंड्स-ऑन थेरेपी।',
      },
    },
    practitioner: {
      leadLabel: 'मुख्य चिकित्सक',
      experienceLine: '2006 से प्रैक्टिस · 20 वर्षों का क्लिनिकल अनुभव',
      eyebrow: 'चिकित्सक से मिलें',
      summary:
        '2006 से Shanti Physiotherapy Centre का नेतृत्व करते हुए, Ranjeet Kumar रानीगंज में Orthopedic दर्द, सर्जरी के बाद रिकवरी, Neurological गतिशीलता और वरिष्ठ नागरिकों की फिटनेस के लिए व्यक्तिगत देखभाल देते हैं।',
      experienceHeading: 'अनुभव',
      experienceValue: '2006 से (20 वर्ष)',
      languagesHeading: 'बोली जाने वाली भाषाएँ',
      bookConsultation: 'परामर्श बुक करें',
      whatsappConsultation: 'WhatsApp पर पूछें',
    },
    gallery: {
      eyebrow: 'क्लिनिक गैलरी और वास्तविक कार्य',
      heading: 'Shanti Physiotherapy Centre की एक झलक।',
      subtitle:
        'रानीगंज स्थित हमारे Ground Floor क्लिनिक की वास्तविक तस्वीरें — गाइडेड एक्सरसाइज, Electrotherapy उपकरण और Rehabilitation सेशन।',
      realPhotosNote: 'क्लिनिक की वास्तविक तस्वीरें · कोई स्टॉक फ़ोटो नहीं',
      tabs: {
        all: 'सभी तस्वीरें',
        clinic: 'क्लिनिक परिसर',
        rehab: 'Guided Rehab',
        electrotherapy: 'Electrotherapy',
      },
      viewLarger: 'बड़ी तस्वीर देखें',
      closeLightbox: 'फ़ोटो व्यूअर बंद करें',
      previousPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      enquireCta: 'इसके बारे में पूछें',
      items: {
        'clinic-reception': {
          tag: 'क्लिनिक परिसर',
          title: 'रिसेप्शन डेस्क — D.G. Complex',
          caption:
            '30 NSB Road (Marwari Hospital के सामने, Kumar Bazar, रानीगंज) पर हमारा Ground Floor रिसेप्शन और QR भुगतान काउंटर।',
          alt: 'Shanti Physiotherapy Centre रानीगंज का रिसेप्शन डेस्क और नामपट्ट',
        },
        'swiss-ball-ranjeet': {
          tag: 'Guided Rehab',
          title: 'Swiss Ball स्पाइनल मोबिलिटी',
          caption:
            'Ranjeet Kumar के मार्गदर्शन में थेरेपी बॉल पर पीठ और कंधे के लचीलेपन के लिए नियंत्रित एक्सटेंशन स्ट्रेच।',
          alt: 'Ranjeet Kumar द्वारा थेरेपी बॉल पर पीठ के स्ट्रेच का मार्गदर्शन',
        },
        'mid-thoracic-stretch': {
          tag: 'Guided Rehab',
          title: 'Mid-Thoracic मोबिलिटी स्ट्रेच',
          caption:
            'पीठ के मध्य हिस्से की जकड़न कम करने के लिए निर्देशित स्ट्रेचिंग — ऊपर दीवार पर Shoulder T-Pulley लगा है।',
          alt: 'Ranjeet Kumar मरीज़ को Mid-Thoracic स्ट्रेच कराते हुए, ऊपर Shoulder T-Pulley लगा है',
        },
        'wax-bath-therapy': {
          tag: 'Electrotherapy',
          title: 'Wax Bath Therapy (हाथ का रिहैब)',
          caption:
            'हाथ व कलाई के फ्रैक्चर के बाद छोटे जोड़ों की जकड़न में आराम के लिए गुनगुनी पैराफिन सिंकाई थेरेपी।',
          alt: 'Shanti Physiotherapy Centre में बाएँ हाथ के लिए Wax Bath Therapy सेशन',
        },
        'pelvic-traction': {
          tag: 'Electrotherapy',
          title: 'Computerized Pelvic Traction',
          caption:
            'कमर के निचले हिस्से और डिस्क से जुड़ी समस्याओं में नियंत्रित डिजिटल मैकेनिकल ट्रैक्शन।',
          alt: 'क्लिनिक में Computerized Pelvic Traction सेशन लेते हुए मरीज़',
        },
        'guided-back-extension': {
          tag: 'Guided Rehab',
          title: 'सहायता प्राप्त Back Extension व्यायाम',
          caption:
            'रीढ़ के पुनर्वास (Spine Rehabilitation) के दौरान थेरेपी बॉल पर निगरानी में किया गया एक्सटेंशन व्यायाम।',
          alt: 'क्लिनिक में थेरेपी बॉल पर सहायता प्राप्त Back Extension व्यायाम',
        },
      },
    },
    ratings: {
      eyebrow: 'रेटिंग और भरोसा',
      heading: 'स्थानीय मरीज़ों द्वारा लगातार 5.0 रेटेड।',
      totalLabel: '380 कुल',
      totalSub: 'रेटिंग और रिव्यू',
      googleReviews: 'Google रिव्यू',
      justdialRatings: 'Justdial रेटिंग',
      presenceHeading: 'ऑनलाइन उपस्थिति (Verified)',
      verifiedListing: 'Verified लिस्टिंग',
      plannerEyebrow: 'भीड़ का समय गाइड',
      plannerHeading: 'आने का सबसे अच्छा समय',
      quieterHeading: 'कम भीड़ वाला समय',
      quieterText: 'सुबह (बुधवार छोड़कर) और शाम का समय',
      peakHeading: 'अधिक भीड़ वाला समय',
      peakText: 'बुधवार सुबह/दोपहर और गुरुवार से शनिवार दोपहर',
      seniorHeading: 'Senior Hours',
      seniorSub: 'वरिष्ठ नागरिकों के लिए प्रतिदिन',
      swipeHint: 'सभी समय देखने के लिए टेबल को दाएँ-बाएँ खिसकाएँ →',
      tableDay: 'दिन',
      tableMorning: 'सुबह (08:30–11:00)',
      tableMidday: 'वरिष्ठ / दोपहर (11:00–05:00)',
      tableEvening: 'शाम (05:00–06:30)',
      cellQuieter: 'शांत',
      cellSenior: 'Senior',
      cellPeak: 'भीड़',
      legendQuieter: 'कम प्रतीक्षा समय',
      legendSenior: 'वरिष्ठ नागरिक समय',
      legendPeak: 'आमतौर पर अधिक भीड़',
      noteLabel: 'नोट:',
      directoryNote:
        'कुछ थर्ड-पार्टी डायरेक्टरी में 09:00 AM – 04:00 PM या 10:00 AM – 10:00 PM लिखा है; आने से पहले कॉल करके अपॉइंटमेंट कन्फर्म करना बेहतर है।',
    },
    fees: {
      eyebrow: 'फ़ीस, भुगतान और सुविधाएँ',
      heading: 'साफ़ शुरुआती फ़ीस और क्लिनिक सुविधाओं की सटीक जानकारी।',
      badge: 'पारदर्शी शुरुआती दर',
      startingFeeLabel: 'शुरुआती फ़ीस · 45 मिनट',
      feeNote:
        'यह शुरुआती दर सामान्य Electrotherapy सेशन के लिए है; Home Visit का शुल्क दूरी के अनुसार अलग हो सकता है।',
      homeVisitBold: 'पूरे रानीगंज में Home Visit:',
      homeVisitAfterTime: 'अंतिम शुल्क दूरी और सेशन प्लान पर निर्भर करेगा।',
      paymentsHeading: 'स्वीकृत भुगतान माध्यम',
      paymentDetails: [
        { name: 'Google Pay', detail: 'तेज़ कॉन्टैक्टलेस UPI भुगतान' },
        { name: 'NFC Mobile Payments', detail: 'क्लिनिक में Tap-to-pay उपलब्ध' },
        { name: 'Cash व UPI', detail: 'सभी प्रमुख UPI ऐप और नकद स्वीकार्य' },
      ],
      accessibilityHeading: 'पहुँच और सुविधाएँ (Accessibility)',
      accessibilitySubtitle:
        'सही जानकारी ताकि मरीज़ और परिवार बिना किसी असुविधा के अपनी विज़िट प्लान कर सकें।',
      yes: 'हाँ',
      no: 'नहीं',
      accessibilityItems: [
        { label: 'Wheelchair-accessible प्रवेश', detail: 'D.G. Complex के Ground Floor पर प्रवेश' },
        { label: 'Wheelchair-accessible बैठने की जगह', detail: 'सुगम प्रतीक्षा और बैठने की व्यवस्था' },
        { label: 'Wheelchair-accessible पार्किंग', detail: 'अलग से समर्पित पार्किंग उपलब्ध नहीं' },
        { label: 'Wheelchair-accessible वॉशरूम', detail: 'क्लिनिक परिसर में उपलब्ध नहीं' },
        { label: 'पब्लिक वॉशरूम सुविधा', detail: 'क्लिनिक में उपलब्ध नहीं' },
      ],
    },
    inlineBooking: {
      eyebrow: 'अपॉइंटमेंट अनुरोध',
      heading: 'एक मिनट से भी कम में क्लिनिक या Home Visit स्लॉट का अनुरोध करें।',
      bodyBeforePhone:
        'अपनी पसंदीदा तारीख, समय और परामर्श भाषा चुनें। हम एक तैयार WhatsApp संदेश बना देंगे जिसे आप सीधे',
      bodyAfterPhone: ' पर भेज सकते हैं।',
      seniorTitle: 'Senior Hours (वरिष्ठ नागरिक समय)',
      seniorSub: 'प्रतिदिन 11:00 AM – 05:00 PM',
      callTitle: 'सीधे कॉल करना पसंद करते हैं?',
      privacyNote:
        'V1 में कोई भी जानकारी बाहरी सर्वर पर सेव नहीं होती — आपका विवरण आपके ब्राउज़र में तैयार होकर सीधे WhatsApp में खुलता है।',
    },
    bookingForm: {
      visitTypeLegend: 'विज़िट का प्रकार',
      inClinicTitle: 'क्लिनिक में विज़िट',
      homeVisitTitle: 'Home Visit (रानीगंज)',
      patientNameLabel: 'मरीज़ का नाम',
      patientNamePlaceholder: 'पूरा नाम',
      mobileLabel: 'मोबाइल नंबर',
      languageLabel: 'पसंदीदा भाषा',
      conditionLabel: 'समस्या / उपचार',
      groupConditions: 'समस्याएँ और प्रोग्राम',
      groupEquipment: 'उपचार और उपकरण',
      generalConsultation: 'General Physiotherapy Consultation',
      dateLabel: 'पसंदीदा तारीख',
      timeWindowLabel: 'पसंदीदा समय',
      notesLabel: 'संक्षिप्त जानकारी',
      optionalTag: '(ऐच्छिक)',
      notesPlaceholderHome: 'रानीगंज का इलाका या Home Visit के लिए ज़रूरी जानकारी',
      notesPlaceholderClinic: 'दर्द कब से है, हालिया सर्जरी या डॉक्टर की सलाह',
      summaryHeading: 'अनुरोध सारांश',
      startingFeeInline: 'शुरुआती फ़ीस: ₹250 / 45 मिनट',
      inClinicShort: 'In-Clinic',
      homeVisitShort: 'Home Visit',
      prepareBtn: 'WhatsApp बुकिंग संदेश तैयार करें',
      sendNoteBeforePhone: 'WhatsApp द्वारा',
      sendNoteAfterPhone: ' पर भेजा जाएगा। इस पेज पर कोई ऑनलाइन भुगतान नहीं लिया जाता।',
      readyHeading: 'अपॉइंटमेंट अनुरोध तैयार है',
      readyBodyBeforePhone: 'नीचे दबाकर तैयार संदेश WhatsApp में खोलें — प्राप्तकर्ता:',
      readyBodyAfterPhone: '।',
      sendWhatsAppBtn: 'WhatsApp पर बुकिंग भेजें',
      editBtn: 'बदलें',
      errName: 'कृपया मरीज़ का पूरा नाम लिखें।',
      errMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
      errCondition: 'कृपया कोई समस्या, प्रोग्राम या उपचार चुनें।',
      errDateMissing: 'कृपया पसंदीदा तारीख चुनें।',
      errDatePast: 'कृपया आज या आने वाली तारीख चुनें।',
      errWindow: 'कृपया पसंदीदा समय चुनें।',
    },
    bookingModal: {
      title: 'अपॉइंटमेंट बुक करें',
      closeAria: 'बुकिंग विंडो बंद करें',
    },
    contact: {
      eyebrow: 'पता, समय और सीधा संपर्क',
      heading: 'Marwari Hospital के सामने, Kumar Bazar, रानीगंज।',
      addressHeading: 'क्लिनिक का पता',
      phonesHeading: 'फ़ोन नंबर',
      emailLabel: 'ईमेल',
      whatsappBadge: 'WhatsApp',
      phoneLabels: [
        'मुख्य फ़ोन और WhatsApp',
        'वैकल्पिक फ़ोन (Facebook)',
        'Justdial हेल्पलाइन',
      ],
      openMaps: 'Google Maps में खोलें',
      showMap: 'नक्शा दिखाएँ',
      hideMap: 'नक्शा छिपाएँ',
      hoursHeading: 'क्लिनिक समय',
      hoursSub: 'अपॉइंटमेंट कन्फर्म करने के लिए कृपया पहले कॉल करें।',
      standardHoursLabel: 'सामान्य क्लिनिक समय',
      clinicDays: 'सोमवार से रविवार',
      seniorHoursLabel: 'Senior Hours (वरिष्ठ नागरिक)',
      homeVisitHoursLabel: 'Home Visit समय',
      homeVisitArea: 'पूरे रानीगंज में',
      directoryNoteLabel: 'डायरेक्टरी नोट:',
      directoryNote:
        'कुछ थर्ड-पार्टी डायरेक्टरी में 09:00 AM – 04:00 PM या 10:00 AM – 10:00 PM लिखा है; आने से पहले कॉल करके अपॉइंटमेंट कन्फर्म करना बेहतर है।',
      loadMap: 'इंटरैक्टिव मैप लोड करें',
    },
    mobileBar: {
      ariaLabel: 'त्वरित मोबाइल विकल्प',
      call: 'कॉल',
      whatsapp: 'WhatsApp',
      directions: 'रास्ता',
    },
    footer: {
      summary:
        '2006 से Ranjeet Kumar, DPT (Dhakuria, Kolkata) के नेतृत्व में। रानीगंज में क्लिनिक और Home Visit सेवाएँ।',
      languagesPrefix: 'भाषाएँ:',
      exploreHeading: 'जानकारी',
      contactHeading: 'संपर्क और रास्ता',
      links: {
        conditions: 'इलाज की समस्याएँ',
        equipment: 'उपचार और उपकरण',
        practitioner: 'Ranjeet Kumar से मिलें',
        gallery: 'क्लिनिक गैलरी',
        ratings: 'रेटिंग और समय',
        fees: 'फ़ीस और सुविधाएँ',
        book: 'अपॉइंटमेंट बुक करें',
      },
      mapsDirections: 'Google Maps रास्ता',
      disclaimer:
        'इस वेबसाइट की जानकारी केवल सामान्य सूचना के लिए है और यह चिकित्सा सलाह, निदान या उपचार परिणाम की गारंटी नहीं है। व्यक्तिगत सलाह और Physiotherapy योजना के लिए सीधा परामर्श आवश्यक है।',
      rights: 'सर्वाधिकार सुरक्षित।',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Appointment & Cancellation Policy',
    },
    policies: {
      privacy: {
        title: 'Privacy Policy (गोपनीयता नीति)',
        updated: 'प्रभावी: दिसंबर 2026',
        sections: [
          {
            heading: '1. जानकारी का उपयोग (V1 Static Website)',
            body: 'Shanti Physiotherapy Centre की यह वेबसाइट किसी दूरस्थ डेटाबेस में मरीज़ के रिकॉर्ड या भुगतान विवरण सेव नहीं करती। बुकिंग फॉर्म की जानकारी आपके ब्राउज़र में ही तैयार होती है ताकि आप इसे सीधे WhatsApp (+91 94345 78627) पर भेज सकें।',
          },
          {
            heading: '2. सीधा संपर्क',
            body: 'जब आप कॉल, ईमेल (ranjeetphysio1@gmail.com) या WhatsApp करते हैं, तो आपके विवरण का उपयोग केवल अपॉइंटमेंट और Home Visit समन्वय के लिए किया जाता है।',
          },
          {
            heading: '3. भविष्य में ऑनलाइन भुगतान',
            body: 'यदि भविष्य में Razorpay जैसे ऑनलाइन भुगतान विकल्प जोड़े जाते हैं, तो उन्हें शुरू करने से पहले यह नीति अपडेट की जाएगी।',
          },
          {
            heading: '4. संपर्क',
            body: 'किसी भी प्रश्न के लिए ranjeetphysio1@gmail.com या +91 94345 78627 पर संपर्क करें।',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions (नियम एवं शर्तें)',
        updated: 'प्रभावी: दिसंबर 2026',
        sections: [
          {
            heading: '1. केवल सामान्य जानकारी',
            body: 'इस वेबसाइट की जानकारी केवल सामान्य सूचना के लिए है। यह चिकित्सा सलाह या निश्चित परिणाम की गारंटी नहीं है।',
          },
          {
            heading: '2. अपॉइंटमेंट पुष्टि',
            body: 'WhatsApp पर अनुरोध भेजने से स्लॉट स्वतः कन्फर्म नहीं होता; क्लिनिक से पुष्टि होने के बाद ही समय पक्का माना जाएगा।',
          },
          {
            heading: '3. फ़ीस और सेवाएँ',
            body: '₹250 (45 मिनट) की शुरुआती दर सामान्य Electrotherapy सेशन के लिए है। अंतिम शुल्क जांच और Home Visit की दूरी पर निर्भर करता है।',
          },
          {
            heading: '4. आपातकालीन स्थिति',
            body: 'यह वेबसाइट मेडिकल इमरजेंसी के लिए नहीं है। गंभीर समस्या होने पर तुरंत अस्पताल में आपातकालीन उपचार लें।',
          },
        ],
      },
      cancellation: {
        title: 'Appointment & Cancellation Policy',
        updated: 'प्रभावी: दिसंबर 2026',
        sections: [
          {
            heading: '1. अपॉइंटमेंट बदलना या रद्द करना',
            body: 'यदि आप क्लिनिक अपॉइंटमेंट बदलना या रद्द करना चाहते हैं, तो कृपया +91 94345 78627 पर पहले सूचना दें ताकि वह समय अन्य मरीज़ों को दिया जा सके।',
          },
          {
            heading: '2. Home Visit रद्दीकरण',
            body: 'रानीगंज में Home Visit रद्द या स्थगित करने के लिए कृपया निर्धारित समय (06:30 AM – 09:30 PM) से पहले बता दें।',
          },
          {
            heading: '3. रिफंड नीति',
            body: 'V1 वेबसाइट पर कोई ऑनलाइन अग्रिम भुगतान नहीं लिया जाता। भुगतान क्लिनिक या विज़िट के समय Google Pay, NFC, UPI या नकद में किया जाता है।',
          },
          {
            heading: '4. सहायता संपर्क',
            body: 'किसी भी बदलाव के लिए +91 94345 78627 पर कॉल करें या ranjeetphysio1@gmail.com पर ईमेल करें।',
          },
        ],
      },
    },
  },

  bn: {
    header: {
      skipToContent: 'মূল অংশে যান',
      subtitle: 'রানিগঞ্জ · ২০০৬ থেকে',
      nav: {
        conditions: 'সমস্যা',
        equipment: 'যন্ত্রপাতি',
        practitioner: 'চিকিৎসক',
        gallery: 'গ্যালারি',
        hoursVisit: 'সময় ও ভিজিট',
        contact: 'যোগাযোগ',
      },
      bookVisit: 'বুক করুন',
      bookAppointment: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      callPrefix: 'কল',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      mobileNavAria: 'মোবাইল নেভিগেশন',
      languagesLine: 'পরামর্শের ভাষা:',
      languageSwitcherLabel: 'ওয়েবসাইটের ভাষা',
    },
    hero: {
      category: 'Physiotherapy & Rehabilitation Clinic',
      headline: 'রানিগঞ্জে ২০ বছরের বিশ্বস্ত Physiotherapy এবং Rehabilitation সেবা।',
      subBeforeName: '২০০৬ সাল থেকে',
      subMiddle:
        '-এর নেতৃত্বে। D.G. Complex, Ground Floor (Marwari Hospital-এর বিপরীতে) ক্লিনিক সেবা এবং সমগ্র রানিগঞ্জে Home Visit উপলব্ধ:',
      subAfterHome: '।',
      ratingReviewsLabel: 'Google রিভিউ',
      justdialRatingsLabel: 'Justdial রেটিং',
      sessionsFrom: 'সেশন শুরু:',
      minutes: '৪৫ মিনিট',
      bookAppointment: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      callLabel: 'কল করুন',
      glanceEyebrow: 'এক নজরে ক্লিনিক',
      glanceTitle: 'আপনার ভিজিট পরিকল্পনা করুন',
      clinicHoursLabel: 'ক্লিনিকের সাধারণ সময়',
      clinicDays: 'সোমবার থেকে রবিবার',
      seniorHoursShort: 'বয়স্কদের সময়',
      homeVisitLabel: 'Home Visit সময়সূচি',
      homeVisitArea: 'সমগ্র রানিগঞ্জে',
      locationLabel: 'ক্লিনিকের ঠিকানা',
      openMaps: 'Google Maps-এ খুলুন',
      requestHomeVisit: 'Home Visit বুক করুন',
    },
    trust: {
      sinceValue: '২০০৬ থেকে',
      sinceLabel: 'রানিগঞ্জে ২০ বছরের ক্লিনিকাল অভিজ্ঞতা',
      ratedValue: '5.0★ রেটিং',
      ratedLabel: '142 Google · 238 Justdial রেটিং',
      modalitiesValue: '২০টি যন্ত্রপাতি',
      modalitiesLabel: '১০টি Electrotherapy ও ১০টি Exercise/Manual যন্ত্র',
      homeVisitsValue: 'Home Visits',
      homeVisitsLabel: 'সমগ্র রানিগঞ্জে · 06:30 AM – 09:30 PM',
    },
    conditions: {
      eyebrow: 'চিকিৎসাকৃত সমস্যা ও প্রোগ্রাম',
      heading: 'আপনার সুস্থতার ধাপ অনুযায়ী লক্ষ্যভিত্তিক Rehabilitation সেবা।',
      subtitle: 'মাত্র দুই ট্যাপে অ্যাপয়েন্টমেন্ট অনুরোধ শুরু করতে নিচের যেকোনো সমস্যা বা প্রোগ্রাম বেছে নিন।',
      bookShort: 'বুক করুন',
      areasLabel: 'ক্ষেত্র',
      raniganjBadge: 'রানিগঞ্জ',
      homeVisitAvailablePrefix: 'সমগ্র রানিগঞ্জে উপলব্ধ',
      tabs: {
        all: 'সব প্রোগ্রাম',
        orthopedic: 'Orthopedic ও মেরুদণ্ড',
        surgery: 'সার্জারির আগে ও পরে',
        neurological: 'Neurological ও বয়স্ক',
        homeVisits: 'Home Visits',
      },
      categories: {
        orthopedic: {
          label: 'Orthopedic & Spine (হাড় ও মেরুদণ্ড)',
          description:
            'মেরুদণ্ড, জয়েন্ট ও পেশির ব্যথার জন্য মূল্যায়ন, ব্যথা উপশম থেরাপি এবং শক্তি বৃদ্ধির ব্যায়াম।',
        },
        surgery: {
          label: 'Pre- & Post-Surgery Rehab',
          description:
            'ফ্র্যাকচার বা অর্থোপেডিক সার্জারির আগে ও পরে নিরাপদ সুস্থতার জন্য সুশৃঙ্খল Rehabilitation প্রোগ্রাম।',
        },
        neurological: {
          label: 'Neurological & Geriatric',
          description:
            'প্রাপ্তবয়স্ক ও বয়স্কদের চলাফেরা, ভারসাম্য (Balance) এবং দৈনন্দিন স্বাবলম্বিতার জন্য যত্নশীল রিহ্যাব।',
        },
        'home-visits': {
          label: 'Home Visits (বাড়িতে সেবা)',
          description:
            'যাঁদের ক্লিনিকে আসতে অসুবিধা হয়, তাঁদের জন্য সমগ্র রানিগঞ্জে বাড়িতে Physiotherapy সেবা রয়েছে।',
        },
      },
    },
    equipment: {
      eyebrow: 'চিকিৎসা ও ক্লিনিকের যন্ত্রপাতি',
      heading: 'ক্লিনিকে সম্পূর্ণ Electrotherapy, Exercise এবং Manual Therapy ব্যবস্থা।',
      subtitle:
        'প্রতিটি সেশন সরাসরি ক্লিনিকাল মূল্যায়নের পর নির্ধারণ করা হয়। নিচের বিবরণ সাধারণ ধারণা মাত্র, কোনো নিশ্চিত ফলাফলের গ্যারান্টি নয়।',
      tabElectrotherapy: 'Electrotherapy & Modalities (10)',
      tabExercise: 'Exercise & Manual Therapy (10)',
      enquire: 'এই চিকিৎসা সম্পর্কে জানুন',
      feeBannerPrefix: 'সাধারণ Electrotherapy সেশন শুরু',
      feeBannerFor: '— সময়কাল',
      verifiedBadge: 'ক্লিনিকে ২০টি যন্ত্রই উপলব্ধ',
      electrotherapyDescriptions: {
        'Ultrasound Therapy (UST)':
          'গভীর সফট-টিস্যু পুনরুদ্ধার এবং নির্দিষ্ট জয়েন্টের অস্বস্তি কমাতে সহায়ক থেরাপি।',
        'Short-Wave Diathermy (SWD)':
          'পেশির গভীর জড়তা কমাতে এবং রক্ত সঞ্চালন বাড়াতে গভীর তাপ থেরাপি।',
        'Interferential Therapy (IFT)':
          'তাৎক্ষণিক বা দীর্ঘদিনের ব্যথা ও পেশির টান (spasm) কমাতে সহায়ক মিডিয়াম-ফ্রিকোয়েন্সি কারেন্ট থেরাপি।',
        'Transcutaneous Electrical Nerve Stimulation (TENS)':
          'ওষুধ ছাড়াই ব্যথা নিয়ন্ত্রণের জন্য মৃদু ইলেকট্রিকাল স্টিমুলেশন থেরাপি।',
        'Galvanic Muscle Stimulation':
          'দুর্বল পেশিকে সক্রিয় করতে ক্লিনিকাল প্রোটোকলে ব্যবহৃত ডাইরেক্ট-কারেন্ট স্টিমুলেশন।',
        'Faradic Muscle Stimulation':
          'পেশির পুনঃসক্রিয়তা ও নড়াচড়া নিয়ন্ত্রণে সহায়ক থেরাপি।',
        'Computerized Pelvic Traction':
          'কোমরের নিচের অংশ ও ডিস্ক-জনিত সমস্যায় নিয়ন্ত্রিত ট্র্যাকশন সহায়তা।',
        'Computerized Cervical Traction':
          'ঘাড়ের টান ও Cervical চাপ কমাতে নির্ভুল ট্র্যাকশন থেরাপি।',
        'Wax Bath Therapy':
          'হাত, কবজি ও পায়ের ছোট জয়েন্টের শক্তভাব কমাতে হালকা গরম প্যারাফিন তাপ থেরাপি।',
        'Infrared Heat Therapy':
          'ব্যায়াম বা Manual Therapy-র আগে শক্ত পেশি শিথিল করতে সুপারফিশিয়াল তাপ থেরাপি।',
      },
      exerciseDescriptions: {
        'Shoulder Wheel':
          'কাঁধের নড়াচড়া এবং জয়েন্টের সচলতা (range of motion) ফিরিয়ে আনার যন্ত্র।',
        'Shoulder T-Pulley':
          'কাঁধে মৃদু স্ট্রেচিং এবং আঘাতের পর নমনীয়তা বাড়াতে পুলি সিস্টেম।',
        'Quadriceps Chair':
          'হাঁটু ও পায়ের পেশি শক্তিশালী করার জন্য রেজিস্ট্যান্স চেয়ার।',
        'Ankle Exerciser':
          'গোড়ালির নমনীয়তা, ভারসাম্য এবং আঘাত-পরবর্তী সুস্থতার জন্য।',
        'Finger Exerciser':
          'ফ্র্যাকচারের পর আঙুলের সচলতা ও হাতের গ্রিপ উন্নত করার ব্যায়াম যন্ত্র।',
        'TheraBand Resistance Gear':
          'হাত ও পায়ের পেশি নিরাপদে শক্তিশালী করার জন্য ইলাস্টিক রেজিস্ট্যান্স ব্যান্ড।',
        'Dry Needling':
          'দীর্ঘদিনের পেশির টান ও ট্রিগার পয়েন্ট শিথিল করার ক্লিনিকাল পদ্ধতি।',
        'Therapeutic Tape Stripping':
          'জয়েন্টের সহায়তা, আরামদায়ক নড়াচড়া ও ফোলা কমাতে সহায়ক টেপিং।',
        Reflexology:
          'মানসিক প্রশান্তি ও আরামের জন্য ম্যানুয়াল প্রেশার থেরাপি।',
        'Manual Massage':
          'পেশির টান কমাতে এবং সক্রিয় ব্যায়ামের জন্য শরীরকে প্রস্তুত করতে হ্যান্ডস-অন থেরাপি।',
      },
    },
    practitioner: {
      leadLabel: 'প্রধান চিকিৎসক',
      experienceLine: '২০০৬ থেকে প্র্যাকটিস · ২০ বছরের ক্লিনিকাল অভিজ্ঞতা',
      eyebrow: 'চিকিৎসকের সাথে পরিচিত হোন',
      summary:
        '২০০৬ সাল থেকে Shanti Physiotherapy Centre পরিচালনা করে Ranjeet Kumar রানিগঞ্জে Orthopedic ব্যথা, সার্জারি-পরবর্তী সুস্থতা, Neurological সচলতা এবং বয়স্কদের ফিটনেসের জন্য যত্নশীল ব্যক্তিগত চিকিৎসা দিয়ে আসছেন।',
      experienceHeading: 'অভিজ্ঞতা',
      experienceValue: '২০০৬ থেকে (২০ বছর)',
      languagesHeading: 'কথোপকথনের ভাষা',
      bookConsultation: 'পরামর্শ বুক করুন',
      whatsappConsultation: 'WhatsApp-এ জিজ্ঞাসা করুন',
    },
    gallery: {
      eyebrow: 'ক্লিনিক গ্যালারি ও বাস্তব কাজ',
      heading: 'Shanti Physiotherapy Centre-এর ভেতরের ঝলক।',
      subtitle:
        'রানিগঞ্জের Ground Floor ক্লিনিকের আসল ছবি — গাইডেড এক্সারসাইজ, Electrotherapy যন্ত্রপাতি ও Rehabilitation সেশন।',
      realPhotosNote: 'ক্লিনিকের আসল ছবি · কোনো স্টক ছবি নয়',
      tabs: {
        all: 'সব ছবি',
        clinic: 'ক্লিনিক পরিসর',
        rehab: 'Guided Rehab',
        electrotherapy: 'Electrotherapy',
      },
      viewLarger: 'বড় করে দেখুন',
      closeLightbox: 'ছবি বন্ধ করুন',
      previousPhoto: 'আগের ছবি',
      nextPhoto: 'পরের ছবি',
      enquireCta: 'এটি সম্পর্কে জানুন',
      items: {
        'clinic-reception': {
          tag: 'ক্লিনিক পরিসর',
          title: 'রিসেপশন ডেস্ক — D.G. Complex',
          caption:
            '30 NSB Road (Marwari Hospital-এর বিপরীতে, Kumar Bazar, রানিগঞ্জ) ঠিকানায় আমাদের Ground Floor রিসেপশন ও QR পেমেন্ট ডেস্ক।',
          alt: 'রানিগঞ্জের Shanti Physiotherapy Centre-এর রিসেপশন ডেস্ক ও সাইনবোর্ড',
        },
        'swiss-ball-ranjeet': {
          tag: 'Guided Rehab',
          title: 'Swiss Ball স্পাইনাল মোবিলিটি',
          caption:
            'Ranjeet Kumar-এর তত্ত্বাবধানে থেরাপি বলে পিঠ ও কাঁধের নমনীয়তার জন্য নিয়ন্ত্রিত এক্সটেনশন স্ট্রেচ।',
          alt: 'Ranjeet Kumar থেরাপি বলে পিঠের স্ট্রেচিংয়ে সহায়তা করছেন',
        },
        'mid-thoracic-stretch': {
          tag: 'Guided Rehab',
          title: 'Mid-Thoracic মোবিলিটি স্ট্রেচ',
          caption:
            'পিঠের মাঝের অংশের শক্তভাব কমাতে নির্দেশিত স্ট্রেচিং — ওপরে দেওয়ালে Shoulder T-Pulley রয়েছে।',
          alt: 'Ranjeet Kumar রোগীকে Mid-Thoracic স্ট্রেচে সহায়তা করছেন, ওপরে Shoulder T-Pulley রয়েছে',
        },
        'wax-bath-therapy': {
          tag: 'Electrotherapy',
          title: 'Wax Bath Therapy (হাতের রিহ্যাব)',
          caption:
            'হাত ও কবজির ফ্র্যাকচার-পরবর্তী ছোট জয়েন্টের শক্তভাব কমাতে হালকা গরম প্যারাফিন তাপ থেরাপি।',
          alt: 'Shanti Physiotherapy Centre-এ বাম হাতের Wax Bath Therapy সেশন',
        },
        'pelvic-traction': {
          tag: 'Electrotherapy',
          title: 'Computerized Pelvic Traction',
          caption:
            'কোমরের নিচের অংশ ও ডিস্ক-জনিত সমস্যায় নিয়ন্ত্রিত ডিজিটাল মেকানিক্যাল ট্র্যাকশন সেশন।',
          alt: 'ক্লিনিকে Computerized Pelvic Traction সেশন নিচ্ছেন একজন রোগী',
        },
        'guided-back-extension': {
          tag: 'Guided Rehab',
          title: 'সহায়তায় Back Extension ব্যায়াম',
          caption:
            'মেরুদণ্ডের Rehabilitation-এর অংশ হিসেবে থেরাপি বলে তত্ত্বাবধানে করা এক্সটেনশন ব্যায়াম।',
          alt: 'ক্লিনিকে থেরাপি বলে সহায়তাপ্রাপ্ত Back Extension ব্যায়াম',
        },
      },
    },
    ratings: {
      eyebrow: 'রেটিং ও বিশ্বাস',
      heading: 'স্থানীয় রোগীদের কাছে ধারাবাহিকভাবে 5.0 রেটিংপ্রাপ্ত।',
      totalLabel: '380 মোট',
      totalSub: 'রেটিং ও রিভিউ',
      googleReviews: 'Google রিভিউ',
      justdialRatings: 'Justdial রেটিং',
      presenceHeading: 'অনলাইন উপস্থিতি (Verified)',
      verifiedListing: 'Verified লিস্টিং',
      plannerEyebrow: 'ভিড়ের সময় গাইড',
      plannerHeading: 'আসার সবচেয়ে ভালো সময়',
      quieterHeading: 'কম ভিড়ের সময়',
      quieterText: 'সকাল (বুধবার ছাড়া) ও সন্ধ্যা',
      peakHeading: 'বেশি ভিড়ের সময়',
      peakText: 'বুধবার সকাল/দুপুর এবং বৃহস্পতিবার থেকে শনিবার দুপুর',
      seniorHeading: 'Senior Hours',
      seniorSub: 'বয়স্কদের জন্য প্রতিদিন',
      swipeHint: 'সব সময় দেখতে টেবিলটি ডানে-বামে স্ক্রল করুন →',
      tableDay: 'দিন',
      tableMorning: 'সকাল (08:30–11:00)',
      tableMidday: 'বয়স্ক / দুপুর (11:00–05:00)',
      tableEvening: 'সন্ধ্যা (05:00–06:30)',
      cellQuieter: 'ফাঁকা',
      cellSenior: 'Senior',
      cellPeak: 'ভিড়',
      legendQuieter: 'কম অপেক্ষা',
      legendSenior: 'বয়স্কদের নির্দিষ্ট সময়',
      legendPeak: 'সাধারণত বেশি ভিড়',
      noteLabel: 'নোট:',
      directoryNote:
        'কিছু থার্ড-পার্টি ডিরেক্টরিতে 09:00 AM – 04:00 PM বা 10:00 AM – 10:00 PM দেখায়; আসার আগে কল করে সময় নিশ্চিত করে নেওয়া ভালো।',
    },
    fees: {
      eyebrow: 'ফি, পেমেন্ট ও সুবিধা',
      heading: 'স্বচ্ছ প্রাথমিক ফি এবং ক্লিনিকের সঠিক তথ্য।',
      badge: 'স্বচ্ছ প্রাথমিক দর',
      startingFeeLabel: 'প্রাথমিক ফি · ৪৫ মিনিট',
      feeNote:
        'এই প্রাথমিক দর সাধারণ Electrotherapy সেশনের জন্য প্রযোজ্য; দূরত্ব অনুযায়ী Home Visit-এর চার্জ ভিন্ন হতে পারে।',
      homeVisitBold: 'সমগ্র রানিগঞ্জে Home Visit:',
      homeVisitAfterTime: 'চূড়ান্ত চার্জ দূরত্ব ও সেশন প্ল্যানের ওপর নির্ভর করে।',
      paymentsHeading: 'গৃহীত পেমেন্ট মাধ্যম',
      paymentDetails: [
        { name: 'Google Pay', detail: 'দ্রুত কনট্যাক্টলেস UPI পেমেন্ট' },
        { name: 'NFC Mobile Payments', detail: 'ক্লিনিকে Tap-to-pay উপলব্ধ' },
        { name: 'Cash ও UPI', detail: 'সব প্রধান UPI অ্যাপ ও নগদ গৃহীত' },
      ],
      accessibilityHeading: 'যাতায়াত ও সুবিধা (Accessibility)',
      accessibilitySubtitle:
        'সঠিক তথ্য যাতে রোগী ও পরিবার কোনো অসুবিধা ছাড়াই পরিকল্পনা করতে পারেন।',
      yes: 'হ্যাঁ',
      no: 'না',
      accessibilityItems: [
        { label: 'Wheelchair-accessible প্রবেশপথ', detail: 'D.G. Complex-এর Ground Floor-এ প্রবেশ' },
        { label: 'Wheelchair-accessible বসার জায়গা', detail: 'সহজ অপেক্ষা ও বসার ব্যবস্থা' },
        { label: 'Wheelchair-accessible পার্কিং', detail: 'আলাদা পার্কিং ব্যবস্থা নেই' },
        { label: 'Wheelchair-accessible ওয়াশরুম', detail: 'ক্লিনিকে উপলব্ধ নয়' },
        { label: 'পাবলিক ওয়াশরুম সুবিধা', detail: 'ক্লিনিকে উপলব্ধ নয়' },
      ],
    },
    inlineBooking: {
      eyebrow: 'অ্যাপয়েন্টমেন্ট অনুরোধ',
      heading: 'এক মিনিটের মধ্যেই ক্লিনিক বা Home Visit স্লটের অনুরোধ করুন।',
      bodyBeforePhone:
        'পছন্দের তারিখ, সময় এবং পরামর্শের ভাষা বেছে নিন। আমরা একটি সাজানো WhatsApp বার্তা তৈরি করে দেব যা সরাসরি',
      bodyAfterPhone: ' নম্বরে পাঠাতে পারবেন।',
      seniorTitle: 'Senior Hours (বয়স্কদের সময়)',
      seniorSub: 'প্রতিদিন 11:00 AM – 05:00 PM',
      callTitle: 'সরাসরি কল করতে চান?',
      privacyNote:
        'V1-এ কোনো তথ্য বাইরের সার্ভারে সংরক্ষিত হয় না — আপনার তথ্য ব্রাউজারেই সাজিয়ে সরাসরি WhatsApp-এ খোলা হয়।',
    },
    bookingForm: {
      visitTypeLegend: 'ভিজিটের ধরন',
      inClinicTitle: 'ক্লিনিকে ভিজিট',
      homeVisitTitle: 'Home Visit (রানিগঞ্জ)',
      patientNameLabel: 'রোগীর নাম',
      patientNamePlaceholder: 'পুরো নাম',
      mobileLabel: 'মোবাইল নম্বর',
      languageLabel: 'পছন্দের ভাষা',
      conditionLabel: 'সমস্যা / চিকিৎসা',
      groupConditions: 'সমস্যা ও প্রোগ্রাম',
      groupEquipment: 'চিকিৎসা ও যন্ত্রপাতি',
      generalConsultation: 'General Physiotherapy Consultation',
      dateLabel: 'পছন্দের তারিখ',
      timeWindowLabel: 'পছন্দের সময়',
      notesLabel: 'সংক্ষিপ্ত নোট',
      optionalTag: '(ঐচ্ছিক)',
      notesPlaceholderHome: 'রানিগঞ্জের এলাকা বা Home Visit সংক্রান্ত তথ্য',
      notesPlaceholderClinic: 'ব্যথার সময়কাল, সাম্প্রতিক সার্জারি বা রেফারেল নোট',
      summaryHeading: 'অনুরোধের সারসংক্ষেপ',
      startingFeeInline: 'প্রাথমিক ফি: ₹250 / 45 মিনিট',
      inClinicShort: 'In-Clinic',
      homeVisitShort: 'Home Visit',
      prepareBtn: 'WhatsApp বুকিং বার্তা তৈরি করুন',
      sendNoteBeforePhone: 'WhatsApp-এ',
      sendNoteAfterPhone: ' নম্বরে পাঠানো হবে। এই পেজে কোনো অনলাইন পেমেন্ট নেওয়া হয় না।',
      readyHeading: 'অ্যাপয়েন্টমেন্ট অনুরোধ তৈরি',
      readyBodyBeforePhone: 'নিচে ট্যাপ করে সাজানো বার্তা WhatsApp-এ খুলুন — প্রাপক:',
      readyBodyAfterPhone: '।',
      sendWhatsAppBtn: 'WhatsApp-এ বুকিং পাঠান',
      editBtn: 'সম্পাদনা',
      errName: 'অনুগ্রহ করে রোগীর পুরো নাম লিখুন।',
      errMobile: 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।',
      errCondition: 'অনুগ্রহ করে একটি সমস্যা, প্রোগ্রাম বা চিকিৎসা বেছে নিন।',
      errDateMissing: 'অনুগ্রহ করে একটি তারিখ বেছে নিন।',
      errDatePast: 'অনুগ্রহ করে আজকের বা পরবর্তী কোনো তারিখ বেছে নিন।',
      errWindow: 'অনুগ্রহ করে একটি পছন্দের সময় বেছে নিন।',
    },
    bookingModal: {
      title: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      closeAria: 'বুকিং উইন্ডো বন্ধ করুন',
    },
    contact: {
      eyebrow: 'ঠিকানা, সময় ও সরাসরি যোগাযোগ',
      heading: 'Marwari Hospital-এর বিপরীতে, Kumar Bazar, রানিগঞ্জ।',
      addressHeading: 'ক্লিনিকের ঠিকানা',
      phonesHeading: 'ফোন নম্বরসমূহ',
      emailLabel: 'ইমেল',
      whatsappBadge: 'WhatsApp',
      phoneLabels: [
        'প্রধান ফোন ও WhatsApp',
        'বিকল্প ফোন (Facebook)',
        'Justdial হেল্পলাইন',
      ],
      openMaps: 'Google Maps-এ খুলুন',
      showMap: 'ম্যাপ দেখুন',
      hideMap: 'ম্যাপ লুকান',
      hoursHeading: 'ক্লিনিকের সময়সূচি',
      hoursSub: 'স্লট নিশ্চিত করতে অনুগ্রহ করে আগে কল করুন।',
      standardHoursLabel: 'সাধারণ ক্লিনিক সময়',
      clinicDays: 'সোমবার থেকে রবিবার',
      seniorHoursLabel: 'Senior Hours (বয়স্কদের সময়)',
      homeVisitHoursLabel: 'Home Visit সময়সূচি',
      homeVisitArea: 'সমগ্র রানিগঞ্জে',
      directoryNoteLabel: 'ডিরেক্টরি নোট:',
      directoryNote:
        'কিছু থার্ড-পার্টি ডিরেক্টরিতে 09:00 AM – 04:00 PM বা 10:00 AM – 10:00 PM দেখায়; আসার আগে কল করে সময় নিশ্চিত করে নেওয়া ভালো।',
      loadMap: 'ইন্টারঅ্যাক্টিভ ম্যাপ লোড করুন',
    },
    mobileBar: {
      ariaLabel: 'দ্রুত মোবাইল অপশন',
      call: 'কল',
      whatsapp: 'WhatsApp',
      directions: 'দিকনির্দেশ',
    },
    footer: {
      summary:
        '২০০৬ সাল থেকে Ranjeet Kumar, DPT (Dhakuria, Kolkata)-এর নেতৃত্বে। রানিগঞ্জে ক্লিনিক ও Home Visit সেবা।',
      languagesPrefix: 'ভাষা:',
      exploreHeading: 'তথ্য',
      contactHeading: 'যোগাযোগ ও ঠিকানা',
      links: {
        conditions: 'চিকিৎসাকৃত সমস্যা',
        equipment: 'চিকিৎসা ও যন্ত্রপাতি',
        practitioner: 'Ranjeet Kumar-এর পরিচিতি',
        gallery: 'ক্লিনিক গ্যালারি',
        ratings: 'রেটিং ও সময়',
        fees: 'ফি ও সুবিধা',
        book: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      },
      mapsDirections: 'Google Maps দিকনির্দেশ',
      disclaimer:
        'এই ওয়েবসাইটের তথ্য কেবল সাধারণ তথ্যের জন্য এবং এটি চিকিৎসা পরামর্শ, রোগ নির্ণয় বা ফলাফলের নিশ্চয়তা নয়। ব্যক্তিগত পরামর্শ ও Physiotherapy পরিকল্পনার জন্য সরাসরি সাক্ষাৎ প্রয়োজন।',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Appointment & Cancellation Policy',
    },
    policies: {
      privacy: {
        title: 'Privacy Policy (গোপনীয়তা নীতি)',
        updated: 'কার্যকর: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: '১. তথ্য পরিচালনা (V1 Static Website)',
            body: 'Shanti Physiotherapy Centre-এর এই ওয়েবসাইট কোনো বাইরের ডেটাবেসে রোগীর তথ্য বা পেমেন্ট বিবরণ সংরক্ষণ করে না। বুকিং ফর্মের তথ্য আপনার ব্রাউজারেই তৈরি হয় যাতে সরাসরি WhatsApp-এ (+91 94345 78627) পাঠাতে পারেন।',
          },
          {
            heading: '২. সরাসরি যোগাযোগ',
            body: 'আপনি যখন কল, ইমেল (ranjeetphysio1@gmail.com) বা WhatsApp করেন, তখন সেই তথ্য শুধুমাত্র অ্যাপয়েন্টমেন্ট ও Home Visit সমন্বয়ের জন্য ব্যবহৃত হয়।',
          },
          {
            heading: '৩. ভবিষ্যতে অনলাইন পেমেন্ট',
            body: 'ভবিষ্যতে Razorpay-এর মতো অনলাইন পেমেন্ট যুক্ত হলে চালু করার আগে এই নীতি হালনাগাদ করা হবে।',
          },
          {
            heading: '৪. যোগাযোগ',
            body: 'কোনো প্রশ্নের জন্য ranjeetphysio1@gmail.com অথবা +91 94345 78627 নম্বরে যোগাযোগ করুন।',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions (শর্তাবলী)',
        updated: 'কার্যকর: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: '১. কেবল সাধারণ তথ্য',
            body: 'এই ওয়েবসাইটের তথ্য কেবল সাধারণ তথ্যের জন্য; এটি চিকিৎসা পরামর্শ বা নিশ্চিত ফলাফলের গ্যারান্টি নয়।',
          },
          {
            heading: '২. অ্যাপয়েন্টমেন্ট নিশ্চিতকরণ',
            body: 'WhatsApp-এ অনুরোধ পাঠালেই স্লট স্বয়ংক্রিয়ভাবে নিশ্চিত হয় না; ক্লিনিক থেকে উত্তর পাওয়ার পরই সময় নিশ্চিত হবে।',
          },
          {
            heading: '৩. ফি ও সেবা',
            body: '₹250 (৪৫ মিনিট) প্রাথমিক দর সাধারণ Electrotherapy সেশনের জন্য। চূড়ান্ত খরচ মূল্যায়ন ও Home Visit দূরত্বের ওপর নির্ভর করে।',
          },
          {
            heading: '৪. জরুরি অবস্থা',
            body: 'এই ওয়েবসাইট জরুরি চিকিৎসার জন্য নয়। গুরুতর সমস্যায় অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।',
          },
        ],
      },
      cancellation: {
        title: 'Appointment & Cancellation Policy',
        updated: 'কার্যকর: ডিসেম্বর ২০২৬',
        sections: [
          {
            heading: '১. সময় পরিবর্তন বা বাতিল',
            body: 'ক্লিনিক অ্যাপয়েন্টমেন্ট বদলাতে বা বাতিল করতে চাইলে অনুগ্রহ করে +91 94345 78627 নম্বরে আগে জানান যাতে অন্য রোগীরা সময়টি ব্যবহার করতে পারেন।',
          },
          {
            heading: '২. Home Visit বাতিল',
            body: 'রানিগঞ্জে Home Visit স্থগিত বা বাতিল করতে হলে নির্ধারিত সময়ের (06:30 AM – 09:30 PM) আগে জানিয়ে দিন।',
          },
          {
            heading: '৩. রিফান্ড নীতি',
            body: 'V1 ওয়েবসাইটে কোনো অগ্রিম অনলাইন পেমেন্ট নেওয়া হয় না। ক্লিনিকে বা ভিজিটের সময় Google Pay, NFC, UPI বা নগদে পেমেন্ট করা হয়।',
          },
          {
            heading: '৪. যোগাযোগ',
            body: 'যেকোনো পরিবর্তনের জন্য +91 94345 78627 নম্বরে কল করুন বা ranjeetphysio1@gmail.com-এ ইমেল করুন।',
          },
        ],
      },
    },
  },
};
