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
  customizationFields?: string[];
  sortOrder?: number | null;
  featured: boolean;
  inStock: boolean;
  createdAt: string;
}

export interface MeasurementEntry {
  label: string;
  value: string;
}

export interface Customization {
  measurements?: MeasurementEntry[];
  instructions?: string;
  /** Legacy fixed-field shape from orders placed before per-product fields. */
  bust?: string;
  waist?: string;
  hip?: string;
  length?: string;
}

/** Normalised measurement list from either the current or the legacy shape. */
export function customizationEntries(c?: Customization | null): MeasurementEntry[] {
  if (!c) return [];
  if (c.measurements && c.measurements.length > 0) {
    return c.measurements.filter((m) => m.value);
  }
  return (
    [
      ["Bust", c.bust],
      ["Waist", c.waist],
      ["Hip", c.hip],
      ["Length", c.length],
    ] as Array<[string, string | undefined]>
  )
    .filter(([, value]) => value)
    .map(([label, value]) => ({ label, value: value as string }));
}

export function hasCustomization(c?: Customization | null): boolean {
  return customizationEntries(c).length > 0 || Boolean(c?.instructions);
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
