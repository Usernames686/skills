# Original Opening And Shader System

Use this system to make the first viewport prove the subject and the visual language before the rest of the story is polished. It applies to 3D, shader, media, illustrated, and hybrid openings.

## Contents

1. Opening release stages
2. Subject relation and engine selection
3. Shader-field contract
4. Composition tests
5. Full-page continuity
6. Release gate

## Opening Release Stages

Work in two explicit stages:

1. `OPENING_PROOF`: build the first viewport, fixed interface, semantic fallback, and only enough of the next section to judge the transition.
2. `STORY_BLOCKOUT`: begin full chapter staging only after the opening passes the release gate.

Do not polish later sections while the opening still has a generic silhouette, weak subject fit, accidental type wrapping, empty material, or an unresolved transition edge. This is a sequencing rule, not permission to ignore the full narrative plan; define the chapter sequence before `OPENING_PROOF` so the opening can promise the correct journey.

## Subject Relation And Engine Selection

Map the subject to a relationship before selecting geometry or effects.

| Subject relation | Useful scene behavior | Weak substitute |
| --- | --- | --- |
| uncertainty | branching focus, unstable boundary, competing states | random particles |
| intervention | one action changes downstream state | decorative pointer motion |
| accumulation | deposits, layers, pressure, trace | counters without consequence |
| memory | persistence, erosion, recall, ghost state | automatic film grain |
| transformation | a legible before/after material regime | continuous blob morphing |
| comparison | synchronized difference in one frame | separate cards |
| scale | a stable anchor against a larger force | arbitrary camera zoom |
| flow | direction, resistance, channel, leakage | a wavy background |

Choose the engine from the visual job:

- Use **Three.js** for objects, cameras, imported models, spatial lighting, depth choreography, and integrated post-processing.
- Use a **raw WebGL2 fragment field** for full-frame optical material, interference, volumetric boundaries, or image-wide transformation. Copy `assets/webgl-field-core.js` and author a new fragment shader.
- Use **SVG or Canvas 2D** for topology, annotation, routes, exact graphic geometry, and dense readable diagrams.
- Use **DOM and CSS** for semantic type, controls, masks, layout structure, and the no-WebGL composition.
- Combine engines only when each owns a distinct visible layer.

A shader is not automatically more cinematic than a model, image sequence, or staged DOM composition. Select it only when continuous material behavior carries the subject.

## Shader-Field Contract

The renderer core deliberately supplies no palette, shapes, noise functions, lighting model, or scene. The project must author those from its subject relation.

Use this uniform interface when practical:

```glsl
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;
uniform float uState;
```

- Map `uScroll` or `uState` to a meaningful change in regime, framing, evidence, or material behavior.
- Keep pointer response smoothed and subordinate unless direct manipulation is the core interaction.
- Freeze `uTime` at an authored still state for reduced motion.
- Derive lighting and edge behavior from the represented material before adding bloom, grain, vignette, or Fresnel.
- Budget iterations and render scale from `performance-validation.md`; do not use shader complexity as a proxy for quality.
- Keep critical copy and fallback composition outside the shader.

When a shader occupies only part of a Three.js world, use `ShaderMaterial` or `RawShaderMaterial` inside the shared renderer instead of creating a second full-screen renderer.

## Composition Tests

Run these on the opening before motion polish:

1. **Still-frame test:** the subject and focal event remain clear with time frozen.
2. **Squint test:** one dominant event and one secondary reading path remain visible.
3. **Canvas blackout:** hiding WebGL still leaves intentional typography, spacing, and fallback composition.
4. **Type blackout:** hiding the headline leaves a visual relationship specific to the subject.
5. **Topic swap:** changing only the copy should break the concept; otherwise the scene is too generic.
6. **Grayscale test:** hierarchy survives without accent color.
7. **Transition-edge test:** the bottom of the viewport visibly promises the next chapter without crowding the focal event.
8. **Responsive reorder:** define mobile crop, reading order, and interaction independently from desktop coordinates.

## Full-Page Continuity

Carry one authored system from opening to finale:

- Use no more than two or three primary chapter grammars.
- Carry a recognizable motif through crop behavior, material edge, line rhythm, camera logic, aperture, or type role.
- Make every section transition share at least two properties across the boundary: color, scale, motion direction, crop, texture, geometry, or typography.
- Let the second chapter answer the opening's promise instead of starting a generic content template.
- Give the middle and finale composition-defining visuals; the hero cannot carry the entire page.
- Resolve the visual tension in the finale rather than defaulting to an oversized call-to-action block.

## Original Opening Release Gate

Capture the opening at desktop and responsive sizes unless the user explicitly excludes a viewport. Score each dimension from `1-5` using rendered evidence:

| Dimension | Passing evidence |
| --- | --- |
| Subject specificity | scene behavior encodes the subject relation |
| Composition | dominant event, reading path, and quiet space are intentional |
| Visual material | depth, crop, lighting, or media treatment survives a still frame |
| Typography | line breaks, fit, hierarchy, and canvas relationship are authored |
| System promise | transition edge establishes the next chapter's visual logic |
| Finish | fallback, reduced motion, loading, and interaction states are composed |

Require every dimension to reach `4/5` before entering `STORY_BLOCKOUT`. Record the three highest-impact visible problems, fix them, and recapture. Do not average away a failing dimension.
