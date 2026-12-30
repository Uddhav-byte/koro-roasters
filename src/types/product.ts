export type ProductCategory =
  | 'single-origin'
  | 'hardware'
  | 'ceramicware'
  | 'bundles';

export type RoastLevel = 'Light' | 'Light-Medium' | 'Medium' | 'Filter & Espresso';

export type StockStatus = 'in-stock' | 'low-stock' | 'sold-out';

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
  /** Subtle image framing or tint cue when switching finishes */
  previewFilter?: string;
  priceDelta: number;
  stock: StockStatus;
  stockCount?: number;
}

export interface SizeOption {
  id: string;
  label: string;
  sublabel: string;
  priceDelta: number;
  stock: StockStatus;
}

export interface WeightOption {
  id: string;
  label: string;
  grams: number;
  priceDelta: number;
  compareAtDelta?: number;
  badge?: string;
  stock: StockStatus;
}

export interface TastingProfile {
  acidity: number; // 1–5
  sweetness: number; // 1–5
  body: number; // 1–5
  clarity: number; // 1–5
  aromatics: number; // 1–5
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  skuPrefix: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  originOrSeries: string;
  description: string;
  longDescription: string;
  basePrice: number;
  compareAtBasePrice?: number;
  image: string;
  imageAlt: string;
  galleryCaption: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  isSubscribable: boolean;
  subscriptionDiscountRate: number; // e.g. 0.15
  roastLevel?: RoastLevel;
  altitude?: string;
  process?: string;
  varietal?: string;
  tastingNotes?: string[];
  tastingProfile?: TastingProfile;
  specs: ProductSpec[];
  variantLabels: {
    color: string;
    size: string;
    weight: string;
  };
  colors: ColorOption[];
  sizes: SizeOption[];
  weights: WeightOption[];
  defaultColorId: string;
  defaultSizeId: string;
  defaultWeightId: string;
  pairWithIds: string[];
  harvestOrEdition: string;
}

export interface SelectedVariant {
  colorId: string;
  sizeId: string;
  weightId: string;
}

export interface ResolvedVariant {
  sku: string;
  color: ColorOption;
  size: SizeOption;
  weight: WeightOption;
  unitPrice: number;
  compareAtPrice?: number;
  pricePer100g?: number;
  stock: StockStatus;
  stockCount?: number;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verifiedVariant: string;
}

export interface JournalEntry {
  id: string;
  issue: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string;
  image: string;
}
