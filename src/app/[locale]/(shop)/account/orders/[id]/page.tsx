"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { formatDate, humanize } from "@/lib/format";
import { getMediaUrl } from "@/lib/utils";
import { formatInr } from "@/services/commerce.service";
import * as orderService from "@/services/order.service";
import * as paymentService from "@/services/payment.service";
import RequireAuth from "@/components/shop/account/RequireAuth";
import OrderTotals from "@/components/shop/account/OrderTotals";
import { formatAddressLines } from "@/components/shop/account/AddressForm";
import { Alert, cardClass, inputClass } from "@/components/shop/account/FormField";
import type { Order, PaymentMethod } from "@/types/customer";

const NON_CANCELLABLE = ["cancelled", "canceled", "delivered", "shipped", "out_for_delivery", "completed", "refunded"];
const ONLINE_METHODS = new Set(["upi", "card", "netbanking"]);

function OrderDetail() {
  const { locale, dict } = useLocaleDict();
  const params = useParams();
  const search = useSearchParams();
  const id = String(params.id || "");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    search.get("paid") === "1"
      ? dict.orders.paidSuccess
      : search.get("placed") === "1"
        ? dict.orders.placedSuccess
        : "",
  );
  const [confirming, setConfirming] = useState(false);
  const [reason, setReason] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [paying, setPaying] = useState(false);

  const load = useCallback(async () => {
    try {
      setOrder(await orderService.getOrder(id));
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.orders.notFound);
    } finally {
      setLoading(false);
    }
  }, [id, dict.orders.notFound]);

  useEffect(() => {
    void load();
  }, [load]);

  const onCancel = async () => {
    setCancelling(true);
    setError("");
    try {
      await orderService.cancelOrder(id, reason);
      setConfirming(false);
      setSuccess(dict.orders.cancelled);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
    } finally {
      setCancelling(false);
    }
  };

  const canCancel = order ? !NON_CANCELLABLE.includes(order.status.toLowerCase()) : false;
  const canPay =
    order &&
    ONLINE_METHODS.has(String(order.payment_method || "").toLowerCase()) &&
    ["pending", "failed"].includes(String(order.payment_status || "").toLowerCase()) &&
    order.status.toLowerCase() !== "cancelled";

  const onPayNow = async () => {
    if (!order) return;
    setPaying(true);
    setError("");
    try {
      const session = await paymentService.createPayment({
        order_id: order.order_id,
        payment_method: order.payment_method as PaymentMethod | undefined,
      });
      const result = await paymentService.openRazorpayCheckout(session, {
        name: dict.brand,
        description: `${dict.orders.orderNo} ${order.order_number || ""}`.trim(),
      });
      await paymentService.verifyPayment({
        order_id: order.order_id,
        ...result,
      });
      setSuccess(dict.orders.paidSuccess);
      await load();
    } catch (err) {
      const message = err instanceof Error ? err.message : dict.checkout.paymentFailed;
      if (message === "PAYMENT_DISMISSED") {
        setError(dict.checkout.paymentDismissed);
      } else {
        setError(message || dict.checkout.paymentFailed);
      }
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href={`/${locale}/account/orders`} className="text-sm text-[var(--primary)] hover:underline">
        ← {dict.orders.backToOrders}
      </Link>

      <div className="mt-4 space-y-4">
        {success ? <Alert kind="success">{success}</Alert> : null}
        {error ? <Alert>{error}</Alert> : null}
      </div>

      {loading ? (
        <p className="mt-6 text-[var(--muted)]">{dict.common.loading}</p>
      ) : !order ? (
        <p className="mt-6 text-[var(--muted)]">{dict.orders.notFound}</p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold">
                {dict.orders.orderNo} #{order.order_number || order.order_id.slice(-8).toUpperCase()}
              </h1>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {dict.orders.placedOn} {formatDate(order.created_at, locale)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-medium text-[var(--primary)]">
                {dict.orders.status}: {humanize(order.status)}
              </span>
              {order.payment_status ? (
                <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-900">
                  {dict.orders.paymentStatus}: {humanize(order.payment_status)}
                </span>
              ) : null}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_20rem]">
            <div className={`${cardClass} space-y-4`}>
              <h2 className="font-semibold">{dict.orders.items}</h2>
              {order.items.map((item, index) => (
                <div key={`${item.variant_id || item.name}-${index}`} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--surface)]">
                    {item.image ? (
                      <Image src={getMediaUrl(item.image)} alt="" fill className="object-cover" unoptimized />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-[var(--muted)]">
                      {item.unit_label ? `${item.unit_label} · ` : ""}
                      {dict.orders.qty} {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium">{formatInr(item.line_total, dict.common.currency)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className={cardClass}>
                <h2 className="mb-3 font-semibold">{dict.orders.summary}</h2>
                <OrderTotals
                  totals={order.totals}
                  labels={{
                    subtotal: dict.orders.subtotal,
                    discount: dict.orders.discount,
                    delivery: dict.orders.delivery,
                    tax: dict.orders.tax,
                    total: dict.orders.total,
                    free: dict.cart.free,
                    currency: dict.common.currency,
                  }}
                />
                <dl className="mt-4 space-y-1 border-t border-[var(--border)] pt-4 text-sm">
                  {order.payment_method ? (
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--muted)]">{dict.orders.paymentMethod}</dt>
                      <dd className="font-medium">
                        {dict.checkout[order.payment_method as "cod" | "upi" | "card" | "netbanking"] ||
                          humanize(order.payment_method)}
                      </dd>
                    </div>
                  ) : null}
                  {order.delivery_option ? (
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--muted)]">{dict.orders.deliveryOption}</dt>
                      <dd className="font-medium">
                        {dict.checkout[order.delivery_option as "standard" | "express"] ||
                          humanize(order.delivery_option)}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              {order.address ? (
                <div className={cardClass}>
                  <h2 className="mb-2 font-semibold">{dict.orders.shippingTo}</h2>
                  <address className="text-sm not-italic leading-relaxed text-[var(--muted)]">
                    {formatAddressLines(order.address).map((line, index) => (
                      <span key={index} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              ) : null}

              {canPay ? (
                <div className={cardClass}>
                  <button
                    type="button"
                    disabled={paying}
                    onClick={onPayNow}
                    className="btn-primary w-full disabled:opacity-60"
                  >
                    {paying ? dict.orders.paying : dict.orders.payNow}
                  </button>
                </div>
              ) : null}

              {canCancel ? (
                <div className={cardClass}>
                  {confirming ? (
                    <div className="space-y-3">
                      <label htmlFor="cancel-reason" className="block text-sm font-medium">
                        {dict.orders.cancelReason}
                      </label>
                      <input
                        id="cancel-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className={inputClass}
                      />
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          disabled={cancelling}
                          onClick={onCancel}
                          className="rounded-[10px] bg-red-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          {dict.orders.cancelConfirm}
                        </button>
                        <button type="button" className="btn-outline" onClick={() => setConfirming(false)}>
                          {dict.orders.keepOrder}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button type="button" className="btn-outline w-full" onClick={() => setConfirming(true)}>
                      {dict.orders.cancel}
                    </button>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function OrderDetailPage() {
  return (
    <RequireAuth>
      <Suspense fallback={null}>
        <OrderDetail />
      </Suspense>
    </RequireAuth>
  );
}
