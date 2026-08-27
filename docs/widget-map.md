# ORBIT — Widget Map

This variant reconciles the reference's HUD elements into the eDEX shell
widget registry (per `analysis.json` `widgets.*`).

## Registry changes

| Slot | Original widget | ORBIT widget | Reference match |
|---|---|---|---|
| `info` | InfoWidget (clock/specs) | InfoWidget (clock/specs) | — (no strong match) |
| `cpu` | CpuWidget (per-core sparklines) | **RING GAUGE** | RING GAUGE (high) |
| `processes` | ProcessWidget | ProcessWidget | — |
| `network-status` | NetworkStatusWidget | **STATUS BARS** | STATUS BARS (high) |
| `globe` | GlobeWidget (WORLD VIEW) | **ORBITAL RADAR** | ORBITAL RADAR (featured) |
| `traffic` | TrafficWidget (sparkline) | **DATA CHART** | DATA CHART (high) |
| `files` / `preview` / `terminal` | unchanged | unchanged | — |

## New widget files

- `right-bar/widgets/OrbitalRadarWidget.tsx` / `.module.css` — multi-ring radar
  (concentric rings, glow arcs, tick ring, crosshair, rotating sweep)
- `left-bar/widgets/CpuWidget.tsx` — reworked as RING GAUGE (concentric ring
  gauge with a filled arc)
- `right-bar/widgets/NetworkStatusWidget.tsx` — reworked as STATUS BARS
  (segmented status/progress bars)
- `right-bar/widgets/TrafficWidget.tsx` — reworked as DATA CHART (dual
  up/down waveform over a light grid)

The GlobeWidget folder is no longer referenced by the registry (the WORLD
VIEW globe slot is replaced by the featured ORBITAL RADAR).
