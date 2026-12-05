import { API_BASE_URL } from "./api-config";

export type PublicRuntimeConfig = {
  stripe_publishable_key: string | null;
  google_client_id: string | null;
  turnstile_enabled: boolean;
  turnstile_site_key: string | null;
  whatsapp_enabled: boolean;
  whatsapp_support_phone: string | null;
  whatsapp_support_message: string | null;
};

type PublicRuntimeConfigPayload = Partial<PublicRuntimeConfig> & {
  turnstile?: {
    enabled?: boolean;
    configured?: boolean;
    site_key?: string | null;
  };
};

const fallback: PublicRuntimeConfig = {
  stripe_publishable_key: process.env.NEXT_PUBLIC_STRIPE_KEY?.trim() || null,
  google_client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() || null,
  turnstile_enabled: process.env.NEXT_PUBLIC_TURNSTILE_ENABLED === "true",
  turnstile_site_key: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null,
  whatsapp_enabled: process.env.NEXT_PUBLIC_WHATSAPP_ENABLED === "true",
  whatsapp_support_phone: process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT_PHONE?.trim() || null,
  whatsapp_support_message:
    process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT_MESSAGE?.trim() ||
    "Bonjour GotFit, j’ai besoin d’aide.",
};

export async function fetchPublicRuntimeConfig(): Promise<PublicRuntimeConfig> {
  try {
    const response = await fetch(`${API_BASE_URL}/public-config`, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return fallback;

    const payload = await response.json() as PublicRuntimeConfigPayload;
    return {
      stripe_publishable_key: payload.stripe_publishable_key?.trim() || fallback.stripe_publishable_key,
      google_client_id: payload.google_client_id?.trim() || fallback.google_client_id,
      turnstile_enabled:
        payload.turnstile_enabled ??
        payload.turnstile?.enabled ??
        fallback.turnstile_enabled,
      turnstile_site_key:
        payload.turnstile_site_key?.trim() ||
        payload.turnstile?.site_key?.trim() ||
        fallback.turnstile_site_key,
      whatsapp_enabled: payload.whatsapp_enabled ?? fallback.whatsapp_enabled,
      whatsapp_support_phone:
        payload.whatsapp_support_phone?.trim() || fallback.whatsapp_support_phone,
      whatsapp_support_message:
        payload.whatsapp_support_message?.trim() || fallback.whatsapp_support_message,
    };
  } catch {
    return fallback;
  }
}
