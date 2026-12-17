import { resolveThemeBranding } from "../../../packages/gateway-protocol/src/theme-builtin-branding.ts";
import type { ThemeBranding } from "../../../packages/gateway-protocol/src/theme.ts";
import { createChangeListeners } from "../../../src/shared/listeners.js";

const scarCyberLogo = new URL("../assets/brand/scar-cyber-logo.svg", import.meta.url).href;

let branding = {
  ...resolveThemeBranding(undefined),
  brandName: "Scar Cyber",
  artwork: {
    icons: {
      claw: { url: scarCyberLogo },
      mark: { url: scarCyberLogo },
    },
  },
};
const listeners = createChangeListeners();

export function setCurrentThemeBranding(value: ThemeBranding): void {
  branding = value;
  listeners.publish();
}

export function currentThemeBranding(): ThemeBranding {
  return branding;
}

export function subscribeThemeBranding(listener: () => void): () => void {
  return listeners.subscribe(listener);
}
