"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, PointerEvent as ReactPointerEvent } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import { NAV_LINKS, SERVICE_MENU } from "@/constants/navigation";
import { getServiceIcon } from "@/constants/serviceIcons";
import { SITE } from "@/constants/site";
import ScrollToTopLink from "./ScrollToTopLink";
import styles from "./Header.module.css";

const PRIMARY_LINKS = NAV_LINKS.filter((link) => link.href !== "/" && link.href !== "/contact");
const MOBILE_LINKS = NAV_LINKS.filter((link) => link.href !== "/contact");

const HIDE_AFTER_PX = 320;
const SERVICES_CLOSE_DELAY_MS = 180;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const servicesMenuId = useId();
  const mobileServicesId = useId();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesItemRef = useRef<HTMLLIElement>(null);
  const servicesCloseTimer = useRef<number | undefined>(undefined);
  const servicesHoverOpenedAt = useRef(0);

  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [servicesPath, setServicesPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);

  const menuOpen = menuPath === pathname;
  const servicesOpen = servicesPath === pathname;
  const hidden = scrollHidden && !menuOpen && !servicesOpen;

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - lastY) > 6) {
        setScrollHidden(y > lastY && y > HIDE_AFTER_PX);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuPath(null);
      toggleRef.current?.focus();
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuPath(null);
    };

    window.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpointChange);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!servicesOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setServicesPath(null);
      servicesTriggerRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!servicesItemRef.current?.contains(event.target as Node)) setServicesPath(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [servicesOpen]);

  const closeMenu = () => setMenuPath(null);
  const closeServices = () => {
    window.clearTimeout(servicesCloseTimer.current);
    setServicesPath(null);
  };

  const openServicesOnHover = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(servicesCloseTimer.current);
    if (!servicesOpen) servicesHoverOpenedAt.current = Date.now();
    setServicesPath(pathname);
  };

  const closeServicesOnLeave = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(servicesCloseTimer.current);
    servicesCloseTimer.current = window.setTimeout(() => setServicesPath(null), SERVICES_CLOSE_DELAY_MS);
  };

  const toggleServices = () => {
    // A hover-open immediately followed by a click should not snap the panel shut.
    if (servicesOpen && Date.now() - servicesHoverOpenedAt.current < 500) return;
    setServicesPath(servicesOpen ? null : pathname);
  };

  const closeServicesOnBlur = (event: FocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) closeServices();
  };

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled}
      data-hidden={hidden}
      data-menu-open={menuOpen}
      onFocusCapture={() => setScrollHidden(false)}
    >
      <div className={styles.bar}>
        <ScrollToTopLink className={styles.brand} href="/" aria-label={`${SITE.name} home`} onClick={closeMenu}>
          <Image
            src="/logo/wordmark/horizontal/uttar-siri-horizontal-dark.png"
            alt={SITE.name}
            width={836}
            height={180}
            priority
            className={styles.logo}
          />
        </ScrollToTopLink>

        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {PRIMARY_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);

              if (link.href === "/services") {
                return (
                  <li
                    key={link.href}
                    ref={servicesItemRef}
                    className={styles.servicesItem}
                    onPointerEnter={openServicesOnHover}
                    onPointerLeave={closeServicesOnLeave}
                    onBlur={closeServicesOnBlur}
                  >
                    <button
                      ref={servicesTriggerRef}
                      type="button"
                      className={styles.navLink}
                      data-active={active}
                      aria-expanded={servicesOpen}
                      aria-controls={servicesMenuId}
                      onClick={toggleServices}
                    >
                      {link.label}
                      <ChevronDown className={styles.chevron} aria-hidden="true" size={14} strokeWidth={2} />
                    </button>

                    <div id={servicesMenuId} className={styles.servicesPanel} data-open={servicesOpen}>
                      <ul className={styles.servicesGrid}>
                        {SERVICE_MENU.map((service) => {
                          const Icon = getServiceIcon(service.href);
                          return (
                            <li key={service.href}>
                              <Link href={service.href} className={styles.serviceLink} onClick={closeServices}>
                                <span className={styles.serviceIcon} aria-hidden="true">
                                  <Icon size={18} strokeWidth={1.6} />
                                </span>
                                <span className={styles.serviceText}>
                                  <span className={styles.serviceLabel}>{service.label}</span>
                                  <span className={styles.serviceDescription}>{service.description}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>

                      <div className={styles.servicesFooter}>
                        <p>
                          Not sure what you need?
                          <span> We&apos;ll help you scope it.</span>
                        </p>
                        <div className={styles.servicesFooterLinks}>
                          <Link href="/services" className={styles.servicesAllLink} onClick={closeServices}>
                            All services
                            <ArrowRight aria-hidden="true" size={14} strokeWidth={2} />
                          </Link>
                          <Link href="/contact" className={styles.servicesCallLink} onClick={closeServices}>
                            Book a call
                            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={styles.navLink}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link
            href="/contact"
            className={styles.cta}
            onClick={closeMenu}
            aria-current={isActivePath(pathname, "/contact") ? "page" : undefined}
          >
            <span>Let&apos;s talk</span>
            <span className={styles.ctaIcon} aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </Link>

          <button
            ref={toggleRef}
            className={styles.menuToggle}
            type="button"
            onClick={() => setMenuPath((openPath) => (openPath === pathname ? null : pathname))}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id={menuId} className={styles.mobilePanel} data-open={menuOpen} inert={!menuOpen}>
        <nav className={styles.mobileInner} aria-label="Mobile navigation">
          <ul className={styles.mobileList}>
            {MOBILE_LINKS.map((link, index) => {
              const isServices = link.href === "/services";

              return (
                <li key={link.href} className={styles.mobileItem} style={{ "--i": index } as CSSProperties}>
                  <div className={styles.mobileRow}>
                    <Link
                      href={link.href}
                      className={styles.mobileLink}
                      aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      <span className={styles.mobileIndex}>{String(index + 1).padStart(2, "0")}</span>
                      {link.label}
                    </Link>

                    {isServices ? (
                      <button
                        type="button"
                        className={styles.mobileExpand}
                        aria-expanded={mobileServicesOpen}
                        aria-controls={mobileServicesId}
                        aria-label={mobileServicesOpen ? "Hide service list" : "Show service list"}
                        onClick={() => setMobileServicesOpen((open) => !open)}
                      >
                        <ChevronDown aria-hidden="true" size={20} strokeWidth={1.8} />
                      </button>
                    ) : (
                      <ArrowUpRight className={styles.mobileArrow} aria-hidden="true" size={22} strokeWidth={1.6} />
                    )}
                  </div>

                  {isServices && (
                    <div
                      id={mobileServicesId}
                      className={styles.mobileServices}
                      data-open={mobileServicesOpen}
                      inert={!mobileServicesOpen}
                    >
                      <div className={styles.mobileServicesInner}>
                        <ul>
                          {SERVICE_MENU.map((service) => {
                            const Icon = getServiceIcon(service.href);
                            return (
                              <li key={service.href}>
                                <Link href={service.href} className={styles.mobileServiceLink} onClick={closeMenu}>
                                  <span className={styles.mobileServiceIcon} aria-hidden="true">
                                    <Icon size={16} strokeWidth={1.7} />
                                  </span>
                                  {service.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className={styles.mobileFooter} style={{ "--i": MOBILE_LINKS.length } as CSSProperties}>
            <Link href="/contact" className={styles.mobileCta} onClick={closeMenu}>
              Start a project
              <span aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={2} />
              </span>
            </Link>
            <div className={styles.mobileContact}>
              <a href={`mailto:${SITE.email}`}>
                <Mail aria-hidden="true" size={16} strokeWidth={1.7} />
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`}>
                <Phone aria-hidden="true" size={16} strokeWidth={1.7} />
                {SITE.whatsappDisplay}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
