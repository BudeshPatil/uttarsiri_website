import type { CartTotals } from "@/types/customer";
import { formatInr } from "@/services/commerce.service";

type Labels = {
  subtotal: string;
  discount: string;
  delivery: string;
  tax: string;
  total: string;
  free: string;
  currency: string;
};

export default function OrderTotals({ totals, labels }: { totals: CartTotals; labels: Labels }) {
  const row = (label: string, value: string, className = "") => (
    <div className={`flex items-center justify-between text-sm ${className}`}>
      <span className="text-[var(--muted)]">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
  return (
    <div className="space-y-2">
      {row(labels.subtotal, formatInr(totals.subtotal, labels.currency))}
      {totals.discount > 0
        ? row(labels.discount, `− ${formatInr(totals.discount, labels.currency)}`, "text-[var(--primary)]")
        : null}
      {row(
        labels.delivery,
        totals.delivery_charges > 0 ? formatInr(totals.delivery_charges, labels.currency) : labels.free,
      )}
      {totals.tax > 0 ? row(labels.tax, formatInr(totals.tax, labels.currency)) : null}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-base font-semibold">
        <span>{labels.total}</span>
        <span>{formatInr(totals.total, labels.currency)}</span>
      </div>
    </div>
  );
}
