"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useSettingsMap } from "@/features/settings/useSettings";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function FloatingWhatsAppButton() {
  const { dictionary: dict } = useLocale();
  const { getValue } = useSettingsMap();
  const whatsappNumber = getValue("contact.whatsapp").replace(/\D/g, "");

  if (!whatsappNumber) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.common.chatOnWhatsApp}
      title={dict.common.chatOnWhatsApp}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-lg hover:shadow-xl transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-0.5 active:scale-95 print:hidden"
    >
      <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
    </a>
  );
}
