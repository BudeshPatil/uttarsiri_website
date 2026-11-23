import api, { unwrap } from "@/lib/api";
import type { ServerCart } from "@/types/customer";
import { normalizeCart } from "./normalizers";

export type MergeItem = { variant_id: string; quantity: number };

const EMPTY: ServerCart = {
  items: [],
  totals: { subtotal: 0, discount: 0, delivery_charges: 0, tax: 0, total: 0 },
  coupon_code: null,
};

export async function getServerCart(lang?: string): Promise<ServerCart> {
  const res = await api.get("/cart", { params: { lang } });
  return normalizeCart(unwrap(res)) ?? EMPTY;
}

/** Mutations may or may not return the full cart; null means the caller should refetch. */
export async function addServerItem(variantId: string, quantity = 1): Promise<ServerCart | null> {
  const res = await api.post("/cart/items", { variant_id: variantId, quantity });
  return normalizeCart(unwrap(res));
}

export async function updateServerItem(variantId: string, quantity: number): Promise<ServerCart | null> {
  const res = await api.put(`/cart/items/${variantId}`, { quantity });
  return normalizeCart(unwrap(res));
}

export async function removeServerItem(variantId: string): Promise<ServerCart | null> {
  const res = await api.delete(`/cart/items/${variantId}`);
  return normalizeCart(unwrap(res));
}

export async function clearServerCart(): Promise<void> {
  await api.delete("/cart");
}

export async function applyCoupon(code: string): Promise<ServerCart | null> {
  const res = await api.post("/cart/coupon", { code });
  return normalizeCart(unwrap(res));
}

export async function removeCoupon(): Promise<ServerCart | null> {
  const res = await api.delete("/cart/coupon");
  return normalizeCart(unwrap(res));
}

export async function mergeGuestCart(items: MergeItem[]): Promise<ServerCart | null> {
  const res = await api.post("/cart/merge", { items });
  return normalizeCart(unwrap(res));
}

const cartService = {
  getServerCart,
  addServerItem,
  updateServerItem,
  removeServerItem,
  clearServerCart,
  applyCoupon,
  removeCoupon,
  mergeGuestCart,
};
export default cartService;
