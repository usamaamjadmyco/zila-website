export function formatPrice(amount: number): string {
  return `Rs. ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(amount)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Convert a Mongoose lean document (ObjectIds, Dates) into a plain JSON-safe object. */
export function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PRODUCT_SIZES = ["XS", "S", "M", "L", "XL"] as const;

/** Default Made-to-Measure fields offered on products unless the admin customises them. */
export const DEFAULT_CUSTOMIZATION_FIELDS = [
  "Bust (in)",
  "Waist (in)",
  "Hip (in)",
  "Length (in)",
];

/** Fallback hero images shown until the admin saves their own (Appearance page). */
export const HERO_DEFAULTS = ["/products/zila-07.jpg", "/products/zila-06.jpg"];

export const FREE_SHIPPING_THRESHOLD = 7500;
export const SHIPPING_FEE = 250;

export function shippingFor(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}
