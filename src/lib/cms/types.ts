export type ProjectStatus =
  | "New Launch"
  | "Under Construction"
  | "Ready to Move";

export type AmenityCategory =
  | "Sports"
  | "Wellness"
  | "Kids"
  | "Security"
  | "Green/Eco"
  | "Clubhouse";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface FlatConfiguration {
  bhkType: string;
  bhkCount: number;
  carpetAreaSqFt: string;
  priceMinLakhs: number;
  priceMaxLakhs: number;
  priceDisplay: string;
  availableUnits?: number;
  totalUnits?: number;
}

export interface AmenityGroup {
  category: AmenityCategory;
  items: string[];
}

export interface LandmarkDistance {
  category:
    | "IT Park"
    | "Metro"
    | "Airport"
    | "School"
    | "Hospital"
    | "Highway/Mall";
  name: string;
  distance: string;
  driveTime: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReraDetailRecord {
  id: string;
  reraNumber: string;
  authorityName: string;
  proposedCompletionDate?: string;
  revisedCompletionDate?: string;
  reraStatus: string;
  projectPhase?: string;
  promoterName?: string;
  promoterType?: string;
  uniqueConfiguration?: string;
  totalUnitsForSale?: number;
  totalUnitsSold?: number;
  totalUnitsRemaining?: number;
  updatedAt?: string;
}

export interface Project {
  slug: string;
  isDummySample: boolean;
  name: string;
  builder: string;
  builderExperience?: string;
  locality: string;
  localitySlug: string;
  microLocation: string;
  city: string;
  startingPriceLakhs: number;
  startingPriceDisplay: string;
  pricePerSqFt?: string;
  usp: string;
  badge?: string;
  status: ProjectStatus;
  launchDate: string;
  launchDateISO: string;
  possessionDate: string;
  possessionYear: number;
  rera: {
    number: string;
    portalUrl: string;
    validTill?: string;
    status: string;
  };
  reraDetails?: ReraDetailRecord[];
  totalLandArea: string;
  totalTowers: string;
  totalUnits: number;
  floors: string;
  lastUpdated: string;
  geoSummary: string;
  overview: string[];
  highlights: string[];
  configurations: FlatConfiguration[];
  amenities: AmenityGroup[];
  images: ProjectImage[];
  location: {
    lat: number;
    lng: number;
    address: string;
    googleMapsQuery: string;
    nearbyLandmarks: LandmarkDistance[];
  };
  googlePlaceId?: string;
  googleMapsReviewUrl: string;
  faqs: FaqItem[];
}

export interface Locality {
  slug: string;
  name: string;
  zone: string;
  tagline: string;
  geoSummary: string;
  introParagraphs: string[];
  priceRangePerSqFt: string;
  avgStartingPrice: string;
  keyDrivers: string[];
  connectivityHighlights: string[];
  faqs: FaqItem[];
  lastUpdated: string;
}

export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  authorUri?: string;
}

export interface GoogleReviewsResult {
  isLive: boolean;
  rating?: number;
  reviewCount?: number;
  reviews: GoogleReviewItem[];
  googleMapsUrl: string;
  attribution: string;
  statusMessage?: string;
}

/**
 * Abstraction interface for project and locality content.
 * Swap LocalProjectRepository for a Sanity, Contentful, or Strapi adapter
 * in src/lib/cms/index.ts without changing any page or component.
 */
export interface ProjectRepository {
  getAllProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
  getProjectsByLocality(localitySlug: string): Promise<Project[]>;
  getRelatedProjects(project: Project, limit?: number): Promise<Project[]>;
  getAllLocalities(): Promise<Locality[]>;
  getLocalityBySlug(slug: string): Promise<Locality | null>;
}
