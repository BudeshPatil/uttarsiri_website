"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { formatDate, humanize } from "@/lib/format";
import { formatInr } from "@/services/commerce.service";
import * as orderService from "@/services/order.service";
import RequireAuth from "@/components/shop/account/RequireAuth";
import { Alert, cardClass } from "@/components/shop/account/FormField";
import type { Order } from "@/types/customer";

function OrdersView() {
  const { locale, dict } = useLocaleDict();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    orderService
      .listOrders()
      .then((list) => {
        if (!cancelled) setOrders(list);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : dict.common.error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [dict.common.error]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href={`/${locale}/account`} className="text-sm text-[var(--primary)] hover:underline">
        ← {dict.profile.backToAccount}
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold">{dict.orders.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{dict.orders.subtitle}</p>

      {error ? (
        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>
      ) : null}

      <div className="mt-8 space-y-4">
        {loading ? (
          <p className="text-[var(--muted)]">{dict.common.loading}</p>
        ) : orders.length === 0 && !error ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center">
            <p className="text-[var(--muted)]">{dict.orders.empty}</p>
            <Link href={`/${locale}/shop`} className="btn-primary mt-6 inline-flex">
              {dict.cart.continue}
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <Link
              key={order.order_id}
              href={`/${locale}/account/orders/${order.order_id}`}
              className={`${cardClass} block transition hover:border-[var(--primary)]`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {dict.orders.orderNo} #{order.order_number || order.order_id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-sm text-[var(--muted)]">
                    {dict.orders.placedOn} {formatDate(order.created_at, locale)}
                  </p>
                </div>
                <p className="text-lg font-semibold text-[var(--primary)]">
                  {formatInr(order.totals.total, dict.common.currency)}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-[var(--surface)] px-3 py-1 font-medium text-[var(--primary)]">
                  {dict.orders.status}: {humanize(order.status)}
                </span>
                {order.payment_status ? (
                  <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-900">
                    {dict.orders.paymentStatus}: {humanize(order.payment_status)}
                  </span>
                ) : null}
                {order.items.length ? (
                  <span className="rounded-full border border-[var(--border)] px-3 py-1 text-[var(--muted)]">
                    {order.items.length} {dict.orders.items}
                  </span>
                ) : null}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <RequireAuth>
      <OrdersView />
    </RequireAuth>
  );
}
