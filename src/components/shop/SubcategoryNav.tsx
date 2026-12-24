import Link from "next/link";
import type { Category } from "@/types/commerce";

export default function SubcategoryNav({
  locale,
  items,
  activeSlug,
  allLabel,
  allHref,
}: {
  locale: string;
  items: Category[];
  activeSlug?: string;
  allLabel?: string;
  allHref?: string;
}) {
  if (!items.length && !allHref) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      {allHref && allLabel ? (
        <Link
          href={allHref}
          className={`shrink-0 rounded-[10px] px-4 py-2 text-sm font-semibold transition ${
            !activeSlug || activeSlug === allHref.split("/").pop()
              ? "bg-[var(--primary)] text-white"
              : "border border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
          }`}
        >
          {allLabel}
        </Link>
      ) : null}
      {items.map((child) => {
        const active = activeSlug === child.category_slug;
        return (
          <Link
            key={child.category_id}
            href={`/${locale}/categories/${child.category_slug}`}
            className={`shrink-0 rounded-[10px] px-4 py-2 text-sm font-semibold transition ${
              active
                ? "bg-[var(--primary)] text-white"
                : "border border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            }`}
          >
            {child.name || child.name_en}
          </Link>
        );
      })}
    </div>
  );
}
