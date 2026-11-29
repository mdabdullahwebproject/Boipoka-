export type BookCollectionKey =
  | 'newArrivals'
  | 'bestSellers'
  | 'popular'
  | 'trending'
  | 'todaysDeals'
  | 'flashSale'
  | 'recommended'
  | 'editorsChoice'
  | 'topRated'
  | 'freeDelivery'
  | 'preOrder'
  | 'awardWinning'
  | 'childrens'
  | 'islamic'
  | 'academic';

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedDemo?: boolean;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  authorId: string;
  publisherId: string;
  categorySlug: string;
  description: string;
  price: number;
  previousPrice?: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  coverPalette?: {
    bg: string;
    accent: string;
    text: string;
  };
  previewImages?: string[];
  isbn: string;
  edition: string;
  pages: number;
  language: 'বাংলা' | 'ইংরেজি' | 'বাংলা ও ইংরেজি';
  availability: 'in-stock' | 'low-stock' | 'pre-order' | 'out-of-stock';
  stockCount: number;
  salesCount: number;
  publishedYear: number;
  collections: BookCollectionKey[];
  reviews: Review[];
}

export interface Category {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  image: string;
  accentTone: string;
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  portrait: string;
  shortBio: string;
  fullBio: string;
  country: string;
  notableAward?: string;
}

export interface Publisher {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  logoText: string;
  bannerImage: string;
  established: string;
  location: string;
  description: string;
}

export interface CartItem {
  bookId: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  streetAddress: string;
  isDefault?: boolean;
}

export interface OrderItem {
  bookId: string;
  title: string;
  authorName: string;
  coverImage: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: 'অর্ডার গৃহীত (ডেমো)' | 'প্রক্রিয়াধীন' | 'পথে রয়েছে' | 'সম্পন্ন';
  customerName: string;
  phone: string;
  email: string;
  division: string;
  district: string;
  area: string;
  streetAddress: string;
  paymentMethod: 'Cash on Delivery' | 'bKash' | 'Nagad' | 'Card Payment';
  items: OrderItem[];
  subtotal: number;
  discountTotal: number;
  deliveryCharge: number;
  grandTotal: number;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  addresses: SavedAddress[];
}

export type SortOption =
  | 'popularity'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'bestselling';

export interface ShopFilters {
  categories: string[];
  authors: string[];
  publishers: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  availability: 'all' | 'in-stock' | 'pre-order';
  discountOnly: boolean;
}
