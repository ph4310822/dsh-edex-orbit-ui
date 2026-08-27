/**
 * Status Bars widget (ORBIT STATUS BARS): the reference's status/progress
 * bars with segment markers. Rendered from the live network snapshot:
 * LINK, IP, PING, UP, DOWN as segmented status bars with electric-blue
 * active segments and amber alerts.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './NetworkStatusWidget.module.css'

const SEGMENTS = 16

function SegmentBar({ filled, total = SEGMENTS, tone }: { filled: number; total?: number; tone: 'ok' | 'warn' }) {
  const lit = Math.max(0, Math.min(total, Math.round(filled)))
  return (
    <div className={css.segments} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`${css.segment} ${i < lit ? (tone === 'ok' ? css.segOk : css.segWarn) : css.segOff}`} />
      ))}
    </div>
  )
}

function toneFor(ratio: number): 'ok' | 'warn' {
  return ratio >= 0.75 ? 'warn' : 'ok'
}

export function NetworkStatusWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  const { network: net } = network
  const upRatio = Math.min(1, network.upMbs / 50)
  const downRatio = Math.min(1, network.downMbs / 100)
  const pingRatio = net.pingMs === null ? 0 : Math.min(1, net.pingMs / 200)
  return (
    <>
      <div className={css.row}><span className={css.key}>LINK</span><SegmentBar filled={net.state === 'up' ? 1 : 0.15} tone="ok" /></div>
      <div className={css.row}><span className={css.key}>IP</span><span className={css.value}>{net.ip ?? '—'}</span></div>
      <div className={css.row}><span className={css.key}>PING</span><SegmentBar filled={pingRatio} tone={toneFor(pingRatio)} /></div>
      <div className={css.row}><span className={css.key}>UP</span><SegmentBar filled={upRatio} tone={toneFor(upRatio)} /></div>
      <div className={css.row}><span className={css.key}>DOWN</span><SegmentBar filled={downRatio} tone={toneFor(downRatio)} /></div>
    </>
  )
}