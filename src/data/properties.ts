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
    name: 'Sahyadri Pavilion Estate (Sample Listing)',
    locationLabel: 'Karjat Foothills, Raigad',
    corridor: 'Karjat',
    category: 'Ready Farmhouses',
    propertyType: 'Ready Farmhouse',
    landArea: '1.25 Acres (Illustrative Format)',
    price: 'Upon Private Consultation',
    roadAccess: '20 ft tarred all-weather approach road',
    waterAvailability: 'Dual borewell + rainwater harvesting tank',
    electricity: 'Three-phase MSEDCL connection + backup ready',
    documentationStatus: 'Sample Format — Title, 7/12 & Permitted Use Verified Before Viewing',
    isIllustrative: true,
    highlights:
      'Designed around mature mango trees with a stone-and-teak veranda framing unobstructed Sahyadri hill views, natural drainage grading, and gated perimeter boundary.',
    keyFeatures: [
      'Natural basalt masonry & Mangalore-tiled eaves',
      'Shaded courtyard veranda overlooking private orchard',
      'Engineered stormwater contour grading',
      'Approximately 15–20 mins from Karjat rail & town amenities',
    ],
    connectivityNote: 'Karjat Valley Belt — ~2 hrs drive from Mumbai via Mumbai–Pune Expressway / Neral corridor',
    images: [
      { src: '/images/hero-estate.jpg', caption: 'Primary stone-and-teak veranda facing morning hills' },
      { src: '/images/lifestyle-garden.jpg', caption: 'Shaded morning veranda opening onto private mango orchard' },
      { src: '/images/closing-dusk.jpg', caption: 'Warm evening porch lighting and basalt garden steps' },
    ],
  },
  {
    id: 'pali-orchard-acreage',
    name: 'Amba Valley Orchard Holding (Sample Listing)',
    locationLabel: 'Pali Countryside, Raigad',
    corridor: 'Pali',
    category: 'Agricultural Land',
    propertyType: 'Agricultural Land',
    landArea: '4.5 Acres (Illustrative Format)',
    price: 'Upon Private Consultation',
    roadAccess: 'Direct Gram Panchayat paved access road',
    waterAvailability: 'Sub-surface water table tested + seasonal stream proximity',
    electricity: 'Agricultural feeder pole at plot frontage',
    documentationStatus: 'Sample Format — Clear 7/12 Chain & Eligibility Rules Disclosed',
    isIllustrative: true,
    highlights:
      'Expansive gentle-slope agricultural parcel framed by dry-stacked basalt walls, thriving chikoo and Alphonso mango trees, and uninterrupted rural vistas.',
    keyFeatures: [
      'Fertile red-loam terrain suited to horticulture',
      'Established stone boundary demarcation',
      'Subject to Maharashtra agricultural land ownership eligibility',
      'Calm low-density surroundings ideal for long-term holding',
    ],
    connectivityNote: 'Pali–Khopoli Corridor — ~2.2 hrs from South Mumbai via Atal Setu & Mumbai–Pune Expressway',
    images: [
      { src: '/images/corridor-pali.jpg', caption: 'Stone boundary wall and orchard expanse in Pali' },
      { src: '/images/property-farm-plot.jpg', caption: 'Elevated boundary view and approach access' },
      { src: '/images/engineering-planning.jpg', caption: 'Contour survey and boundary planning assessment' },
    ],
  },
  {
    id: 'karjat-courtyard-retreat',
    name: 'Morbe Hills Pool Villa (Sample Listing)',
    locationLabel: 'Near Morbe Dam Belt, Karjat',
    corridor: 'Karjat',
    category: 'Second Homes & Weekend Villas',
    propertyType: 'Second Home & Weekend Villa',
    landArea: '24,000 sq. ft. Plot (Illustrative Format)',
    price: 'Upon Private Consultation',
    roadAccess: 'Paved internal estate road off state highway',
    waterAvailability: 'Dedicated borewell + filtration system',
    electricity: 'Three-phase underground cabling',
    documentationStatus: 'Sample Format — Approved NA & Occupancy Verification Format',
    isIllustrative: true,
    highlights:
      'A ready-to-own contemporary weekend villa crafted with lime-plastered walls, a basalt plunge pool, and native tropical landscaping minutes from calm hill reservoirs.',
    keyFeatures: [
      'Private basalt-lined plunge pool & timber deck',
      'Seamless indoor-outdoor pavilion architecture',
      'Turnkey family weekend readiness',
      'Gated access with caretaker provision',
    ],
    connectivityNote: 'Morbe–Karjat Ridge — ~90–110 mins from Navi Mumbai & Eastern Suburbs',
    images: [
      { src: '/images/property-pool-villa.jpg', caption: 'Basalt plunge pool and timber pavilion terrace' },
      { src: '/images/modern-retreat.jpg', caption: 'Sunlit courtyard lawn and contemporary glass framing' },
      { src: '/images/corridor-karjat.jpg', caption: 'Surrounding Karjat hill ridges and tranquil water views' },
    ],
  },
  {
    id: 'pali-custom-farm-plot',
    name: 'Chikoo Grove Estate Plots (Sample Listing)',
    locationLabel: 'Pali – Sudhagad Road, Raigad',
    corridor: 'Pali',
    category: 'Farmhouse Plots',
    propertyType: 'Farmhouse Plot',
    landArea: '30,000 sq. ft. – 1 Acre (Illustrative Format)',
    price: 'Upon Private Consultation',
    roadAccess: 'Motorable cobbled approach with stone gate piers',
    waterAvailability: 'Shared estate borewell line at plot corner',
    electricity: 'Transformer access within estate layout',
    documentationStatus: 'Sample Format — Demarcation & Permitted Use Pre-Checked',
    isIllustrative: true,
    highlights:
      'Engineered open estate parcels complete with stone boundary walls, avenue palms, and contour planning—ideal for buyers wanting MONTERRA REALTY to build a custom courtyard home.',
    keyFeatures: [
      'Ready for custom MONTERRA civil engineering & construction',
      'Gentle meadow grade minimizing heavy earthwork',
      'Mature shade trees retained along avenues',
      'Clear permitted-use advisory prior to design',
    ],
    connectivityNote: 'Sudhagad–Pali Corridor — Scenic drive off Khopoli–Pali Highway',
    images: [
      { src: '/images/property-farm-plot.jpg', caption: 'Paved estate driveway, stone gateway, and green meadows' },
      { src: '/images/service-construction.jpg', caption: 'Illustrative custom stone-and-timber courtyard build potential' },
      { src: '/images/engineering-planning.jpg', caption: 'Topographical survey and material curation' },
    ],
  },
  {
    id: 'nearby-na-residential-plot',
    name: 'Khopoli Ridge Residential Plots (Sample Listing)',
    locationLabel: 'Karjat–Khopoli Link Belt (Nearby)',
    corridor: 'Nearby Destinations',
    category: 'Residential Plots',
    propertyType: 'Residential Plot',
    landArea: '4,500 – 8,000 sq. ft. (Illustrative Format)',
    price: 'Upon Private Consultation',
    roadAccess: '9m internal concrete road connecting to main highway',
    waterAvailability: 'Central overhead tank supply',
    electricity: 'Individual meter provision ready',
    documentationStatus: 'Sample Format — NA Sanctioned Layout Verification Format',
    isIllustrative: true,
    highlights:
      'Level residential plots positioned between expressway connectivity and Sahyadri greenery, suited to compact custom holiday cottages or permanent semi-rural homes.',
    keyFeatures: [
      'Practical footprint for low-maintenance weekend homes',
      'Strong year-round highway connectivity toward Mumbai & Pune',
      'Engineered drainage and street lighting layout',
      'Full architectural & construction support available',
    ],
    connectivityNote: 'Expressway Peripheral Pocket — Easy access to Khalapur & Khopoli exits',
    images: [
      { src: '/images/modern-retreat.jpg', caption: 'Architectural concept suited to compact residential plots' },
      { src: '/images/corridor-karjat.jpg', caption: 'Surrounding Sahyadri backdrop' },
      { src: '/images/engineering-planning.jpg', caption: 'Site layout and civil feasibility planning' },
    ],
  },
  {
    id: 'mumbai-peripheral-mandate',
    name: 'Curated Residential & Commercial Advisory (Mandate)',
    locationLabel: 'Navi Mumbai / Panvel / Peripheral Belt',
    corridor: 'Nearby Destinations',
    category: 'Selected Residential & Commercial Properties',
    propertyType: 'Residential / Commercial Mandate',
    landArea: 'Requirement-Matched (Illustrative)',
    price: 'Mandate-Specific Advisory',
    roadAccess: 'Urban / arterial highway access verified per asset',
    waterAvailability: 'Municipal / MIDC utility verified per site',
    electricity: 'Commercial or residential load verified',
    documentationStatus: 'Title, Approvals & Compliance Verified Per Transaction',
    isIllustrative: true,
    highlights:
      'Select residential apartments, plotted investments, and commercial spaces sourced around Mumbai and emerging Navi Mumbai growth corridors on an advisory mandate basis.',
    keyFeatures: [
      'Bespoke property sourcing aligned to client brief',
      'Technical quality inspection by civil engineers',
      'Structured legal & registration coordination',
      'Discreet buyer and seller representation',
    ],
    connectivityNote: 'Mumbai Metropolitan & Raigad Growth Corridor',
    images: [
      { src: '/images/engineering-planning.jpg', caption: 'Technical due diligence and development coordination' },
      { src: '/images/service-construction.jpg', caption: 'Structural quality and execution oversight' },
      { src: '/images/hero-estate.jpg', caption: 'Residential development advisory standards' },
    ],
  },
];
