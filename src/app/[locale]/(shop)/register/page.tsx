"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { safeNext } from "@/lib/format";
import { Alert, Field, cardClass, inputClass } from "@/components/shop/account/FormField";
import type { PreferredLanguage } from "@/types/customer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{10}$/;

type Errors = Partial<Record<"name" | "email" | "phone" | "password" | "confirm", string>>;

function RegisterForm() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const search = useSearchParams();
  const { register, isAuthenticated, authLoading } = useAuth();
  const next = safeNext(search.get("next"), `/${locale}/account`);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    language: locale as PreferredLanguage,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated && !submitting) router.replace(next);
  }, [authLoading, isAuthenticated, submitting, next, router]);

  const set = (key: keyof typeof form) => (value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    const phone = form.phone.replace(/[\s-]/g, "").replace(/^\+?91/, "");
    if (!form.name.trim()) nextErrors.name = dict.auth.required;
    if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = dict.auth.invalidEmail;
    if (!PHONE_RE.test(phone)) nextErrors.phone = dict.auth.invalidPhone;
    if (form.password.length < 8) nextErrors.password = dict.auth.passwordMin;
    if (form.confirm !== form.password) nextErrors.confirm = dict.auth.passwordMismatch;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone,
        password: form.password,
        preferred_language: form.language,
      });
      router.replace(next);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : dict.common.error);
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className={cardClass}>
        <h1 className="font-display text-2xl font-semibold">{dict.auth.registerTitle}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{dict.auth.registerSubtitle}</p>

        <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
          {formError ? <Alert>{formError}</Alert> : null}
          <Field
            label={dict.auth.name}
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name")(e.target.value)}
            error={errors.name}
          />
          <Field
            label={dict.auth.email}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            error={errors.email}
          />
          <Field
            label={dict.auth.phone}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            value={form.phone}
            onChange={(e) => set("phone")(e.target.value)}
            error={errors.phone}
          />
          <div className="space-y-1.5">
            <label htmlFor="field-language" className="block text-sm font-medium">
              {dict.auth.preferredLanguage}
            </label>
            <select
              id="field-language"
              value={form.language}
              onChange={(e) => set("language")(e.target.value)}
              className={inputClass}
            >
              <option value="en">{dict.auth.langEn}</option>
              <option value="kn">{dict.auth.langKn}</option>
              <option value="hi">{dict.auth.langHi}</option>
            </select>
          </div>
          <Field
            label={dict.auth.password}
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => set("password")(e.target.value)}
            error={errors.password}
          />
          <Field
            label={dict.auth.confirmPassword}
            name="confirm"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={(e) => set("confirm")(e.target.value)}
            error={errors.confirm}
          />
          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? dict.auth.creating : dict.auth.register}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          {dict.auth.haveAccount}{" "}
          <Link
            href={`/${locale}/login${search.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`}
            className="font-medium text-[var(--primary)] hover:underline"
          >
            {dict.auth.login}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
