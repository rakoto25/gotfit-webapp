"use client";

import { MessageCircle } from "lucide-react";

import { getGotfitWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppSupportButton() {
  const whatsappUrl = getGotfitWhatsAppUrl();

  function openWhatsApp(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();

    const width = 520;
    const height = 720;
    const left = Math.max(0, window.screenX + (window.outerWidth - width) / 2);
    const top = Math.max(0, window.screenY + (window.outerHeight - height) / 2);
    const popup = window.open(
      whatsappUrl,
      "gotfit-whatsapp",
      `popup=yes,width=${width},height=${height},left=${Math.round(left)},top=${Math.round(top)},resizable=yes,scrollbars=yes`
    );

    if (popup) {
      popup.focus();
      return;
    }

    window.location.assign(whatsappUrl);
  }

  return (
    <a
      href={whatsappUrl}
      onClick={openWhatsApp}
      rel="noreferrer"
      aria-label="Contacter GotFit sur WhatsApp"
      className="fixed bottom-24 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-black text-white shadow-2xl shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-[#1fb85a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 sm:bottom-7 sm:right-7"
    >
      <MessageCircle aria-hidden="true" size={21} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
