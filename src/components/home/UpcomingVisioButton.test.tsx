import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import UpcomingVisioButton from "./UpcomingVisioButton";

vi.mock("@/lib/auth", () => ({
  getToken: () => "token",
  getCurrentUser: () => ({ id: 7 }),
}));

vi.mock("@/lib/marketplace", () => ({
  fetchPacks: vi.fn().mockResolvedValue([
    {
      id: 2,
      coach_id: 9,
      client_id: 7,
      status: "active",
      offer: { title: "Coaching personnalisé" },
      sessions: [
        {
          id: 12,
          sequence: 1,
          status: "pending",
          scheduled_at: new Date(Date.now() + 10 * 60_000).toISOString(),
          visio_session: { id: 44, status: "confirmed" },
        },
      ],
    },
    {
      id: 3,
      coach_id: 7,
      client_id: 11,
      status: "active",
      offer: { title: "Suivi sportif" },
      sessions: [
        {
          id: 13,
          sequence: 1,
          status: "pending",
          scheduled_at: null,
          visio_session: null,
        },
      ],
    },
  ]),
}));

afterEach(() => cleanup());

describe("UpcomingVisioButton", () => {
  it("shows the next paid pack video session on the home page", async () => {
    render(<UpcomingVisioButton />);

    const link = await screen.findByRole("link", { name: "Rejoindre la prochaine visio" });
    await waitFor(() => expect(link).toHaveAttribute("href", "/visio/44?auto=1"));
    expect(screen.getByText("Coaching personnalisé", { exact: false })).toBeInTheDocument();
  });

  it("gives the coach a home shortcut to pending sessions", async () => {
    render(<UpcomingVisioButton />);

    const link = await screen.findByRole("link", { name: "Voir 1 séance en attente" });
    expect(link).toHaveAttribute("href", "/packs");
    expect(screen.getByText("1 à planifier ou valider")).toBeInTheDocument();
  });
});
