export type PropertyCategory =
  | 'Agricultural Land'
  | 'Farmhouse Plots'
  | 'Ready Farmhouses'
  | 'Second Homes & Weekend Villas'
  | 'Residential Plots'
  | 'Selected Residential & Commercial Properties';

export type CorridorLocation = 'Karjat' | 'Pali' | 'Nearby Destinations';

export interface PropertyListing {
  id: string;
  name: string;
  locationLabel: string;
  corridor: CorridorLocation;
  category: PropertyCategory;
  propertyType: string;
  landArea: string;
  price: string;
  roadAccess: string;
  waterAvailability: string;
  electricity: string;
  documentationStatus: string;
  isIllustrative: boolean;
  diagramType?: 'documentation' | 'plot-layout' | 'advisory';
  highlights: string;
  keyFeatures: string[];
  connectivityNote: string;
  images: {
    src: string;
    caption: string;
  }[];
}

export const propertyCategories: PropertyCategory[] = [
  'Agricultural Land',
  'Farmhouse Plots',
  'Ready Farmhouses',
  'Second Homes & Weekend Villas',
  'Residential Plots',
  'Selected Residential & Commercial Properties',
];

export const corridorLocations: CorridorLocation[] = [
  'Karjat',
  'Pali',
  'Nearby Destinations',
];

/**
 * Curated illustrative listings structured around MONTERRA REALTY's Property Listing Template.
 * Replace with verified live property data prior to publishing specific commercial offers.
 */
