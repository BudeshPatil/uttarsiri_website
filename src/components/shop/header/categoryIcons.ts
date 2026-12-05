import type { LucideIcon } from "lucide-react";
import {
  Bean,
  Candy,
  CookingPot,
  Flame,
  Landmark,
  LayoutGrid,
  Nut,
  Sparkles,
  UtensilsCrossed,
  Wheat,
} from "lucide-react";
import { NAV_CATEGORIES } from "@/constants/navCategories";
import type { Category } from "@/types/commerce";

const FALLBACK: LucideIcon = LayoutGrid;

export function iconForCategory(category: Category): LucideIcon {
  const slug = category.category_slug || "";
  const bySlug = NAV_CATEGORIES.find((item) => item.slug === slug);
  if (bySlug) return bySlug.icon;

  const hay = `${slug} ${category.name_en || ""}`.toLowerCase();
  if (/grain|millet|jowar|ragi|bajra|cereal/.test(hay)) return Wheat;
  if (/pulse|dal|toor|moong|chana/.test(hay)) return Bean;
  if (/flour|atta|rava|semolina/.test(hay)) return CookingPot;
  if (/oil|seed|groundnut|sesame/.test(hay)) return Nut;
  if (/spice|chilli|turmeric|masala/.test(hay)) return Flame;
  if (/sweet|peda|girmit/.test(hay)) return Candy;
  if (/chutney/.test(hay)) return Sparkles;
  if (/north|karnataka|special|nk/.test(hay)) return Landmark;
  if (/traditional|food|sandige|hurigalu/.test(hay)) return UtensilsCrossed;
  return FALLBACK;
}

export function rootCategories(tree: Category[]): Category[] {
  return (tree || [])
    .filter((c) => !c.parent_category_id && c.status !== "inactive")
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
}

export function flattenCategories(nodes: Category[]): Category[] {
  return nodes.flatMap((node) => [node, ...flattenCategories(node.children || [])]);
}
