export function humanize(value?: string | null): string {
  if (!value) return "—";
  return value
    .replace(/[_-]+/g, " ")
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function formatDate(value?: string | null, locale = "en"): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const tag = locale === "kn" ? "kn-IN" : locale === "hi" ? "hi-IN" : "en-IN";
  return date.toLocaleDateString(tag, { year: "numeric", month: "short", day: "numeric" });
}

/** Only allow same-site relative redirects after login. */
export function safeNext(next: string | null | undefined, fallback: string): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
