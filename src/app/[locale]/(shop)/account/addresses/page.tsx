"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import * as addressService from "@/services/address.service";
import RequireAuth from "@/components/shop/account/RequireAuth";
import AddressForm, { formatAddressLines } from "@/components/shop/account/AddressForm";
import { Alert, cardClass } from "@/components/shop/account/FormField";
import type { Address } from "@/types/customer";

function AddressesView() {
  const { locale, dict } = useLocaleDict();
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Address | "new" | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setAddresses(await addressService.listAddresses());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
    } finally {
      setLoading(false);
    }
  }, [dict.common.error]);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (id: string, fn: () => Promise<void>) => {
    setBusyId(id);
    setError("");
    try {
      await fn();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.common.error);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href={`/${locale}/account`} className="text-sm text-[var(--primary)] hover:underline">
        ← {dict.profile.backToAccount}
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">{dict.addresses.title}</h1>
          <p className="mt-2 text-[var(--muted)]">{dict.addresses.subtitle}</p>
        </div>
        {editing === null ? (
          <button type="button" className="btn-primary" onClick={() => setEditing("new")}>
            {dict.addresses.add}
          </button>
        ) : null}
      </div>

      {error ? (
        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>
      ) : null}

      {editing !== null ? (
        <div className="mt-6">
          <AddressForm
            address={editing === "new" ? null : editing}
            defaultName={user?.name}
            defaultPhone={user?.phone}
            onCancel={() => setEditing(null)}
            onSaved={async () => {
              setEditing(null);
              await load();
            }}
          />
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {loading ? (
          <p className="text-[var(--muted)]">{dict.common.loading}</p>
        ) : addresses.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center text-[var(--muted)]">
            {dict.addresses.empty}
          </div>
        ) : (
          addresses.map((address) => (
            <div key={address.address_id} className={cardClass}>
              {address.is_default ? (
                <span className="mb-2 inline-block rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                  {dict.addresses.default}
                </span>
              ) : null}
              <address className="text-sm not-italic leading-relaxed">
                {formatAddressLines(address).map((line, index) => (
                  <span key={index} className={`block ${index === 0 ? "font-semibold" : ""}`}>
                    {line}
                  </span>
                ))}
                {address.delivery_instructions ? (
                  <span className="mt-1 block text-[var(--muted)]">{address.delivery_instructions}</span>
                ) : null}
              </address>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium">
                <button
                  type="button"
                  className="text-[var(--primary)] hover:underline"
                  onClick={() => setEditing(address)}
                >
                  {dict.addresses.edit}
                </button>
                {!address.is_default ? (
                  <button
                    type="button"
                    disabled={busyId === address.address_id}
                    className="text-[var(--primary)] hover:underline disabled:opacity-60"
                    onClick={() => act(address.address_id, () => addressService.setDefaultAddress(address.address_id))}
                  >
                    {dict.addresses.setDefault}
                  </button>
                ) : null}
                <button
                  type="button"
                  disabled={busyId === address.address_id}
                  className="text-red-600 hover:underline disabled:opacity-60"
                  onClick={() => {
                    if (window.confirm(dict.addresses.deleteConfirm)) {
                      void act(address.address_id, () => addressService.deleteAddress(address.address_id));
                    }
                  }}
                >
                  {dict.addresses.delete}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function AddressesPage() {
  return (
    <RequireAuth>
      <AddressesView />
    </RequireAuth>
  );
}
