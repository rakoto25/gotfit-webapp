import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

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
});
