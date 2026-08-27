# ORBIT — Theme Notes

Reference: `hud-ui-elements-set-colorful-technology-elements-sci-fi-for-app-cockpit-interface-dashboard-infographics-radar-spaceship-futuristic-circle-MN6WWB.jpg` (sci-fi HUD element collection with central orbital radar)

## Analysis source
Vision toolkit (mandatory method); programmatic BMP pipeline used only for
pixel-exact measurements (see `analysis.json`).

## Palette
- Background `#0c0c0c` · Panel `#090e23` · Accent `#0588e4` (electric blue) · Dim `#113f5f`
- Semantic: success `#24c58a`, warn `#f0b429`, error `#f43f5e`

## Border language
- Cards: **1px full rectangles** `#9fc4e8`, 0px radius, subtle blue glow — HUD wireframe language
- Dividers: 1px `#113f5f` · Active indicators: electric-blue `#0588e4` glow

## Widget mapping
| Reference widget | eDEX slot | Match |
|---|---|---|
| ORBITAL RADAR | globe (featured) | multi-ring radar + sweep |
| RING GAUGE | cpu | high (ring gauge) |
| STATUS BARS | network-status | high (status bars) |
| DATA CHART | traffic | high (waveform chart) |

## Animation
- ORBITAL RADAR sweep: 8s linear rotation (CSS `@keyframes`, symmetric bounding-box pivot)
- `prefers-reduced-motion: reduce` guard pauses the sweep