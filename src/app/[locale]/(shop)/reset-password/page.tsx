"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import { Alert } from "@/components/shop/account/FormField";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { resetPassword } from "@/services/auth.service";
import styles from "@/components/shop/auth/authPanel.module.css";

function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete = "new-password",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.passwordField}>
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          className={`${styles.passwordInput} ${error ? styles.passwordInputError : ""}`}
        />
        <button
          type="button"
          className={styles.togglePassword}
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((v) => !v)}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error ? <p className={styles.error}>{error}</p> : null}
    </div>
  );
}

function ResetForm() {
  const { locale, dict } = useLocaleDict();
  const search = useSearchParams();
  const token = search.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (password.length < 8) nextErrors.password = dict.auth.passwordMin;
    if (!confirm) nextErrors.confirm = dict.auth.required;
    else if (confirm !== password) nextErrors.confirm = dict.auth.passwordMismatch;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : dict.common.error);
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
          <h1 className={styles.title}>{dict.auth.resetTitle}</h1>
          <p className={styles.subtitle}>{dict.auth.resetSubtitle}</p>

          <div className={styles.form}>
            {!token ? (
              <>
                <Alert>{dict.auth.resetMissingToken}</Alert>
                <div className={styles.actions}>
                  <Link href={`/${locale}/forgot-password`} className={styles.primaryBtn}>
                    {dict.auth.sendReset}
                  </Link>
                  <Link href={`/${locale}/login`} className={styles.secondaryBtn}>
                    {dict.auth.backToLogin}
                  </Link>
                </div>
              </>
            ) : done ? (
              <>
                <Alert kind="success">{dict.auth.resetDone}</Alert>
                <div className={styles.actions}>
                  <Link href={`/${locale}/login`} className={styles.primaryBtn}>
                    {dict.auth.login}
                  </Link>
                </div>
              </>
            ) : (
              <form onSubmit={onSubmit} noValidate className={styles.form} style={{ marginTop: 0 }}>
                {formError ? <Alert>{formError}</Alert> : null}

                <PasswordField
                  id="new-password"
                  label={dict.auth.newPassword}
                  value={password}
                  onChange={setPassword}
                  error={errors.password}
                />
                <p className={styles.hint}>{dict.auth.passwordMin}</p>

                <PasswordField
                  id="confirm-new-password"
                  label={dict.auth.confirmNewPassword}
                  value={confirm}
                  onChange={setConfirm}
                  error={errors.confirm}
                />

                <button type="submit" disabled={submitting} className={styles.primaryBtn}>
                  {submitting ? dict.auth.resetting : dict.auth.resetPassword}
                </button>
              </form>
            )}
          </div>

          {token && !done ? (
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetForm />
    </Suspense>
  );
}
