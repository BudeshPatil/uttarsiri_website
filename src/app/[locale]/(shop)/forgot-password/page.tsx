"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { forgotPassword } from "@/services/auth.service";
import { Alert, Field, cardClass } from "@/components/shop/account/FormField";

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
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className={cardClass}>
        <h1 className="font-display text-2xl font-semibold">{dict.auth.forgotTitle}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{dict.auth.forgotSubtitle}</p>

        {sent ? (
          <div className="mt-6">
            <Alert kind="success">{dict.auth.resetSent}</Alert>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            {error ? <Alert>{error}</Alert> : null}
            <Field
              label={dict.auth.email}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldError}
            />
            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
              {submitting ? dict.auth.sending : dict.auth.sendReset}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm">
          <Link href={`/${locale}/login`} className="font-medium text-[var(--primary)] hover:underline">
            {dict.auth.backToLogin}
          </Link>
        </p>
      </div>
    </div>
  );
}
