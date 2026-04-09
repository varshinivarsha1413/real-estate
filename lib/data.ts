export type Property = {
  slug: string;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  bhk: number;
  summary: string;
  heroImage: string;
  cardImage: string;
  gallery: string[];
  amenities: string[];
  features: {
    bedrooms: number;
    bathrooms: number;
    parking: number;
    area: string;
  };
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const properties: Property[] = [
  {
    slug: "astral-residences",
    title: "Astral Residences",
    location: "Bandra, Mumbai",
    price: "$12.4M",
    priceValue: 12.4,
    bhk: 4,
    summary: "A skyline-facing residence with gallery proportions, warm stone textures, and private sunset terraces.",
    heroImage: "/images/property1.jpg",
    cardImage: "/images/property1.jpg",
    gallery: [
      "/images/interior1.jpg",
      "/images/property1.jpg",
      "/images/amenity1.jpg",
      "/images/interior2.jpg",
      "/images/interior4.jpg",
    ],
    amenities: [
      "Private arrival lounge",
      "Sky wellness deck",
      "Sommelier-led tasting room",
      "Residents-only concierge",
    ],
    features: {
      bedrooms: 4,
      bathrooms: 5,
      parking: 3,
      area: "7,450 sq ft",
    },
  },
  {
    slug: "celeste-sky-mansion",
    title: "Celeste Sky Mansion",
    location: "Palm Jumeirah, Dubai",
    price: "$18.9M",
    priceValue: 18.9,
    bhk: 5,
    summary: "Layered glass, deep shadow lines, and a commanding waterfront outlook shaped for formal entertaining.",
    heroImage: "/images/property2.jpg",
    cardImage: "/images/property2.jpg",
    gallery: [
      "/images/interior3.jpg",
      "/images/property2.jpg",
      "/images/amenity2.jpg",
      "/images/interior4.jpg",
      "/images/interior2.jpg",
    ],
    amenities: [
      "Private yacht docking access",
      "Wellness pavilion",
      "Cigar and media salon",
      "Temperature-controlled wine gallery",
    ],
    features: {
      bedrooms: 5,
      bathrooms: 6,
      parking: 4,
      area: "10,120 sq ft",
    },
  },
  {
    slug: "obsidian-bay-villas",
    title: "Obsidian Bay Villas",
    location: "Sinquerim, Goa",
    price: "$9.8M",
    priceValue: 9.8,
    bhk: 3,
    summary: "A rare low-density estate where coastal light, indoor-outdoor flow, and privacy are designed in equal measure.",
    heroImage: "/images/property3.jpg",
    cardImage: "/images/property3.jpg",
    gallery: [
      "/images/interior2.jpg",
      "/images/property3.jpg",
      "/images/amenity3.jpg",
      "/images/interior1.jpg",
      "/images/interior4.jpg",
    ],
    amenities: [
      "Ocean-facing lap pool",
      "Private chef's kitchen",
      "Curated art wall system",
      "Sunken fire lounge",
    ],
    features: {
      bedrooms: 3,
      bathrooms: 4,
      parking: 2,
      area: "5,980 sq ft",
    },
  },
  {
    slug: "noir-penthouse-collection",
    title: "Noir Penthouse Collection",
    location: "Lutyens' Delhi",
    price: "$15.7M",
    priceValue: 15.7,
    bhk: 6,
    summary: "A top-floor statement with sculpted ceilings, museum-grade finishes, and an atmosphere of absolute calm.",
    heroImage: "/images/property4.jpg",
    cardImage: "/images/property4.jpg",
    gallery: [
      "/images/interior4.jpg",
      "/images/property4.jpg",
      "/images/amenity4.jpg",
      "/images/interior2.jpg",
      "/images/interior3.jpg",
    ],
    amenities: [
      "Private spa suite",
      "Skyline dinner terrace",
      "Secure art storage",
      "Chauffeur staging bay",
    ],
    features: {
      bedrooms: 6,
      bathrooms: 7,
      parking: 5,
      area: "12,300 sq ft",
    },
  },
];

export const amenities = [
  {
    title: "Wellness Sanctuaries",
    text: "Signature spa rituals, hydrotherapy zones, and quiet recovery suites.",
    image: "/images/amenity1.jpg",
  },
  {
    title: "Private Entertaining",
    text: "Wine libraries, chef-led dining rooms, and cinematic hosting spaces.",
    image: "/images/amenity2.jpg",
  },
  {
    title: "Skyline Leisure",
    text: "Infinity edges, terrace lounges, and unobstructed evening light.",
    image: "/images/amenity3.jpg",
  },
  {
    title: "Elite Service",
    text: "Round-the-clock concierge, security orchestration, and curated access.",
    image: "/images/amenity4.jpg",
  },
];

export const ambientLayers = [
  "/images/interior1.jpg",
  "/images/interior2.jpg",
  "/images/interior3.jpg",
  "/images/interior4.jpg",
  "/images/amenity1.jpg",
  "/images/amenity2.jpg",
  "/images/amenity3.jpg",
  "/images/amenity4.jpg",
];

export const experiencePoints = [
  "Arrival sequences designed like private clubs.",
  "Residences with gallery-grade natural light.",
  "Service standards that feel discreet, never visible.",
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}
