
export interface LocalizedString {
  fr: string;
  en: string;
  es: string;
  de: string;
}

export interface Product {
  id: number;
  name: LocalizedString;
  category: string;
  parentCategories?: ('Mode Femme' | 'Mode Homme' | 'Accessoires')[];
  price: number;
  salePrice?: number;
  imageUrl: string;
  gallery?: string[];
  rating: number;
  reviews: number;
  description: LocalizedString;
  stock: number;
  isArchived?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: number;
  customerName: string;
  customerAvatarUrl: string;
  rating: number;
  quote: LocalizedString;
  productName: LocalizedString;
  productImageUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'client' | 'owner';
  avatarUrl?: string;
}

export interface Order {
  id: string;
  user: User;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled';
}

export type PaymentStep = 'selection' | 'card' | 'momo' | 'transfer' | 'paypal' | 'confirmation' | 'closed';

export enum VoiceAction {
  SEARCH = "SEARCH",
  VIEW_CART = "VIEW_CART",
  CLOSE_CART = "CLOSE_CART",
  ADD_TO_CART = "ADD_TO_CART",
  CLEAR_SEARCH = "CLEAR_SEARCH",
  CLOSE_ASSISTANT = "CLOSE_ASSISTANT",
  FILTER_BY_CATEGORY = "FILTER_BY_CATEGORY",
  SORT_PRODUCTS = "SORT_PRODUCTS",
  GO_TO_PAGE = "GO_TO_PAGE",
  START_CHECKOUT = "START_CHECKOUT",
  SELECT_PAYMENT_METHOD = "SELECT_PAYMENT_METHOD",
  GET_PRODUCT_INFO = "GET_PRODUCT_INFO",
  UNKNOWN = "UNKNOWN",
}

export interface VoiceCommand {
  action: VoiceAction;
  parameters: {
    query?: string;
    productName?: string;
    categoryName?: string;
    sortOrder?: 'price_asc' | 'price_desc' | 'rating_desc';
    pageName?: 'home' | 'admin_dashboard' | 'client_dashboard' | 'promotions' | 'bestsellers';
    paymentMethod?: 'card' | 'momo' | 'transfer' | 'paypal';
    infoType?: 'price' | 'description' | 'stock' | 'sale_status';
  };
  responseText: string;
}
