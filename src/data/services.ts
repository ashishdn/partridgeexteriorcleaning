export type ServiceCategory =
  | 'all'
  | 'roof-gutter'
  | 'driveways-patios'
  | 'render-glass'
  | 'commercial';

export interface ExteriorService {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  startingPrice: number | null;
  priceLabel: string;
  metaNotes: string[];
  summary: string;
  deliverables: string[];
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
  estimateMin: number;
  estimateMax: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
  standard: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  service: string;
  beforeAfterOutcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_exterior_cleaning_1796203137656.jpg',
  alt: 'Detached brick and render home in Staffordshire after complete roof, fascia, and block-paved driveway restoration by Partridge Exterior Cleaning',
};

export const SERVICES: ExteriorService[] = [
  {
    id: 'roof-cleaning',
    number: '01',
    category: 'roof-gutter',
    categoryLabel: 'Roof & Gutter',
    title: 'Roof Cleaning & Moss Removal',
    startingPrice: 500,
    priceLabel: 'From £500',
    metaNotes: ['2-Year Warranty', 'HSE Biocide Soft Wash', 'Free Full Wash-Down'],
    summary:
      'Complete moss extraction tailored to your tile profile, followed by low-pressure high-temperature steam sanitising and an HSE-licensed biocide treatment to prevent regrowth.',
    deliverables: [
      'Manual tile-profiled scraping without harsh high-pressure blasting',
      'Low-pressure steam clean plus HSE-licensed biocide protection',
      'Complimentary wash-down of walls, gutters, fascias, and conservatory',
    ],
    imageSrc: '/src/assets/images/service_roof_cleaning_1796203137873.jpg',
    imageAlt: 'Side-by-side roof tile transformation showing heavy moss cleared back to clean terracotta tiles',
    featured: true,
    estimateMin: 500,
    estimateMax: 780,
  },
  {
    id: 'driveway-patio',
    number: '02',
    category: 'driveways-patios',
    categoryLabel: 'Driveways & Patios',
    title: 'Driveway & Patio Pressure Washing',
    startingPrice: 200,
    priceLabel: 'From £200',
    metaNotes: ['Block Paving & Stone', 'Black Spot Removal', 'Optional Re-Sanding'],
    summary:
      'Commercial rotary surface cleaning that lifts stubborn weeds, tyre marks, algae, and lichen black spots from block paving, Indian sandstone, tarmac, and resin drives.',
    deliverables: [
      'Even rotary surface wash with zero zebra-striping on stone or slabs',
      'Deep joint weed removal and optional kiln-dried re-sanding',
      'Edge-to-edge drainage clear-up so surrounding borders stay clean',
    ],
    imageSrc: '/src/assets/images/service_driveway_patio_1796203138145.jpg',
    imageAlt: 'Freshly pressure-washed block paving driveway and warm Indian sandstone garden patio',
    estimateMin: 200,
    estimateMax: 380,
  },
  {
    id: 'gutter-fascia',
    number: '03',
    category: 'roof-gutter',
    categoryLabel: 'Roof & Gutter',
    title: 'Gutter Clearing, Fascias & Soffits',
    startingPrice: 80,
    priceLabel: 'From £80',
    metaNotes: ['Gutters from £80', 'Fascias & Soffits from £120', 'Downpipe Unblocking'],
    summary:
      'High-reach vacuum gutter clearing ("Gutter Busters") to stop rainwater overflow and damp walls, paired with full uPVC fascia, soffit, and bargeboard whitening.',
    deliverables: [
      'Full clearing of packed leaves, turf, and moss from roof gutters',
      'Downpipe flow testing to prevent winter blockages and wall damp',
      'Bright-white restoration of weathered uPVC fascias, soffits, and trims',
    ],
    imageSrc: '/src/assets/images/service_gutter_fascia_1796203138635.jpg',
    imageAlt: 'Bright white uPVC fascias, soffits, and spotless black rainwater guttering on a brick home',
    estimateMin: 80,
    estimateMax: 220,
  },
  {
    id: 'render-conservatory',
    number: '04',
    category: 'render-glass',
    categoryLabel: 'Render & Glass',
    title: 'Render Soft Washing & Conservatories',
    startingPrice: 80,
    priceLabel: 'From £80',
    metaNotes: ['Conservatories from £80', 'Render from £200', '2-Hour Turnaround'],
    summary:
      'Gentle low-pressure soft washing for K-Rend, monocouche, and painted masonry alongside complete external glass and uPVC conservatory roof restorations.',
    deliverables: [
      'Eliminates green, red, and black biological staining on delicate render',
      'Full conservatory roof wash, decorative finial scrub, and beam wipe-down',
      'Streak-free pure water rinse across glass panels and frames',
    ],
    imageSrc: '/src/assets/images/service_render_conservatory_1796203138725.jpg',
    imageAlt: 'Spotless cream rendered British home rear elevation with sparkling clean glass conservatory roof',
    estimateMin: 80,
    estimateMax: 340,
  },
  {
    id: 'commercial-cleaning',
    number: '05',
    category: 'commercial',
    categoryLabel: 'Commercial',
    title: 'Commercial & Industrial Maintenance',
    startingPrice: null,
    priceLabel: 'Custom Quote',
    metaNotes: ['£10M Public Liability', 'RAMS Compliant', 'Out-of-Hours Available'],
    summary:
      'Scheduled and one-off exterior cleaning for retail units, hospitality venues, offices, and industrial estates across Staffordshire, Derbyshire, and Leicestershire.',
    deliverables: [
      'Cladding, signage, forecourt, and entrance walkway restoration',
      'Full Risk Assessments & Method Statements (RAMS) supplied upfront',
      'Flexible weekend or early-morning scheduling to avoid disruption',
    ],
    estimateMin: 450,
    estimateMax: 1400,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tile-Profiled Manual Moss Scrape',
    detail:
      'We begin by hand-scraping heavy moss and lichen using custom blades profiled to your exact roof tile, clearing valleys and ridges cleanly without cracking tiles.',
    standard: 'Zero destructive high-pressure roof blasting',
  },
  {
    number: '02',
    title: 'Low-Pressure High-Temp Steam Wash',
    detail:
      'Controlled steam sanitises deep-rooted spores and restores natural tile colour while keeping water pressure gentle on mortar, felt, and lead flashing.',
    standard: 'Gentle flow tailored to clay, slate, or concrete',
  },
  {
    number: '03',
    title: 'HSE-Licensed Biocide Soft Wash',
    detail:
      'We apply an approved professional biocide treatment that penetrates microscopic pores to stop moss, algae, and lichen returning—backed by our 2-year written warranty.',
    standard: '2-year moss-free roof warranty included',
  },
  {
    number: '04',
    title: 'Complimentary Full Property Wash-Down',
    detail:
      'Before packing up, every gutter is cleared and flushed, and all surrounding walls, fascias, windows, pathways, and conservatories are rinsed spotless.',
    standard: 'Spotless site handback guaranteed',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Martin & Claire Dawson',
    location: 'Burton-upon-Trent, DE13',
    service: 'Roof Clean & Gutter Clear',
    beforeAfterOutcome: 'Heavy 15-year moss build-up cleared in 1 day with spotless drive wash-down',
    quote:
      'Sid and his team arrived promptly at 8am, protected our conservatory roof, and transformed our mossy tiles back to brand new. Every gutter was cleared and our patio looked cleaner than when they arrived.',
  },
  {
    id: 't2',
    author: 'Graham Whittaker',
    location: 'Ashby-de-la-Zouch, LE65',
    service: 'Driveway & Indian Sandstone Patio',
    beforeAfterOutcome: 'Removed 6 years of black spot lichen and re-sanded 95m² block paving',
    quote:
      'Clear pricing from the start with no surprises. The black spots on our rear sandstone slabs had resisted DIY jet washing for years, and Sid lifted them completely in one afternoon.',
  },
  {
    id: 't3',
    author: 'Hannah Pemberton',
    location: 'Coalville, LE67',
    service: 'Fascias, Soffits & Conservatory Roof',
    beforeAfterOutcome: 'Green-stained white uPVC and polycarbonate roof restored in 2.5 hours',
    quote:
      'Polite, organised, and genuinely proud of their finish. Our white fascias and conservatory beams were dull and green from nearby trees—now the whole back of the house gleams.',
  },
];