export const propertiesData: PropertyListing[] = [
  {
    id: 'karjat-foothills-villa',
    name: 'Sahyadri Foothill Farmhouse (Sample)',
    locationLabel: 'Karjat Foothills, Raigad',
    corridor: 'Karjat',
    category: 'Ready Farmhouses',
    propertyType: 'Ready Farmhouse',
    landArea: 'e.g. 0.5 – 2 Acres (20–80 Gunthas)',
    price: 'Shared Per Live Mandate',
    roadAccess: 'Approach-road width confirmed on site dossier',
    waterAvailability: 'Borewell / storage details checked per property',
    electricity: 'Power connection status disclosed per listing',
    documentationStatus: 'Checklist Format — Title, 7/12 & permitted use reviewed before viewing',
    isIllustrative: true,
    highlights:
      'Example listing format for a ready farmhouse around mature trees with stone-and-teak finishes, hill views, and gated access.',
    keyFeatures: [
      'Natural stone masonry & tiled veranda architecture',
      'Private garden & outdoor seating layout',
      'Drainage and slope assessment during site review',
      'Distance to Karjat rail & town amenities noted per mandate',
    ],
    connectivityNote:
      'Karjat Valley Belt — exact travel route and timing shared with site-visit schedule',
    images: [
      {
        src: '/images/modern-retreat.webp',
        caption: 'Illustrative visual — example stone-and-timber farmhouse bungalow setting',
      },
    ],
  },
  {
    id: 'pali-orchard-acreage',
    name: 'Sudhagad Orchard Land (Sample)',
    locationLabel: 'Pali Countryside, Raigad',
    corridor: 'Pali',
    category: 'Agricultural Land',
    propertyType: 'Agricultural Land',
    landArea: 'e.g. 1 – 5+ Acres (40–200+ Gunthas)',
    price: 'Shared Per Live Mandate',
    roadAccess: 'Gram Panchayat / revenue road right checked per plot',
    waterAvailability: 'Water-table & seasonal source notes shared per mandate',
    electricity: 'Nearest feeder distance disclosed on site sheet',
    documentationStatus: 'Checklist Format — 7/12 chain & ownership eligibility checked upfront',
    isIllustrative: true,
    highlights:
      'Example listing format for gentle-slope agricultural acreage with stone boundary potential, orchard plantations, and calm valley surroundings.',
    keyFeatures: [
      'Soil & slope profile reviewed for horticulture or holding',
      'Boundary demarcation check before commitment',
      'Maharashtra agricultural land ownership eligibility disclosed',
      'Low-density rural surroundings',
    ],
    connectivityNote:
      'Pali–Khopoli Belt — exact travel route and timing shared with site-visit schedule',
    images: [
      {
        src: '/images/corridor-pali.webp',
        caption: 'Illustrative visual — example orchard acreage and dry-stone boundary setting',
      },
    ],
  },
  {
    id: 'karjat-courtyard-retreat',
    name: 'Morbe Belt Weekend Villa (Sample)',
    locationLabel: 'Karjat – Morbe Belt, Raigad',
    corridor: 'Karjat',
    category: 'Second Homes & Weekend Villas',
    propertyType: 'Second Home & Weekend Villa',
    landArea: 'e.g. 10,000 – 25,000 sq. ft.',
    price: 'Shared Per Live Mandate',
    roadAccess: 'Internal estate road & highway access noted per villa',
    waterAvailability: 'Borewell / filtration specs disclosed on live sheet',
    electricity: 'Grid & backup setup confirmed during walkthrough',
    documentationStatus: 'Checklist Format — NA & occupancy records reviewed per villa',
    isIllustrative: true,
    highlights:
      'Example listing format for a ready-to-own contemporary weekend villa with plunge pool, outdoor deck, and landscaped garden.',
    keyFeatures: [
      'Private plunge pool & shaded deck layout',
      'Indoor-outdoor living pavilion design',
      'Gated access & caretaker feasibility noted',
      'Suitability for weekend personal use',
    ],
    connectivityNote:
      'Karjat–Morbe Belt — exact travel route and timing shared with site-visit schedule',
    images: [
      {
        src: '/images/property-pool-villa.webp',
        caption: 'Illustrative visual — example contemporary stone-and-timber weekend villa with pool',
      },
    ],
  },
  {
    id: 'pali-custom-farm-plot',
    name: 'Pali Countryside Farm Plots (Sample)',
    locationLabel: 'Pali – Sudhagad Road, Raigad',
    corridor: 'Pali',
    category: 'Farmhouse Plots',
    propertyType: 'Farmhouse Plot',
    landArea: 'e.g. 20,000 sq. ft. – 1 Acre',
    price: 'Shared Per Live Mandate',
    roadAccess: 'Internal road width & motorability checked on visit',
    waterAvailability: 'Shared or individual water provision noted per layout',
    electricity: 'Transformer proximity disclosed on plot dossier',
    documentationStatus: 'Checklist Format — Demarcation & permitted use reviewed per plot',
    isIllustrative: true,
    highlights:
      'Example listing format for open countryside parcels suited for designing and building a custom courtyard farmhouse with engineering support.',
    keyFeatures: [
      'Civil feasibility reviewed before custom design starts',
      'Gentle terrain profile to plan earthwork sensibly',
      'Existing shade trees noted during site survey',
      'Permitted-use guidance shared before purchase',
    ],
    connectivityNote:
      'Sudhagad–Pali Belt — exact travel route and timing shared with site-visit schedule',
    images: [
      {
        src: '/images/property-farm-plot.webp',
        caption: 'Illustrative visual — example landscaped farmhouse plot layout setting',
      },
    ],
  },
  {
    id: 'nearby-na-residential-plot',
    name: 'Karjat–Khopoli Link Plots (Sample)',
    locationLabel: 'Karjat–Khopoli Link Belt (Nearby)',
    corridor: 'Nearby Destinations',
    category: 'Residential Plots',
    propertyType: 'Residential Plot',
    landArea: 'e.g. 4,000 – 8,000 sq. ft.',
    price: 'Shared Per Live Mandate',
    roadAccess: 'Internal road & highway connectivity checked per layout',
    waterAvailability: 'Community or municipal supply disclosed per plot',
    electricity: 'Individual meter feasibility noted on site sheet',
    documentationStatus: 'Checklist Format — NA layout papers reviewed independently',
    isIllustrative: true,
    diagramType: 'plot-layout',
    highlights:
      'Example listing format for compact residential plots combining highway access with green surroundings for weekend cottages or calm living.',
    keyFeatures: [
      'Practical footprint for low-maintenance homes',
      'Highway access toward Mumbai & Pune',
      'Drainage & utility layout assessed on visit',
      'Optional architectural & build coordination',
    ],
    connectivityNote:
      'Expressway Peripheral Pocket — exact route and timing shared with site-visit schedule',
    images: [
      {
        src: '',
        caption: 'Illustrative layout diagram — example contours, setbacks & approach road concept',
      },
    ],
  },
  {
    id: 'mumbai-peripheral-mandate',
    name: 'Residential & Commercial Advisory',
    locationLabel: 'Mumbai / Navi Mumbai / Peripheral Belt',
    corridor: 'Nearby Destinations',
    category: 'Selected Residential & Commercial Properties',
    propertyType: 'Residential / Commercial Mandate',
    landArea: 'Matched to Client Brief',
    price: 'Mandate-Specific',
    roadAccess: 'Urban / arterial access confirmed per asset',
    waterAvailability: 'Municipal / MIDC utility checked per site',
    electricity: 'Residential or commercial load confirmed per site',
    documentationStatus: 'Checklist Format — Title, approvals & compliance reviewed per mandate',
    isIllustrative: true,
    diagramType: 'advisory',
    highlights:
      'Bespoke sourcing of apartments, plotted investments, and commercial spaces across Mumbai and Navi Mumbai under dedicated client briefs.',
    keyFeatures: [
      'Property shortlisting aligned to buyer criteria',
      'Civil quality inspection support where relevant',
      'Structured legal & registration coordination',
      'Private buyer and seller representation',
    ],
    connectivityNote:
      'Mumbai Metropolitan & Raigad Belt — site meetings scheduled by appointment',
    images: [
      {
        src: '',
        caption: 'Illustrative advisory matrix — residential, plotted & commercial mandates',
      },
    ],
  },
];
