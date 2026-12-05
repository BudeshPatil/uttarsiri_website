"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category } from "@/types/commerce";
import { SITE } from "@/constants/site";
import BrandLogo from "@/components/brand/BrandLogo";
import { getMediaUrl } from "@/lib/utils";
import SearchAutocomplete from "./SearchAutocomplete";
import { iconForCategory, rootCategories } from "./categoryIcons";
import styles from "./ShopHeader.module.css";

const localeLabels: Record<Locale, string> = {
  en: "English",
  kn: "ಕನ್ನಡ",
  hi: "हिन्दी",
};

export default function MobileShopMenu({
  open,
  onClose,
  locale,
  dict,
  categories,
  links,
  onSwitchLocale,
  accountHref,
  accountLabel,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
  categories: Category[];
  links: { href: string; label: string }[];
  onSwitchLocale: (next: Locale) => void;
  accountHref: string;
  accountLabel: string;
}) {
  const router = useRouter();
  const roots = rootCategories(categories);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) setExpandedId(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.mobileOverlay} role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" className={styles.mobileBackdrop} aria-label="Close menu" onClick={onClose} />
      <div className={styles.mobilePanel}>
        <div className={styles.mobileHead}>
          <BrandLogo href={`/${locale}`} tone="dark" height={34} />
          <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className={styles.mobileSearch}>
          <SearchAutocomplete locale={locale} dict={dict} categories={categories} compact onNavigate={onClose} />
        </div>

        <div className={styles.mobileLangBar}>
          <span className={styles.mobileLangLabel}>{dict.nav.language}</span>
          <div className={styles.mobileLangTabs} role="group" aria-label={dict.nav.language}>
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className={`${styles.mobileLangTab} ${locale === code ? styles.mobileLangTabActive : ""}`}
                onClick={() => onSwitchLocale(code)}
              >
                {localeLabels[code]}
              </button>
            ))}
          </div>
        </div>

        <p className={styles.mobileSectionTitle}>{dict.nav.shopByCategory}</p>
        <div className={styles.mobileCats}>
          {roots.map((category) => {
            const Icon = iconForCategory(category);
            const children = (category.children || []).filter((c) => c.status !== "inactive");
            const expanded = expandedId === category.category_id;
            const thumb = category.image ? getMediaUrl(category.image) : "";
            return (
              <div
                key={category.category_id}
                className={`${styles.mobileAccordion} ${expanded ? styles.mobileAccordionOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.mobileCatLink}
                  aria-expanded={children.length > 0 ? expanded : undefined}
                  onClick={() => {
                    if (children.length > 0) {
                      setExpandedId((id) => (id === category.category_id ? null : category.category_id));
                    } else {
                      onClose();
                      router.push(`/${locale}/categories/${category.category_slug}`);
                    }
                  }}
                >
                  <span className={styles.mobileCatThumb}>
                    {thumb ? (
                      <Image src={thumb} alt="" width={30} height={30} className={styles.mobileCatImg} />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </span>
                  <span className={styles.mobileCatName}>{category.name || category.name_en}</span>
                  {children.length > 0 ? (
                    <ChevronDown className={`${styles.mobileChevron} ${expanded ? styles.mobileChevronOpen : ""}`} />
                  ) : null}
                </button>
                {expanded ? (
                  <ul className={styles.mobileSubList}>
                    <li>
                      <Link
                        href={`/${locale}/categories/${category.category_slug}`}
                        className={`${styles.mobileSubLink} ${styles.mobileSubAll}`}
                        onClick={onClose}
                      >
                        {dict.common.viewAll}
                      </Link>
                    </li>
                    {children.map((child) => (
                      <li key={child.category_id}>
                        <Link
                          href={`/${locale}/categories/${child.category_slug}`}
                          className={styles.mobileSubLink}
                          onClick={onClose}
                        >
                          {child.name || child.name_en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>

        <nav className={styles.mobileNav}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.mobileNavLink} onClick={onClose}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.mobileMeta}>
          <Link href={accountHref} className={styles.mobileCta} onClick={onClose}>
            {accountLabel}
          </Link>
          <div className={styles.mobileContact}>
            <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className={styles.mobileContactLink}>
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {SITE.whatsappDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className={styles.mobileContactLink}>
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
