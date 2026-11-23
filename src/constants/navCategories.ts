import type { LucideIcon } from "lucide-react";
import {
  Wheat,
  Bean,
  Landmark,
  CookingPot,
  Nut,
  Flame,
  UtensilsCrossed,
  Candy,
  Sparkles,
} from "lucide-react";

export type NavCategory = {
  slug: string;
  /** Dictionary key under dict.home or fallback label */
  labelKey:
    | "grains"
    | "pulses"
    | "chutney"
    | "flour"
    | "sweets"
    | "categoriesTitle";
  labelEn: string;
  icon: LucideIcon;
  /** Extra keyword fragments for matching API categories */
  match: string[];
};

/** Creative header category strip — links resolve to seeded category slugs when possible. */
export const NAV_CATEGORIES: NavCategory[] = [
  {
    slug: "grains-millets",
    labelKey: "grains",
    labelEn: "Grains & Millets",
    icon: Wheat,
    match: ["grain", "millet", "cereal"],
  },
  {
    slug: "pulses-dals",
    labelKey: "pulses",
    labelEn: "Pulses & Dals",
    icon: Bean,
    match: ["pulse", "dal"],
  },
  {
    slug: "traditional-north-karnataka-products",
    labelKey: "categoriesTitle",
    labelEn: "NK Specials",
    icon: Landmark,
    match: ["north", "karnataka", "special"],
  },
  {
    slug: "flour-rava",
    labelKey: "flour",
    labelEn: "Flour & Rava",
    icon: CookingPot,
    match: ["flour", "rava"],
  },
  {
    slug: "oil-seeds",
    labelKey: "categoriesTitle",
    labelEn: "Oil Seeds",
    icon: Nut,
    match: ["oil", "seed"],
  },
  {
    slug: "spices",
    labelKey: "categoriesTitle",
    labelEn: "Spices",
    icon: Flame,
    match: ["spice"],
  },
  {
    slug: "traditional-foods",
    labelKey: "categoriesTitle",
    labelEn: "Traditional",
    icon: UtensilsCrossed,
    match: ["traditional-food"],
  },
  {
    slug: "regional-sweets",
    labelKey: "sweets",
    labelEn: "Sweets",
    icon: Candy,
    match: ["sweet"],
  },
  {
    slug: "chutney-powders",
    labelKey: "chutney",
    labelEn: "Chutney",
    icon: Sparkles,
    match: ["chutney"],
  },
];
