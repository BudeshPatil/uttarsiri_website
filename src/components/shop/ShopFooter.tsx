import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { SITE, SOCIAL_LINKS, getWhatsAppUrl } from "@/constants/site";
import { BRAND } from "@/constants/brand";
import { NAV_CATEGORIES } from "@/constants/navCategories";
import BrandLogo from "@/components/brand/BrandLogo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import styles from "./ShopFooter.module.css";

function categoryLabel(dict: Dictionary, item: (typeof NAV_CATEGORIES)[number]) {
  if (item.labelKey === "grains") return dict.home.grains;
  if (item.labelKey === "pulses") return dict.home.pulses;
  if (item.labelKey === "flour") return dict.home.flour;
  if (item.labelKey === "chutney") return dict.home.chutney;
  if (item.labelKey === "sweets") return dict.home.sweets;
  return item.labelEn;
}

export default function ShopFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const shopLinks = [
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/offers`, label: dict.nav.offers },
    { href: `/${locale}/categories`, label: dict.nav.categories },
    { href: `/${locale}/wishlist`, label: dict.nav.wishlist },
    { href: `/${locale}/cart`, label: dict.nav.cart },
  ];
  const companyLinks = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
    { href: `/${locale}/account`, label: dict.nav.account },
    { href: `/${locale}/login`, label: dict.nav.login },
  ];

  return (
    <footer className={styles.footer}>
      <section className={styles.ctaBand} aria-labelledby="footer-cta-heading">
        <div className={`${styles.shell} ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <p className={styles.ctaEyebrow}>{BRAND.name}</p>
            <h2 id="footer-cta-heading" className={styles.ctaTitle}>
              {BRAND.tagline}
            </h2>
            <p className={styles.ctaText}>{dict.home.heroSubtitle}</p>
          </div>
          <div className={styles.ctaActions}>
            <Link href={`/${locale}/shop`} className={styles.primaryBtn}>
              {dict.home.shopNow}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className={styles.main}>
        <div className={styles.glowA} aria-hidden />
        <div className={styles.glowB} aria-hidden />

        <div className={`${styles.shell} ${styles.grid}`}>
          <div className={styles.brandCol}>
            <BrandLogo href={`/${locale}`} tone="light" height={46} />
            <p className={styles.tagline}>{dict.tagline}</p>
            <p className={styles.brandMeta}>{BRAND.nameUpper}</p>
            <p className={styles.address}>
              {SITE.fullName}
              <br />
              {SITE.address}
              <br />
              {SITE.hours.weekdays}
            </p>
            <ul className={styles.socials} aria-label="Social media">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label={link.label}
                  >
                    {link.platform === "instagram" ? (
                      <InstagramIcon className="h-4 w-4" />
                    ) : (
                      <WhatsAppIcon className="h-4 w-4" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>{dict.nav.shop}</p>
            <ul className={styles.linkList}>
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>{dict.nav.categories}</p>
            <ul className={styles.linkList}>
              {NAV_CATEGORIES.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <Link href={`/${locale}/categories/${item.slug}`} className={styles.link}>
                    {categoryLabel(dict, item)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>{dict.contact.title}</p>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <Mail className={`h-4 w-4 ${styles.contactIcon}`} strokeWidth={1.8} />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li className={styles.contactItem}>
                <Phone className={`h-4 w-4 ${styles.contactIcon}`} strokeWidth={1.8} />
                <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`}>{SITE.phone}</a>
              </li>
              <li className={styles.contactItem}>
                <MapPin className={`h-4 w-4 ${styles.contactIcon}`} strokeWidth={1.8} />
                <span>{SITE.address}</span>
              </li>
            </ul>
            <ul className={`${styles.linkList} ${styles.companyLinks}`}>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={`${styles.shell} ${styles.bottomInner}`}>
            <p>
              © {year} {SITE.name}. {BRAND.tagline}.
            </p>
            <div className={styles.bottomLinks}>
              <Link href={`/${locale}/about`}>{dict.nav.about}</Link>
              <Link href={`/${locale}/contact`}>{dict.nav.contact}</Link>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
