export const TREATMENT_CATEGORIES = [
  'All',
  'Facial & Glow',
  'Acne & Pigmentation',
  'Laser & Anti-Aging',
];

export function formatInr(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getPlanPrice(singlePrice, planMode) {
  if (planMode === '3-session') {
    return Math.round((singlePrice * 3 * 0.85) / 100) * 100;
  }
  return singlePrice;
}

export const TREATMENTS = [
  {
    id: 'hydrafacial-md',
    name: 'HydraFacial MD',
    category: 'Facial & Glow',
    duration: '45 mins',
    price: 4500,
    priceFormatted: '₹4,500',
    benefit: 'Vortex-fusion cleansing, gentle exfoliation, and hyaluronic infusion for instant glass-skin luminosity.',
    badge: 'Most Booked',
    downtime: 'Zero downtime',
    cadence: 'Every 4 weeks or 48 hrs before events',
    preCare: 'Pause retinoids and AHA/BHA exfoliants 48 hours prior.',
    idealFor: ['Dullness & Dehydration', 'Enlarged Pores & Uneven Texture'],
    skinTypes: ['Dry / Sensitive', 'Combination', 'Normal / Mature', 'Oily / Acne-Prone'],
    downtimeLevel: 'none',
  },
  {
    id: 'signature-glass-medi-facial',
    name: 'Bespoke Glass-Skin Medi-Facial',
    category: 'Facial & Glow',
    duration: '60 mins',
    price: 5200,
    priceFormatted: '₹5,200',
    benefit: 'Barrier-repairing peptide serum infusion paired with cryo-lymphatic drainage and red LED phototherapy.',
    badge: 'Event-Ready',
    downtime: 'Zero downtime',
    cadence: 'Monthly maintenance or bridal prep',
    preCare: 'Arrive makeup-free if possible; avoid waxing for 5 days prior.',
    idealFor: ['Dullness & Dehydration'],
    skinTypes: ['Dry / Sensitive', 'Normal / Mature', 'Combination'],
    downtimeLevel: 'none',
  },
  {
    id: 'micro-infusion-vit-c',
    name: 'Micro-Infusion Vitamin C Therapy',
    category: 'Facial & Glow',
    duration: '40 mins',
    price: 3800,
    priceFormatted: '₹3,800',
    benefit: 'Clinical L-ascorbic acid and niacinamide infusion with ultrasonic penetration for sun-stressed radiance.',
    badge: 'Zero Downtime',
    downtime: 'Zero downtime',
    cadence: 'Every 3–4 weeks (3-session cycle)',
    preCare: 'Apply broad-spectrum SPF 50 daily for 1 week before visit.',
    idealFor: ['Dullness & Dehydration', 'Acne Marks & Pigmentation'],
    skinTypes: ['Dry / Sensitive', 'Combination', 'Normal / Mature'],
    downtimeLevel: 'none',
  },
  {
    id: 'chemical-peel',
    name: 'Illuminating Chemical Peel',
    category: 'Acne & Pigmentation',
    duration: '30 mins',
    price: 2500,
    priceFormatted: '₹2,500',
    benefit: 'Medical-grade mandelic and salicylic resurfacing to clear active breakouts and fade post-acne marks.',
    badge: 'Dermatologist Pick',
    downtime: '2–3 days light flaking',
    cadence: '3–4 sessions spaced 21 days apart',
    preCare: 'Discontinue prescription tretinoin 5 days before peel.',
    idealFor: ['Acne Marks & Pigmentation', 'Enlarged Pores & Uneven Texture'],
    skinTypes: ['Oily / Acne-Prone', 'Combination'],
    downtimeLevel: 'moderate',
  },
  {
    id: 'carbon-laser-peel',
    name: 'Carbon Spectra Detox Peel',
    category: 'Acne & Pigmentation',
    duration: '40 mins',
    price: 4200,
    priceFormatted: '₹4,200',
    benefit: 'Activated medical carbon with Q-switched laser energy to refine congested pores and balance sebum.',
    badge: 'Zero Downtime',
    downtime: 'Zero downtime',
    cadence: '3 sessions spaced 3 weeks apart',
    preCare: 'Avoid direct midday tanning for 7 days prior.',
    idealFor: ['Enlarged Pores & Uneven Texture', 'Acne Marks & Pigmentation'],
    skinTypes: ['Oily / Acne-Prone', 'Combination'],
    downtimeLevel: 'none',
  },
  {
    id: 'fractional-scar-resurfacing',
    name: 'Fractional Acne Scar Laser',
    category: 'Acne & Pigmentation',
    duration: '50 mins',
    price: 7500,
    priceFormatted: '₹7,500',
    benefit: 'Non-ablative erbium laser remodeling that softens boxcar/rolling acne scars and refines skin grain.',
    badge: 'Scar Precision',
    downtime: '24–48 hrs mild redness',
    cadence: '3–5 sessions spaced 4–6 weeks apart',
    preCare: 'Topical numbing applied in-suite 30 mins before laser.',
    idealFor: ['Enlarged Pores & Uneven Texture', 'Acne Marks & Pigmentation'],
    skinTypes: ['Oily / Acne-Prone', 'Combination', 'Normal / Mature'],
    downtimeLevel: 'minimal',
  },
  {
    id: 'laser-toning',
    name: 'Q-Switched Laser Toning',
    category: 'Laser & Anti-Aging',
    duration: '45 mins',
    price: 5500,
    priceFormatted: '₹5,500',
    benefit: 'US-FDA approved pico-precision laser targeting stubborn melasma, sun spots, and uneven tone.',
    badge: 'US-FDA Approved',
    downtime: 'Minimal (few hours warmth)',
    cadence: '4–6 sessions every 2–3 weeks',
    preCare: 'Continue prescribed barrier moisturizer; strict SPF post-care.',
    idealFor: ['Acne Marks & Pigmentation', 'Dullness & Dehydration'],
    skinTypes: ['Dry / Sensitive', 'Combination', 'Normal / Mature', 'Oily / Acne-Prone'],
    downtimeLevel: 'minimal',
  },
  {
    id: 'rf-microneedling',
    name: 'Morpheus Collagen Remodeling',
    category: 'Laser & Anti-Aging',
    duration: '60 mins',
    price: 12500,
    priceFormatted: '₹12,500',
    benefit: 'Fractional RF microneedling that stimulates deep dermal collagen to soften fine lines and lift laxity.',
    badge: 'Deep Renewal',
    downtime: '24–48 hrs mild redness',
    cadence: '3 sessions spaced 4–6 weeks apart',
    preCare: 'Avoid blood-thinning supplements 48 hrs prior; numbing included.',
    idealFor: ['Fine Lines & Loss of Firmness', 'Enlarged Pores & Uneven Texture'],
    skinTypes: ['Normal / Mature', 'Combination', 'Oily / Acne-Prone'],
    downtimeLevel: 'minimal',
  },
  {
    id: 'hifu-contouring',
    name: 'Ultraformer HIFU Contour Lift',
    category: 'Laser & Anti-Aging',
    duration: '50 mins',
    price: 14000,
    priceFormatted: '₹14,000',
    benefit: 'Non-invasive focused ultrasound energy to sculpt the jawline and tighten brow & cheek contours.',
    badge: 'Zero Downtime',
    downtime: 'Zero downtime',
    cadence: 'Annual lift or 2 sessions 90 days apart',
    preCare: 'No special downtime prep; walk straight out to meetings.',
    idealFor: ['Fine Lines & Loss of Firmness'],
    skinTypes: ['Normal / Mature', 'Dry / Sensitive', 'Combination'],
    downtimeLevel: 'none',
  },
];

export const CLINICAL_CASES = [
  {
    id: 'pigmentation-glow',
    label: 'Pigmentation & Glow',
    afterTag: 'After · 8 Weeks',
    headline: 'Visible Clarity Without Compromising Your Skin Barrier',
    summary:
      'Unretouched standardized clinical lighting comparison. This patient completed a structured 8-week protocol combining gentle pigment laser toning with barrier-replenishing HydraFacial sessions.',
    points: [
      'Protocol: 4 × Q-Switched Laser Toning + 2 × HydraFacial MD',
      'Target Concerns: Post-inflammatory pigmentation & dull skin tone',
      'Downtime Experienced: Zero social downtime between visits',
    ],
    metrics: [
      { label: 'Tone Evenness', value: '+84%' },
      { label: 'Pore Refinement', value: '+62%' },
    ],
    ctaLabel: 'Book Laser Toning',
    treatmentId: 'laser-toning',
  },
  {
    id: 'acne-pores',
    label: 'Acne & Pores',
    afterTag: 'After · 6 Weeks',
    headline: 'Refined Pore Architecture & Calmed Sebum Activity',
    summary:
      'Designed for breakout-prone skin with lingering post-acne marks. Activated carbon laser detox pairs with gentle mandelic resurfacing to unclog pores while keeping sensitivity low.',
    points: [
      'Protocol: 3 × Carbon Spectra Detox Peel + 1 × Mandelic Peel',
      'Target Concerns: Congested T-zone pores & post-acne erythema',
      'Downtime Experienced: Mild 12-hour glow flush only',
    ],
    metrics: [
      { label: 'Active Congestion', value: '-78%' },
      { label: 'Texture Smoothness', value: '+71%' },
    ],
    ctaLabel: 'Book Carbon Detox Peel',
    treatmentId: 'carbon-laser-peel',
  },
  {
    id: 'collagen-lift',
    label: 'Collagen & Lift',
    afterTag: 'After · 12 Weeks',
    headline: 'Subtle Jawline Definition & Restored Dermal Bounce',
    summary:
      'For early laxity and fine cheek lines without injectables. Focused ultrasound and RF microneedling stimulate your skin’s own type-I collagen over 12 weeks.',
    points: [
      'Protocol: 1 × Ultraformer HIFU + 2 × Morpheus RF Remodeling',
      'Target Concerns: Early lower-face laxity & fine periorbital lines',
      'Downtime Experienced: 24-hour mild warmth after RF sessions',
    ],
    metrics: [
      { label: 'Elasticity Index', value: '+69%' },
      { label: 'Jawline Contour', value: 'Visible Lift' },
    ],
    ctaLabel: 'Book HIFU Contour Lift',
    treatmentId: 'hifu-contouring',
  },
];

export const QUIZ_STEPS = [
  {
    id: 'concern',
    stepLabel: 'Step 01 of 03',
    question: 'What is your primary skin goal right now?',
    subtitle: 'Select the outcome that matters most for your upcoming skin plan.',
    options: [
      {
        value: 'Dullness & Dehydration',
        title: 'Dullness & Dehydration',
        detail: 'Restore natural radiance, plumpness, and barrier hydration',
      },
      {
        value: 'Acne Marks & Pigmentation',
        title: 'Acne Marks & Pigmentation',
        detail: 'Target uneven tone, melasma, sun spots, or active congestion',
      },
      {
        value: 'Fine Lines & Loss of Firmness',
        title: 'Fine Lines & Loss of Firmness',
        detail: 'Boost collagen density, elasticity, and sculpted facial contours',
      },
      {
        value: 'Enlarged Pores & Uneven Texture',
        title: 'Enlarged Pores & Uneven Texture',
        detail: 'Smooth textural irregularities and refine visibly congested pores',
      },
    ],
  },
  {
    id: 'skinType',
    stepLabel: 'Step 02 of 03',
    question: 'How does your skin typically behave?',
    subtitle: 'Our dermatologists calibrate active strengths and wavelengths to your barrier.',
    options: [
      {
        value: 'Dry / Sensitive',
        title: 'Dry or Reactive',
        detail: 'Feels tight after cleansing or flushes easily with strong actives',
      },
      {
        value: 'Oily / Acne-Prone',
        title: 'Oily or Breakout-Prone',
        detail: 'Midday shine in the T-zone with occasional congestion or blemishes',
      },
      {
        value: 'Combination',
        title: 'Combination',
        detail: 'Balanced cheeks with slight oiliness across forehead and nose',
      },
      {
        value: 'Normal / Mature',
        title: 'Balanced or Mature',
        detail: 'Generally calm barrier seeking firmness, brightness, and prevention',
      },
    ],
  },
  {
    id: 'downtime',
    stepLabel: 'Step 03 of 03',
    question: 'What recovery window fits your schedule?',
    subtitle: 'We tailor protocols from lunch-hour radiance to deeper dermal renewal.',
    options: [
      {
        value: 'none',
        title: 'Zero Downtime',
        detail: 'Event-ready immediately — walk out glowing with zero redness',
      },
      {
        value: 'minimal',
        title: 'Minimal (24–48 Hours)',
        detail: 'Light post-laser warmth or subtle flush is completely fine',
      },
      {
        value: 'moderate',
        title: 'Results-First (2–4 Days)',
        detail: 'Open to mild micro-flaking for accelerated pigment & pore clearing',
      },
    ],
  },
];

export function recommendTreatment(answers) {
  const { concern, skinType, downtime } = answers;

  let best = TREATMENTS[0];
  let bestScore = -1;

  for (const treatment of TREATMENTS) {
    let score = 0;
    if (treatment.idealFor.includes(concern)) score += 5;
    if (treatment.skinTypes.includes(skinType)) score += 3;
    if (treatment.downtimeLevel === downtime) {
      score += 4;
    } else if (downtime === 'moderate' && treatment.downtimeLevel === 'minimal') {
      score += 2;
    } else if (downtime === 'minimal' && treatment.downtimeLevel === 'none') {
      score += 2;
    }

    if (concern === 'Acne Marks & Pigmentation' && downtime === 'none' && treatment.id === 'carbon-laser-peel') {
      score += 2;
    }
    if (concern === 'Acne Marks & Pigmentation' && downtime === 'moderate' && treatment.id === 'chemical-peel') {
      score += 3;
    }
    if (concern === 'Enlarged Pores & Uneven Texture' && downtime === 'minimal' && treatment.id === 'fractional-scar-resurfacing') {
      score += 2;
    }
    if (concern === 'Fine Lines & Loss of Firmness' && downtime === 'none' && treatment.id === 'hifu-contouring') {
      score += 3;
    }
    if (concern === 'Fine Lines & Loss of Firmness' && downtime !== 'none' && treatment.id === 'rf-microneedling') {
      score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      best = treatment;
    }
  }

  const downtimeLabel =
    downtime === 'none'
      ? 'zero social downtime'
      : downtime === 'minimal'
      ? 'minimal 24–48 hr recovery'
      : 'accelerated results-focused renewal';

  return {
    treatment: best,
    rationale: `Matched for ${concern.toLowerCase()} on ${skinType.toLowerCase()} skin with ${downtimeLabel}.`,
  };
}

export const DOCTOR_PROFILE = {
  name: 'Dr. Ananya Rao',
  credentials: 'MD Dermatology, Venereology & Leprology · 12+ Years Experience',
  role: 'Founder & Medical Director',
  certifications: [
    'Board-Certified Dermatologist (IADVL)',
    'International Fellow — American Academy of Dermatology',
    'US-FDA Laser & Energy-Device Safety Certified',
    '10,000+ Clinical Aesthetic Procedures Performed',
  ],
  philosophy:
    'True aesthetic medicine should never look overdone. Our goal is quiet restoration — strengthening your skin barrier, calming inflammation, and honoring your natural facial architecture using only peer-reviewed, US-FDA cleared protocols.',
};

export const PATIENT_REVIEWS = [
  {
    id: 'rev-1',
    patient: 'Meera Kapoor',
    initials: 'MK',
    treatmentName: 'HydraFacial MD',
    category: 'Facial & Glow',
    date: '2 weeks ago',
    rating: 5,
    quote:
      'Booked HydraFacial MD three days before my sister’s wedding. Zero redness, my makeup sat like silk, and the clinic feels more like an architectural sanctuary than a doctor’s office.',
  },
  {
    id: 'rev-2',
    patient: 'Rohan Malhotra',
    initials: 'RM',
    treatmentName: 'Illuminating Chemical Peel',
    category: 'Acne & Pigmentation',
    date: '1 month ago',
    rating: 5,
    quote:
      'Dr. Rao didn’t push unnecessary packages. Two sessions of the mandelic peel cleared stubborn jawline marks I had struggled with for years, with transparent pricing upfront.',
  },
  {
    id: 'rev-3',
    patient: 'Ishita Verma',
    initials: 'IV',
    treatmentName: 'Q-Switched Laser Toning',
    category: 'Laser & Anti-Aging',
    date: '3 weeks ago',
    rating: 5,
    quote:
      'After trying every brightening serum on the market for melasma, four gentle Laser Toning sessions visibly lifted my cheek pigmentation without irritating my sensitive skin.',
  },
  {
    id: 'rev-4',
    patient: 'Natasha Deshmukh',
    initials: 'ND',
    treatmentName: 'Bespoke Glass-Skin Medi-Facial',
    category: 'Facial & Glow',
    date: '1 month ago',
    rating: 5,
    quote:
      'Every step was explained clearly, from the barrier scan to the LED calibration. My dehydrated skin felt supple and luminous for weeks afterward.',
  },
  {
    id: 'rev-5',
    patient: 'Vikramaditya Sen',
    initials: 'VS',
    treatmentName: 'Ultraformer HIFU Contour Lift',
    category: 'Laser & Anti-Aging',
    date: '6 weeks ago',
    rating: 5,
    quote:
      'Subtle, natural jawline definition with zero downtime—I went straight back to client meetings the same afternoon. Subtlety and clinical precision at its best.',
  },
  {
    id: 'rev-6',
    patient: 'Aarohi Nair',
    initials: 'AN',
    treatmentName: 'Carbon Spectra Detox Peel',
    category: 'Acne & Pigmentation',
    date: '2 months ago',
    rating: 5,
    quote:
      'My T-zone pores looked visibly tighter after session one. Hygienic suites, punctual appointments, and calm, unhurried care.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Are your laser and peel protocols safe for Indian & melanin-rich skin tones?',
    answer:
      'Yes. All devices—including our US-FDA cleared Q-Switched pico laser and fractional RF platforms—are specifically calibrated for Fitzpatrick skin types III–V to clear pigment and stimulate collagen without triggering rebound hyperpigmentation.',
  },
  {
    question: 'Is the ₹1,500 consultation fee adjusted if I proceed with a treatment?',
    answer:
      'Yes. When you proceed with any in-clinic treatment on the same day or within 14 days of your consultation with Dr. Ananya Rao, your consultation fee is 100% credited toward your session or 3-session plan.',
  },
  {
    question: 'Do treatments like Morpheus RF or Laser Toning hurt?',
    answer:
      'Laser Toning and HydraFacial MD feel like a warm facial massage with zero discomfort. For deeper collagen sessions like Morpheus RF or Fractional Acne Scar Laser, we apply medical-grade topical numbing cream in your private suite for 30 minutes beforehand.',
  },
  {
    question: 'How does the Video Consultation work if I am outside Mumbai or short on time?',
    answer:
      'After booking a Video Consult, you receive an encrypted HD link 30 minutes prior plus an optional upload guide for natural-light skin photos. Dr. Rao evaluates your barrier, designs a prescription-grade AM/PM routine, and maps out in-clinic options if desired.',
  },
  {
    question: 'Can I reschedule or switch between Single Session and a 3-Session Plan?',
    answer:
      'Appointments can be rescheduled or canceled at zero charge up to 12 hours prior. You can also upgrade any single session to a 3-Session Plan (15% savings) right after your skin assessment.',
  },
];

export const TIME_SLOTS = ['10:30 AM', '1:00 PM', '4:30 PM', '6:00 PM'];
