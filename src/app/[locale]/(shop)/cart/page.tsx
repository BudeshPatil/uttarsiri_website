"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatInr } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import { useShop } from "@/contexts/ShopContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import OrderTotals from "@/components/shop/account/OrderTotals";
import { Alert, inputClass } from "@/components/shop/account/FormField";

export default function CartPage() {
  const { locale, dict } = useLocaleDict();
  const {
    cart,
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
  const [couponMessage, setCouponMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  const onApply = async () => {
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

  const onRemove = async () => {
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

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{dict.cart.title}</h1>
      {cartError ? (
        <div className="mt-4">
          <Alert>{cartError}</Alert>
        </div>
      ) : null}
      {cart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center">
          <p className="text-[var(--muted)]">{cartLoading ? dict.common.loading : dict.cart.empty}</p>
          <Link href={`/${locale}/shop`} className="btn-primary mt-6 inline-flex">
            {dict.cart.continue}
          </Link>
        </div>
      ) : (
        <div className={`mt-8 space-y-4 ${cartLoading ? "opacity-70" : ""}`} aria-busy={cartLoading}>
          {cart.map((item) => (
            <div
              key={item.variant_id}
              className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-[var(--surface)]">
                {item.image ? (
                  <Image src={getMediaUrl(item.image)} alt="" fill className="object-cover" unoptimized />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/${locale}/product/${item.product_slug}`} className="font-semibold hover:text-[var(--primary)]">
                  {item.name}
                </Link>
                <p className="text-sm text-[var(--muted)]">{item.unit_label}</p>
                <p className="mt-1 font-medium text-[var(--primary)]">
                  {formatInr(item.selling_price, dict.common.currency)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm text-[var(--muted)]">
                  {dict.cart.quantity}
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateQty(item.variant_id, Number(e.target.value) || 1)}
                    className="ml-2 w-16 rounded-full border border-[var(--border)] px-3 py-1"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.variant_id)}
                  className="text-sm font-medium text-red-600"
                >
                  {dict.cart.remove}
                </button>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            {isServerCart ? (
              <div className="mb-5 border-b border-[var(--border)] pb-5">
                {couponCode ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span>
                      {dict.cart.couponApplied}:{" "}
                      <span className="rounded-full bg-white px-3 py-1 font-semibold text-[var(--primary)]">
                        {couponCode}
                      </span>
                    </span>
                    <button
                      type="button"
                      disabled={couponBusy}
                      onClick={onRemove}
                      className="font-medium text-red-600 hover:underline disabled:opacity-60"
                    >
                      {dict.cart.removeCoupon}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      aria-label={dict.cart.couponLabel}
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          void onApply();
                        }
                      }}
                      placeholder={dict.cart.couponPlaceholder}
                      className={`${inputClass} sm:max-w-xs`}
                    />
                    <button
                      type="button"
                      disabled={couponBusy || !couponInput.trim()}
                      onClick={onApply}
                      className="btn-outline disabled:opacity-60"
                    >
                      {dict.cart.applyCoupon}
                    </button>
                  </div>
                )}
                {couponMessage ? (
                  <p className={`mt-2 text-sm ${couponMessage.kind === "error" ? "text-red-600" : "text-green-700"}`}>
                    {couponMessage.text}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="w-full max-w-sm">
                {serverTotals ? (
                  <OrderTotals
                    totals={serverTotals}
                    labels={{
                      subtotal: dict.cart.subtotal,
                      discount: dict.cart.discount,
                      delivery: dict.cart.delivery,
                      tax: dict.cart.tax,
                      total: dict.cart.total,
                      free: dict.cart.free,
                      currency: dict.common.currency,
                    }}
                  />
                ) : (
                  <>
                    <p className="text-lg font-semibold">
                      {dict.cart.subtotal}: {formatInr(cartSubtotal, dict.common.currency)}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {isServerCart ? dict.cart.calculatedAtCheckout : dict.cart.loginForCoupon}
                    </p>
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/${locale}/shop`} className="btn-outline">
                  {dict.cart.continue}
                </Link>
                <Link href={`/${locale}/checkout`} className="btn-primary">
                  {dict.cart.checkout}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
