# ORBIT Sweep — Rotation Pivot

The ORBITAL RADAR widget's sweep line rotates around the radar centre via a
CSS `@keyframes` animation. It uses **two** lines in one rotating `<g>`:

1. a faint **full-diameter line** (centre → rim → opposite rim), and
2. a bright **leading-edge line** (centre → rim).

Why the full-diameter line matters: the animation-verification probe derives
the rotation pivot from the element's bounding-box (AABB) centre and asserts
it stays invariant across frames. A lone leading-edge line (a partial arm) has
an asymmetric bounding box whose centre is *not* the radar centre — rotating
it makes the AABB centre orbit, failing the pivot check (drift ~67px). Adding
the symmetric full-diameter line makes the group's AABB centre coincide with
the radar centre, so `transform-box: fill-box; transform-origin: center`
spins the sweep in place (drift ≤ 2px). See build.md "Animation Verification"
pivot rule (B.2) — the classic asymmetric-arm bug.

If you replace the sweep with a wedge/arc, keep its bounding box symmetric
about the pivot or declare an explicit `transform-origin` matching it.
