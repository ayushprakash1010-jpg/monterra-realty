export interface LifestyleBenefit {
  number: string;
  title: string;
  description: string;
}

export interface DemandDriver {
  number: string;
  title: string;
  description: string;
}

export interface FocusLocation {
  id: string;
  name: string;
  subtitle: string;
  distanceHint: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  details?: string;
  deliverablesTitle?: string;
  deliverables?: string[];
  image: string;
  imageAlt: string;
}

export interface LandFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const lifestyleBenefits: LifestyleBenefit[] = [
  {
    number: '01',
    title: 'Space and Privacy',
    description: 'More open surroundings and generous land buffers to enjoy your own pace of living.',
  },
  {
    number: '02',
    title: 'Connection with Nature',
    description: 'Green Sahyadri landscapes, cleaner air, and mornings shaped around outdoor living.',
  },
  {
    number: '03',
    title: 'Family Time',
    description: 'A dedicated personal sanctuary for unhurried weekends, gatherings, and seasonal holidays.',
  },
  {
    number: '04',
    title: 'Wellness and Relaxation',
    description: 'A calm retreat built to step away from metropolitan traffic and daily urban demands.',
  },
  {
    number: '05',
    title: 'Flexible Living',
    description: 'Adapted comfortably for short weekend escapes, remote work weeks, or extended stays.',
  },
  {
    number: '06',
    title: 'Property Ownership',
    description:
      'Long-term ownership of agricultural land or a second residence, subject to applicable ownership and land-use rules.',
  },
];

export const demandDrivers: DemandDriver[] = [
  {
    number: '01',
    title: 'Changing Lifestyle Preferences',
    description:
      'Families are placing greater value on open surroundings, greenery, privacy, and a healthier rhythm outside dense urban pockets.',
  },
  {
    number: '02',
    title: 'Work-from-Anywhere Culture',
    description:
      'Flexible work schedules allow professionals and founders to spend extended weekdays in peaceful countryside settings.',
  },
  {
    number: '03',
    title: 'Growing Interest in Land Ownership',
    description:
      'Agricultural parcels and farmhouse estates draw buyers seeking tangible space and personal use, subject to eligibility and applicable laws.',
  },
  {
    number: '04',
    title: 'Weekend and Holiday Living',
    description:
      'Drivable countryside destinations near Mumbai offer spontaneous escapes without flights or complex travel logistics.',
  },
  {
    number: '05',
    title: 'Evolving Property Investment Preferences',
    description:
      'Buyers evaluate real estate not solely on price, but equally on lifestyle utility, infrastructure access, and practical future use.',
  },
];

export const marketFigures = [
  {
    value: '$3B+',
    label: "Estimated value of India's luxury second-home market",
    source: 'ANAROCK estimates via Financial Express, Jan 2026',
  },
  {
    value: '20%+',
    label: 'Reported annual growth across the luxury second-home segment',
    source: 'Segment benchmark, not specific to Karjat–Pali land',
  },
  {
    value: '4.1 Lakh',
    label: "Residential units sold across India's top 8 cities in 2023 (+33% YoY)",
    source: 'Economic Survey 2023–24',
  },
];

export const focusLocations: FocusLocation[] = [
  {
    id: 'karjat',
    name: 'Karjat',
    subtitle: 'Sahyadri Foothills & Green Valleys',
    distanceHint: 'Accessible from Mumbai & Navi Mumbai',
    description:
      'Known for lush hills, scenic reservoirs, and year-round countryside charm, Karjat remains a sought-after corridor for agricultural parcels, farmhouse plots, and weekend homes.',
    highlights: ['Agricultural Land & Farm Plots', 'Ready Weekend Villas', 'Misty Mountain Views'],
    image: '/images/corridor-karjat.webp',
    imageAlt: 'Panoramic morning view of green Sahyadri hills and emerald water near Karjat',
  },
  {
    id: 'pali',
    name: 'Pali',
    subtitle: 'Raigad Countryside & Orchard Belt',
    distanceHint: 'Connected via Mumbai–Pune & Konkan corridors',
    description:
      'Surrounded by unspoiled natural terrain and tranquil village settings, Pali offers spacious opportunities for land ownership, fertile plantations, and bespoke farmhouse living.',
    highlights: ['Expansive Acreage Opportunities', 'Orchard & Plantation Estates', 'Low-Density Calm'],
    image: '/images/corridor-pali.webp',
    imageAlt: 'Expansive agricultural land bordered by dry stone walls and mango orchards in Pali, Raigad',
  },
  {
    id: 'nearby',
    name: 'Nearby Destinations',
    subtitle: 'Curated Peripheral Corridors',
    distanceHint: 'Evaluated per project suitability',
    description:
      'Beyond Karjat and Pali, we evaluate select land and residential opportunities in neighbouring micro-markets based on road access, infrastructure, and buyer brief.',
    highlights: ['Verified Road Access', 'Clear Ownership Status', 'Permitted Land-Use Alignment'],
    image: '/images/property-farm-plot.webp',
    imageAlt: 'Manicured multi-acre estate plot with paved approach road and lush hills in Raigad district',
  },
];

