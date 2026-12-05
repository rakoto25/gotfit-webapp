import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchPublicRuntimeConfig } from "@/lib/runtime-config";
import WhatsAppSupportButton from "./WhatsAppSupportButton";

vi.mock("@/lib/runtime-config", () => ({
  fetchPublicRuntimeConfig: vi.fn(),
}));

const runtimeConfig = vi.mocked(fetchPublicRuntimeConfig);

afterEach(() => {
  cleanup();
  runtimeConfig.mockReset();
});

describe("WhatsAppSupportButton", () => {
  it("builds a safe wa.me link from the public runtime config", async () => {
    runtimeConfig.mockResolvedValue({
      stripe_publishable_key: null,
      google_client_id: null,
      turnstile_enabled: false,
      turnstile_site_key: null,
      whatsapp_enabled: true,
      whatsapp_support_phone: "+33 6 12 34 56 78",
      whatsapp_support_message: "Bonjour GotFit",
    });

    render(<WhatsAppSupportButton />);

    const link = await screen.findByRole("link", { name: "Contacter GotFit sur WhatsApp" });
    expect(link).toHaveAttribute(
      "href",
      "https://wa.me/33612345678?text=Bonjour%20GotFit"
    );
  });

  it("stays hidden when WhatsApp is disabled", async () => {
    runtimeConfig.mockResolvedValue({
      stripe_publishable_key: null,
      google_client_id: null,
      turnstile_enabled: false,
      turnstile_site_key: null,
      whatsapp_enabled: false,
      whatsapp_support_phone: "+33612345678",
      whatsapp_support_message: "Bonjour",
    });

    render(<WhatsAppSupportButton />);

    await waitFor(() => expect(runtimeConfig).toHaveBeenCalled());
    expect(screen.queryByRole("link", { name: "Contacter GotFit sur WhatsApp" })).toBeNull();
  });
});
