import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--primary)]">
        {dict.brand}
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold">{dict.about.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">{dict.about.body}</p>
    </div>
  );
}