export const monterraAdvantages: AdvantageItem[] = [
  {
    title: 'Engineering-Led Approach',
    description:
      'Civil engineers and construction specialists evaluate terrain, drainage, soil stability, and structural feasibility before you commit.',
  },
  {
    title: 'Location-Focused Solutions',
    description:
      'Dedicated ground knowledge across Karjat, Pali, and nearby countryside destinations rather than scattered urban listings.',
  },
  {
    title: 'Documentation Coordination',
    description:
      'Structured coordination of revenue records, title due diligence, and legal review conducted through qualified professionals.',
  },
  {
    title: 'Construction Capabilities',
    description:
      'In-house planning across architectural layout, civil engineering, material sourcing, and on-site farmhouse execution.',
  },
  {
    title: 'End-to-End Continuity',
    description:
      'A single accountable point of coordination connecting land search, purchase formalities, and construction handover.',
  },
  {
    title: 'Transparency & Clarity',
    description:
      'Direct communication regarding property boundaries, documentation status, project budgets, and transaction timelines.',
  },
];

export const lifecycleCapabilities: string[] = [
  'Identifying verified land and countryside property opportunities',
  'Evaluating site topography, road access, and development feasibility',
  'Architectural layout and space planning tailored to the terrain',
  'Civil engineering, structural design, and site supervision',
  'Land record verification and sale-deed registration coordination',
  'Turnkey farmhouse and custom second-home handover',
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand Requirements',
    description: 'Align on your budget, preferred destination, ideal acreage or layout, and intended personal use.',
  },
  {
    step: '02',
    title: 'Explore Properties',
    description: 'Review shortlisted agricultural land, farmhouse plots, ready farmhouses, or weekend homes on site.',
  },
  {
    step: '03',
    title: 'Verify Documentation',
    description: 'Coordinate ownership extracts, encumbrance checks, and legal diligence through qualified professionals.',
  },
  {
    step: '04',
    title: 'Plan Development',
    description: 'Assess site feasibility, local land-use rules, architectural layout, and engineering estimates.',
  },
  {
    step: '05',
    title: 'Build & Handover',
    description: 'Complete registration formalities, oversee civil construction, and hand over your countryside home.',
  },
];

export const servicesList: ServiceItem[] = [
  {
    id: 'agricultural-land',
    number: '01',
    title: 'Agricultural Land Buying & Selling',
    tagline: 'Verified Acreage & Rural Land Advisory',
    summary:
      'Find suitable agricultural land and rural parcels across Karjat, Pali, and surrounding locations. We support both buyers and sellers with property discovery, guided site visits, fair negotiations, and transaction coordination.',
    details:
      'Our emphasis is on ensuring you clearly understand exact boundaries, ownership records, approach road access, and applicable agricultural land-use rules before taking the next step.',
    image: '/images/corridor-pali.webp',
    imageAlt: 'Fertile agricultural land and stone walls framed by distant hills in Pali',
  },
  {
    id: 'farmhouse-plots',
    number: '02',
    title: 'Farmhouse Land & Plot Purchase',
    tagline: 'Countryside Parcels Assessed for Future Building',
    summary:
      'Looking for an open parcel to shape your future farmhouse? We help you evaluate plot options aligned with your location preference, budget, road connectivity, and ground feasibility.',
    details:
      'Before any construction concept is drawn up, our team guides you through applicable local permissions, setbacks, and land-use considerations specific to the plot.',
    image: '/images/property-farm-plot.webp',
    imageAlt: 'Elevated view of a manicured countryside farmhouse plot with stone wall and approach road',
  },
  {
    id: 'farmhouse-construction',
    number: '03',
    title: 'Farmhouse Construction & Development',
    tagline: 'Civil Engineering & Turnkey Site Execution',
    summary:
      'Turn raw land into a thoughtfully engineered countryside sanctuary. Backed by experienced civil engineers and project managers, we coordinate the complete build lifecycle.',
    deliverablesTitle: 'Scope of Development Assistance',
    deliverables: [
      'Architectural planning and site-responsive design',
      'Topographical assessment and development planning',
      'Civil and structural construction execution',
      'Material sourcing and vendor coordination',
      'Dedicated on-site supervision and quality control',
      'Interior, landscape, and finishing coordination',
    ],
    image: '/images/service-construction.webp',
    imageAlt: 'Stone masonry and warm teakwood courtyard farmhouse carefully crafted around mature trees',
  },
  {
    id: 'second-homes',
    number: '04',
    title: 'Second Homes & Holiday Homes',
    tagline: 'Ready-to-Own Weekend Retreats',
    summary:
      'Step straight into countryside living without managing a build from scratch. Explore ready-to-own second homes, gated weekend villas, and tranquil holiday properties across Karjat, Pali, and nearby destinations.',
    details:
      'Whether your priority is family weekends, serene nature views, or long-term lifestyle comfort, we curate built options suited to your requirements and budget.',
    image: '/images/property-pool-villa.webp',
    imageAlt: 'Ready-to-own boutique weekend villa with basalt stone pool and mountain backdrop',
  },
  {
    id: 'second-home-planning',
    number: '05',
    title: 'Second Home Planning & Construction',
    tagline: 'Bespoke Homes Crafted from the Ground Up',
    summary:
      'Prefer to design a personalised retreat rather than acquire an existing villa? We guide you from initial spatial concept to final key handover.',
    deliverablesTitle: 'Custom Planning & Build Stages',
    deliverables: [
      'Concept and bespoke architectural design',
      'Functional space planning and indoor-outdoor layout',
      'Civil engineering and structural compliance',
      'Construction scheduling and project management',
      'Finishing touches and final handover coordination',
    ],
    image: '/images/modern-retreat.webp',
    imageAlt: 'Contemporary glass and lime-plaster courtyard holiday residence surrounded by lush green lawns',
  },
  {
    id: 'documentation-legal',
    number: '06',
    title: 'Property Documentation & Legal Coordination',
    tagline: 'Structured Due Diligence & Registration Clarity',
    summary:
      'Clear paperwork underpins every confident land or farmhouse acquisition. We streamline documentation coordination while independent checks are performed before any financial commitment.',
    deliverablesTitle: 'Documentation Steps We Coordinate',
    deliverables: [
      'Relevant ownership chains and historical title records',
      'Revenue document coordination (including land extracts)',
      'Encumbrance and statutory due diligence checks',
      'Applicable land-use classification and permission checks',
      'Independent legal verification through qualified advocates',
      'Sale deed preparation and registration coordination',
    ],
    image: '/images/engineering-planning.webp',
    imageAlt: 'Architectural contour plans, stone samples, and survey documents on a warm timber table',
  },
  {
    id: 'residential-commercial',
    number: '07',
    title: 'Residential & Commercial Real Estate',
    tagline: 'Selected Urban & Peripheral Mandates',
    summary:
      'Alongside our core focus on agricultural land, farmhouses, and weekend homes, MONTERRA REALTY also advises clients on select residential and commercial real estate opportunities.',
    details:
      'We support curated property sourcing, acquisition or divestment advisory, and development coordination aligned with client objectives.',
    image: '/images/hero-estate.webp',
    imageAlt: 'Warm stone and teak residential development nestled against lush foothills',
  },
];

