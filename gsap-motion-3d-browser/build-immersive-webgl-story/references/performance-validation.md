# Performance And Validation

Treat visual validation as part of implementation. Runtime correctness is necessary but does not prove visual quality or reference fidelity.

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
- `390x844` mobile.
- One wide desktop viewport if the composition uses extreme horizontal spacing.

Check the first frame, an intermediate chapter, and the final state.

In reference mode, use the same viewport and matched section/normalized progress as the captured reference states. A comparison at a different transition phase is not valid evidence.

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

When practical, use image overlays, pixel diffs, or side-by-side screenshots to expose scale and alignment drift. Pixel equality is not the goal for an adaptation; perceptual relationships are.

For original work, compare screenshots against the stated art direction and scene storyboard instead of a reference.

## Canvas Checks

Do not accept context creation as proof of rendering. Capture a screenshot and verify visible pixel variation inside the canvas region. A valid result has intentional structure, not a uniformly transparent, black, or fallback-colored rectangle.

Confirm:

- Canvas client dimensions are nonzero.
- Drawing buffer dimensions track DPR limits.
- The canvas remains framed after resize.
- Scene motion or scroll state changes visible pixels.
- The fallback appears when WebGL is unavailable.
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

Use the bundled static validator as an early check:

```bash
node scripts/validate-project.mjs /absolute/project/path
```

The validator does not replace browser screenshots or the production build.

## Completion Evidence

Record:

- tested URLs and viewports;
- captured scene states or normalized progress;
- console/network status;
- canvas pixel variation or screenshot evidence;
- reduced-motion and no-WebGL behavior;
- remaining visual deltas and why they remain.
