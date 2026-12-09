export const GOTFIT_WHATSAPP_PHONE = "33781053835";
export const GOTFIT_WHATSAPP_DISPLAY = "07 81 05 38 35";
export const GOTFIT_WHATSAPP_MESSAGE = "Bonjour GotFit, j’ai besoin d’aide.";

export function getGotfitWhatsAppUrl(): string {
  return `https://wa.me/${GOTFIT_WHATSAPP_PHONE}?text=${encodeURIComponent(
    GOTFIT_WHATSAPP_MESSAGE
  )}`;
}
