"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { fetchPublicRuntimeConfig } from "@/lib/runtime-config";

type SupportConfig = {
  phone: string;
  message: string;
};

export default function WhatsAppSupportButton() {
  const [support, setSupport] = useState<SupportConfig | null>(null);

  useEffect(() => {
    let active = true;

    fetchPublicRuntimeConfig().then((config) => {
      if (!active || !config.whatsapp_enabled || !config.whatsapp_support_phone) return;

      const phone = config.whatsapp_support_phone.replace(/\D/g, "");
      if (phone.length < 8 || phone.length > 15) return;

      setSupport({
        phone,
        message: config.whatsapp_support_message || "Bonjour GotFit, j’ai besoin d’aide.",
      });
    });

    return () => {
      active = false;
    };
  }, []);

  if (!support) return null;

  const href = `https://wa.me/${support.phone}?text=${encodeURIComponent(support.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter GotFit sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-black text-white shadow-2xl shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-[#1fb85a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 sm:bottom-7 sm:right-7"
    >
      <MessageCircle aria-hidden="true" size={21} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
