"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Heart,
  Leaf,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { formatInr } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useShop } from "@/contexts/ShopContext";
import { useToast } from "@/contexts/ToastContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import styles from "./cart.module.css";

const MAX_QTY = 50;
const COUPON_PATTERN = /^[A-Za-z0-9]{3,20}$/;

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export default function CartPage() {
  const { locale, dict } = useLocaleDict();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const {
    cart,
    wishlist,
    updateQty,
    removeFromCart,
    cartSubtotal,
    serverTotals,
    couponCode,
    isServerCart,
    cartLoading,
    cartError,
    applyCoupon,
    removeCoupon,
  } = useShop();

  const [couponInput, setCouponInput] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{ kind: "error" | "success"; text: string } | null>(
    null,
  );
  const [couponFieldError, setCouponFieldError] = useState<string | null>(null);
  const [qtyDrafts, setQtyDrafts] = useState<Record<string, string>>({});
  const [qtyErrors, setQtyErrors] = useState<Record<string, string>>({});

  const itemCount = cart.length;
  const payable = serverTotals?.total ?? cartSubtotal;
  const wishPreview = wishlist.filter((item) => !cart.some((c) => c.product_id === item.product_id)).slice(0, 6);

  const validateCoupon = (raw: string) => {
    const code = raw.trim();
    if (!code) return dict.cart.couponRequired;
    if (!COUPON_PATTERN.test(code)) return dict.cart.couponInvalid;
    return null;
  };

  const commitQty = (variantId: string, raw: string, current: number) => {
    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_QTY) {
      setQtyErrors((prev) => ({
        ...prev,
        [variantId]: fill(dict.cart.qtyInvalid, { max: MAX_QTY }),
      }));
      setQtyDrafts((prev) => ({ ...prev, [variantId]: String(current) }));
      toast({
        title: fill(dict.cart.qtyInvalid, { max: MAX_QTY }),
        tone: "error",
      });
      return;
    }
    setQtyErrors((prev) => {
      const next = { ...prev };
      delete next[variantId];
      return next;
    });
    setQtyDrafts((prev) => {
      const next = { ...prev };
      delete next[variantId];
      return next;
    });
    if (parsed !== current) void updateQty(variantId, parsed);
  };

  const bumpQty = (variantId: string, next: number) => {
    if (next < 1) return;
    if (next > MAX_QTY) {
      setQtyErrors((prev) => ({
        ...prev,
        [variantId]: fill(dict.cart.qtyMax, { max: MAX_QTY }),
      }));
      toast({ title: fill(dict.cart.qtyMax, { max: MAX_QTY }), tone: "error" });
      return;
    }
    setQtyErrors((prev) => {
      const copy = { ...prev };
      delete copy[variantId];
      return copy;
    });
    setQtyDrafts((prev) => {
      const copy = { ...prev };
      delete copy[variantId];
      return copy;
    });
    void updateQty(variantId, next);
  };

  const onApply = async () => {
    const error = validateCoupon(couponInput);
    if (error) {
      setCouponFieldError(error);
      setCouponMessage({ kind: "error", text: error });
      toast({ title: error, tone: "error" });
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

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.copy}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{dict.nav.cart}</p>
              {itemCount > 0 ? (
                <span className={styles.countPill}>
                  {itemCount} {itemCount === 1 ? dict.cart.item : dict.cart.items}
                </span>
              ) : null}
            </div>
            <h1 className={styles.title}>{dict.cart.title}</h1>
            <p className={styles.subtitle}>{dict.cart.subtitle}</p>
          </div>
          <div className={styles.actions}>
            <Link href={`/${locale}/shop`} className={styles.ghostLink}>
              {dict.cart.continue}
            </Link>
            {itemCount > 0 ? (
              <Link href={`/${locale}/checkout`} className={styles.primaryLink}>
                {dict.cart.checkout}
              </Link>
            ) : null}
          </div>
        </header>

        {cartError ? <div className={styles.alert}>{cartError}</div> : null}

        {cart.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <ShoppingBag className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <h2 className={styles.emptyTitle}>
              {cartLoading ? dict.common.loading : dict.cart.emptyTitle}
            </h2>
            {!cartLoading ? <p className={styles.emptyText}>{dict.cart.empty}</p> : null}
            <div className={styles.emptyActions}>
              <Link href={`/${locale}/shop`} className={styles.primaryLink}>
                {dict.cart.continue}
              </Link>
              <Link href={`/${locale}/offers`} className={styles.ghostLink}>
                {dict.cart.browseOffers}
              </Link>
              <Link href={`/${locale}/wishlist`} className={styles.ghostLink}>
                {dict.cart.viewWishlist}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.layout}>
              <section className={styles.listPanel}>
                <div className={styles.listHead}>
                  <h2 className={styles.listHeadTitle}>
                    {itemCount} {itemCount === 1 ? dict.cart.item : dict.cart.items}
                  </h2>
                  {cartLoading ? <p className={styles.updating}>{dict.cart.updating}</p> : null}
                </div>

                <div className={`${styles.list} ${cartLoading ? styles.listBusy : ""}`} aria-busy={cartLoading}>
                  {cart.map((item) => {
                    const lineTotal = item.selling_price * item.quantity;
                    const draft = qtyDrafts[item.variant_id];
                    const shownQty = draft ?? String(item.quantity);
                    return (
                      <article key={item.variant_id} className={styles.line}>
                        <Link href={`/${locale}/product/${item.product_slug}`} className={styles.thumb}>
                          {item.image ? (
                            <Image
                              src={getMediaUrl(item.image)}
                              alt={item.name}
                              fill
                              className={styles.thumbImage}
                              sizes="88px"
                            />
                          ) : (
                            <div className={styles.thumbFallback}>Uttar Siri</div>
                          )}
                        </Link>

                        <div className={styles.details}>
                          <Link href={`/${locale}/product/${item.product_slug}`} className={styles.name}>
                            {item.name}
                          </Link>
                          <div className={styles.metaRow}>
                            {item.unit_label ? (
                              <span className={styles.chip}>
                                {dict.cart.packSize}: {item.unit_label}
                              </span>
                            ) : null}
                          </div>
                          <p className={styles.unitPrice}>
                            {formatInr(item.selling_price, dict.common.currency)}
                            <span>{dict.cart.each}</span>
                          </p>
                          {qtyErrors[item.variant_id] ? (
                            <p className={styles.fieldError}>{qtyErrors[item.variant_id]}</p>
                          ) : null}
                        </div>

                        <div className={styles.controls}>
                          <div className={styles.qty} aria-label={dict.cart.quantity}>
                            <button
                              type="button"
                              className={styles.qtyBtn}
                              aria-label={dict.cart.decreaseQty}
                              disabled={item.quantity <= 1 || cartLoading}
                              onClick={() => bumpQty(item.variant_id, item.quantity - 1)}
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
                            </button>
                            <input
                              className={styles.qtyInput}
                              inputMode="numeric"
                              pattern="[0-9]*"
                              aria-label={dict.cart.quantity}
                              value={shownQty}
                              disabled={cartLoading}
                              onChange={(e) => {
                                const next = e.target.value.replace(/[^\d]/g, "").slice(0, 3);
                                setQtyDrafts((prev) => ({ ...prev, [item.variant_id]: next }));
                              }}
                              onBlur={() => commitQty(item.variant_id, shownQty, item.quantity)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.currentTarget.blur();
                                }
                              }}
                            />
                            <button
                              type="button"
                              className={styles.qtyBtn}
                              aria-label={dict.cart.increaseQty}
                              disabled={cartLoading || item.quantity >= MAX_QTY}
                              onClick={() => bumpQty(item.variant_id, item.quantity + 1)}
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                            </button>
                          </div>

                          <div className={styles.lineTotalWrap}>
                            <span className={styles.lineTotalLabel}>{dict.cart.lineTotal}</span>
                            <p className={styles.lineTotal}>
                              {formatInr(lineTotal, dict.common.currency)}
                            </p>
                          </div>

                          <button
                            type="button"
                            className={styles.removeBtn}
                            disabled={cartLoading}
                            onClick={() => removeFromCart(item.variant_id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                            {dict.cart.remove}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <aside className={styles.summary}>
                <h2 className={styles.summaryTitle}>{dict.cart.summary}</h2>

                <div className={styles.snapshot}>
                  <div className={`${styles.snapCard} ${styles.snapPayable}`}>
                    <p className={styles.snapLabel}>{dict.cart.payableNow}</p>
                    <p className={styles.snapValue}>{formatInr(payable, dict.common.currency)}</p>
                  </div>
                </div>

                {isServerCart ? (
                  <div className={styles.couponBlock}>
                    <p className={styles.couponLabel}>{dict.cart.couponLabel}</p>
                    {couponCode ? (
                      <div className={styles.couponApplied}>
                        <span>
                          {dict.cart.couponApplied}:{" "}
                          <span className={styles.couponCode}>{couponCode}</span>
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
                                void onApply();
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
                            onClick={onApply}
                            className={styles.couponApply}
                          >
                            {dict.cart.applyCoupon}
                          </button>
                        </div>
                        <p className={styles.couponHint}>{dict.cart.couponHint}</p>
                      </>
                    )}
                    {couponFieldError || couponMessage ? (
                      <p
                        className={`${styles.couponMsg} ${
                          couponFieldError || couponMessage?.kind === "error"
                            ? styles.couponErr
                            : styles.couponOk
                        }`}
                      >
                        {couponFieldError || couponMessage?.text}
                      </p>
                    ) : null}
                  </div>
                ) : !isAuthenticated ? (
                  <div className={styles.loginCard}>
                    <p>{dict.cart.loginCta}</p>
                    <Link href={`/${locale}/login?next=/${locale}/cart`} className={styles.ghostLink}>
                      {dict.cart.loginAction}
                    </Link>
                  </div>
                ) : null}

                <div className={styles.totals}>
                  {serverTotals ? (
                    <>
                      <div className={styles.totalRow}>
                        <span>{dict.cart.subtotal}</span>
                        <span>{formatInr(serverTotals.subtotal, dict.common.currency)}</span>
                      </div>
                      {serverTotals.discount > 0 ? (
                        <div className={`${styles.totalRow} ${styles.totalDiscount}`}>
                          <span>{dict.cart.discount}</span>
                          <span>− {formatInr(serverTotals.discount, dict.common.currency)}</span>
                        </div>
                      ) : null}
                      <div className={styles.totalRow}>
                        <span>{dict.cart.delivery}</span>
                        <span>
                          {serverTotals.delivery_charges > 0
                            ? formatInr(serverTotals.delivery_charges, dict.common.currency)
                            : dict.cart.free}
                        </span>
                      </div>
                      {serverTotals.tax > 0 ? (
                        <div className={styles.totalRow}>
                          <span>{dict.cart.tax}</span>
                          <span>{formatInr(serverTotals.tax, dict.common.currency)}</span>
                        </div>
                      ) : null}
                      <div className={`${styles.totalRow} ${styles.totalGrand}`}>
                        <span>{dict.cart.total}</span>
                        <span>{formatInr(serverTotals.total, dict.common.currency)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`${styles.totalRow} ${styles.totalGrand}`}>
                        <span>{dict.cart.subtotal}</span>
                        <span>{formatInr(cartSubtotal, dict.common.currency)}</span>
                      </div>
                      <p className={styles.hint}>
                        {isServerCart ? dict.cart.calculatedAtCheckout : dict.cart.loginForCoupon}
                      </p>
                    </>
                  )}
                </div>

                <div className={styles.trust}>
                  <div className={styles.trustItem}>
                    <Leaf className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{dict.cart.trustFresh}</span>
                  </div>
                  <div className={styles.trustItem}>
                    <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{dict.cart.trustSafe}</span>
                  </div>
                  <div className={styles.trustItem}>
                    <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{dict.cart.trustSupport}</span>
                  </div>
                </div>

                <div className={styles.summaryActions}>
                  <Link href={`/${locale}/checkout`} className={styles.checkoutLink}>
                    {dict.cart.checkout}
                  </Link>
                  <Link href={`/${locale}/shop`} className={styles.ghostLink}>
                    {dict.cart.continue}
                  </Link>
                </div>
              </aside>
            </div>

            {wishPreview.length > 0 ? (
              <section className={styles.wishlistStrip} aria-label={dict.cart.fromWishlist}>
                <div className={styles.wishlistHead}>
                  <h3 className={styles.wishlistTitle}>
                    <span className="inline-flex items-center gap-1.5">
                      <Heart className="h-4 w-4 text-[var(--primary)]" strokeWidth={2} />
                      {dict.cart.fromWishlist}
                    </span>
                  </h3>
                  <Link href={`/${locale}/wishlist`} className={styles.textLink}>
                    {dict.cart.viewWishlist}
                  </Link>
                </div>
                <div className={styles.wishRow}>
                  {wishPreview.map((product) => (
                    <Link
                      key={product.product_id}
                      href={`/${locale}/product/${product.product_slug}`}
                      className={styles.wishCard}
                    >
                      <span className={styles.wishThumb}>
                        {product.product_images?.[0] ? (
                          <Image
                            src={getMediaUrl(product.product_images[0])}
                            alt={product.name || product.name_en}
                            fill
                            className={styles.thumbImage}
                            sizes="48px"
                          />
                        ) : null}
                      </span>
                      <p className={styles.wishName}>{product.name || product.name_en}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            <div className={styles.mobileBar}>
              <div className={styles.mobileBarMeta}>
                <p className={styles.mobileBarLabel}>{dict.cart.payableNow}</p>
                <p className={styles.mobileBarTotal}>{formatInr(payable, dict.common.currency)}</p>
              </div>
              <Link href={`/${locale}/checkout`} className={styles.checkoutLink}>
                {dict.cart.checkout}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
