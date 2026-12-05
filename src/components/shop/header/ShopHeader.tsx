"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock3, Heart, Mail, Phone, ShoppingBag, User } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category } from "@/types/commerce";
import { SITE } from "@/constants/site";
import { useShop } from "@/contexts/ShopContext";
import { useAuth } from "@/contexts/AuthContext";
import BrandLogo from "@/components/brand/BrandLogo";
import AnnouncementBar from "./AnnouncementBar";
import SearchAutocomplete from "./SearchAutocomplete";
import CategoryMegaMenu from "./CategoryMegaMenu";
import MobileShopMenu from "./MobileShopMenu";
import styles from "./ShopHeader.module.css";

const localeLabels: Record<Locale, string> = {
  en: "EN",
  kn: "ಕನ್ನಡ",
  hi: "हिन्दी",
};

export default function ShopHeader({
  locale,
  dict,
  categories = [],
}: {
  locale: Locale;
  dict: Dictionary;
  categories?: Category[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist } = useShop();
  const { user, isAuthenticated, authLoading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const switchLocale = (next: Locale) => {
    const parts = pathname.split("/");
    parts[1] = next;
    router.push(parts.join("/") || `/${next}`);
  };

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/categories`, label: dict.nav.categories },
    { href: `/${locale}/shop?sort=newest`, label: dict.nav.newArrivals },
    { href: `/${locale}/shop?sort=best`, label: dict.nav.bestSellers },
    { href: `/${locale}/offers`, label: dict.nav.offers },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const mobileLinks = navLinks.map(({ href, label }) => ({ href, label }));

  const accountHref = isAuthenticated ? `/${locale}/account` : `/${locale}/login`;
  const accountLabel = authLoading
    ? "…"
    : isAuthenticated
      ? user?.name?.split(" ")[0] || dict.nav.myAccount
      : dict.nav.login;

  const isActive = (href: string, exact?: boolean) => {
    const path = href.split("?")[0];
    if (exact) return pathname === path || pathname === `${path}/`;
    return pathname === path || pathname === `${path}/` || pathname.startsWith(`${path}/`);
  };

  const phoneHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;
  const mailHref = `mailto:${SITE.email}`;

  return (
    <>
      <AnnouncementBar />
      <header className={styles.header} data-scrolled={scrolled}>
        <div className={styles.superBar}>
          <div className={`new-container ${styles.superInner}`}>
            <div className={styles.superLeft}>
              <a href={phoneHref} className={styles.superLink}>
                <Phone className={styles.superIcon} strokeWidth={1.75} aria-hidden />
                <span>{SITE.whatsappDisplay}</span>
              </a>
              <a href={mailHref} className={styles.superLink}>
                <Mail className={styles.superIcon} strokeWidth={1.75} aria-hidden />
                <span>{SITE.email}</span>
              </a>
            </div>
            <div className={styles.superRight}>
              <span className={styles.superHours}>
                <Clock3 className={styles.superIcon} strokeWidth={1.75} aria-hidden />
                <span>{SITE.hours.weekdays}</span>
              </span>
              <label className={styles.superLocale} title={dict.nav.language}>
                <span className={styles.srOnly}>{dict.nav.language}</span>
                <select
                  aria-label={dict.nav.language}
                  value={locale}
                  onChange={(e) => switchLocale(e.target.value as Locale)}
                  className={styles.superLocaleSelect}
                >
                  {locales.map((code) => (
                    <option key={code} value={code}>
                      {localeLabels[code]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className={`new-container ${styles.headerShell}`}>
          <div className={styles.mainBar}>
            <div className={styles.leftCluster}>
              <button
                type="button"
                className={styles.burger}
                data-open={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
              >
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
              </button>

              <span className={styles.logoDesktop}>
                <BrandLogo href={`/${locale}`} tone="dark" height={48} priority />
              </span>
              <span className={styles.logoMobile}>
                <BrandLogo href={`/${locale}`} tone="dark" height={32} priority />
              </span>

              <div className={styles.productsSlot}>
                <CategoryMegaMenu locale={locale} dict={dict} categories={categories} />
              </div>
            </div>

            <div className={styles.searchSlot}>
              <SearchAutocomplete locale={locale} dict={dict} categories={categories} />
            </div>

            <div className={styles.actions}>
              <Link href={accountHref} className={styles.actionItem} aria-label={accountLabel}>
                <span className={styles.actionIcon}>
                  <User strokeWidth={1.75} />
                </span>
                <span className={styles.actionLabel}>{accountLabel}</span>
              </Link>

              <Link href={`/${locale}/wishlist`} className={styles.actionItem} aria-label={dict.nav.wishlist}>
                <span className={styles.actionIcon}>
                  <Heart strokeWidth={1.75} />
                  {wishlist.length > 0 ? <span className={styles.badge}>{wishlist.length}</span> : null}
                </span>
                <span className={styles.actionLabel}>{dict.nav.wishlist}</span>
              </Link>

              <Link href={`/${locale}/cart`} className={styles.actionItem} aria-label={dict.nav.cart}>
                <span className={styles.actionIcon}>
                  <ShoppingBag strokeWidth={1.75} />
                  {cartCount > 0 ? <span className={styles.badge}>{cartCount}</span> : null}
                </span>
                <span className={styles.actionLabel}>{dict.nav.cart}</span>
              </Link>
            </div>
          </div>

          <nav className={styles.navBar} aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={styles.navLink}
                data-active={isActive(link.href, link.exact)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <MobileShopMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        locale={locale}
        dict={dict}
        categories={categories}
        links={mobileLinks}
        onSwitchLocale={switchLocale}
        accountHref={accountHref}
        accountLabel={accountLabel}
      />
    </>
  );
}
