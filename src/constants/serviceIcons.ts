import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  MonitorSmartphone,
  Palette,
  PenTool,
  ShoppingBag,
  Sparkles,
  Wrench,
} from "lucide-react";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "/services#branding": Palette,
  "/services#website-design": MonitorSmartphone,
  "/services#ecommerce": ShoppingBag,
  "/services#web-applications": LayoutDashboard,
  "/services#ui-ux-design": PenTool,
  "/services#maintenance": Wrench,
};

export function getServiceIcon(href: string): LucideIcon {
  return SERVICE_ICONS[href] ?? Sparkles;
}
