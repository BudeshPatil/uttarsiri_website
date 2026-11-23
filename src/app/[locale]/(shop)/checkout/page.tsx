"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useShop } from "@/contexts/ShopContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { formatInr } from "@/services/commerce.service";
import * as addressService from "@/services/address.service";
import * as orderService from "@/services/order.service";
import * as paymentService from "@/services/payment.service";
import RequireAuth from "@/components/shop/account/RequireAuth";
import OrderTotals from "@/components/shop/account/OrderTotals";
import AddressForm, { formatAddressLines } from "@/components/shop/account/AddressForm";
import { Alert, cardClass, inputClass } from "@/components/shop/account/FormField";
import type {
  Address,
  CheckoutQuote,
  DeliveryOption,
  PaymentCheckout,
  PaymentMethod,
} from "@/types/customer";

const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = ["cod", "upi", "card", "netbanking"];
const ONLINE_METHODS: PaymentMethod[] = ["upi", "card", "netbanking"];
const DELIVERY_OPTIONS: DeliveryOption[] = ["standard", "express"];

function CheckoutFlow() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const { user } = useAuth();
  const { cart, couponCode, applyCoupon, removeCoupon, refreshCart, cartLoading, pincode } = useShop();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressId, setAddressId] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [delivery, setDelivery] = useState<DeliveryOption>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("cod");

  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState("");

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [couponBusy, setCouponBusy] = useState(false);

  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState("");
  const [availableMethods, setAvailableMethods] = useState<PaymentMethod[]>(DEFAULT_PAYMENT_METHODS);

  const idempotency = useRef<{ signature: string; key: string }>({ signature: "", key: "" });

  const loadAddresses = useCallback(
    async (preferId?: string) => {
      try {
        const list = await addressService.listAddresses();
        setAddresses(list);
        setAddressId((current) => {
          if (preferId && list.some((a) => a.address_id === preferId)) return preferId;
          if (current && list.some((a) => a.address_id === current)) return current;
          return (list.find((a) => a.is_default) || list[0])?.address_id || "";
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : dict.common.error);
      } finally {
        setAddressesLoading(false);
      }
    },
    [dict.common.error],
  );

  useEffect(() => {
    void loadAddresses();
  }, [loadAddresses]);

  // Quote depends on address, delivery option, coupon and cart contents
  const cartSignature = cart.map((item) => `${item.variant_id}:${item.quantity}`).join("|");
  useEffect(() => {
    if (!cartSignature) return;
    let cancelled = false;
    setQuoteLoading(true);
    setQuoteError("");
    orderService
      .getCheckoutQuote({
        address_id: addressId || undefined,
        delivery_option: delivery,
        language: locale,
      })
      .then((result) => {
        if (cancelled) return;
        setQuote(result);
        if (result.payment_methods?.length) {
          setAvailableMethods(result.payment_methods);
          setPayment((current) =>
            result.payment_methods!.includes(current) ? current : result.payment_methods![0],
          );
        }
      })
      .catch((err) => {
        if (!cancelled) setQuoteError(err instanceof Error ? err.message : dict.checkout.quoteError);
      })
      .finally(() => {
        if (!cancelled) setQuoteLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [addressId, delivery, locale, cartSignature, couponCode, dict.checkout.quoteError]);

  useEffect(() => {
    let cancelled = false;
    paymentService
      .getPaymentConfig()
      .then((config) => {
        if (cancelled || !config.payment_methods.length) return;
        setAvailableMethods(config.payment_methods);
        setPayment((current) =>
          config.payment_methods.includes(current) ? current : config.payment_methods[0],
        );
      })
      .catch(() => {
        /* quote may still supply methods */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const completeOnlinePayment = async (orderId: string, session: PaymentCheckout) => {
    setError("");
    try {
      const result = await paymentService.openRazorpayCheckout(session, {
        name: dict.brand,
        description: `${dict.orders.orderNo} ${session.order_number || ""}`.trim(),
      });
      setError("");
      await paymentService.verifyPayment({
        order_id: orderId,
        ...result,
      });
      setPlaced(true);
      await refreshCart();
      router.push(`/${locale}/account/orders/${orderId}?paid=1`);
    } catch (err) {
      const message = err instanceof Error ? err.message : dict.checkout.paymentFailed;
      if (message === "PAYMENT_DISMISSED") {
        await paymentService.markPaymentFailed(orderId, "Checkout dismissed").catch(() => {});
        setError(dict.checkout.paymentDismissed);
        setPlaced(true);
        await refreshCart();
        router.push(`/${locale}/account/orders/${orderId}?placed=1`);
        return;
      }
      await paymentService.markPaymentFailed(orderId, message).catch(() => {});
      setError(message || dict.checkout.paymentFailed);
      setPlaced(true);
      await refreshCart();
      router.push(`/${locale}/account/orders/${orderId}?placed=1`);
    }
  };

  const onApplyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) return;
    setCouponBusy(true);
    setCouponMessage(null);
    try {
      await applyCoupon(code);
      setCouponInput("");
      setCouponMessage({ kind: "success", text: dict.cart.couponApplied });
    } catch (err) {
      setCouponMessage({ kind: "error", text: err instanceof Error ? err.message : dict.common.error });
    } finally {
      setCouponBusy(false);
    }
  };

  const onRemoveCoupon = async () => {
    setCouponBusy(true);
    setCouponMessage(null);
    try {
      await removeCoupon();
    } catch (err) {
      setCouponMessage({ kind: "error", text: err instanceof Error ? err.message : dict.common.error });
    } finally {
      setCouponBusy(false);
    }
  };

  const onPlaceOrder = async () => {
    setError("");
    if (!addressId) {
      setError(dict.checkout.pleaseSelectAddress);
      return;
    }
    // reuse the same key for retries of an identical order, new key if anything changed
    const signature = [addressId, delivery, payment, cartSignature, couponCode || ""].join("#");
    if (idempotency.current.signature !== signature) {
      idempotency.current = { signature, key: orderService.newIdempotencyKey() };
    }

    setPlacing(true);
    try {
      const { order, payment: paymentSession, payment_error } = await orderService.placeOrder({
        address_id: addressId,
        delivery_option: delivery,
        payment_method: payment,
        language: locale,
        idempotency_key: idempotency.current.key,
      });

      if (ONLINE_METHODS.includes(payment)) {
        let session = paymentSession;
        if (!session) {
          if (payment_error) throw new Error(payment_error || dict.checkout.onlineUnavailable);
          session = await paymentService.createPayment({
            order_id: order.order_id,
            payment_method: payment,
            idempotency_key: `pay:${idempotency.current.key}`,
          });
        }
        await completeOnlinePayment(order.order_id, session);
        return;
      }

      setPlaced(true);
      await refreshCart();
      router.push(`/${locale}/account/orders/${order.order_id}?placed=1`);
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-[var(--muted)] sm:px-6">
        {dict.common.loading}
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{dict.checkout.title}</h1>
        <p className="mt-4 text-[var(--muted)]">{cartLoading ? dict.common.loading : dict.cart.empty}</p>
        <Link href={`/${locale}/shop`} className="btn-primary mt-6 inline-flex">
          {dict.cart.continue}
        </Link>
      </div>
    );
  }

  const items = quote?.items.length ? quote.items : cart;
  const totalsLabels = {
    subtotal: dict.cart.subtotal,
    discount: dict.cart.discount,
    delivery: dict.cart.delivery,
    tax: dict.cart.tax,
    total: dict.cart.total,
    free: dict.cart.free,
    currency: dict.common.currency,
  };
  const optionClass = (active: boolean) =>
    `flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm transition ${
      active ? "border-[var(--primary)] bg-[var(--surface)]" : "border-[var(--border)] bg-white"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{dict.checkout.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{dict.checkout.subtitle}</p>
      {pincode ? (
        <p className="mt-1 text-sm text-[var(--muted)]">
          {dict.nav.pincode}: {pincode}
        </p>
      ) : null}

      {error ? (
        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
        <div className="space-y-6">
          {/* Address */}
          <section className={cardClass}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold">{dict.checkout.address}</h2>
              {!showAddressForm ? (
                <button
                  type="button"
                  className="text-sm font-medium text-[var(--primary)] hover:underline"
                  onClick={() => setShowAddressForm(true)}
                >
                  {dict.checkout.addAddress}
                </button>
              ) : null}
            </div>

            {showAddressForm ? (
              <div className="mt-4">
                <AddressForm
                  defaultName={user?.name}
                  defaultPhone={user?.phone}
                  defaultPincode={pincode}
                  onCancel={() => setShowAddressForm(false)}
                  onSaved={async (saved) => {
                    setShowAddressForm(false);
                    await loadAddresses(saved?.address_id);
                  }}
                />
              </div>
            ) : addressesLoading ? (
              <p className="mt-4 text-sm text-[var(--muted)]">{dict.common.loading}</p>
            ) : addresses.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--muted)]">{dict.checkout.noAddress}</p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={dict.checkout.selectAddress}>
                {addresses.map((address) => (
                  <label key={address.address_id} className={optionClass(addressId === address.address_id)}>
                    <input
                      type="radio"
                      name="address"
                      checked={addressId === address.address_id}
                      onChange={() => setAddressId(address.address_id)}
                      className="mt-1 accent-[var(--primary)]"
                    />
                    <span className="leading-relaxed">
                      {address.is_default ? (
                        <span className="mb-1 block text-xs font-semibold text-[var(--primary)]">
                          {dict.addresses.default}
                        </span>
                      ) : null}
                      {formatAddressLines(address).map((line, index) => (
                        <span key={index} className={`block ${index === 0 ? "font-semibold" : ""}`}>
                          {line}
                        </span>
                      ))}
                    </span>
                  </label>
                ))}
              </div>
            )}
            {!showAddressForm && addresses.length > 0 ? (
              <Link
                href={`/${locale}/account/addresses`}
                className="mt-3 inline-block text-xs text-[var(--muted)] hover:text-[var(--primary)]"
              >
                {dict.checkout.manageAddresses}
              </Link>
            ) : null}
          </section>

          {/* Delivery option */}
          <section className={cardClass}>
            <h2 className="font-semibold">{dict.checkout.deliveryOption}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup">
              {DELIVERY_OPTIONS.map((option) => (
                <label key={option} className={optionClass(delivery === option)}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={delivery === option}
                    onChange={() => setDelivery(option)}
                    className="mt-1 accent-[var(--primary)]"
                  />
                  <span>
                    <span className="block font-semibold">{dict.checkout[option]}</span>
                    <span className="block text-[var(--muted)]">
                      {option === "standard" ? dict.checkout.standardDesc : dict.checkout.expressDesc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Payment method (display / selection only — no card data collected) */}
          <section className={cardClass}>
            <h2 className="font-semibold">{dict.checkout.paymentMethod}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup">
              {availableMethods.map((method) => (
                <label key={method} className={optionClass(payment === method)}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === method}
                    onChange={() => setPayment(method)}
                    className="mt-1 accent-[var(--primary)]"
                  />
                  <span className="font-semibold">{dict.checkout[method]}</span>
                </label>
              ))}
            </div>
            <div className="mt-4">
              <Alert kind="info">{dict.checkout.paymentNote}</Alert>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit space-y-5 lg:sticky lg:top-40">
          <section className={cardClass}>
            <h2 className="font-semibold">{dict.checkout.summary}</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.variant_id} className="flex items-start justify-between gap-3 text-sm">
                  <span>
                    {item.name}
                    {item.unit_label ? ` · ${item.unit_label}` : ""} × {item.quantity}
                  </span>
                  <span className="font-medium">
                    {formatInr(item.selling_price * item.quantity, dict.common.currency)}
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon */}
            <div className="mt-5 border-t border-[var(--border)] pt-4">
              {couponCode ? (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-semibold text-[var(--primary)]">
                    {couponCode}
                  </span>
                  <button
                    type="button"
                    disabled={couponBusy}
                    onClick={onRemoveCoupon}
                    className="text-red-600 hover:underline disabled:opacity-60"
                  >
                    {dict.cart.removeCoupon}
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    aria-label={dict.cart.couponLabel}
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void onApplyCoupon();
                      }
                    }}
                    placeholder={dict.cart.couponPlaceholder}
                    className={`${inputClass} flex-1`}
                  />
                  <button
                    type="button"
                    disabled={couponBusy || !couponInput.trim()}
                    onClick={onApplyCoupon}
                    className="btn-outline disabled:opacity-60"
                  >
                    {dict.cart.applyCoupon}
                  </button>
                </div>
              )}
              {couponMessage ? (
                <p className={`mt-2 text-xs ${couponMessage.kind === "error" ? "text-red-600" : "text-green-700"}`}>
                  {couponMessage.text}
                </p>
              ) : null}
            </div>

            <div className="mt-5 border-t border-[var(--border)] pt-4">
              {quoteError ? (
                <Alert>
                  {dict.checkout.quoteError} {quoteError}
                </Alert>
              ) : quote ? (
                <div className={quoteLoading ? "opacity-60" : ""}>
                  <OrderTotals totals={quote.totals} labels={totalsLabels} />
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)]">{dict.common.loading}</p>
              )}
            </div>

            <button
              type="button"
              disabled={placing || quoteLoading || !addressId || !quote}
              onClick={onPlaceOrder}
              className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {placing
                ? ONLINE_METHODS.includes(payment)
                  ? dict.checkout.paying
                  : dict.checkout.placing
                : ONLINE_METHODS.includes(payment)
                  ? dict.checkout.paySecurely
                  : dict.checkout.placeOrder}
            </button>
            <p className="mt-3 text-xs text-[var(--muted)]">{dict.checkout.note}</p>
          </section>

          <Link href={`/${locale}/cart`} className="btn-outline w-full">
            {dict.checkout.backToCart}
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <RequireAuth>
      <CheckoutFlow />
    </RequireAuth>
  );
}
