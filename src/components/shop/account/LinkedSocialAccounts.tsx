"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { listSocialLinks, startSocialLink } from "@/services/auth.service";
import { Alert, cardClass } from "@/components/shop/account/FormField";

type LinkRow = { provider: string; provider_email?: string | null };

export default function LinkedSocialAccounts() {
  const { locale, dict } = useLocaleDict();
  const search = useSearchParams();
  const [links, setLinks] = useState<LinkRow[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    listSocialLinks()
      .then((rows) => {
        if (!cancelled) setLinks(rows);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : dict.common.error);
      });
    return () => {
      cancelled = true;
    };
  }, [dict.common.error]);

  const linked = (provider: string) => links.some((item) => item.provider === provider);

  const onLink = async (provider: "google" | "facebook") => {
    setBusy(provider);
    setError("");
    try {
      const { url } = await startSocialLink(provider, locale);
      window.location.assign(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
      setBusy(null);
    }
  };

  const socialError = search.get("social_error");
  const linkedProvider = search.get("linked");

  return (
    <section className={`${cardClass} mt-6 space-y-3`}>
      <h2 className="text-lg font-semibold">{dict.auth.linkedAccounts}</h2>
      <p className="text-sm text-[var(--muted)]">{dict.auth.linkedAccountsHint}</p>
      {linkedProvider ? <Alert kind="success">{dict.auth.linked}: {linkedProvider}</Alert> : null}
      {socialError ? <Alert>{search.get("message") || dict.auth.socialFailed}</Alert> : null}
      {error ? <Alert>{error}</Alert> : null}

      {(["google", "facebook"] as const).map((provider) => (
        <div key={provider} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] px-4 py-3">
          <div>
            <p className="font-medium capitalize">{provider}</p>
            <p className="text-xs text-[var(--muted)]">
              {linked(provider) ? dict.auth.linked : dict.auth.notLinked}
              {links.find((item) => item.provider === provider)?.provider_email
                ? ` · ${links.find((item) => item.provider === provider)?.provider_email}`
                : ""}
            </p>
          </div>
          {linked(provider) ? null : (
            <button
              type="button"
              className="btn-outline disabled:opacity-60"
              disabled={Boolean(busy)}
              onClick={() => onLink(provider)}
            >
              {busy === provider
                ? dict.auth.socialRedirecting
                : provider === "google"
                  ? dict.auth.linkGoogle
                  : dict.auth.linkFacebook}
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
