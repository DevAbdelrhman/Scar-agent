import { createEffect } from "solid-js";
import { themeBrandingProjection } from "../lib/reactive/theme-branding.ts";
import { defineSolidBridge } from "../lib/solid-bridge.ts";
import type { MascotMood } from "./mascot-pose.ts";
import { ThemeBrandIcon } from "./theme-brand-icon.tsx";
import "./openclaw-mascot.css";

type Props = { mood: MascotMood; size: number; tease: boolean };

defineSolidBridge<Props>(
  "openclaw-mascot",
  (props, host) => {
    host.setAttribute("aria-hidden", "true");
    const branding = themeBrandingProjection;
    createEffect(
      () => (Number.isFinite(props.size) && props.size > 0 ? props.size : 120),
      (size) => host.style.setProperty("--openclaw-mascot-size", `${size}px`),
    );
    return (
      <span class="openclaw-mascot--neutral">
        <ThemeBrandIcon branding={branding.read()} />
      </span>
    );
  },
  {
    properties: {
      mood: { default: "idle", reflect: true },
      size: { default: 120, type: Number },
      tease: { default: false, type: Boolean },
    },
  },
);
