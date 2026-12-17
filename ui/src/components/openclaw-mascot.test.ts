/* @vitest-environment jsdom */
import { afterEach, expect, it } from "vitest";
import { currentThemeBranding, setCurrentThemeBranding } from "../app/theme-branding.ts";
import { waitForSolid } from "../test-helpers/solid-settle.ts";
import "./openclaw-mascot.tsx";

afterEach(() => {
  document.body.replaceChildren();
});

it("shows the Scar logo for every mascot mood and preserves its requested size", async () => {
  const originalBranding = currentThemeBranding();
  try {
    setCurrentThemeBranding({ ...originalBranding, brandName: "Scar Cyber" });
    const mascot = document.createElement("openclaw-mascot");
    mascot.setAttribute("size", "38");
    mascot.setAttribute("mood", "thinking");
    document.body.append(mascot);

    await waitForSolid(() => expect(mascot.querySelector("img")).not.toBeNull());
    expect(mascot.querySelector("canvas")).toBeNull();
    expect(mascot.style.getPropertyValue("--openclaw-mascot-size")).toBe("38px");

    mascot.setAttribute("mood", "idle");
    mascot.setAttribute("size", "26");
    await waitForSolid(() =>
      expect(mascot.style.getPropertyValue("--openclaw-mascot-size")).toBe("26px"),
    );
    expect(mascot.querySelector("img")).not.toBeNull();
  } finally {
    setCurrentThemeBranding(originalBranding);
  }
});
