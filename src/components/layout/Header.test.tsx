import { describe, expect, it } from "vitest";

import { getVisibleNavLinks } from "./Header";
import type { User } from "@/types/auth";

const client = {
  id: 1,
  name: "Client",
  roles: [{ id: 1, name: "Client", slug: "client" }],
} as User;

const coach = {
  id: 2,
  name: "Coach",
  roles: [{ id: 2, name: "Intervenant", slug: "intervenant" }],
} as User;

describe("navigation selon le rôle", () => {
  it("affiche les fonctionnalités client au client", () => {
    const labels = getVisibleNavLinks(client).map((item) => item.label);

    expect(labels).toContain("Trouver un coach");
    expect(labels).toContain("Mes packs");
    expect(labels).not.toContain("Forum coachs");
  });

  it("retire les fonctionnalités client de l’espace coach", () => {
    const labels = getVisibleNavLinks(coach).map((item) => item.label);

    expect(labels).not.toContain("Trouver un coach");
    expect(labels).not.toContain("Mes packs");
    expect(labels).not.toContain("Services");
    expect(labels).not.toContain("Annonces");
    expect(labels).toContain("Voir les missions");
    expect(labels).toContain("Forum coachs");
  });
});
