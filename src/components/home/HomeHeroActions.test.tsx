import { describe, expect, it } from "vitest";

import type { User } from "@/types/auth";
import { getHomeHeroActions } from "./HomeHeroActions";

const client = {
  id: 1,
  name: "Client Gotfit",
  email: "client@gotfit.test",
  role: "client",
} as User;

const coach = {
  id: 2,
  name: "Coach Gotfit",
  email: "coach@gotfit.test",
  role: "intervenant",
} as User;

describe("actions principales de l'accueil", () => {
  it("conserve les actions publiques pour un visiteur", () => {
    expect(getHomeHeroActions(null).map((action) => action.label)).toEqual([
      "Trouver mon coach",
      "Je suis professionnel",
    ]);
  });

  it("conserve les actions de recherche pour un client", () => {
    expect(getHomeHeroActions(client).map((action) => action.label)).toEqual([
      "Trouver mon coach",
      "Je suis professionnel",
    ]);
  });

  it("affiche uniquement le compte au coach", () => {
    expect(getHomeHeroActions(coach)).toEqual([
      { href: "/profile", label: "Mon compte", primary: false },
    ]);
  });
});
