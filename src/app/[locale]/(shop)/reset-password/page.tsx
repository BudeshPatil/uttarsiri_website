"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { resetPassword } from "@/services/auth.service";
import { Alert, Field, cardClass } from "@/components/shop/account/FormField";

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
    if (confirm !== password) nextErrors.confirm = dict.auth.passwordMismatch;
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
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className={cardClass}>
        <h1 className="font-display text-2xl font-semibold">{dict.auth.resetTitle}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{dict.auth.resetSubtitle}</p>

        <div className="mt-6 space-y-4">
          {!token ? (
            <>
              <Alert>{dict.auth.resetMissingToken}</Alert>
              <Link href={`/${locale}/forgot-password`} className="btn-primary w-full">
                {dict.auth.sendReset}
              </Link>
            </>
          ) : done ? (
            <>
              <Alert kind="success">{dict.auth.resetDone}</Alert>
              <Link href={`/${locale}/login`} className="btn-primary w-full">
                {dict.auth.login}
              </Link>
            </>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              {formError ? <Alert>{formError}</Alert> : null}
              <Field
                label={dict.auth.newPassword}
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <Field
                label={dict.auth.confirmPassword}
                name="confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                error={errors.confirm}
              />
              <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                {submitting ? dict.auth.resetting : dict.auth.resetPassword}
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-sm">
          <Link href={`/${locale}/login`} className="font-medium text-[var(--primary)] hover:underline">
            {dict.auth.backToLogin}
          </Link>
        </p>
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
