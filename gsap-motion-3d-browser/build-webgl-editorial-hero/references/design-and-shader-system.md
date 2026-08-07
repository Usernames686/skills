# Design and Shader System

## Contents

1. Concept divergence
2. Experience forms
3. Source distillation
4. Scene semantics
5. Engine selection
6. Composition tests
7. Motion score
8. Rendering discipline
9. Responsive direction

## 1. Concept Divergence

When the brief is genuinely open, consider at least two concepts with materially different structures or media. Do not create concept theater when a strong reference, asset, or subject relationship already points to one direction. Use this matrix as needed:

| Concept | Experience form | Structural rupture | Scene role | Type behavior | Viewer action |
| --- | --- | --- | --- | --- | --- |
| A | choose one | axis/stage/field/object | what it proves | crop/mask/depth/scale | probe/drag/scroll/choose |
| B | choose another | materially different | different meaning | different behavior | different action |

Reject concepts differentiated only by color, shader equation, or font.

## 2. Experience Forms

| Form | Required first-viewport structure | Good scene behavior |
| --- | --- | --- |
| Living instrument | readings, controls, field, clear current state | pointer or controls measure and alter the system |
| Diagram cosmology | evolving symbols, routes, states, one recurring grammar | nodes or glyphs transform as meaning changes |
| Field immersion | sparse anchors inside a dominant material or force | field shifts light, density, or scale with reading |
| Pinned theatre | stage, aperture, layers, scene transition | scroll changes scene, light, framing, or evidence |
| Impossible object | one precise contradiction with a useful interface role | object changes identity or physical rule |
| Evidence atlas | coordinates, records, specimens, route or index | viewer navigates evidence rather than reading blocks |
| Split-axis poster | broken axis where media and type collide | mask and crop follow the axis; no clean two-column split |

For a single hero, use one form deeply. For a fuller page, change section grammar after the opening.

## 3. Source Distillation

Use as many sources as materially help. Content, user assets, domain behavior, and supplied references all count as evidence. Extract relationships rather than style costumes:

```text
[source] -> [observed relationship] -> [interface rule]
```

Examples:

- Scientific plate -> specimen dominates while labels remain precise -> crop one live object beyond the viewport and anchor annotations to it.
- Theatre lighting -> recognition occurs through a controlled reveal -> let scroll or pointer move an aperture, not merely brightness.
- Transit map -> identity comes from routes and transfer points -> make navigation and content states use the same route grammar.

Do not copy living artists' signature styles, company trade dress, exact copy, or proprietary layouts.

## 4. Scene Semantics

Map the subject to a relation before choosing geometry:

| Subject relation | Scene behavior | Avoid |
| --- | --- | --- |
| uncertainty | competing focus, probability, branching, unstable boundary | random particles |
| intervention | one action changes downstream state | literal tube graph with no agency |
| accumulation | deposits, layers, pressure, trace | decorative counters |
| memory | persistence, ghost state, erosion, recall | generic film grain |
| transformation | one material or object changes regime | morphing blobs without a before/after claim |
| comparison | synchronized differences in one frame | separate cards |
| scale | stable anchor against an overwhelming force | arbitrary zoom |
| flow | direction, resistance, channel, leakage | wavy background |

If the scene can be replaced by any abstract animation, the semantic mapping is too weak.

## 5. Engine Selection

Choose based on the scene, not habit:

- **Fragment shader/WebGL2:** volumes, interference, ray-marched materials, optical fields, fluid boundaries, full-frame transformations.
- **Three.js:** staged objects, cameras, depth choreography, imported models, particles with spatial meaning, post-processing.
- **SVG/Canvas 2D:** diagrams, topology, annotated paths, exact typographic or data geometry.
- **DOM/CSS:** masks, editorial axes, type architecture, accessible controls, static poster composition.
- **Authored imagery/2.5D:** illustrations, cutouts, collage, depth layers, local displacement, and parallax.
- **Video/image sequence:** real temporal detail, character motion, material change, product rotation, or painterly animation.

Combine engines only when each has a distinct job. A sophisticated result does not require every technology.

For vanilla fragment-shader work, copy `assets/webgl-renderer-core.js` and supply an original fragment shader. The core standardizes uniforms and lifecycle but deliberately provides no scene.

## 6. Composition Tests

Run these before motion:

1. **Squint test:** one focal event and one reading path remain obvious.
2. **Canvas blackout:** replace the scene with black. If the remaining composition looks like a normal template, restructure it.
3. **Type blackout:** hide the headline. The scene should still express the subject relation.
4. **Reference swap:** imagine changing the topic. If the same layout still works unchanged, content fit is weak.
5. **Grayscale test:** hierarchy must survive without accent color.
6. **Viewport reorder:** for every additional supported viewport, define what appears first, second, and interactive; do not preserve desktop coordinates by default.

## 7. Motion Score

Name the job of every motion:

- **Reveal:** expose evidence through aperture, crop, light, or depth.
- **Measure:** show state, distance, confidence, pressure, or progress.
- **Transform:** change one meaningful object or material regime.
- **Stage:** control attention and sequence.
- **Reframe:** change the viewer's interpretation of the same scene.

Use one shared easing family and motion hierarchy. Avoid entrance animation on every element. Keep a screenshot-safe final state and a complete reduced-motion state.

## 8. Rendering Discipline

Recommended starting budgets:

| Setting | Desktop | Mobile |
| --- | ---: | ---: |
| Fragment iterations | 56-88 | 40-64 |
| Render scale | 0.7-1.0 | 0.55-0.8 |
| DPR cap | 1.5 | 1.25 |
| Far distance | 7-12 | 7-10 |

Derive lighting from geometry or material behavior. Use Fresnel, fog, bloom, grain, and vignette only when they support depth or thesis. Do not stack them as automatic polish.

Pause offscreen rendering, handle resize/context loss, smooth pointer input, and test a no-WebGL fallback. Check variance in the captured canvas screenshot region and pointer/scroll state changes. Do not treat zeroed `readPixels` after compositing as proof of a blank scene unless the context was created with `preserveDrawingBuffer`.

## 9. Viewport Direction

- When smaller or touch viewports are in scope, recompose around touch, reading order, and crop rather than shrinking desktop.
- Keep the memorable gesture, but allow its mechanism to change.
- Use stable dimensions, aspect ratios, and breakpoint-specific type sizes.
- Keep long words and translated copy within bounds.
- Preserve the next-section transition and visible navigation.
- Test motion-off and fallback states at mobile size.
