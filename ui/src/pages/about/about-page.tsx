import { createMemo } from "solid-js";
import { CONTROL_UI_BUILD_INFO } from "../../build-info.ts";
import { SettingsPageHeader } from "../../components/solid/settings-ui.tsx";
import { SettingsWorkspace } from "../../components/solid/settings-workspace.tsx";
import { projectGateway } from "../../lib/reactive/application.ts";
import { useApplication } from "../../lib/reactive/context.ts";
import { t } from "../../lib/reactive/i18n.ts";
import { AboutView } from "./view.tsx";

declare module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      "openclaw-about-page": HTMLAttributes<HTMLElement>;
    }
  }
}

export function AboutPage() {
  const context = useApplication();
  const gateway = createMemo(() => projectGateway(context.gateway));
  const gatewayBuild = createMemo(() => {
    const server = gateway().read().snapshot.hello?.server;
    return {
      version: server?.version?.trim() || null,
      commit: server?.commit ?? null,
      builtAt: server?.builtAt ?? null,
    };
  });

  return (
    <openclaw-about-page>
      <SettingsPageHeader title={t("tabs.about")} />
      <SettingsWorkspace>
        <AboutView
          buildInfo={CONTROL_UI_BUILD_INFO}
          gateway={gatewayBuild()}
        />
      </SettingsWorkspace>
    </openclaw-about-page>
  );
}
