import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocument from "@/components/shop/LegalDocument";
import { getTermsDocument } from "@/content/legal";
import { isLocale, type Locale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const document = getTermsDocument(raw);
  return {
    title: document.title,
    description: document.intro,
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <LegalDocument document={getTermsDocument(raw as Locale)} />;
}
