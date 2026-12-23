"use client";

import { Suspense, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { safeNext } from "@/lib/format";
import {
  isValidIndianMobile,
  looksLikeEmail,
  looksLikePhoneInput,
  normalizeIndianPhone,
} from "@/lib/phone";
import BrandLogo from "@/components/brand/BrandLogo";
import { Alert } from "@/components/shop/account/FormField";
import SocialLoginButtons from "@/components/shop/auth/SocialLoginButtons";
import styles from "./login.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const search = useSearchParams();
  const { login, isAuthenticated, authLoading } = useAuth();
  const next = safeNext(search.get("next"), `/${locale}/account`);
  const registerHref = `/${locale}/register${search.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`;

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const phoneMode = useMemo(() => looksLikePhoneInput(identifier), [identifier]);

  useEffect(() => {
    if (!authLoading && isAuthenticated && !submitting) router.replace(next);
  }, [authLoading, isAuthenticated, submitting, next, router]);

  useEffect(() => {
    const socialError = search.get("social_error");
    if (!socialError) return;
    if (socialError === "cancelled") setFormError(dict.auth.socialCancelled);
    else if (socialError === "blocked") setFormError(dict.auth.socialBlocked);
    else if (socialError === "conflict") setFormError(search.get("message") || dict.auth.socialConflict);
    else setFormError(search.get("message") || dict.auth.socialFailed);
  }, [search, dict.auth.socialCancelled, dict.auth.socialBlocked, dict.auth.socialConflict, dict.auth.socialFailed]);

  const onIdentifierChange = (value: string) => {
    if (looksLikePhoneInput(value) || (!value.includes("@") && /^\d/.test(value.trim()))) {
      setIdentifier(normalizeIndianPhone(value));
      return;
    }
    setIdentifier(value);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    const raw = identifier.trim();

    if (!raw) {
      nextErrors.identifier = dict.auth.required;
    } else if (looksLikeEmail(raw) || raw.includes("@")) {
      if (!EMAIL_RE.test(raw)) nextErrors.identifier = dict.auth.invalidEmail;
    } else if (!isValidIndianMobile(raw)) {
      nextErrors.identifier = dict.auth.invalidPhone;
    }

    if (!password) nextErrors.password = dict.auth.required;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    const loginId = looksLikeEmail(raw) || raw.includes("@") ? raw.toLowerCase() : normalizeIndianPhone(raw);

    setSubmitting(true);
    try {
      await login(loginId, password);
      router.replace(next);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : dict.common.error);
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

          <h1 className={styles.title}>{dict.auth.loginTitle}</h1>
          <p className={styles.subtitle}>{dict.auth.loginSubtitle}</p>

          <form onSubmit={onSubmit} noValidate className={styles.form}>
            {formError ? <Alert>{formError}</Alert> : null}

            <div className={styles.passwordWrap}>
              <label htmlFor="field-identifier" className={styles.label}>
                {dict.auth.identifier}
              </label>
              {phoneMode ? (
                <div className={`${styles.phoneField} ${errors.identifier ? styles.phoneFieldError : ""}`}>
                  <span className={styles.phonePrefix}>+91</span>
                  <input
                    id="field-identifier"
                    name="identifier"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    value={identifier}
                    onChange={(e) => onIdentifierChange(e.target.value)}
                    aria-invalid={errors.identifier ? true : undefined}
                    className={styles.phoneInput}
                  />
                </div>
              ) : (
                <input
                  id="field-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  placeholder={dict.auth.identifierPlaceholder}
                  value={identifier}
                  onChange={(e) => onIdentifierChange(e.target.value)}
                  aria-invalid={errors.identifier ? true : undefined}
                  className={`${styles.passwordInput} ${errors.identifier ? styles.passwordInputError : ""}`}
                  style={{ paddingRight: "1rem" }}
                />
              )}
              {errors.identifier ? <p className={styles.error}>{errors.identifier}</p> : null}
            </div>

            <div className={styles.passwordWrap}>
              <label htmlFor="field-password" className={styles.label}>
                {dict.auth.password}
              </label>
              <div className={styles.passwordField}>
                <input
                  id="field-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={errors.password ? true : undefined}
                  className={`${styles.passwordInput} ${errors.password ? styles.passwordInputError : ""}`}
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password ? <p className={styles.error}>{errors.password}</p> : null}
            </div>

            <div className={styles.rowBetween}>
              <Link href={`/${locale}/forgot-password`} className={styles.forgotLink}>
                {dict.auth.forgotLink}
              </Link>
            </div>

            <button type="submit" disabled={submitting} className={styles.primaryBtn}>
              {submitting ? dict.auth.signingIn : dict.auth.login}
            </button>
          </form>

          <div className={styles.divider} aria-hidden>
            or
          </div>

          <SocialLoginButtons nextPath={next} />

          <p className={styles.footerNote}>{dict.auth.noAccount}</p>
          <Link href={registerHref} className={styles.secondaryBtn}>
            {dict.auth.register}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
