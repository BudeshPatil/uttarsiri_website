import {
  Boxes,
  Cloud,
  Code2,
  Cpu,
  LayoutTemplate,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { getMediaUrl, getPublicUrl } from "@/lib/utils";
import type { Service } from "@/types";

export interface ServiceVisual {
  primary: string;
  hover?: string;
  icon: LucideIcon;
}

const SERVICE_VISUALS: Record<string, ServiceVisual> = {
  "product-engineering": {
    primary: getPublicUrl("/images/iv-03.jpg"),
    icon: Code2,
  },
  "web-applications": {
    primary: getPublicUrl("/images/iv-04.jpg"),
    icon: LayoutTemplate,
  },
  "mobile-apps": {
    primary: getPublicUrl("/images/iv-05.jpg"),
    icon: Smartphone,
  },
  "uiux-design": {
    primary: getPublicUrl("/images/iv-06.jpg"),
    icon: Sparkles,
  },
  "cloud-devops": {
    primary: getPublicUrl("/images/iv-07.jpg"),
    icon: Cloud,
  },
  "ai-solutions": {
    primary: getPublicUrl("/images/iv-08.jpg"),
    icon: Cpu,
  },
  "digital-transformation": {
    primary: getPublicUrl("/images/iv-09.jpg"),
    icon: Boxes,
  },
  "api-integrations": {
    primary: getPublicUrl("/images/iv-10.jpg"),
    icon: Code2,
  },
};

const SERVICE_VISUAL_FALLBACK_ORDER = Object.keys(SERVICE_VISUALS);

const SERVICE_KEYWORD_MAP: [RegExp, keyof typeof SERVICE_VISUALS][] = [
  [/product|engineer/i, "product-engineering"],
  [/web|saas/i, "web-applications"],
  [/mobile|ios|android/i, "mobile-apps"],
  [/ui|ux|design/i, "uiux-design"],
  [/cloud|devops/i, "cloud-devops"],
  [/ai|ml|machine/i, "ai-solutions"],
  [/transform|legacy/i, "digital-transformation"],
  [/api|integrat/i, "api-integrations"],
];

export function getServiceVisual(
  service: { slug: string; title: string; category?: string },
  index: number,
): ServiceVisual {
  if (SERVICE_VISUALS[service.slug]) return SERVICE_VISUALS[service.slug];

  const haystack = `${service.title} ${service.category || ""}`;
  const match = SERVICE_KEYWORD_MAP.find(([pattern]) => pattern.test(haystack));
  if (match) return SERVICE_VISUALS[match[1]];

  const fallbackKey = SERVICE_VISUAL_FALLBACK_ORDER[index % SERVICE_VISUAL_FALLBACK_ORDER.length];
  return SERVICE_VISUALS[fallbackKey];
}

export function getServiceImages(
  service: Pick<Service, "slug" | "title" | "category" | "banner_image" | "gallery">,
  index: number,
): ServiceVisual {
  const visual = getServiceVisual(service, index);

  return {
    primary: service.banner_image ? getMediaUrl(service.banner_image) : visual.primary,
    hover: service.gallery?.[0] ? getMediaUrl(service.gallery[0]) : visual.hover,
    icon: visual.icon,
  };
}

export function slugifyServiceTitle(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
