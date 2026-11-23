"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";

/** Renders children only for authenticated customers; otherwise redirects to login with a `next` param. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, authLoading } = useAuth();
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace(`/${locale}/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [authLoading, isAuthenticated, locale, pathname, router]);

  if (authLoading || !isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-[var(--muted)] sm:px-6">
        {dict.common.loading}
      </div>
    );
  }
  return <>{children}</>;
}