export const landFaqs: LandFaqItem[] = [
  {
    id: 'ownership-rules',
    question: 'Who is eligible to buy agricultural land or a farmhouse plot in Maharashtra?',
    answer:
      'Agricultural land acquisition in Maharashtra is governed by state tenancy and land-use regulations. Eligibility depends on the land classification (Agricultural vs. Non-Agricultural / NA sanctioned plots) and buyer status under applicable law. MONTERRA REALTY helps clarify land classification upfront and coordinates legal verification through qualified advocates before you commit.',
  },
  {
    id: 'documentation-checks',
    question: 'What property and revenue records are reviewed before a transaction?',
    answer:
      'We coordinate relevant ownership chains, 7/12 extracts and mutation entries, encumbrance checks, boundary demarcation, legal road-access rights, and permitted land-use records—working alongside qualified legal professionals for independent title due diligence and sale-deed registration.',
  },
  {
    id: 'why-engineers',
    question: 'Why does MONTERRA REALTY involve civil engineers during property selection?',
    answer:
      'Countryside plots around Karjat and Pali vary widely in slope, monsoon runoff, soil bearing capacity, and utility feasibility. Our civil engineering team evaluates site topography, drainage, access road stability, and realistic build costs before purchase—reducing unexpected development hurdles later.',
  },
  {
    id: 'ready-vs-custom',
    question: 'Should I choose a ready-to-own weekend villa or build from the ground up?',
    answer:
      'Ready farmhouses and weekend villas offer immediate personal use without managing timelines. Buying a vetted plot and building with MONTERRA REALTY suits owners wanting tailored room layouts, outdoor verandas, and material choices around existing trees—with end-to-end architectural and site supervision.',
  },
  {
    id: 'visit-scheduling',
    question: 'How are site visits across Karjat and Pali arranged?',
    answer:
      'Once we understand your budget, preferred travel distance from Mumbai, and intended use via our enquiry form or consultation call, we curate a focused shortlist and schedule accompanied site visits—typically 1.5 to 2.5 hours from Mumbai via Atal Setu or the Expressway.',
  },
];

export const footerExpertiseLinks = [
  { label: 'Agricultural Land', to: '/properties?category=Agricultural+Land' },
  { label: 'Farmhouse Development', to: '/services#farmhouse-construction' },
  { label: 'Second Homes', to: '/properties?category=Second+Homes+%26+Weekend+Villas' },
  { label: 'Holiday Homes', to: '/services#second-homes' },
  { label: 'Property Documentation', to: '/services#documentation-legal' },
  { label: 'Construction Services', to: '/services#second-home-planning' },
];
