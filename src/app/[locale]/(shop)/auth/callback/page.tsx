"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { safeNext } from "@/lib/format";
import { exchangeSocialTicket } from "@/services/auth.service";

function CallbackInner() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const search = useSearchParams();
  const { applySession } = useAuth();
  const [error, setError] = useState("");

  useEffect(() => {
    const ticket = search.get("ticket");
    const next = safeNext(search.get("next"), `/${locale}`);
    if (!ticket) {
      setError(dict.auth.socialFailed);
      return;
    }
    let cancelled = false;
    exchangeSocialTicket(ticket)
      .then((payload) => {
        if (cancelled) return;
        applySession(payload.user);
        router.replace(next);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : dict.auth.socialFailed);
      });
    return () => {
      cancelled = true;
    };
  }, [search, locale, dict.auth.socialFailed, applySession, router]);

  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center sm:px-6">
      {error ? (
        <>
          <p className="text-[var(--muted)]">{error}</p>
          <Link href={`/${locale}/login`} className="btn-primary mt-6 inline-flex">
            {dict.auth.login}
          </Link>
        </>
      ) : (
        <p className="text-[var(--muted)]">{dict.auth.socialCompleting}</p>
      )}
    </div>
  );
}

export default function SocialCallbackPage() {
  return (
    <Suspense fallback={null}>
      <CallbackInner />
    </Suspense>
  );
}
