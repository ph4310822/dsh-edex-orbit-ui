/**
 * Orbital Radar widget: the ORBIT reference's signature — a central
 * multi-layer concentric-ring radar/scan circle with glowing electric-blue
 * arcs, a tick ring, radial lines, and a rotating sweep. The sweep rotates
 * continuously (CSS animation with a symmetric bounding box so the pivot is
 * the radar centre). The widget replaces the WORLD VIEW globe (featured slot
 * per analysis.json).
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './OrbitalRadarWidget.module.css'

/** Centre and radius (SVG viewBox 0 0 220 220). */
const CX = 110
const CY = 110
const R = 86

/** Concentric ring radii (the multi-layer radar). */
const RINGS = [16, 34, 52, 70, R]

/** Radial ticks around the outer ring. */
function RadialTicks() {
  return (
    <g className={css.ticks}>
      {Array.from({ length: 32 }, (_, i) => {
        const angle = (i * 360) / 32
        const major = angle % 90 === 0
        const r0 = R - (major ? 8 : 4)
        const a = (angle * Math.PI) / 180
        return (
          <line
            key={angle}
            x1={CX + r0 * Math.cos(a)}
            y1={CY + r0 * Math.sin(a)}
            x2={CX + R * Math.cos(a)}
            y2={CY + R * Math.sin(a)}
            stroke="currentColor"
            strokeWidth={major ? 1.4 : 0.7}
            opacity={major ? 0.85 : 0.4}
          />
        )
      })}
    </g>
  )
}

/** Glowing electric-blue arc segments (the reference's glowing blue arcs). */
function GlowArcs() {
  const arcs = [
    { r: 70, start: -30, sweep: 120, op: 0.9, w: 3 },
    { r: 52, start: 140, sweep: 90, op: 0.7, w: 2.5 },
    { r: 34, start: 250, sweep: 70, op: 0.6, w: 2 },
  ]
  return (
    <g>
      {arcs.map((a, i) => {
        const rad0 = (a.start * Math.PI) / 180
        const rad1 = ((a.start + a.sweep) * Math.PI) / 180
        const x0 = CX + a.r * Math.cos(rad0)
        const y0 = CY + a.r * Math.sin(rad0)
        const x1 = CX + a.r * Math.cos(rad1)
        const y1 = CY + a.r * Math.sin(rad1)
        const large = a.sweep > 180 ? 1 : 0
        return (
          <path
            key={i}
            d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${a.r} ${a.r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
            fill="none"
            stroke="#0588e4"
            strokeWidth={a.w}
            strokeLinecap="round"
            opacity={a.op}
            className={css.glowArc}
          />
        )
      })}
    </g>
  )
}

/** Orbital Radar widget: multi-ring radar + tick ring + glow arcs + sweep. */
export function OrbitalRadarWidget(_props: RightWidgetHooks) {
  return (
    <div className={css.host}>
      <svg viewBox="0 0 220 220" className={css.svg} aria-hidden="true">
        {/* Concentric rings */}
        <g className={css.rings}>
          {RINGS.map((r, i) => (
            <circle
              key={i}
              cx={CX}
              cy={CY}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth={i === RINGS.length - 1 ? 1.2 : 0.5}
              opacity={i === RINGS.length - 1 ? 0.9 : 0.35}
            />
          ))}
        </g>

        {/* Radial ticks */}
        <RadialTicks />

        {/* Glowing blue arcs */}
        <GlowArcs />

        {/* Crosshair */}
        <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />

        {/* Rotating sweep: full-diameter faint line + bright leading edge
            (symmetric bounding box → pivot is the radar centre). */}
        <g className={css.sweep}>
          <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} stroke="#0588e4" strokeWidth="0.5" opacity="0.12" />
          <line x1={CX} y1={CY} x2={CX} y2={CY - R + 6} stroke="#5ec7ff" strokeWidth="1.2" />
        </g>

        {/* Centre dot */}
        <circle cx={CX} cy={CY} r="2.5" fill="#0588e4" className={css.centerDot} />
      </svg>
      <div className={css.readout}>
        <span className={css.readoutLabel}>ORBIT</span>
        <span className={css.readoutValue}>TRACKING</span>
      </div>
    </div>
  )
}