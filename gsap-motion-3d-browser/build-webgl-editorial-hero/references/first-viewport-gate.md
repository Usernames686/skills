# First Viewport Release Gate

Use this gate in Reference Fidelity Mode before building or polishing anything below the first viewport.

## State Machine

```text
REFERENCE_INSPECTED
        |
        v
    HERO_ONLY <---- failed check or score below 4
        |
        | all blocking checks pass
        v
    FULL_PAGE
```

`HERO_ONLY` may contain:

- the first viewport;
- fixed or absolute header chrome visible in that viewport;
- one narrow ticker, rule, or content edge needed to judge the transition;
- temporary plain-color space after the transition for scroll testing.

It may not contain polished project sections, card systems, feature grids, dashboards, long-form narratives, footers, or contact sections. Delete or hide pre-existing downstream polish if it distracts from judging the hero; do not destroy unrelated user work.

## Required Evidence

Capture both the reference and implementation at the same user-declared viewports. Use `1440x900` as the default desktop proof. Add `390x844` only when mobile is in scope or the reference includes a mobile composition.

Also inspect:

- one frame before and after pointer movement;
- one reduced-motion frame;
- one forced no-WebGL fallback frame;
- the bottom `10-15%` of the hero showing its transition edge.

Keep paired first-viewport screenshots directly comparable. Use the same viewport dimensions and avoid comparing screenshots at different scroll positions.

## Blocking Checks

Every answer must be yes:

1. Does the primary field occupy the same visual category, scale, and framing as the reference?
2. Does the headline preserve the reference's alignment, number of levels, dominance, and emphasis rhythm?
3. Are chrome density, supporting copy, and labels subordinate in the same way?
4. Does the implementation preserve the reference's light behavior, contrast distribution, and material softness?
5. Is motion in the same intensity range rather than merely present?
6. At every declared viewport, does the composition preserve the intended visual genre and reading order?
7. Does the longest word fit with deliberate breathing room?
8. Is the canvas nonblank with no incoherent overlap or horizontal overflow?
9. Is reduced motion composed rather than frozen at an accidental frame?
10. Does no-WebGL fallback preserve hierarchy, contrast, and atmosphere?
11. Are shader, asset, font, and console errors absent?
12. Is the next-section hint visible without competing with the hero?

## Release Scores

Score from rendered evidence, not implementation intent:

| Dimension | Passing evidence |
| --- | --- |
| Reference Grammar Fidelity | Same first-glance relationships and visual genre |
| Material Fidelity | Same class of full-bleed spatial material and surface scale |
| Composition Fidelity | Matching focal placement, hierarchy, and viewport proportions |
| Typography Fidelity | Matching editorial dominance, line rhythm, and emphasis role |
| Motion Fidelity | Matching ambient pace, reveal cadence, and pointer restraint |

Every score must be at least `4/5`. Do not average away a weak dimension.

## Gate Record

Record this before entering `FULL_PAGE`:

```text
FIRST VIEWPORT RELEASE GATE
Reference inspected: yes/no
Matched screenshots: viewport | reference path | implementation path
Reference Grammar Fidelity: /5
Material Fidelity: /5
Composition Fidelity: /5
Typography Fidelity: /5
Motion Fidelity: /5
Blocking checks: pass/fail
Decision: remain HERO_ONLY | enter FULL_PAGE
Corrections still required:
```

If any evidence is unavailable, remain in `HERO_ONLY` and state what could not be verified. Do not silently continue to downstream design.
