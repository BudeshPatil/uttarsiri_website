import type { Faq, SiteStat } from "@/types";

export const SITE = {
  name: "Uttar Siri",
  fullName: "Uttar Siri",
  tagline: "Freshness Delivered to Your Doorstep",
  description:
    "Traditional grains, millets, pulses, flours, spices and regional specialities from North Karnataka — delivered to your home.",
  email: "hello@uttarsiri.com",
  phone: "+91 9999999999",
  whatsappDisplay: "+91 99999 99999",
  address: "North Karnataka, India",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:5104",
  hours: {
    weekdays: "Monday – Saturday: 9:00 AM – 7:00 PM",
    saturday: "Sunday: Closed",
  },
};

export const SOCIAL_LINKS = [
  {
    platform: "instagram" as const,
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
  {
    platform: "whatsapp" as const,
    href: `https://wa.me/${SITE.whatsapp}`,
    label: "WhatsApp",
  },
];

export function getWhatsAppUrl(
  message = "Hi Uttar Siri — I’d like to know more about your products.",
): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const TESTIMONIALS = [
  {
    name: "Savitha Patil",
    place: "Hubballi",
    quote:
      "The jowar flour tastes exactly like what we grind at home during harvest. Fresh and honest.",
  },
  {
    name: "Ramesh Kulkarni",
    place: "Belagavi",
    quote: "Finally a store that understands North Karnataka staples — millets, dals and chutney powders.",
  },
  {
    name: "Ayesha Khan",
    place: "Bengaluru",
    quote: "Clean packaging, clear weights, and the multilingual labels help my whole family shop.",
  },
];

/** Legacy CMS-shell exports kept so older (site) routes still typecheck. */
export const STATS: SiteStat[] = [
  { value: "9+", label: "Product categories" },
  { value: "3", label: "Languages" },
  { value: "100%", label: "Regional focus" },
];

export const CAPABILITIES = [
  {
    title: "Traditional grains & millets",
    description: "Jowar, bajra and regional cereals sourced with care.",
  },
  {
    title: "Pulses & dals",
    description: "Everyday dals for North Karnataka kitchens.",
  },
  {
    title: "Flour & rava",
    description: "Fresh milled flours and rava for staples and snacks.",
  },
  {
    title: "Chutney powders",
    description: "Homestyle powders that bring regional flavour home.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Authentic sourcing",
    description: "North Karnataka staples chosen for taste, freshness and regional craft.",
  },
  {
    title: "Multilingual shopping",
    description: "Browse and search in English, Kannada and Hindi without duplicate catalogues.",
  },
  {
    title: "Clear packs & pricing",
    description: "Transparent package sizes, INR pricing and stock visibility on every product.",
  },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Browse", description: "Explore categories and regional specialities." },
  { step: "02", title: "Add to cart", description: "Choose package sizes that fit your kitchen." },
  { step: "03", title: "Save locally", description: "Cart and wishlist stay on this device for now." },
  { step: "04", title: "Checkout later", description: "Payment and order confirmation arrive in a later phase." },
];

export const FAQS: Faq[] = [
  {
    faq_id: "1",
    question: "Which languages does the store support?",
    answer: "English, Kannada and Hindi — including product names and search aliases.",
  },
  {
    faq_id: "2",
    question: "Can I place a paid order today?",
    answer: "You can browse, search and build a cart. Online payment is not enabled in this phase.",
  },
];

export const DEFAULT_SERVICES: string[] = [
  "Grains & millets",
  "Pulses & dals",
  "Flour & rava",
  "Chutney powders",
  "Spices",
  "Regional sweets",
];

export const SERVICE_FALLBACK_DESCRIPTIONS: Record<string, string> = {
  default: SITE.description,
};
