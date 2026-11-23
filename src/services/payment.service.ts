import api, { unwrap } from "@/lib/api";
import type { Order, PaymentCheckout, PaymentConfig, PaymentMethod } from "@/types/customer";
import { normalizeOrder } from "./normalizers";

type Raw = Record<string, unknown>;

const isRecord = (value: unknown): value is Raw =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function normalizePaymentCheckout(raw: unknown): PaymentCheckout | null {
  if (!isRecord(raw)) return null;
  const src: Raw = isRecord(raw.payment) ? raw.payment : raw;
  const razorpayOrderId = typeof src.razorpay_order_id === "string" ? src.razorpay_order_id : "";
  const keyId = typeof src.key_id === "string" ? src.key_id : "";
  const orderId = typeof src.order_id === "string" ? src.order_id : "";
  if (!razorpayOrderId || !keyId || !orderId) return null;

  const customer = isRecord(src.customer) ? src.customer : {};
  return {
    payment_id: typeof src.payment_id === "string" ? src.payment_id : undefined,
    order_id: orderId,
    order_number: typeof src.order_number === "string" ? src.order_number : undefined,
    amount: Number(src.amount) || 0,
    amount_paise: Number(src.amount_paise) || Math.round(Number(src.amount || 0) * 100),
    currency: typeof src.currency === "string" ? src.currency : "INR",
    key_id: keyId,
    razorpay_order_id: razorpayOrderId,
    payment_method: typeof src.payment_method === "string" ? src.payment_method : undefined,
    status: typeof src.status === "string" ? src.status : undefined,
    customer: {
      name: typeof customer.name === "string" ? customer.name : "",
      email: typeof customer.email === "string" ? customer.email : "",
      contact: typeof customer.contact === "string" ? customer.contact : "",
    },
    prefill_method: typeof src.prefill_method === "string" ? src.prefill_method : undefined,
  };
}

export async function getPaymentConfig(): Promise<PaymentConfig> {
  const res = await api.get("/payments/config");
  const data = unwrap<Raw>(res);
  const config = (isRecord(data.config) ? data.config : data) as Raw;
  const methods = Array.isArray(config.payment_methods)
    ? (config.payment_methods.filter((m): m is PaymentMethod => typeof m === "string") as PaymentMethod[])
    : [];
  return {
    currency: typeof config.currency === "string" ? config.currency : "INR",
    cod_enabled: Boolean(config.cod_enabled),
    online_enabled: Boolean(config.online_enabled),
    razorpay_key_id:
      typeof config.razorpay_key_id === "string"
        ? config.razorpay_key_id
        : process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || null,
    payment_methods: methods,
  };
}

export async function createPayment(input: {
  order_id: string;
  payment_method?: PaymentMethod;
  idempotency_key?: string;
}): Promise<PaymentCheckout> {
  const res = await api.post(
    "/payments/create",
    {
      order_id: input.order_id,
      payment_method: input.payment_method,
      idempotency_key: input.idempotency_key,
    },
    input.idempotency_key
      ? { headers: { "Idempotency-Key": input.idempotency_key } }
      : undefined,
  );
  const payment = normalizePaymentCheckout(unwrap(res));
  if (!payment) throw new Error("Could not start online payment.");
  return payment;
}

export async function verifyPayment(input: {
  order_id: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ order: Order; already_processed?: boolean }> {
  const res = await api.post("/payments/verify", input);
  const data = unwrap<Raw>(res);
  const order = normalizeOrder(data.order ?? data);
  if (!order) throw new Error("Payment verified but order response was unexpected.");
  return { order, already_processed: Boolean(data.already_processed) };
}

export async function markPaymentFailed(order_id: string, reason?: string): Promise<void> {
  await api.post("/payments/fail", { order_id, reason });
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (response: Record<string, unknown>) => void) => void;
    };
  }
}

export function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay="1"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpay = "1";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function openRazorpayCheckout(
  payment: PaymentCheckout,
  opts: {
    name?: string;
    description?: string;
    themeColor?: string;
  } = {},
): Promise<{
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}> {
  const ready = await loadRazorpayScript();
  const RazorpayCtor = window.Razorpay;
  if (!ready || !RazorpayCtor) {
    throw new Error("Unable to load Razorpay Checkout.");
  }

  return new Promise((resolve, reject) => {
    const methodPref =
      payment.prefill_method && payment.prefill_method !== "cod"
        ? { method: payment.prefill_method }
        : {};

    const rzp = new RazorpayCtor({
      key: payment.key_id,
      amount: payment.amount_paise,
      currency: payment.currency || "INR",
      name: opts.name || "Uttar Siri",
      description: opts.description || `Order ${payment.order_number || payment.order_id}`,
      order_id: payment.razorpay_order_id,
      prefill: {
        name: payment.customer?.name || "",
        email: payment.customer?.email || "",
        contact: payment.customer?.contact || "",
        ...methodPref,
      },
      notes: {
        order_id: payment.order_id,
        order_number: payment.order_number || "",
      },
      theme: { color: opts.themeColor || "#0e782c" },
      handler: (response: Record<string, unknown>) => {
        resolve({
          razorpay_order_id: String(response.razorpay_order_id || payment.razorpay_order_id),
          razorpay_payment_id: String(response.razorpay_payment_id || ""),
          razorpay_signature: String(response.razorpay_signature || ""),
        });
      },
      modal: {
        ondismiss: () => {
          reject(new Error("PAYMENT_DISMISSED"));
        },
      },
    });

    rzp.on("payment.failed", (response: Record<string, unknown>) => {
      const err = isRecord(response.error) ? response.error : {};
      reject(new Error(String(err.description || err.reason || "Payment failed")));
    });

    rzp.open();
  });
}

const paymentService = {
  getPaymentConfig,
  createPayment,
  verifyPayment,
  markPaymentFailed,
  loadRazorpayScript,
  openRazorpayCheckout,
  normalizePaymentCheckout,
};

export default paymentService;
