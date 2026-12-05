/** Dismissible top announcement — keep copy short. */
export const HEADER_ANNOUNCEMENTS = [
  {
    id: "fresh-delivery",
    message: "Fresh North Karnataka staples — free delivery tips inside Offers.",
  },
] as const;

export const POPULAR_SEARCHES = [
  "Jowar",
  "Ragi flour",
  "Toor dal",
  "Byadgi chilli",
  "Agasi chutney",
  "Dharwad peda",
] as const;

/** Right-rail promo inside the mega menu. */
export const MEGA_MENU_PROMO = {
  title: "North Karnataka Specials",
  description: "Authentic millets, dals, flours and chutney powders — sourced with care.",
  ctaLabel: "Shop now",
  hrefPath: "/categories/traditional-north-karnataka-products",
  image: "/images/iv-12.jpg",
} as const;

export const RECENT_SEARCHES_KEY = "uttarsiri_recent_searches";
export const ANNOUNCEMENT_DISMISS_KEY = "uttarsiri_announce_dismissed";
