"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { safeNext } from "@/lib/format";
import { Alert, Field, cardClass } from "@/components/shop/account/FormField";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const search = useSearchParams();
  const { login, isAuthenticated, authLoading } = useAuth();
  const next = safeNext(search.get("next"), `/${locale}/account`);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated && !submitting) router.replace(next);
  }, [authLoading, isAuthenticated, submitting, next, router]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = dict.auth.invalidEmail;
    if (!password) nextErrors.password = dict.auth.required;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.replace(next);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : dict.common.error);
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className={cardClass}>
        <h1 className="font-display text-2xl font-semibold">{dict.auth.loginTitle}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{dict.auth.loginSubtitle}</p>

        <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
          {formError ? <Alert>{formError}</Alert> : null}
          <Field
            label={dict.auth.email}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <Field
            label={dict.auth.password}
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <div className="text-right text-sm">
            <Link href={`/${locale}/forgot-password`} className="text-[var(--primary)] hover:underline">
              {dict.auth.forgotLink}
            </Link>
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? dict.auth.signingIn : dict.auth.login}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          {dict.auth.noAccount}{" "}
          <Link
            href={`/${locale}/register${search.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`}
            className="font-medium text-[var(--primary)] hover:underline"
          >
            {dict.auth.register}
          </Link>
        </p>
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
