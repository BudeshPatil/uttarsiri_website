"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Heart, Home, MapPin, Search, ShoppingBag, User, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { useShop } from "@/contexts/ShopContext";
import { useAuth } from "@/contexts/AuthContext";
import BrandLogo from "@/components/brand/BrandLogo";
import { NAV_CATEGORIES } from "@/constants/navCategories";
import { BRAND } from "@/constants/brand";
import styles from "./ShopHeader.module.css";

const localeLabels: Record<Locale, string> = {
  en: "English",
  kn: "ಕನ್ನಡ",
  hi: "हिन्दी",
};

function categoryLabel(dict: Dictionary, item: (typeof NAV_CATEGORIES)[number]) {
  if (item.labelKey === "grains") return dict.home.grains;
  if (item.labelKey === "pulses") return dict.home.pulses;
  if (item.labelKey === "flour") return dict.home.flour;
  if (item.labelKey === "chutney") return dict.home.chutney;
  if (item.labelKey === "sweets") return dict.home.sweets;
  return item.labelEn;
}

export default function ShopHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, pincode, setPincode } = useShop();
  const { user, isAuthenticated, authLoading } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [pinDraft, setPinDraft] = useState(pincode);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    setPinDraft(pincode);
  }, [pincode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const switchLocale = (next: Locale) => {
    const parts = pathname.split("/");
    parts[1] = next;
    router.push(parts.join("/") || `/${next}`);
  };

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/${locale}/search?q=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/categories`, label: dict.nav.categories },
    { href: `/${locale}/offers`, label: dict.nav.offers },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const tone = !isHome || scrolled || open ? "solid" : "transparent";

  return (
    <>
      <header className={styles.header} data-tone={tone}>
        <div className={styles.shell}>
          <div className={styles.bar}>
            <div className={styles.brand}>
              <BrandLogo
                href={`/${locale}`}
                tone="dark"
                height={48}
                priority
                className="hidden sm:block"
              />
              <BrandLogo
                href={`/${locale}`}
                symbolOnly
                height={40}
                priority
                className="sm:hidden"
              />
            </div>

            <div className={styles.actions}>
              <Link
                href={`/${locale}`}
                className={`${styles.iconBtn} ${styles.iconBtnAccent}`}
                aria-label={dict.nav.home}
              >
                <Home className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </Link>
              <Link
                href={`/${locale}/wishlist`}
                className={styles.iconBtn}
                aria-label={dict.nav.wishlist}
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.8} />
                {wishlist.length > 0 ? <span className={styles.badge}>{wishlist.length}</span> : null}
              </Link>
              <Link href={`/${locale}/cart`} className={styles.iconBtn} aria-label={dict.nav.cart}>
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
                {cartCount > 0 ? <span className={styles.badge}>{cartCount}</span> : null}
              </Link>
              <button
                type="button"
                className={styles.burger}
                data-open={open}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Home uses overlay header (Pixtar-style); other pages keep offset spacer */}
      {isHome ? null : <div className={styles.spacer} aria-hidden="true" />}

      {open ? (
        <div className={styles.overlay} role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <BrandLogo href={`/${locale}`} tone="dark" height={40} />
              <button type="button" className={styles.iconBtn} onClick={() => setOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sun)]">
              {BRAND.tagline}
            </p>

            <form onSubmit={onSearch} className="mb-4">
              <div className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dict.nav.searchPlaceholder}
                  className={styles.searchInput}
                />
                <button type="submit" className={styles.iconBtn} aria-label="Search">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </form>

            <nav className={styles.panelNav} aria-label="Primary">
              {links.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== `/${locale}` && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={styles.panelLink}
                    data-active={active}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className={styles.cats}>
              <p className={styles.catsTitle}>{dict.nav.categories}</p>
              <div className={styles.catGrid}>
                {NAV_CATEGORIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.slug}
                      href={`/${locale}/categories/${item.slug}`}
                      className={styles.catItem}
                      onClick={() => setOpen(false)}
                    >
                      <span className={styles.catIcon}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className={styles.catLabel}>{categoryLabel(dict, item)}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className={styles.panelMeta}>
              <form
                className={styles.metaRow}
                onSubmit={(e) => {
                  e.preventDefault();
                  setPincode(pinDraft.trim());
                }}
              >
                <MapPin className="h-4 w-4 text-[var(--sun)]" />
                <input
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value)}
                  placeholder={dict.nav.pincodePlaceholder}
                  className={styles.pinInput}
                />
              </form>
              <div className={styles.metaRow}>
                <span>{dict.nav.language}</span>
                <select
                  aria-label={dict.nav.language}
                  value={locale}
                  onChange={(e) => switchLocale(e.target.value as Locale)}
                  className={styles.langSelect}
                >
                  {locales.map((code) => (
                    <option key={code} value={code}>
                      {localeLabels[code]}
                    </option>
                  ))}
                </select>
              </div>
              <Link
                href={isAuthenticated ? `/${locale}/account` : `/${locale}/login`}
                className={styles.cta}
                onClick={() => setOpen(false)}
              >
                {authLoading
                  ? "…"
                  : isAuthenticated
                    ? user?.name?.split(" ")[0] || dict.nav.myAccount
                    : dict.nav.login}
                {!authLoading && !isAuthenticated ? (
                  <User className="ml-2 h-4 w-4" />
                ) : null}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
