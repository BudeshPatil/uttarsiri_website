"use client";

import { useState, type FormEvent } from "react";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { createAddress, updateAddress } from "@/services/address.service";
import type { Address, AddressInput } from "@/types/customer";
import { Alert, Field, cardClass } from "./FormField";

const PHONE_RE = /^\d{10}$/;
const PIN_RE = /^\d{6}$/;

type Errors = Partial<Record<keyof AddressInput, string>>;

export default function AddressForm({
  address,
  defaultName = "",
  defaultPhone = "",
  defaultPincode = "",
  onSaved,
  onCancel,
}: {
  address?: Address | null;
  defaultName?: string;
  defaultPhone?: string;
  defaultPincode?: string;
  onSaved: (saved: Address | null) => void;
  onCancel: () => void;
}) {
  const { dict } = useLocaleDict();
  const [form, setForm] = useState({
    full_name: address?.full_name ?? defaultName,
    phone: address?.phone ?? defaultPhone,
    house_number: address?.house_number ?? "",
    street: address?.street ?? "",
    area: address?.area ?? "",
    city: address?.city ?? "",
    state: address?.state ?? "Karnataka",
    pincode: address?.pincode ?? defaultPincode,
    delivery_instructions: address?.delivery_instructions ?? "",
    is_default: address?.is_default ?? false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const text = (key: keyof typeof form) => ({
    value: String(form[key] ?? ""),
    onChange: (e: { target: { value: string } }) => setForm((prev) => ({ ...prev, [key]: e.target.value })),
    error: errors[key],
    name: key,
  });

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    const required: (keyof typeof form)[] = ["full_name", "house_number", "street", "area", "city", "state"];
    required.forEach((key) => {
      if (!String(form[key]).trim()) next[key] = dict.auth.required;
    });
    const phone = form.phone.replace(/[\s-]/g, "").replace(/^\+?91/, "");
    if (!PHONE_RE.test(phone)) next.phone = dict.auth.invalidPhone;
    if (!PIN_RE.test(form.pincode.trim())) next.pincode = dict.addresses.invalidPincode;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    const payload: AddressInput = {
      full_name: form.full_name.trim(),
      phone,
      house_number: form.house_number.trim(),
      street: form.street.trim(),
      area: form.area.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
      delivery_instructions: form.delivery_instructions.trim() || undefined,
      is_default: form.is_default,
    };

    setSaving(true);
    try {
      const saved = address
        ? await updateAddress(address.address_id, payload)
        : await createAddress(payload);
      onSaved(saved);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : dict.common.error);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className={`${cardClass} space-y-4`}>
      <h2 className="font-display text-xl font-semibold">
        {address ? dict.addresses.editTitle : dict.addresses.addTitle}
      </h2>
      {formError ? <Alert>{formError}</Alert> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={dict.addresses.fullName} autoComplete="name" {...text("full_name")} />
        <Field label={dict.addresses.phone} type="tel" autoComplete="tel" {...text("phone")} />
        <Field label={dict.addresses.house} {...text("house_number")} />
        <Field label={dict.addresses.street} autoComplete="address-line1" {...text("street")} />
        <Field label={dict.addresses.area} autoComplete="address-line2" {...text("area")} />
        <Field label={dict.addresses.city} autoComplete="address-level2" {...text("city")} />
        <Field label={dict.addresses.state} autoComplete="address-level1" {...text("state")} />
        <Field label={dict.addresses.pincode} inputMode="numeric" maxLength={6} autoComplete="postal-code" {...text("pincode")} />
      </div>
      <Field label={dict.addresses.instructions} {...text("delivery_instructions")} />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.is_default}
          onChange={(e) => setForm((prev) => ({ ...prev, is_default: e.target.checked }))}
          className="h-4 w-4 accent-[var(--primary)]"
        />
        {dict.addresses.makeDefault}
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? dict.addresses.saving : dict.addresses.save}
        </button>
        <button type="button" onClick={onCancel} className="btn-outline">
          {dict.addresses.cancel}
        </button>
      </div>
    </form>
  );
}

export function formatAddressLines(a: Partial<Address>): string[] {
  const line1 = [a.house_number, a.street].filter(Boolean).join(", ");
  const line2 = [a.area, a.city].filter(Boolean).join(", ");
  const line3 = [a.state, a.pincode].filter(Boolean).join(" - ");
  return [a.full_name, line1, line2, line3, a.phone].filter((l): l is string => Boolean(l));
}
