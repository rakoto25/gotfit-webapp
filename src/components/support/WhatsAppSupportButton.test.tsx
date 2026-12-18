import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import WhatsAppSupportButton from "./WhatsAppSupportButton";

afterEach(() => {
  cleanup();
});

describe("WhatsAppSupportButton", () => {
  it("always links to the GotFit WhatsApp support number", () => {
    render(<WhatsAppSupportButton />);

    const link = screen.getByRole("link", { name: "Contacter GotFit sur WhatsApp" });
    expect(link).toHaveAttribute(
      "href",
      "https://wa.me/33781053835?text=Bonjour%20GotFit%2C%20j%E2%80%99ai%20besoin%20d%E2%80%99aide."
    );
  });

  it("opens WhatsApp in a compact popup", () => {
    const focus = vi.fn();
    const open = vi.spyOn(window, "open").mockReturnValue({ focus } as unknown as Window);
    render(<WhatsAppSupportButton />);

    fireEvent.click(screen.getByRole("link", { name: "Contacter GotFit sur WhatsApp" }));

    expect(open).toHaveBeenCalledWith(
      expect.stringContaining("https://wa.me/33781053835"),
      "gotfit-whatsapp",
      expect.stringContaining("width=520")
    );
    expect(focus).toHaveBeenCalled();
  });
});
