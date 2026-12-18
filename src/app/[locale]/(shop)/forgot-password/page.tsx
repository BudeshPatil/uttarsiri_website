"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import { Alert } from "@/components/shop/account/FormField";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { forgotPassword } from "@/services/auth.service";
import styles from "@/components/shop/auth/authPanel.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const { locale, dict } = useLocaleDict();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) {
      setFieldError(dict.auth.invalidEmail);
      return;
    }
    setFieldError("");
    setSubmitting(true);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.art} aria-hidden />
      <div className={styles.shell}>
        <div className={styles.panel}>
          <div className={styles.brand}>
            <BrandLogo href={`/${locale}`} tone="dark" height={40} />
          </div>
          <span className={styles.badge}>Uttar Siri</span>
          <h1 className={styles.title}>{dict.auth.forgotTitle}</h1>
          <p className={styles.subtitle}>{dict.auth.forgotSubtitle}</p>

          {sent ? (
            <div className={styles.successBox}>
              <Alert kind="success">{dict.auth.resetSent}</Alert>
              <p className={styles.hint}>
                <strong>{dict.auth.checkEmail}</strong>
                <br />
                {dict.auth.resetSentNext}
              </p>
              <div className={styles.actions}>
                <Link href={`/${locale}/login`} className={styles.primaryBtn}>
                  {dict.auth.backToLogin}
                </Link>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  onClick={() => {
                    setSent(false);
                    setEmail("");
                  }}
                >
                  {dict.auth.sendReset}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className={styles.form}>
              {error ? <Alert>{error}</Alert> : null}
              <div className={styles.field}>
                <label htmlFor="field-email" className={styles.label}>
                  {dict.auth.email}
                </label>
                <input
                  id="field-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${styles.input} ${fieldError ? styles.inputError : ""}`}
                  aria-invalid={fieldError ? true : undefined}
                />
                {fieldError ? <p className={styles.error}>{fieldError}</p> : null}
              </div>
              <button type="submit" disabled={submitting} className={styles.primaryBtn}>
                {submitting ? dict.auth.sending : dict.auth.sendReset}
              </button>
            </form>
          )}

          {!sent ? (
            <p className={styles.footerNote}>
              <Link href={`/${locale}/login`} className={styles.inlineLink}>
                {dict.auth.backToLogin}
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
