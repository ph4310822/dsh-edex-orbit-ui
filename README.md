# eDEX-UI ORBIT

> **Electric-blue HUD orbital console** — a [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) eDEX-UI shell variant, themed from the `hud-ui-elements-set-...-MN6WWB.jpg` reference.

![ORBIT theme preview](preview.gif)

An electric-blue (`#0588e4`) eDEX-UI shell on near-black (`#0c0c0c`) with thin 1px HUD-wireframe card frames, blue glow, and a signature **ORBITAL RADAR** featured widget. The reference's sci-fi HUD language — a multi-ring orbital radar, ring gauges, status bars, and data charts — is implemented in the live eDEX shell bars around the original DSH workspace.

## Theme

| Property | Value |
|----------|-------|
| Background | `#0c0c0c` |
| Panel tone | `#090e23` |
| Primary accent | `#0588e4` (electric blue) |
| Secondary accent | `#113f5f` (dark blue) |
| Text primary | `#ffffff` |
| Semantic | success `#24c58a`, warn `#f0b429`, error `#f43f5e` |
| Card frames | 1px full rectangles `#9fc4e8`, 0px radius, subtle blue glow |
| Active indicators | electric-blue `#0588e4` glow |

## Widgets

| Widget | Reference match | Description |
|--------|----------------|-------------|
| **RING GAUGE** | cpu (high) | Circular gauge with concentric rings and ticks |
| **PROCESSES** | — | Top processes table + loadavg footer |
| **STATUS BARS** | network-status (high) | Segmented status/progress bars |
| **ORBITAL RADAR** | globe (featured) | Multi-ring radar: concentric rings, glow arcs, tick ring, crosshair, rotating sweep |
| **DATA CHART** | traffic (high) | Up/down waveform chart over a light grid |
| **FILES** | — | Filesystem browser |
| **PREVIEW** | — | File preview/editor |
| **TERMINAL** | — | Host terminal |

## Widget Reconciliation

Per the reference analysis (`analysis.json` `widgets.*`), the reference's
HUD elements replace matching eDEX slots: **STATUS BARS** → `network-status`,
**DATA CHART** → `traffic`, **RING GAUGE** → `cpu`, and the signature
**ORBITAL RADAR** (no eDEX counterpart) replaces the WORLD VIEW globe as the
featured widget. See `docs/widget-map.md`.

## Animations

- **ORBITAL RADAR sweep**: 8s linear rotation (CSS `@keyframes`, symmetric bounding-box pivot verified)

## Installation

```bash
pnpm dsh plugin add @danielng23/dsh-edex-orbit-ui
```

Restart the harness (`pnpm dsh --port 3084`), then open **Settings → General → Theme Color** and pick **Orbit Blue** (or any preset).

## Development

```bash
git clone https://github.com/ph4310822/dsh-edex-orbit-ui
cd dsh-edex-orbit-ui
DSH_HARNESS=../deepseek-harness pnpm link
pnpm build
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `packages/bundle` | — | Installable bundle (`cordis.patch.yml`) |
| `packages/ui-edex` | client | The eDEX shell frame and all panels |
| `packages/ui-theme-terminal` | client | Appearance → Terminal theme row |
| `packages/host/system-metrics` | host | System telemetry RPC + file read/write + `runCommand` shell execution |

## License

MIT