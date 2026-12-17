# Scar-agent

Scar-agent is a self-hosted AI assistant based on [OpenClaw](https://github.com/openclaw/openclaw). Its Gateway connects AI agents to messaging channels, and the Control UI lets you chat and manage sessions in a browser. Plugins add channel, model-provider, and tool integrations.

## Run from source

You need Node.js 24.16.0 or later in the 24.x line, or Node.js 26.1.0 or later, plus pnpm 12.15.0. Have access to an AI provider before onboarding.

```bash
git clone https://github.com/DevAbdelrhman/Scar-agent.git
cd Scar-agent
pnpm install
pnpm build
pnpm ui:build
pnpm openclaw onboard
```

Onboarding configures your provider and Gateway. For the full setup guide, see [Getting started](https://docs.openclaw.ai/start/getting-started).

Agents can run commands, work with files, and send messages according to their tool policy. Review the [security guide](https://docs.openclaw.ai/gateway/security) and channel access controls before connecting accounts.

## Project members

- Mohamed Wahid
- Ahmed Ashraf
- Manar Wahid
- Alzhraa Adel
- Menna allah Abdelhamed Ahmed
- Menna allah Emad
- Mohamed Mostafa

## Project links

- [OpenClaw documentation](https://docs.openclaw.ai)
- [Channel integrations](https://docs.openclaw.ai/channels)
- [Contributing](./CONTRIBUTING.md)
- [License](./LICENSE)
- [Third-party notices](./THIRD_PARTY_NOTICES.md)
