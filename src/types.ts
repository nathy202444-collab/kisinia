export type PageRoute =
  | 'home'
  | 'menu'
  | 'story'
  | 'gallery'
  | 'locations'
  | 'order'
  | 'admin';

export type CategoryId = 'all' | 'platters' | 'mbuzi' | 'rice' | 'grill' | 'drinks';

export type BranchId = 'mlimani' | 'goba';

export interface MenuCategory {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  description: string;
  servingInfo: string;
  image: string;
  isSpecial: boolean;
  availableToday: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
  prepMinutes: number;
}

export interface BasketItem {
  id: string;
  name: string;
  price: number;
  image: string;
  servingInfo: string;
  qty: number;
  notes?: string;
}

export interface BranchInfo {
  id: BranchId;
  locationNumber: string;
  title: string;
  shortName: string;
  area: string;
  address: string;
  hours: string;
  whatsappDisplay: string;
  whatsappDigits: string;
  email: string;
  image: string;
  highlights: string[];
  coordinatesLabel: string;
  mapQuery: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'platters' | 'dining' | 'kitchen';
  categoryLabel: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'square' | 'tall';
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  branchId: BranchId;
  fulfillment: 'Dine-in' | 'Pickup' | 'Delivery';
  customerName: string;
  customerPhone: string;
  addressOrTable: string;
  paymentMethod: 'Cash' | 'Mobile Money (M-Pesa / Tigo Pesa)' | 'Card at Branch';
  items: BasketItem[];
  subtotal: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed';
}

export interface ReservationRecord {
  id: string;
  createdAt: string;
  branchId: BranchId;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
}