export const SERVICE_AREAS = [
  'Burton-upon-Trent',
  'Ashby-de-la-Zouch',
  'Coalville',
  'Castle Donington',
  'Swadlincote',
  'Derby',
  'Lichfield',
  'Tamworth',
  'Uttoxeter',
  'Loughborough',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-pressure',
    question: 'Do you use high-pressure jet washing on roof tiles?',
    answer:
      'Never harsh high pressure. We scrape moss manually using profile-matched blades, then use low-pressure, high-temperature steam and an HSE-licensed biocide soft wash so mortar beds, pointing, and delicate tiles stay completely intact.',
  },
  {
    id: 'faq-warranty',
    question: 'What does the 2-year roof moss warranty cover?',
    answer:
      'Every full roof clean includes our written 2-year moss-free warranty. If moss or heavy algae growth returns within 24 months of treatment, we return and re-treat the affected areas at zero cost to you.',
  },
  {
    id: 'faq-mess',
    question: 'Will moss and dirt be left in our gutters or garden?',
    answer:
      'No. We clear all gutters and downpipes after scraping, bag and remove all roof debris, and finish every roof job with a complimentary wash-down of surrounding walls, windows, fascias, and paths.',
  },
  {
    id: 'faq-quote',
    question: 'How quickly can I receive an exact fixed quote?',
    answer:
      'Send your postcode and selected services using the quote builder below—or send photos via WhatsApp on 07701 328770. Most domestic quotes are confirmed the same working day with transparent fixed pricing.',
  },
];
