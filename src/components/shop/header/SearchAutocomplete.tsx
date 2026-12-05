"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { Clock3, Search, Tag, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category, LocalizedProduct } from "@/types/commerce";
import { formatInr, primaryVariant, searchProducts } from "@/services/commerce.service";
import { getMediaUrl } from "@/lib/utils";
import { POPULAR_SEARCHES, RECENT_SEARCHES_KEY } from "@/constants/header";
import { flattenCategories } from "./categoryIcons";
import styles from "./ShopHeader.module.css";

function highlight(text: string, q: string) {
  if (!q.trim()) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className={styles.mark}>{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  );
}

function readRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(parsed) ? parsed.filter(Boolean).slice(0, 6) : [];
  } catch {
    return [];
  }
}

function pushRecent(term: string) {
  const next = [term, ...readRecent().filter((t) => t.toLowerCase() !== term.toLowerCase())].slice(0, 6);
  try {
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export default function SearchAutocomplete({
  locale,
  dict,
  categories,
  compact = false,
  withCategorySelect = false,
  onNavigate,
}: {
  locale: Locale;
  dict: Dictionary;
  categories: Category[];
  compact?: boolean;
  withCategorySelect?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<LocalizedProduct[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const flat = flattenCategories(categories);
  const rootCats = (categories || []).filter((c) => !c.parent_category_id && c.status !== "inactive");
  const matchedCategories = query.trim()
    ? flat
        .filter((c) => {
          const hay = `${c.name || ""} ${c.name_en || ""} ${c.category_slug}`.toLowerCase();
          return hay.includes(query.trim().toLowerCase());
        })
        .slice(0, 5)
    : [];

  useEffect(() => {
    setRecent(readRecent());
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setProducts([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const result = await searchProducts(q, locale, 1, 6);
        if (!cancelled) setProducts(result.items);
      } catch {
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 280);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, locale]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const goSearch = (term: string) => {
    const q = term.trim();
    if (!q) return;
    pushRecent(q);
    setRecent(readRecent());
    setOpen(false);
    onNavigate?.();
    if (categorySlug) {
      router.push(`/${locale}/categories/${categorySlug}?q=${encodeURIComponent(q)}`);
      return;
    }
    router.push(`/${locale}/search?q=${encodeURIComponent(q)}`);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    goSearch(query);
  };

  const actionable = [
    ...matchedCategories.map((c) => ({
      type: "category" as const,
      id: c.category_id,
      label: c.name || c.name_en,
      href: `/${locale}/categories/${c.category_slug}`,
    })),
    ...products.map((p) => ({
      type: "product" as const,
      id: p.product_id,
      label: p.name || p.name_en,
      href: `/${locale}/product/${p.product_slug}`,
      image: p.product_images?.[0],
    })),
  ];

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, actionable.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "Enter" && activeIndex >= 0 && actionable[activeIndex]) {
      e.preventDefault();
      const item = actionable[activeIndex];
      if (item.type === "product") pushRecent(item.label);
      setOpen(false);
      onNavigate?.();
      router.push(item.href);
    }
  };

  const showIdle = open && query.trim().length < 2;
  const showResults = open && query.trim().length >= 2;

  return (
    <div className={`${styles.searchWrap} ${compact ? styles.searchCompact : ""}`} ref={rootRef}>
      <form onSubmit={onSubmit} role="search" className={styles.searchForm}>
        <Search className={styles.searchIcon} aria-hidden />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={dict.nav.searchPlaceholder}
          className={styles.searchInput}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
          autoComplete="off"
        />
        {query ? (
          <button
            type="button"
            className={styles.searchClear}
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setProducts([]);
              setActiveIndex(-1);
            }}
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
        {withCategorySelect && !compact ? (
          <label className={styles.searchCatWrap}>
            <span className={styles.srOnly}>{dict.nav.categories}</span>
            <select
              className={styles.searchCatSelect}
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              aria-label={dict.nav.categories}
            >
              <option value="">{dict.shop.allCategories}</option>
              {rootCats.map((c) => (
                <option key={c.category_id} value={c.category_slug}>
                  {c.name || c.name_en}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <button type="submit" className={styles.searchSubmit} aria-label={dict.nav.searchAction}>
          <Search className="h-4 w-4" />
          <span className={styles.searchSubmitText}>{dict.nav.searchAction}</span>
        </button>
      </form>

      {showIdle ? (
        <div id={listId} className={styles.searchPanel} role="listbox">
          {recent.length > 0 ? (
            <div className={styles.searchGroup}>
              <p className={styles.searchGroupTitle}>{dict.nav.recentSearches}</p>
              <ul className={styles.searchList}>
                {recent.map((term) => (
                  <li key={term}>
                    <button type="button" className={styles.searchRow} onClick={() => goSearch(term)}>
                      <Clock3 className="h-4 w-4 text-[var(--muted)]" />
                      <span>{term}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className={styles.searchGroup}>
            <p className={styles.searchGroupTitle}>{dict.nav.popularSearches}</p>
            <div className={styles.chipRow}>
              {POPULAR_SEARCHES.map((term) => (
                <button key={term} type="button" className={styles.chip} onClick={() => goSearch(term)}>
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {showResults ? (
        <div id={listId} className={styles.searchPanel} role="listbox">
          {matchedCategories.length > 0 ? (
            <div className={styles.searchGroup}>
              <p className={styles.searchGroupTitle}>{dict.nav.categories}</p>
              <ul className={styles.searchList}>
                {matchedCategories.map((c, index) => (
                  <li key={c.category_id}>
                    <Link
                      href={`/${locale}/categories/${c.category_slug}`}
                      className={`${styles.searchRow} ${activeIndex === index ? styles.searchRowActive : ""}`}
                      onClick={() => {
                        setOpen(false);
                        onNavigate?.();
                      }}
                    >
                      <Tag className="h-4 w-4 text-[var(--primary)]" />
                      <span>{highlight(c.name || c.name_en, query)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className={styles.searchGroup}>
            <p className={styles.searchGroupTitle}>{dict.nav.products}</p>
            {loading ? <p className={styles.searchEmpty}>{dict.common.loading}</p> : null}
            {!loading && products.length === 0 ? (
              <p className={styles.searchEmpty}>{dict.nav.noSearchResults}</p>
            ) : null}
            <ul className={styles.searchList}>
              {products.map((p, i) => {
                const index = matchedCategories.length + i;
                const img = p.product_images?.[0] ? getMediaUrl(p.product_images[0]) : "";
                const variant = primaryVariant(p);
                return (
                  <li key={p.product_id}>
                    <Link
                      href={`/${locale}/product/${p.product_slug}`}
                      className={`${styles.searchRow} ${activeIndex === index ? styles.searchRowActive : ""}`}
                      onClick={() => {
                        pushRecent(p.name || p.name_en);
                        setOpen(false);
                        onNavigate?.();
                      }}
                    >
                      <span className={styles.thumb}>
                        {img ? (
                          <Image src={img} alt="" width={40} height={40} className={styles.thumbImg} />
                        ) : (
                          <Search className="h-4 w-4 text-[var(--muted)]" />
                        )}
                      </span>
                      <span className={styles.searchMeta}>
                        <span className={styles.searchName}>{highlight(p.name || p.name_en, query)}</span>
                        <span className={styles.searchSub}>
                          {[p.brand, variant ? formatInr(variant.selling_price) : null]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <Link
            href={`/${locale}/search?q=${encodeURIComponent(query.trim())}`}
            className={styles.viewAllResults}
            onClick={() => {
              pushRecent(query.trim());
              setOpen(false);
              onNavigate?.();
            }}
          >
            {dict.nav.viewAllResults}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
