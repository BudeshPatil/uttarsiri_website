import api, { unwrap } from "@/lib/api";
import type {
  CheckoutQuote,
  DeliveryOption,
  Order,
  PaymentMethod,
  PlaceOrderInput,
  PlaceOrderResult,
} from "@/types/customer";
import { listFrom, normalizeCart, normalizeOrder } from "./normalizers";
import { normalizePaymentCheckout } from "./payment.service";

export async function getCheckoutQuote(params: {
  address_id?: string;
  delivery_option?: DeliveryOption;
  language?: string;
}): Promise<CheckoutQuote> {
  const res = await api.post("/orders/checkout/quote", params);
  const data = unwrap<Record<string, unknown>>(res);
  const quoteRaw = (data.quote ?? data) as Record<string, unknown>;
  const cart = normalizeCart(quoteRaw);
  const paymentMethods = Array.isArray(quoteRaw.payment_methods)
    ? (quoteRaw.payment_methods.filter((m): m is PaymentMethod => typeof m === "string") as PaymentMethod[])
    : undefined;
  const paymentConfigRaw =
    typeof quoteRaw.payment_config === "object" && quoteRaw.payment_config !== null
      ? (quoteRaw.payment_config as Record<string, unknown>)
      : null;
  if (!cart) {
    return {
      items: [],
      totals: { subtotal: 0, discount: 0, delivery_charges: 0, tax: 0, total: 0 },
      delivery_option: params.delivery_option,
      payment_methods: paymentMethods,
    };
  }
  return {
    ...cart,
    delivery_option: params.delivery_option,
    payment_methods: paymentMethods,
    payment_config: paymentConfigRaw
      ? {
          cod_enabled: Boolean(paymentConfigRaw.cod_enabled),
          online_enabled: Boolean(paymentConfigRaw.online_enabled),
          currency: typeof paymentConfigRaw.currency === "string" ? paymentConfigRaw.currency : "INR",
        }
      : undefined,
  };
}

export function newIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const res = await api.post("/orders", input);
  const data = unwrap<Record<string, unknown>>(res);
  const order = normalizeOrder(data.order ?? data);
  if (!order) throw new Error("Order was created but the response was unexpected.");
  const payment = normalizePaymentCheckout(data.payment ?? (data.order as Record<string, unknown> | undefined)?.payment);
  const paymentError = typeof data.payment_error === "string" ? data.payment_error : undefined;
  return { order, payment, payment_error: paymentError };
}

export async function listOrders(): Promise<Order[]> {
  const res = await api.get("/orders");
  return listFrom(unwrap(res), "orders", "items")
    .map(normalizeOrder)
    .filter((o): o is Order => o !== null);
}

export async function getOrder(id: string): Promise<Order> {
  const res = await api.get(`/orders/${id}`);
  const order = normalizeOrder(unwrap(res));
  if (!order) throw new Error("Order not found.");
  return order;
}

export async function cancelOrder(id: string, reason?: string): Promise<Order | null> {
  const res = await api.post(`/orders/${id}/cancel`, { reason: reason?.trim() || undefined });
  return normalizeOrder(unwrap(res));
}

const orderService = {
  getCheckoutQuote,
  placeOrder,
  listOrders,
  getOrder,
  cancelOrder,
  newIdempotencyKey,
};
export default orderService;
