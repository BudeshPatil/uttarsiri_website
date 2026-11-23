"use client";

import { getWhatsAppUrl, SITE } from "@/constants/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/** @deprecated Prefer WhatsAppFloat — kept for compatibility. */
export default function PhoneFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${SITE.whatsappDisplay}`}
      className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe57] active:scale-95 lg:hidden"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
