export type CeramicCategory =
  | 'all'
  | 'men-lam'
  | 'men-ran'
  | 'tu-sa'
  | 'doc-binh';

export type CeramicSortBy = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface CapacityOption {
  id: string;
  label: string;
  detail: string;
  priceMultiplier: number;
}

export interface GlazeOption {
  id: string;
  name: string;
  swatchHex: string;
  firingTemp: string;
  surcharge: number;
}

export interface CeramicProduct {
  id: string;
  code: string;
  name: string;
  category: Exclude<CeramicCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  artisanNote: string;
  glazeFamily: string;
  firingTemp: string;
  origin: string;
  basePrice: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  image: string;
  imageAlt: string;
  capacities: CapacityOption[];
  glazes: GlazeOption[];
  includedItems: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  code: string;
  name: string;
  image: string;
  capacityId: string;
  capacityLabel: string;
  glazeId: string;
  glazeName: string;
  unitPrice: number;
  quantity: number;
}

export type TeaType = 'shan-tuyet' | 'tan-cuong' | 'tra-sen' | 'o-long';
export type ServingStyle = 'doc-am' | 'doi-am' | 'quan-am';

export interface TeaPairingRecommendation {
  teaName: string;
  servingLabel: string;
  idealCapacityMl: string;
  waterTempC: string;
  steepingTime: string;
  glazeTitle: string;
  rationale: string;
  recommendedCategories: Array<Exclude<CeramicCategory, 'all'>>;
  recommendedProductIds: string[];
}

export interface KilnChapter {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CollectorReview {
  id: string;
  collectorName: string;
  role: string;
  location: string;
  quote: string;
  productId: string;
  productName: string;
  rating: number;
}

export interface JournalArticle {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  publishedDate: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export type CustomOrderPurpose =
  | 'qua-tang-doanh-nghiep'
  | 'phong-tra-resort'
  | 'bo-tra-doc-ban';

export interface CustomOrderInput {
  fullName: string;
  phone: string;
  purpose: CustomOrderPurpose;
  quantityTier: string;
  note: string;
}

export interface CustomOrderValidation {
  valid: boolean;
  errors: Partial<Record<keyof CustomOrderInput, string>>;
}

export interface CustomOrderReceipt extends CustomOrderInput {
  referenceCode: string;
  submittedAt: string;
}

export interface CheckoutReceipt {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  address: string;
  totalAmount: number;
  itemCount: number;
  createdAt: string;
}
