import type { OrderStatus } from "./utils";

/** Plain JSON-safe shapes used by UI components (serialized from Mongoose docs). */

export interface CategoryDTO {
  _id: string;
  name: string;
  slug: string;
}

export interface ProductDTO {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  category: CategoryDTO | string | null;
  images: string[];
  sizes: string[];
  fabric?: string;
  details: string[];
  featured: boolean;
  inStock: boolean;
  createdAt: string;
}

export interface Customization {
  bust?: string;
  waist?: string;
  hip?: string;
  length?: string;
  instructions?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  customization?: Customization;
}

export interface OrderItemDTO {
  product: string | null;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  customization?: Customization;
}

export interface OrderDTO {
  _id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    city: string;
  };
  items: OrderItemDTO[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  note?: string;
  createdAt: string;
}

export interface CustomerDTO {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
}

export function hasCustomization(c?: Customization | null): boolean {
  if (!c) return false;
  return Boolean(c.bust || c.waist || c.hip || c.length || c.instructions);
}
