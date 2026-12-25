import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { LocalizedProduct } from "@/types/commerce";
import { SITE, SOCIAL_LINKS } from "@/constants/site";
import { BRAND } from "@/constants/brand";
import { getMediaUrl } from "@/lib/utils";
import BrandLogo from "@/components/brand/BrandLogo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import FooterNewsletter from "./FooterNewsletter";
import ShopScrollToTop from "./ShopScrollToTop";
import styles from "./ShopFooter.module.css";

function productName(product: LocalizedProduct) {
  return product.name || product.name_en;
}

export default function ShopFooter({
  locale,
  dict,
  news = [],
}: {
  locale: Locale;
  dict: Dictionary;
  news?: LocalizedProduct[];
}) {
  const year = new Date().getFullYear();
  const exploreLinks = [
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/categories`, label: dict.nav.categories },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/blogs`, label: dict.nav.blogs },
    { href: `/${locale}/offers`, label: dict.nav.offers },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
  const newsItems =
    news.length > 0
      ? news.slice(0, 2).map((item) => ({
          id: item.product_id,
          href: `/${locale}/product/${item.product_slug}`,
          title: productName(item),
          meta: item.is_best_seller ? dict.home.bestSellers : dict.home.newArrivals,
          image: item.product_images?.[0],
        }))
      : [
          {
            id: "offers",
            href: `/${locale}/offers`,
            title: dict.nav.offers,
            meta: dict.nav.offers,
            image: undefined as string | undefined,
          },
          {
            id: "shop",
            href: `/${locale}/shop`,
            title: dict.home.newArrivals,
            meta: dict.home.newArrivals,
            image: undefined as string | undefined,
          },
        ];

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={`${styles.shell} ${styles.grid}`}>
          <div className={styles.aboutCol}>
            <BrandLogo href={`/${locale}`} tone="light" height={46} />
            <p className={styles.aboutText}>{dict.about.body}</p>
            <div className={styles.contactBox}>
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className={styles.contactLine}>
                <Phone className={styles.contactIcon} strokeWidth={1.8} />
                <span>{SITE.phone}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className={styles.contactLine}>
                <Mail className={styles.contactIcon} strokeWidth={1.8} />
                <span>{SITE.email}</span>
              </a>
              <p className={styles.contactLine}>
                <MapPin className={styles.contactIcon} strokeWidth={1.8} />
                <span>{SITE.address}</span>
              </p>
            </div>
          </div>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>{dict.footer.news}</h2>
            <ul className={styles.newsList}>
              {newsItems.map((item) => (
                <li key={item.id} className={styles.newsItem}>
                  <Link href={item.href} className={styles.newsImage} aria-hidden tabIndex={-1}>
                    {item.image ? (
                      <Image
                        src={getMediaUrl(item.image)}
                        alt=""
                        fill
                        sizes="80px"
                        className={styles.newsPhoto}
                      />
                    ) : (
                      <Image
                        src={BRAND.logo.symbol}
                        alt=""
                        fill
                        sizes="80px"
                        className={styles.newsSymbol}
                      />
                    )}
                  </Link>
                  <div>
                    <p className={styles.newsMeta}>{item.meta}</p>
                    <Link href={item.href} className={styles.newsTitle}>
                      {item.title}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>{dict.footer.explore}</h2>
            <ul className={styles.exploreList}>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.exploreLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>{dict.footer.newsletter}</h2>
            <p className={styles.newsletterText}>{dict.footer.newsletterHint}</p>
            <FooterNewsletter
              placeholder={dict.footer.emailPlaceholder}
              goLabel={dict.footer.go}
              thanks={dict.footer.newsletterThanks}
            />
            <ul className={styles.payments} aria-label={dict.footer.payments}>
              <li>
                <img src="/images/payments/debit-card.svg" alt="Debit card" className={styles.paymentBadge} />
              </li>
              <li>
                <img src="/images/payments/credit-card.svg" alt="Credit card" className={styles.paymentBadge} />
              </li>
              <li>
                <img src="/images/payments/upi-logo.svg" alt="UPI" className={styles.paymentLogo} />
              </li>
              <li>
                <img src="/images/payments/razorpay-logo.svg" alt="Razorpay" className={styles.paymentLogo} />
              </li>
            </ul>
          </div>
        </div>

        <ShopScrollToTop label={dict.footer.scrollTop} />
      </div>

      <div className={styles.bottom}>
        <div className={`${styles.shell} ${styles.bottomInner}`}>
          <p>
            © {dict.footer.copyright} {year} by {SITE.name}
          </p>
          <ul className={styles.legalLinks}>
            <li>
              <Link href={`/${locale}/terms`} className={styles.legalLink}>
                {dict.footer.terms}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/privacy`} className={styles.legalLink}>
                {dict.footer.privacy}
              </Link>
            </li>
          </ul>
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
      </div>
    </footer>
  );
}
