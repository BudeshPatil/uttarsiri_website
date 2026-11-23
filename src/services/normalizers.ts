import type { CartItem } from "@/types/commerce";
import type { Address, CartTotals, Order, OrderItem, ServerCart } from "@/types/customer";

type Raw = Record<string, unknown>;

const isRecord = (value: unknown): value is Raw =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const num = (value: unknown, fallback = 0): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};

const str = (value: unknown): string | undefined =>
  typeof value === "string" && value ? value : undefined;

export function pickId(raw: Raw, ...keys: string[]): string {
  for (const key of [...keys, "id", "_id"]) {
    const v = raw[key];
    if (typeof v === "string" || typeof v === "number") return String(v);
  }
  return "";
}

export function normalizeTotals(raw: unknown, fallbackSubtotal = 0): CartTotals {
  const src: Raw = isRecord(raw) ? raw : {};
  const nested = isRecord(src.totals) ? src.totals : isRecord(src.summary) ? src.summary : src;
  const subtotal = num(nested.subtotal ?? src.subtotal, fallbackSubtotal);
  const discount = num(nested.discount ?? nested.discount_amount ?? src.discount);
  const delivery = num(nested.delivery_charges ?? nested.delivery_charge ?? src.delivery_charges);
  const tax = num(nested.tax ?? nested.tax_amount ?? src.tax);
  const total = num(nested.total ?? nested.grand_total ?? src.total, subtotal - discount + delivery + tax);
  return { subtotal, discount, delivery_charges: delivery, tax, total };
}

export function normalizeCartItem(raw: unknown): CartItem | null {
  if (!isRecord(raw)) return null;
  const variant = isRecord(raw.variant) ? raw.variant : {};
  const product = isRecord(raw.product) ? raw.product : {};
  const variantId = str(raw.variant_id) || str(variant.variant_id);
  if (!variantId) return null;

  const weight = raw.weight ?? variant.weight;
  const unit = raw.unit ?? variant.unit;
  const unitLabel =
    str(raw.unit_label) || (weight !== undefined && unit ? `${weight} ${unit}` : "");
  const images = Array.isArray(raw.product_images)
    ? raw.product_images
    : Array.isArray(product.product_images)
      ? product.product_images
      : [];

  return {
    product_id: str(raw.product_id) || str(product.product_id) || "",
    variant_id: variantId,
    product_slug: str(raw.product_slug) || str(product.product_slug) || "",
    name:
      str(raw.name) ||
      str(raw.product_name) ||
      str(product.name) ||
      str(product.name_en) ||
      str(raw.name_en) ||
      "",
    image: str(raw.image) || str(raw.product_image) || (typeof images[0] === "string" ? images[0] : undefined),
    unit_label: unitLabel,
    selling_price: num(raw.selling_price ?? raw.unit_price ?? raw.price ?? variant.selling_price),
    quantity: num(raw.quantity, 1),
  };
}

function extractItems(src: Raw): unknown[] {
  if (Array.isArray(src.items)) return src.items;
  if (Array.isArray(src.cart_items)) return src.cart_items;
  return [];
}

/** Normalizes a cart payload (GET /cart, quote, mutations). Returns null if payload is not cart-shaped. */
export function normalizeCart(data: unknown): ServerCart | null {
  if (!isRecord(data)) return null;
  const src: Raw = isRecord(data.cart) ? data.cart : data;
  if (!Array.isArray(src.items) && !Array.isArray(src.cart_items)) return null;
  const items = extractItems(src)
    .map(normalizeCartItem)
    .filter((item): item is CartItem => item !== null);
  const subtotalFallback = items.reduce((sum, item) => sum + item.selling_price * item.quantity, 0);
  const coupon = isRecord(src.coupon) ? src.coupon : null;
  const couponCode =
    str(src.coupon_code) || (coupon ? str(coupon.code) || str(coupon.coupon_code) : undefined) || null;
  return {
    items,
    totals: normalizeTotals(src, subtotalFallback),
    coupon_code: couponCode,
  };
}

export function normalizeAddress(raw: unknown): Address | null {
  if (!isRecord(raw)) return null;
  const id = pickId(raw, "address_id");
  if (!id) return null;
  return {
    address_id: id,
    full_name: str(raw.full_name) || "",
    phone: str(raw.phone) || "",
    house_number: str(raw.house_number) || "",
    street: str(raw.street) || "",
    area: str(raw.area) || "",
    city: str(raw.city) || "",
    state: str(raw.state) || "",
    pincode: str(raw.pincode) || (raw.pincode !== undefined ? String(raw.pincode) : ""),
    delivery_instructions: str(raw.delivery_instructions),
    is_default: Boolean(raw.is_default),
  };
}

function normalizeOrderItem(raw: unknown): OrderItem | null {
  if (!isRecord(raw)) return null;
  const cart = normalizeCartItem({ ...raw, variant_id: raw.variant_id ?? "item" });
  const quantity = num(raw.quantity, 1);
  const unitPrice = num(raw.unit_price ?? raw.selling_price ?? raw.price);
  return {
    variant_id: str(raw.variant_id),
    product_id: str(raw.product_id),
    name: cart?.name || str(raw.product_name) || "",
    image: cart?.image,
    unit_label: cart?.unit_label || undefined,
    unit_price: unitPrice,
    quantity,
    line_total: num(raw.line_total ?? raw.total ?? raw.subtotal, unitPrice * quantity),
  };
}

export function normalizeOrder(raw: unknown): Order | null {
  if (!isRecord(raw)) return null;
  const src: Raw = isRecord(raw.order) ? raw.order : raw;
  const id = pickId(src, "order_id");
  if (!id) return null;
  const rawItems = Array.isArray(src.items) ? src.items : Array.isArray(src.order_items) ? src.order_items : [];
  const items = rawItems.map(normalizeOrderItem).filter((item): item is OrderItem => item !== null);
  const addressRaw = src.address ?? src.shipping_address ?? src.delivery_address ?? src.address_snapshot;
  const subtotalFallback = items.reduce((sum, item) => sum + item.line_total, 0);
  const coupon = isRecord(src.coupon) ? src.coupon : null;
  return {
    order_id: id,
    order_number: str(src.order_number) || str(src.order_no),
    status: str(src.status) || str(src.order_status) || "pending",
    payment_status: str(src.payment_status),
    payment_method: str(src.payment_method),
    delivery_option: str(src.delivery_option),
    items,
    totals: normalizeTotals(src, subtotalFallback),
    coupon_code: str(src.coupon_code) || (coupon ? str(coupon.code) : undefined) || null,
    address: isRecord(addressRaw) ? (addressRaw as Partial<Address>) : null,
    created_at: str(src.created_at) || str(src.createdAt),
    cancel_reason: str(src.cancel_reason) || str(src.cancellation_reason),
  };
}

export function listFrom(data: unknown, ...keys: string[]): unknown[] {
  if (Array.isArray(data)) return data;
  if (!isRecord(data)) return [];
  for (const key of keys) {
    if (Array.isArray(data[key])) return data[key] as unknown[];
  }
  return [];
}
