# Performance And Validation

Treat visual validation as part of implementation. Runtime correctness is necessary but does not prove visual quality.

## Contents

1. Starting budgets and runtime rules
2. Required viewports and visual delta loop
3. Opening and full-page quality gates
4. Canvas and browser checks
5. Build checks and completion evidence

## Starting Budgets

Use these as provisional limits, then measure. Raise or lower them when the chosen architecture and target devices justify it; do not simplify the defining visual event before profiling actual bottlenecks.

| Resource | Desktop | Mobile |
| --- | ---: | ---: |
| Device pixel ratio | 1.75 max | 1.25 max |
| Initial GLB payload | 4 MB | 2 MB |
| Initial textures | 6 MB | 3 MB |
| Simultaneous particles | 30,000 | 8,000 |
| Shadow maps | 1 essential | Prefer none |
| Active full-screen video | 1 | 1 low-resolution |

Reduce geometry, texture resolution, post-processing, and particle counts before removing core composition.

## Runtime Rules

- Use one animation loop.
- Animate transform and opacity instead of layout properties.
- Use instancing for repeated geometry.
- Reuse materials and geometries.
- Avoid transparent layers that cover the whole viewport unless required.
- Avoid rebuilding buffers or creating objects inside the render loop.
- Use `gsap.quickTo()` or smoothed state for pointer-follow effects.
- Pause offscreen video and nonessential animation.
- Load chapter assets progressively.

## Required Viewports

Inspect at minimum:

- `1440x900` desktop.
- `1024x768` compact desktop or tablet landscape for full pages.
- `390x844` mobile.
- `360x800` narrow mobile for full pages.
- One wide desktop viewport if the composition uses extreme horizontal spacing.

The user may explicitly exclude a responsive class. Otherwise check the opening, opening-to-second-chapter transition, one intermediate chapter, and finale. Also capture the reduced-motion opening and no-WebGL opening. For full pages, inspect a mobile intermediate chapter and finale rather than judging only the hero.

Capture stable normalized progress or chapter anchors so each iteration compares the same authored story state.

## Visual Delta Loop

For each key state, capture the implementation and compare it with the intended frame. Review in descending impact:

1. dominant silhouette and viewport share;
2. spatial hierarchy, crop, and protected empty space;
3. camera, horizon, perspective, and depth order;
4. transition phase and motion timing;
5. material, lighting, texture, atmosphere, and color;
6. typography, labels, and fixed interface;
7. micro-detail.

Write the three largest visible differences, fix them, and recapture. Repeat at least once after the first complete implementation. Do not spend the iteration on tiny type or color differences while silhouette or camera remains wrong.

Preserve screenshots from both complete iterations under `artifacts/validation/` when the project has an artifacts directory. Review the full opening, transition, intermediate, finale, and responsive set rather than selecting only the strongest frames.

Compare screenshots against the stated art direction and scene storyboard. When practical, use overlays or side-by-side views to expose scale, crop, hierarchy, and alignment drift.

## Quality Gates

Complete `OPENING_PROOF` using the rubric in `opening-shader-system.md` before polishing the full story. The comparison target is the project's own original art direction and storyboard, never an external website.

For the full page, score every dimension from `1-5` using rendered evidence:

| Dimension | Passing evidence |
| --- | --- |
| Full-page coherence | one authored system remains recognizable from opening to finale |
| Typography craft | roles, line breaks, fit, and font loading are deliberate |
| Visual material | opening, middle, and finale all contain authored visual substance |
| Motion choreography | motion has hierarchy and changes viewpoint, state, or meaning |
| Responsive composition | crop, order, density, and interaction are intentionally recomposed |
| Finish quality | assets, controls, loading, fallbacks, focus, and console state are complete |

Require every dimension to reach `4/5`; do not average away a weak middle or finale. Inspect the hero-to-second-chapter, middle, and closing joins. Each join must carry at least two visible continuity properties such as color, rule, scale, motion direction, crop, texture, geometry, or type role.

## Canvas Checks

Do not accept context creation as proof of rendering. Capture a screenshot and verify visible pixel variation inside the canvas region. A valid result has intentional structure, not a uniformly transparent, black, or fallback-colored rectangle.

Confirm:

- Canvas client dimensions are nonzero.
- Drawing buffer dimensions track DPR limits.
- The canvas remains framed after resize.
- Scene motion or scroll state changes visible pixels.
- The fallback appears when WebGL is unavailable.
- Raw WebGL programs recover after context restoration or remain on the composed fallback.
- Layered video, images, DOM, and canvas remain synchronized at captured states.

## Browser Checks

- Inspect console errors and warnings.
- Confirm all local assets return success responses.
- Confirm fonts finish loading before final ScrollTrigger refresh.
- Test entry, sound, video, menu, and chapter interactions that exist.
- Verify there is no accidental horizontal overflow.
- Verify buttons and labels fit at mobile width.
- Verify the page remains navigable with keyboard focus.
- Verify `prefers-reduced-motion` produces a stable readable state.
- Test slow scroll, fast scroll, reverse scroll, and direct navigation to later chapters.
- Verify loading and asset failures do not expose placeholders or blank stages.

## Build Checks

Run the project's production build. Treat missing assets, shader errors, invalid imports, large unresolved remote dependencies, or an empty output bundle as failures.

Use the bundled static validator as an early check. It scans the complete source tree and accepts either Three.js or an authored raw WebGL2 renderer:

```bash
node scripts/validate-project.mjs /absolute/project/path
```

The validator does not replace browser screenshots or the production build.

Passing `validate-project.mjs` proves only the technical contract. Completion still requires browser screenshots, interaction checks, and visual inspection against the original direction.

## Completion Evidence

Record:

- tested URLs and viewports;
- captured scene states or normalized progress;
- console/network status;
- canvas pixel variation or screenshot evidence;
- reduced-motion and no-WebGL behavior;
- remaining visual deltas and why they remain.

Do not report a finished result when defining assets remain as blockout primitives, required screenshots are absent, or a high-impact composition problem remains unresolved. Report it as a prototype and name the missing production work instead.
