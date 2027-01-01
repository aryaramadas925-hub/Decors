export type CategoryName =
  | 'Minimalist Workspace'
  | 'Warm Living'
  | 'Ambient Lighting'
  | 'Artisan Ceramics';

export type ArtworkKind =
  | 'arched-mirror'
  | 'fluted-carafe'
  | 'arch-bookends'
  | 'brass-tapers'
  | 'wool-desk-mat'
  | 'opaline-pendant'
  | 'tea-bowl-set'
  | 'linen-cushion'
  | 'brass-sconce';

export interface ProductVariant {
  id: string;
  name: string;
  hex: string;
  accentHex?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryName;
  room: 'Desk' | 'Living' | 'Both';
  price: number;
  rating: number;
  reviewCount: number;
  material: string;
  dimensions: string;
  weight: string;
  shortDescription: string;
  description: string;
  careInstructions: string[];
  origin: string;
  stockNote?: string;
  featured: boolean;
  image?: string;
  artwork?: ArtworkKind;
  variants: ProductVariant[];
  tags: string[];
}

export interface Collection {
  id: string;
  name: CategoryName;
  subtitle: string;
  description: string;
  image: string;
  objectPosition?: string;
  itemCountLabel: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  placedAt: string;
  items: Array<{
    name: string;
    variantName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingCost: number;
  total: number;
  paymentMethod: 'card' | 'cod';
  shipping: ShippingDetails;
  estimatedDelivery: string;
}
