import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_LINKS } from "@/constants/navigation";
import { SITE, SOCIAL_LINKS, getWhatsAppUrl } from "@/constants/site";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ScrollToTopLink from "./ScrollToTopLink";
import styles from "./Footer.module.css";

const socialIcon = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
} as const;

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;

const quickContacts = [
  { icon: Mail, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Call us", value: SITE.whatsappDisplay, href: `tel:${SITE.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Visit us", value: "Electronic City, Bengaluru", href: mapUrl, external: true },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <section className={styles.cta} aria-labelledby="footer-cta-heading">
          <div className={styles.ctaTop}>
            <div>
              <p className={styles.eyebrow}>Ready to move forward?</p>
              <h2 id="footer-cta-heading" className={styles.ctaHeading}>
                Let&apos;s build something <em>meaningful.</em>
              </h2>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.primaryButton}>
                Start a project
                <span aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={2} />
                </span>
              </Link>
              <a className={styles.secondaryButton} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className={styles.whatsappIcon} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <ul className={styles.quickContacts}>
            {quickContacts.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  className={styles.quickContact}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className={styles.quickIcon} aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className={styles.quickText}>
                    <span className={styles.quickLabel}>{label}</span>
                    <span className={styles.quickValue}>{value}</span>
                  </span>
                  <ArrowUpRight className={styles.quickArrow} aria-hidden="true" size={18} strokeWidth={1.8} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.main}>
          <div className={styles.brandColumn}>
            <ScrollToTopLink href="/" className={styles.brand} aria-label={`${SITE.name} home`}>
              <Image
                src="/logo/wordmark/horizontal/uttar-siri-horizontal-dark.png"
                alt={SITE.name}
                width={836}
                height={180}
                className={styles.logo}
              />
            </ScrollToTopLink>
            <p className={styles.description}>{SITE.description}</p>
            <p className={styles.location}>
              <span className={styles.locationDot} aria-hidden="true" />
              North Karnataka · Freshness delivered
            </p>
            <ul className={styles.socials} aria-label="Social media">
              {SOCIAL_LINKS.map((link) => {
                const Icon = socialIcon[link.platform as keyof typeof socialIcon];
                if (!Icon) return null;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className={styles.social}
                    >
                      <Icon className={styles.socialIcon} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav className={styles.linkColumn} aria-labelledby="footer-explore">
            <h3 id="footer-explore" className={styles.columnTitle}>Explore</h3>
            <ul className={styles.links}>
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    <ArrowUpRight className={styles.linkArrow} aria-hidden="true" size={14} strokeWidth={2} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.linkColumn} aria-labelledby="footer-services">
            <h3 id="footer-services" className={styles.columnTitle}>Services</h3>
            <ul className={styles.links}>
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    <ArrowUpRight className={styles.linkArrow} aria-hidden="true" size={14} strokeWidth={2} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.visitColumn}>
            <h3 className={styles.columnTitle}>Visit us</h3>
            <address className={styles.address}>{SITE.address}</address>
            <a className={styles.mapLink} href={mapUrl} target="_blank" rel="noopener noreferrer">
              Get directions <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
            </a>
            <div className={styles.hours}>
              <Clock aria-hidden="true" size={16} strokeWidth={1.8} />
              <p>
                {SITE.hours.weekdays}
                <br />
                {SITE.hours.saturday}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.wordmark} aria-hidden="true">
        {SITE.name}
      </p>

      <div className={styles.bottom}>
        <div className={`${styles.container} ${styles.bottomInner}`}>
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <ScrollToTopLink href="#" className={styles.backToTop}>
            Back to top
            <span aria-hidden="true">
              <ArrowUp size={15} strokeWidth={2} />
            </span>
          </ScrollToTopLink>
        </div>
      </div>
    </footer>
  );
}
