import api, { unwrap } from "@/lib/api";
import type { Address, AddressInput } from "@/types/customer";
import { listFrom, normalizeAddress } from "./normalizers";

const clean = (input: Partial<AddressInput>) => ({
  ...input,
  delivery_instructions: input.delivery_instructions?.trim() || undefined,
});

export async function listAddresses(): Promise<Address[]> {
  const res = await api.get("/addresses");
  return listFrom(unwrap(res), "addresses", "items")
    .map(normalizeAddress)
    .filter((a): a is Address => a !== null);
}

export async function createAddress(input: AddressInput): Promise<Address | null> {
  const res = await api.post("/addresses", clean(input));
  const data = unwrap<{ address?: unknown }>(res);
  return normalizeAddress(data.address ?? data);
}

export async function updateAddress(id: string, input: Partial<AddressInput>): Promise<Address | null> {
  const res = await api.put(`/addresses/${id}`, clean(input));
  const data = unwrap<{ address?: unknown }>(res);
  return normalizeAddress(data.address ?? data);
}

export async function deleteAddress(id: string): Promise<void> {
  await api.delete(`/addresses/${id}`);
}

export async function setDefaultAddress(id: string): Promise<void> {
  await api.post(`/addresses/${id}/default`);
}

const addressService = { listAddresses, createAddress, updateAddress, deleteAddress, setDefaultAddress };
export default addressService;
