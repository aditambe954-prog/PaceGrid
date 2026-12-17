export type BrandId =
  | 'nike'
  | 'adidas'
  | 'puma'
  | 'reebok'
  | 'skechers'
  | 'asics'
  | 'campus'
  | 'redtape'
  | 'sparx'
  | 'woodland';

export type ShoeCategory = 'Running' | 'Training' | 'Casual' | 'Outdoor' | 'Comfort';

export type PronationType = 'Neutral' | 'Stability' | 'Motion Control' | 'All-Terrain';

export type ShoeSilhouette =
  | 'supershoe'
  | 'runner'
  | 'trainer'
  | 'court'
  | 'walker'
  | 'trail';

export type IndianClimateTag =
  | 'Hot & Humid Mesh'
  | 'Monsoon High-Grip'
  | 'All-Weather Asphalt'
  | 'Dusty Track & Turf'
  | 'Rocky Trail & Mud';

export type BrandLayoutMode =
  | 'dark-cinematic'
  | 'editorial-grid'
  | 'magazine'
  | 'workout-grid'
  | 'comfort-light'
  | 'technical-spec'
  | 'value-bright'
  | 'sleek-catalog'
  | 'deal-grid'
  | 'earthy-terrain';

export interface BrandTechItem {
  name: string;
  mechanism: string;
  benefit: string;
}

export interface BrandThemeTokens {
  isDark: boolean;
  pageBg: string;
  surfaceBg: string;
  surfaceAltBg: string;
  textPrimary: string;
  textMuted: string;
  borderSubtle: string;
  accentBg: string;
  accentText: string;
  accentHighlightText: string;
}

export interface BrandProfile {
  id: BrandId;
  name: string;
  tagline: string;
  origin: string;
  tierLabel: string;
  priceRangeLabel: string;
  indianPositioning: string;
  targetAudience: string;
  whoItsFor: string[];
  story: string;
  layoutMode: BrandLayoutMode;
  visualNote: string;
  heroImage: string;
  officialUrl: string;
  signatureTech: BrandTechItem[];
  theme: BrandThemeTokens;
}

export interface ShoePalette {
  upper: string;
  midsole: string;
  accent: string;
  outsole: string;
}

export interface ShoeRetailers {
  amazon: string;
  flipkart: string;
  myntra: string;
  official: string;
}

export interface ShoeSKU {
  id: string;
  brandId: BrandId;
  name: string;
  category: ShoeCategory;
  priceINR: number;
  mrpINR: number;
  weightGrams: number;
  heelDropMm: number;
  pronation: PronationType;
  cushioningTech: string;
  durabilityScore: number;
  breathabilityScore: number;
  tractionScore: number;
  indianClimate: IndianClimateTag;
  silhouette: ShoeSilhouette;
  image?: string;
  colorway: string;
  palette: ShoePalette;
  sizesUK: number[];
  tagline: string;
  pros: string[];
  cons: string[];
  retailers: ShoeRetailers;
}

export type AppView = 'home' | 'brand' | 'catalog' | 'compare' | 'gait-finder' | 'blog' | 'not-found';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  keyTakeaway?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  intro: string;
  sections: BlogSection[];
  featuredShoeIds: string[];
}

export interface CatalogFilters {
  category: ShoeCategory | 'All';
  brandId: BrandId | 'All';
  budget: 'all' | 'under-2000' | '2000-5000' | '5000-10000' | '10000-plus';
  sizeUK: number | 'All';
  climate: IndianClimateTag | 'All';
  cushioningQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'weight-asc' | 'durability-desc';
}
