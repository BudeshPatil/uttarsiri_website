import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

export default function PolicyNotice({
  locale,
  lead,
  andLabel,
  termsLabel,
  privacyLabel,
  className,
  linkClassName,
}: {
  locale: Locale;
  lead: string;
  andLabel: string;
  termsLabel: string;
  privacyLabel: string;
  className?: string;
  linkClassName?: string;
}) {
  return (
    <p className={className}>
      {lead}{" "}
      <Link href={`/${locale}/terms`} className={linkClassName}>
        {termsLabel}
      </Link>{" "}
      {andLabel}{" "}
      <Link href={`/${locale}/privacy`} className={linkClassName}>
        {privacyLabel}
      </Link>
      {"."}
    </p>
  );
}
