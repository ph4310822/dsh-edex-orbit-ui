# ORBIT — Reference Analysis

## Reference
`hud-ui-elements-set-colorful-technology-elements-sci-fi-for-app-cockpit-interface-dashboard-infographics-radar-spaceship-futuristic-circle-MN6WWB.jpg` — Sci-fi HUD element collection with central orbital radar

## Theme
| Property | Value | Notes |
|----------|-------|-------|
| Background | `#0c0c0c` | Near-black |
| Panel tone | `#090e23` | Deep navy panel |
| Primary accent | `#0588e4` | Electric blue |
| Secondary accent | `#113f5f` | Dark blue |
| Text primary | `#ffffff` | White |
| Semantic | success `#24c58a`, warn `#f0b429`, error `#f43f5e` | |

## Border Language
- **Cards**: thin 1px light-blue `#9fc4e8` full rectangles, 0px radius, subtle blue glow — HUD wireframe language
- **Frame**: thin light-blue wireframe lines with tick marks, target nodes
- **Dividers**: 1px dark blue `#113f5f`
- **Active indicators**: electric-blue `#0588e4` glow

## Layout
Central multi-ring radar/scan circle with glowing blue arcs, surrounded by circular gauges, data charts, waveform graphs, bar charts, status bars, and a small globe. Full HUD canvas with thin wireframe borders.

## Widgets
| Reference Widget | eDEX Slot | Match | Notes |
|-----------------|-----------|-------|-------|
| **ORBITAL RADAR** | **globe** | **featured** | Central multi-ring radar/scan circle → replaces WORLD VIEW globe |
| RING GAUGE | cpu | high | Circular ring gauge with concentric rings |
| DATA CHART | traffic | high | Data/waveform chart panel |
| STATUS BARS | network-status | high | Status/progress bars with segments |
| GLOBE | globe | partial | Small globe element (featured takes the slot) |

## Key Elements
- Central multi-ring radar/scan circle (glowing blue arcs, tick ring, radial lines)
- Circular gauges with concentric rings and ticks
- Data charts, waveform graphs, bar charts
- Status/progress bars with segments
- Thin HUD wireframe borders with tick marks