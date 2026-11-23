"use client";

import { FormEvent, useState } from "react";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";

export default function ContactPage() {
  const params = useParams();
  const raw = String(params.locale || "en");
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">{dict.contact.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{dict.contact.body}</p>

      {sent ? (
        <p className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6 text-[var(--primary)]">
          {dict.contact.thanks}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl border border-[var(--border)] bg-white p-6">
          <label className="block text-sm font-medium">
            {dict.contact.formName}
            <input required name="name" className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-2.5" />
          </label>
          <label className="block text-sm font-medium">
            {dict.contact.formEmail}
            <input
              required
              type="email"
              name="email"
              className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-2.5"
            />
          </label>
          <label className="block text-sm font-medium">
            {dict.contact.formMessage}
            <textarea
              required
              name="message"
              rows={5}
              className="mt-1 w-full rounded-xl border border-[var(--border)] px-4 py-2.5"
            />
          </label>
          <button type="submit" className="btn-primary">
            {dict.contact.send}
          </button>
        </form>
      )}
    </div>
  );
}
