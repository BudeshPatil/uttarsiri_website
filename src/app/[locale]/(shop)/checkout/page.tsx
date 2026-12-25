"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Lock,
  MapPin,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useShop } from "@/contexts/ShopContext";
import { useToast } from "@/contexts/ToastContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { formatInr } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import * as addressService from "@/services/address.service";
import * as orderService from "@/services/order.service";
import * as paymentService from "@/services/payment.service";
import RequireAuth from "@/components/shop/account/RequireAuth";
import PolicyNotice from "@/components/shop/PolicyNotice";
import AddressForm, { formatAddressLines } from "@/components/shop/account/AddressForm";
import type {
  Address,
  CheckoutQuote,
  DeliveryOption,
  PaymentCheckout,
  PaymentMethod,
} from "@/types/customer";
import styles from "./checkout.module.css";

const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = ["cod", "upi", "card", "netbanking"];
const ONLINE_METHODS: PaymentMethod[] = ["upi", "card", "netbanking"];
const DELIVERY_OPTIONS: DeliveryOption[] = ["standard", "express"];
const COUPON_PATTERN = /^[A-Za-z0-9]{3,20}$/;

function CheckoutFlow() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const { toast } = useToast();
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
  const [couponMessage, setCouponMessage] = useState<{ kind: "error" | "success"; text: string } | null>(
    null,
  );
  const [couponFieldError, setCouponFieldError] = useState<string | null>(null);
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

  const validateCoupon = (raw: string) => {
    const code = raw.trim();
    if (!code) return dict.cart.couponRequired;
    if (!COUPON_PATTERN.test(code)) return dict.cart.couponInvalid;
    return null;
  };

  const onApplyCoupon = async () => {
    const validationError = validateCoupon(couponInput);
    if (validationError) {
      setCouponFieldError(validationError);
      setCouponMessage({ kind: "error", text: validationError });
      toast({ title: validationError, tone: "error" });
      return;
    }
    const code = couponInput.trim().toUpperCase();
    setCouponFieldError(null);
    setCouponBusy(true);
    setCouponMessage(null);
    try {
      await applyCoupon(code);
      setCouponInput("");
      setCouponMessage({ kind: "success", text: dict.cart.couponApplied });
      toast({ title: dict.cart.couponApplied, description: code, tone: "success" });
    } catch (err) {
      const text = err instanceof Error ? err.message : dict.common.error;
      setCouponMessage({ kind: "error", text });
      toast({ title: dict.common.error, description: text, tone: "error" });
    } finally {
      setCouponBusy(false);
    }
  };

  const onRemoveCoupon = async () => {
    setCouponBusy(true);
    setCouponMessage(null);
    try {
      await removeCoupon();
      toast({ title: dict.cart.removeCoupon, tone: "info" });
    } catch (err) {
      const text = err instanceof Error ? err.message : dict.common.error;
      setCouponMessage({ kind: "error", text });
      toast({ title: dict.common.error, description: text, tone: "error" });
    } finally {
      setCouponBusy(false);
    }
  };

  const onPlaceOrder = async () => {
    setError("");
    if (!addressId) {
      setError(dict.checkout.pleaseSelectAddress);
      toast({ title: dict.checkout.pleaseSelectAddress, tone: "error" });
      return;
    }
    if (!payment) {
      setError(dict.checkout.pleaseSelectPayment);
      toast({ title: dict.checkout.pleaseSelectPayment, tone: "error" });
      return;
    }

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
      const message = err instanceof Error ? err.message : dict.common.error;
      setError(message);
      toast({ title: dict.common.error, description: message, tone: "error" });
      setPlacing(false);
    }
  };

  const items = quote?.items.length ? quote.items : cart;
  const payable = quote?.totals.total ?? items.reduce((sum, item) => sum + item.selling_price * item.quantity, 0);
  const canPlace = Boolean(addressId && payment && quote && !quoteLoading && !placing);
  const placeLabel = placing
    ? ONLINE_METHODS.includes(payment)
      ? dict.checkout.paying
      : dict.checkout.placing
    : ONLINE_METHODS.includes(payment)
      ? dict.checkout.paySecurely
      : dict.checkout.placeOrder;

  if (placed) {
    return (
      <div className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.loadingCenter}>{dict.common.loading}</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>{dict.nav.cart}</p>
              <h1 className={styles.title}>{dict.checkout.title}</h1>
            </div>
            <Link href={`/${locale}/cart`} className={styles.ghostLink}>
              {dict.checkout.backToCart}
            </Link>
          </header>
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <ShoppingBag className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <h2 className={styles.emptyTitle}>
              {cartLoading ? dict.common.loading : dict.checkout.emptyTitle}
            </h2>
            {!cartLoading ? <p className={styles.emptyText}>{dict.cart.empty}</p> : null}
            <div className={styles.emptyActions}>
              <Link href={`/${locale}/shop`} className={styles.primaryBtn}>
                {dict.cart.continue}
              </Link>
              <Link href={`/${locale}/cart`} className={styles.ghostLink}>
                {dict.checkout.backToCart}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{dict.checkout.secureCheckout}</p>
            <h1 className={styles.title}>{dict.checkout.title}</h1>
            <p className={styles.subtitle}>{dict.checkout.subtitle}</p>
            {pincode ? (
              <p className={styles.meta}>
                {dict.nav.pincode}: {pincode}
              </p>
            ) : null}
          </div>
          <Link href={`/${locale}/cart`} className={styles.ghostLink}>
            {dict.checkout.backToCart}
          </Link>
        </header>

        <div className={styles.steps} aria-label={dict.checkout.title}>
          <div className={`${styles.step} ${addressId ? styles.stepDone : ""}`}>
            <span className={styles.stepNum}>1</span>
            <span className={styles.stepLabel}>{dict.checkout.stepAddress}</span>
          </div>
          <div className={`${styles.step} ${styles.stepDone}`}>
            <span className={styles.stepNum}>2</span>
            <span className={styles.stepLabel}>{dict.checkout.stepDelivery}</span>
          </div>
          <div className={`${styles.step} ${payment ? styles.stepDone : ""}`}>
            <span className={styles.stepNum}>3</span>
            <span className={styles.stepLabel}>{dict.checkout.stepPayment}</span>
          </div>
          <div className={`${styles.step} ${canPlace ? styles.stepDone : ""}`}>
            <span className={styles.stepNum}>4</span>
            <span className={styles.stepLabel}>{dict.checkout.stepReview}</span>
          </div>
        </div>

        {error ? <div className={`${styles.alert} ${styles.alertError}`}>{error}</div> : null}

        <div className={styles.layout}>
          <div className={styles.stack}>
            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}>
                  <MapPin className="h-4 w-4" strokeWidth={2} />
                  {dict.checkout.address}
                </h2>
                {!showAddressForm ? (
                  <button type="button" className={styles.textBtn} onClick={() => setShowAddressForm(true)}>
                    {dict.checkout.addAddress}
                  </button>
                ) : null}
              </div>

              {showAddressForm ? (
                <AddressForm
                  defaultName={user?.name}
                  defaultPhone={user?.phone}
                  defaultPincode={pincode}
                  onCancel={() => setShowAddressForm(false)}
                  onSaved={async (saved) => {
                    setShowAddressForm(false);
                    await loadAddresses(saved?.address_id);
                    toast({ title: dict.checkout.addAddress, tone: "success" });
                  }}
                />
              ) : addressesLoading ? (
                <p className={styles.muted}>{dict.common.loading}</p>
              ) : addresses.length === 0 ? (
                <p className={styles.muted}>{dict.checkout.noAddress}</p>
              ) : (
                <div className={styles.options} role="radiogroup" aria-label={dict.checkout.selectAddress}>
                  {addresses.map((address) => {
                    const active = addressId === address.address_id;
                    return (
                      <label
                        key={address.address_id}
                        className={`${styles.option} ${active ? styles.optionActive : ""}`}
                      >
                        <input
                          type="radio"
                          name="address"
                          checked={active}
                          onChange={() => setAddressId(address.address_id)}
                        />
                        <span className={styles.radio} aria-hidden />
                        <span className={styles.optionBody}>
                          {address.is_default ? (
                            <span className={styles.defaultBadge}>{dict.addresses.default}</span>
                          ) : null}
                          {formatAddressLines(address).map((line, index) =>
                            index === 0 ? (
                              <span key={index} className={styles.optionTitle}>
                                {line}
                              </span>
                            ) : (
                              <span key={index} className={styles.optionDesc}>
                                {line}
                              </span>
                            ),
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}

              {!showAddressForm && addresses.length > 0 ? (
                <Link href={`/${locale}/account/addresses`} className={styles.manageLink}>
                  {dict.checkout.manageAddresses}
                </Link>
              ) : null}
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}>
                  <Truck className="h-4 w-4" strokeWidth={2} />
                  {dict.checkout.deliveryOption}
                </h2>
              </div>
              <div className={styles.options} role="radiogroup">
                {DELIVERY_OPTIONS.map((option) => {
                  const active = delivery === option;
                  return (
                    <label
                      key={option}
                      className={`${styles.option} ${active ? styles.optionActive : ""}`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        checked={active}
                        onChange={() => setDelivery(option)}
                      />
                      <span className={styles.radio} aria-hidden />
                      <span className={styles.optionBody}>
                        <span className={styles.optionTitle}>{dict.checkout[option]}</span>
                        <span className={styles.optionDesc}>
                          {option === "standard" ? dict.checkout.standardDesc : dict.checkout.expressDesc}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}>
                  <CreditCard className="h-4 w-4" strokeWidth={2} />
                  {dict.checkout.paymentMethod}
                </h2>
              </div>
              <div className={styles.options} role="radiogroup">
                {availableMethods.map((method) => {
                  const active = payment === method;
                  return (
                    <label
                      key={method}
                      className={`${styles.option} ${active ? styles.optionActive : ""}`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={active}
                        onChange={() => setPayment(method)}
                      />
                      <span className={styles.radio} aria-hidden />
                      <span className={styles.optionBody}>
                        <span className={styles.optionTitle}>{dict.checkout[method]}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className={`${styles.alert} ${styles.alertInfo}`} style={{ marginTop: "0.85rem", marginBottom: 0 }}>
                {dict.checkout.paymentNote}
              </div>
            </section>
          </div>

          <aside className={styles.summary}>
            <h2 className={styles.panelTitle}>{dict.checkout.summary}</h2>

            <div className={styles.payable}>
              <div>
                <p className={styles.payableLabel}>{dict.checkout.payableNow}</p>
                <p className={styles.payableValue}>{formatInr(payable, dict.common.currency)}</p>
              </div>
              <span className={styles.secure}>
                <Lock className="h-3.5 w-3.5" strokeWidth={2.2} />
                {dict.checkout.secureCheckout}
              </span>
            </div>

            <p className={styles.itemsTitle}>{dict.checkout.itemsInOrder}</p>
            <div className={styles.itemList}>
              {items.map((item) => (
                <div key={item.variant_id} className={styles.item}>
                  <div className={styles.itemThumb}>
                    {item.image ? (
                      <Image
                        src={getMediaUrl(item.image)}
                        alt={item.name}
                        fill
                        className={styles.itemImage}
                        sizes="48px"
                      />
                    ) : null}
                  </div>
                  <div>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemMeta}>
                      {item.unit_label ? `${item.unit_label} · ` : ""}
                      {dict.checkout.qty} {item.quantity}
                    </p>
                  </div>
                  <p className={styles.itemTotal}>
                    {formatInr(item.selling_price * item.quantity, dict.common.currency)}
                  </p>
                </div>
              ))}
            </div>

            <div className={styles.divider} />

            <div className={styles.couponBlock}>
              {couponCode ? (
                <div className={styles.couponApplied}>
                  <span>
                    {dict.cart.couponApplied}: <span className={styles.couponCode}>{couponCode}</span>
                  </span>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    disabled={couponBusy}
                    onClick={onRemoveCoupon}
                  >
                    {dict.cart.removeCoupon}
                  </button>
                </div>
              ) : (
                <>
                  <div className={styles.couponForm}>
                    <input
                      aria-label={dict.cart.couponLabel}
                      aria-invalid={Boolean(couponFieldError)}
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20));
                        if (couponFieldError) setCouponFieldError(null);
                      }}
                      onBlur={() => {
                        if (couponInput.trim()) setCouponFieldError(validateCoupon(couponInput));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          void onApplyCoupon();
                        }
                      }}
                      placeholder={dict.cart.couponPlaceholder}
                      className={`${styles.couponInput} ${couponFieldError ? styles.couponInputInvalid : ""}`}
                      maxLength={20}
                      autoComplete="off"
                      spellCheck={false}
                    />
                    <button
                      type="button"
                      disabled={couponBusy || !couponInput.trim()}
                      onClick={onApplyCoupon}
                      className={styles.couponApply}
                    >
                      {dict.cart.applyCoupon}
                    </button>
                  </div>
                  <p className={styles.hint}>{dict.cart.couponHint}</p>
                </>
              )}
              {couponFieldError || couponMessage ? (
                <p
                  className={`${styles.couponMsg} ${
                    couponFieldError || couponMessage?.kind === "error" ? styles.couponErr : styles.couponOk
                  }`}
                >
                  {couponFieldError || couponMessage?.text}
                </p>
              ) : null}
            </div>

            <div className={`${styles.totals} ${quoteLoading ? styles.quoteBusy : ""}`}>
              {quoteError ? (
                <div className={`${styles.alert} ${styles.alertError}`}>
                  {dict.checkout.quoteError} {quoteError}
                </div>
              ) : quote ? (
                <>
                  <div className={styles.totalRow}>
                    <span>{dict.cart.subtotal}</span>
                    <span>{formatInr(quote.totals.subtotal, dict.common.currency)}</span>
                  </div>
                  {quote.totals.discount > 0 ? (
                    <div className={`${styles.totalRow} ${styles.totalDiscount}`}>
                      <span>{dict.cart.discount}</span>
                      <span>− {formatInr(quote.totals.discount, dict.common.currency)}</span>
                    </div>
                  ) : null}
                  <div className={styles.totalRow}>
                    <span>{dict.cart.delivery}</span>
                    <span>
                      {quote.totals.delivery_charges > 0
                        ? formatInr(quote.totals.delivery_charges, dict.common.currency)
                        : dict.cart.free}
                    </span>
                  </div>
                  {quote.totals.tax > 0 ? (
                    <div className={styles.totalRow}>
                      <span>{dict.cart.tax}</span>
                      <span>{formatInr(quote.totals.tax, dict.common.currency)}</span>
                    </div>
                  ) : null}
                  <div className={`${styles.totalRow} ${styles.totalGrand}`}>
                    <span>{dict.cart.total}</span>
                    <span>{formatInr(quote.totals.total, dict.common.currency)}</span>
                  </div>
                </>
              ) : (
                <p className={styles.muted}>{dict.common.loading}</p>
              )}
              {quoteLoading ? <p className={styles.hint}>{dict.checkout.quoteUpdating}</p> : null}
            </div>

            <p className={styles.note}>{dict.checkout.note}</p>
            <PolicyNotice
              locale={locale}
              lead={dict.checkout.agreeLead}
              andLabel={dict.checkout.agreeAnd}
              termsLabel={dict.checkout.terms}
              privacyLabel={dict.checkout.privacy}
              className={styles.note}
              linkClassName={styles.policyLink}
            />

            <div className={styles.summaryActions}>
              <button
                type="button"
                disabled={!canPlace}
                onClick={onPlaceOrder}
                className={styles.placeBtn}
              >
                {placeLabel}
              </button>
              <Link href={`/${locale}/cart`} className={styles.ghostLink}>
                {dict.checkout.backToCart}
              </Link>
            </div>
          </aside>
        </div>

        <div className={styles.mobileBar}>
          <div className={styles.mobileBarMeta}>
            <p className={styles.mobileBarLabel}>{dict.checkout.payableNow}</p>
            <p className={styles.mobileBarTotal}>{formatInr(payable, dict.common.currency)}</p>
          </div>
          <button
            type="button"
            disabled={!canPlace}
            onClick={onPlaceOrder}
            className={styles.placeBtn}
          >
            {placeLabel}
          </button>
        </div>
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
