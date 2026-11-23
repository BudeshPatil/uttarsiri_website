"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, MapPin, Package, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useShop } from "@/contexts/ShopContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { cardClass } from "@/components/shop/account/FormField";

export default function AccountPage() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const { user, isAuthenticated, authLoading, logout } = useAuth();
  const { cartCount, wishlist, pincode } = useShop();

  if (authLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-[var(--muted)] sm:px-6">
        {dict.account.loading}
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-semibold">{dict.account.title}</h1>
        <p className="mt-2 text-[var(--muted)]">{dict.account.guestBody}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}/login?next=${encodeURIComponent(`/${locale}/account`)}`} className="btn-primary">
            {dict.auth.login}
          </Link>
          <Link href={`/${locale}/register`} className="btn-outline">
            {dict.auth.register}
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className={cardClass}>
            <p className="text-sm text-[var(--muted)]">{dict.nav.pincode}</p>
            <p className="mt-1 text-xl font-semibold">{pincode || "—"}</p>
          </div>
          <div className={cardClass}>
            <p className="text-sm text-[var(--muted)]">{dict.nav.cart}</p>
            <p className="mt-1 text-xl font-semibold">{cartCount}</p>
          </div>
          <div className={cardClass}>
            <p className="text-sm text-[var(--muted)]">{dict.nav.wishlist}</p>
            <p className="mt-1 text-xl font-semibold">{wishlist.length}</p>
          </div>
        </div>
      </div>
    );
  }

  const tiles = [
    { href: `/${locale}/account/profile`, icon: User, title: dict.account.profileLink, desc: dict.account.profileDesc },
    { href: `/${locale}/account/addresses`, icon: MapPin, title: dict.account.addressesLink, desc: dict.account.addressesDesc },
    { href: `/${locale}/account/orders`, icon: Package, title: dict.account.ordersLink, desc: dict.account.ordersDesc },
    { href: `/${locale}/wishlist`, icon: Heart, title: dict.wishlist.title, desc: `${dict.account.wishlistDesc} (${wishlist.length})` },
    { href: `/${locale}/cart`, icon: ShoppingBag, title: dict.cart.title, desc: `${dict.account.cartDesc} (${cartCount})` },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">
            {dict.account.welcome}, {user.name}
          </h1>
          <p className="mt-2 text-[var(--muted)]">{dict.account.body}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {user.email}
            {user.phone ? ` · ${user.phone}` : ""}
          </p>
        </div>
        <button
          type="button"
          className="btn-outline"
          onClick={async () => {
            await logout();
            router.replace(`/${locale}`);
          }}
        >
          {dict.account.logout}
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tiles.map(({ href, icon: Icon, title, desc }) => (
          <Link
            key={href}
            href={href}
            className={`${cardClass} flex items-start gap-4 transition hover:border-[var(--primary)]`}
          >
            <span className="rounded-full bg-[var(--surface)] p-3 text-[var(--primary)]">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-sm text-[var(--muted)]">{desc}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
