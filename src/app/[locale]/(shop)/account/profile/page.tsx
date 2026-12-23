"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import RequireAuth from "@/components/shop/account/RequireAuth";
import { Alert, Field, cardClass, inputClass } from "@/components/shop/account/FormField";
import LinkedSocialAccounts from "@/components/shop/account/LinkedSocialAccounts";
import type { CustomerUser, PreferredLanguage } from "@/types/customer";

const PHONE_RE = /^\d{10}$/;

function ProfileForm({ user }: { user: CustomerUser }) {
  const { locale, dict } = useLocaleDict();
  const { updateProfile } = useAuth();
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [language, setLanguage] = useState<PreferredLanguage>(
    (["en", "kn", "hi"].includes(String(user.preferred_language)) ? user.preferred_language : locale) as PreferredLanguage,
  );
  const [image, setImage] = useState(user.profile_image || "");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    const cleanPhone = phone.replace(/[\s-]/g, "").replace(/^\+?91/, "");
    if (!name.trim()) nextErrors.name = dict.auth.required;
    if (phone && !PHONE_RE.test(cleanPhone)) nextErrors.phone = dict.auth.invalidPhone;
    setErrors(nextErrors);
    setMessage(null);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        phone: phone ? cleanPhone : undefined,
        preferred_language: language,
        profile_image: image.trim() || undefined,
      });
      setMessage({ kind: "success", text: dict.profile.saved });
    } catch (error) {
      setMessage({ kind: "error", text: error instanceof Error ? error.message : dict.common.error });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <Link href={`/${locale}/account`} className="text-sm text-[var(--primary)] hover:underline">
        ← {dict.profile.backToAccount}
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold">{dict.profile.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{dict.profile.subtitle}</p>

      <form onSubmit={onSubmit} noValidate className={`${cardClass} mt-8 space-y-4`}>
        {message ? <Alert kind={message.kind}>{message.text}</Alert> : null}
        <Field label={dict.auth.email} name="email" value={user.email} disabled readOnly />
        <Field
          label={dict.auth.name}
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <Field
          label={dict.auth.phone}
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
        />
        <div className="space-y-1.5">
          <label htmlFor="field-language" className="block text-sm font-medium">
            {dict.auth.preferredLanguage}
          </label>
          <select
            id="field-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as PreferredLanguage)}
            className={inputClass}
          >
            <option value="en">{dict.auth.langEn}</option>
            <option value="kn">{dict.auth.langKn}</option>
            <option value="hi">{dict.auth.langHi}</option>
          </select>
        </div>
        <Field
          label={dict.profile.profileImage}
          name="profile_image"
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? dict.profile.saving : dict.profile.save}
        </button>
      </form>
      <Suspense fallback={null}>
        <LinkedSocialAccounts />
      </Suspense>
    </div>
  );
}

function ProfileGate() {
  const { user } = useAuth();
  if (!user) return null;
  // key remounts the form if the user object identity changes (e.g. different login)
  return <ProfileForm key={user.user_id || user.id || user.email} user={user} />;
}

export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileGate />
    </RequireAuth>
  );
}
