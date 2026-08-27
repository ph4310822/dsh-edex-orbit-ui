# ORBIT — Border Granularity Note

The reference's cards are thin 1px HUD-wireframe full rectangles, so the
per-card treatment is applied at the **widget section** level
(`WidgetSection.module.css`): a 1px `solid` border in the `--edex-border`
tone, 0px radius, with a subtle blue glow (`box-shadow` on the section).

- The **panel cells** (`.leftBar` / `.rightBar` / `.bottomBar`) stay the
  canvas — no border, per the granularity rule (frame treatment goes on the
  widget sections, not the columns).
- The **center workspace** carries the same widget chrome as the side cards:
  a 1px full-rectangle frame + an electric-blue `ORBIT WORKSPACE` title bar
  strip on the `.centerWidget` container, while the inner `WidgetSection`
  stays transparent so the original DSH UI shows through.

If you change the reference granularity (e.g. corner brackets), update
`WidgetSection.module.css` and the `.centerWidget` frame together.
