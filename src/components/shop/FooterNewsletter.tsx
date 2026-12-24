"use client";

import { FormEvent, useState } from "react";
import styles from "./ShopFooter.module.css";

export default function FooterNewsletter({
  placeholder,
  goLabel,
  thanks,
}: {
  placeholder: string;
  goLabel: string;
  thanks: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <p className={styles.newsletterThanks}>{thanks}</p>;
  }

  return (
    <form className={styles.newsletterForm} onSubmit={onSubmit}>
      <label className={styles.srOnly} htmlFor="footer-newsletter-email">
        {placeholder}
      </label>
      <input
        id="footer-newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder={placeholder}
        className={styles.newsletterInput}
      />
      <button type="submit" className={styles.newsletterGo} aria-label={goLabel}>
        {goLabel}
      </button>
    </form>
  );
}
