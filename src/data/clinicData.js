export const TREATMENT_CATEGORIES = [
  'All',
  'Facial & Glow',
  'Acne & Pigmentation',
  'Laser & Anti-Aging',
];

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
    idealFor: ['Dullness & Dehydration', 'Enlarged Pores'],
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
    idealFor: ['Dullness & Dehydration'],
    skinTypes: ['Dry / Sensitive', 'Normal / Mature', 'Combination'],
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
    badge: 'Dermatologist Favorite',
    downtime: '2–3 days light flaking',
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
    idealFor: ['Enlarged Pores & Uneven Texture', 'Acne Marks & Pigmentation'],
    skinTypes: ['Oily / Acne-Prone', 'Combination'],
    downtimeLevel: 'none',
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
    benefit: 'Fractional RF microneedling that stimulates deep dermal collagen to soften scars and lift laxity.',
    badge: 'Deep Renewal',
    downtime: '24–48 hrs mild redness',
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
    idealFor: ['Fine Lines & Loss of Firmness'],
    skinTypes: ['Normal / Mature', 'Dry / Sensitive', 'Combination'],
    downtimeLevel: 'none',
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

    // Fine-tune sensible clinical pairings
    if (concern === 'Acne Marks & Pigmentation' && downtime === 'none' && treatment.id === 'carbon-laser-peel') {
      score += 2;
    }
    if (concern === 'Acne Marks & Pigmentation' && downtime === 'moderate' && treatment.id === 'chemical-peel') {
      score += 3;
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

export const TIME_SLOTS = ['10:30 AM', '1:00 PM', '4:30 PM', '6:00 PM'];
