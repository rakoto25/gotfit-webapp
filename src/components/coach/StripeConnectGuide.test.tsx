import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import StripeConnectGuide from "./StripeConnectGuide";

describe("StripeConnectGuide", () => {
  it("explains every step needed to receive coach payouts", () => {
    render(<StripeConnectGuide />);

    expect(screen.getByText("Comment activer Stripe Connect ?")).toBeInTheDocument();
    expect(screen.getByText(/pièce d’identité et votre IBAN/i)).toBeInTheDocument();
    expect(screen.getByText(/Vérifier le statut/i)).toBeInTheDocument();
    expect(screen.getByText(/validation de chaque séance par le client/i)).toBeInTheDocument();
  });
});
