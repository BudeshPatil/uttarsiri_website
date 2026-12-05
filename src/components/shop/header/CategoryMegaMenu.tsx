"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Grid2x2, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category } from "@/types/commerce";
import { MEGA_MENU_PROMO } from "@/constants/header";
import { getMediaUrl } from "@/lib/utils";
import { iconForCategory, rootCategories } from "./categoryIcons";
import styles from "./ShopHeader.module.css";

function activeChildren(category: Category | undefined) {
  return (category?.children || []).filter((c) => c.status !== "inactive");
}

function toColumns(items: Category[]): [Category[], Category[]] {
  if (!items.length) return [[], []];
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

function categoryImage(category: Category | null) {
  if (category?.image) return getMediaUrl(category.image);
  return MEGA_MENU_PROMO.image;
}

export default function CategoryMegaMenu({
  locale,
  dict,
  categories,
}: {
  locale: Locale;
  dict: Dictionary;
  categories: Category[];
}) {
  const roots = rootCategories(categories);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const [activeImage, setActiveImage] = useState<string>(MEGA_MENU_PROMO.image);
  const [prevImage, setPrevImage] = useState<string | null>(null);
  const [imageKey, setImageKey] = useState(0);

  const activeCategory =
    roots.find((c) => c.category_id === activeId) || roots[0] || null;
  const subcategories = activeChildren(activeCategory || undefined);
  const [colA, colB] = toColumns(subcategories);
  const label = dict.nav.products;
  const activeName = activeCategory?.name || activeCategory?.name_en || "";

  useEffect(() => {
    if (!activeCategory) return;
    const next = categoryImage(activeCategory);
    if (next === activeImage) return;
    setPrevImage(activeImage);
    setActiveImage(next);
    setImageKey((k) => k + 1);
  }, [activeCategory, activeImage]);

  const openMenu = () => {
    cancelClose();
    if (!activeId && roots[0]) setActiveId(roots[0].category_id);
    setOpen(true);
  };

  const updatePanelPosition = () => {
    const header = wrapRef.current?.closest("header");
    if (!header) return;
    const rect = header.getBoundingClientRect();
    setPanelStyle({ top: `${Math.round(rect.bottom)}px`, left: 0, right: 0 });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePanelPosition();
    const onResize = () => updatePanelPosition();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDoc = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDoc);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDoc);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 220);
  };
  const cancelClose = () => window.clearTimeout(closeTimer.current);

  if (!roots.length) {
    return (
      <Link href={`/${locale}/categories`} className={styles.megaTrigger}>
        <Grid2x2 className="h-4 w-4" />
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <div
      className={styles.megaWrap}
      ref={wrapRef}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={`${styles.megaTrigger} ${open ? styles.megaTriggerOpen : ""}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => (open ? setOpen(false) : openMenu())}
      >
        {open ? <X className="h-4 w-4" strokeWidth={2.25} /> : <Menu className="h-4 w-4" />}
        <span>{label}</span>
      </button>

      <div
        id={panelId}
        ref={panelRef}
        className={`${styles.megaPanel} ${open ? styles.megaPanelOpen : ""}`}
        style={panelStyle}
        role="dialog"
        aria-label={label}
        aria-hidden={!open}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <div className={styles.megaPanelBleed}>
          <div className={styles.megaPanelInner}>
            <aside className={styles.megaCatRail}>
              <p className={styles.megaRailLabel}>{dict.nav.shopByCategory}</p>
              <ul className={styles.megaCatItems}>
                {roots.map((category) => {
                  const Icon = iconForCategory(category);
                  const isActive = activeCategory?.category_id === category.category_id;
                  return (
                    <li key={category.category_id}>
                      <button
                        type="button"
                        className={`${styles.megaCatItem} ${isActive ? styles.megaCatItemActive : ""}`}
                        aria-current={isActive ? "true" : undefined}
                        onMouseEnter={() => setActiveId(category.category_id)}
                        onFocus={() => setActiveId(category.category_id)}
                        onClick={() => setActiveId(category.category_id)}
                      >
                        <span className={styles.megaCatIcon}>
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className={styles.megaCatText}>
                          {category.name || category.name_en}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={`/${locale}/categories`}
                className={styles.megaRailFooter}
                onClick={() => setOpen(false)}
              >
                {dict.common.viewAll}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </aside>

            <section className={styles.megaContent} aria-live="polite" key={activeCategory?.category_id}>
              {activeCategory ? (
                <>
                  <div className={styles.megaContentHead}>
                    <div>
                      <p className={styles.megaEyebrow}>{dict.shop.subcategories}</p>
                      <h3 className={styles.megaTitle}>{activeName}</h3>
                    </div>
                    <Link
                      href={`/${locale}/categories/${activeCategory.category_slug}`}
                      className={styles.megaViewAll}
                      onClick={() => setOpen(false)}
                    >
                      {dict.common.viewAll}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {subcategories.length > 0 ? (
                    <div className={styles.megaSubColumns}>
                      {[colA, colB].map((col, idx) => (
                        <ul key={idx} className={styles.megaSubList}>
                          {col.map((child, i) => (
                            <li
                              key={child.category_id}
                              style={{ animationDelay: `${(idx * colA.length + i) * 28}ms` }}
                              className={styles.megaSubItem}
                            >
                              <Link
                                href={`/${locale}/categories/${child.category_slug}`}
                                className={styles.megaSubLink}
                                onClick={() => setOpen(false)}
                              >
                                {child.name || child.name_en}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.megaEmpty}>{dict.nav.noSubcategories}</p>
                  )}
                </>
              ) : null}
            </section>

            <aside className={styles.megaVisual}>
              <div className={styles.megaVisualFrame}>
                {prevImage ? (
                  <Image
                    src={prevImage}
                    alt=""
                    fill
                    sizes="(max-width: 1200px) 36vw, 420px"
                    className={styles.megaVisualImgPrev}
                    aria-hidden
                  />
                ) : null}
                <Image
                  key={imageKey}
                  src={activeImage}
                  alt={activeName || MEGA_MENU_PROMO.title}
                  fill
                  sizes="(max-width: 1200px) 36vw, 420px"
                  className={styles.megaVisualImg}
                  onAnimationEnd={() => setPrevImage(null)}
                />
                <div className={styles.megaVisualOverlay}>
                  <p className={styles.megaVisualEyebrow}>{dict.nav.regionalSpecials}</p>
                  <p className={styles.megaVisualTitle}>{activeName || MEGA_MENU_PROMO.title}</p>
                  <Link
                    href={
                      activeCategory
                        ? `/${locale}/categories/${activeCategory.category_slug}`
                        : `/${locale}${MEGA_MENU_PROMO.hrefPath}`
                    }
                    className={styles.megaVisualCta}
                    onClick={() => setOpen(false)}
                  >
                    {MEGA_MENU_PROMO.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
