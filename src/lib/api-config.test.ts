import { describe, expect, it } from "vitest";

import { getAssetUrl, getStorageAssetUrl } from "./api-config";

describe("profile media URLs", () => {
  it("routes stored profile and cover paths through the Laravel media endpoint", () => {
    expect(getAssetUrl("profiles/avatar.png")).toBe(
      "https://api.gotfit.tech/api/media/profiles/avatar.png"
    );
    expect(getStorageAssetUrl("covers/banner.jpg")).toBe(
      "https://api.gotfit.tech/api/media/covers/banner.jpg"
    );
  });

  it("routes announcement images through the public Laravel media endpoint", () => {
    expect(getAssetUrl("annonces/featured.jpg")).toBe(
      "https://api.gotfit.tech/api/media/annonces/featured.jpg"
    );
    expect(getAssetUrl("/storage/annonces/existing.jpg")).toBe(
      "https://api.gotfit.tech/api/media/annonces/existing.jpg"
    );
  });

  it("converts legacy API storage URLs for existing users", () => {
    expect(
      getAssetUrl(
        "https://api.gotfit.tech/storage/profiles/existing-avatar.png"
      )
    ).toBe(
      "https://api.gotfit.tech/api/media/profiles/existing-avatar.png"
    );
    expect(
      getAssetUrl("/storage/covers/existing-banner.jpg")
    ).toBe(
      "https://api.gotfit.tech/api/media/covers/existing-banner.jpg"
    );
  });

  it("does not rewrite storage URLs hosted outside the Gotfit API", () => {
    const externalUrl =
      "https://cdn.example.com/storage/profiles/avatar.png";

    expect(getAssetUrl(externalUrl)).toBe(externalUrl);
  });
});
