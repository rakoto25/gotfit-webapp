import { describe, expect, it } from "vitest";

import type { User } from "@/types/auth";
import { getServicesActions } from "./ServicesAudienceActions";

describe("actions de la page services", () => {
  it("ne propose la création de compte qu’aux visiteurs", () => {
    expect(getServicesActions(null).map((action) => action.label)).toContain(
      "Créer un compte"
    );

    const client = { id: 1, role: "client" } as User;
    expect(getServicesActions(client).map((action) => action.label)).not.toContain(
      "Créer un compte"
    );
  });

  it("oriente le coach vers les missions clients", () => {
    const coach = { id: 2, role: "intervenant" } as User;
    expect(getServicesActions(coach)[0]).toMatchObject({
      href: "/annonces",
      label: "Voir les missions",
    });
  });
});
