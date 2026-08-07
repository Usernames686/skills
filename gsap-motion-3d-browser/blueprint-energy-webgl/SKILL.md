---
name: blueprint-energy-webgl
description: Build original interactive desktop web scenes that transform a technical blueprint, wireframe, or construction drawing into a luminous energized state. Use when a user asks for a blueprint-to-neon, drafting-to-activation, wireframe-to-energy, scanline assembly, or SVG/Lottie-like line-draw effect using supplied images, SVG paths, or GLB assets, especially for machinery, products, vehicles, architecture, scientific instruments, or fictional technology.
---

# Blueprint Energy WebGL

Build a staged transformation, not a static cyberpunk poster. Preserve a single subject through construction, activation, and resolution while changing its material logic from measured linework to luminous energy.

## Input Contract

Inspect the supplied assets before choosing the renderer.

- Use a fixed-camera 2.5D composition when the user supplies one or two aligned front-view images.
- Use native SVG paths or Lottie only when the linework must draw path by path.
- Use GLB/Three.js geometry when the viewer must rotate, inspect depth, or see physically coherent outlines.
- Do not pretend a still image can support real object rotation or assembly. Keep the camera fixed, or ask for a model/image sequence.
- If two images are not pixel-aligned, do not crossfade their linework directly. Fade the blueprint into a brief black gap, then reveal the energized asset through a separate mask.

Treat the user's assets as the subject. Do not reuse a reference site's logo, copy, source code, exact scene graph, or proprietary geometry.

## Effect Contract

Make one primary state sequence:

```text
quiet technical field
  -> construction guides and subject linework draw in
  -> a short inspection hold
  -> the blueprint extinguishes through a spatial wave
  -> energized material emerges through a delayed wave
  -> a stable, inspectable final state remains
```

Keep the same focal object centered through every state. A pointer movement may provide restrained parallax; a replay action may restart the sequence. Do not make random particles, generic glow, or a page fade the main event.

## Choose The Architecture

### Two aligned raster images

Use one full-screen WebGL plane and a custom fragment shader.

- Reconstruct the blueprint paper and the dark background in shader space rather than blending two baked backgrounds.
- Extract blueprint ink from luminance and energized emission from brightness or hue dominance.
- Add an SVG overlay for original drafting guides: datums, circles, ticks, rails, and measured axes. Animate it with `stroke-dasharray` / `stroke-dashoffset` or Lottie Trim Paths.
- Keep the central object readable at every transition state.

### SVG or Lottie source artwork

Use the supplied paths directly. Group them by role: construction guides, primary silhouette, secondary construction, and energy accents.

- Draw guides first, then the subject silhouette, then dense interior paths.
- Use Trim Paths for physically legible drawing order.
- Fade guides before the energized state; leave only a sparse active calibration layer.

### GLB model

Render the model with Three.js. Create outlines from authored line geometry, `EdgesGeometry`, or a barycentric wireframe shader as appropriate.

- Use a stable presentation camera first.
- Give the outline, body, energy emissive regions, and bloom distinct material ownership.
- Do not use a low-detail primitive stand-in for a subject that viewers need to inspect.

## Build The Transition

For a raster-to-raster transformation, use two delayed fronts. The first turns the blueprint dark; the second reveals energy. The gap hides unavoidable differences between the two line drawings.

```glsl
float front = activation * 1.55 - 0.16 - length(centeredUv);
float blacken = smoothstep(-0.045, 0.045, front + 0.055);
float ignite  = smoothstep(-0.045, 0.045, front - 0.055);

vec3 color = mix(blueprintColor, vec3(0.0), blacken);
color += energizedColor * ignite;
```

Adapt the constants to the composition. Use a circular, hexagonal, vertical, or subject-derived front only when it explains the subject. Add a narrow activation rim and restrained bloom after silhouette, contrast, and timing are correct.

For the blueprint stage, reveal ink in an authored order instead of fading the whole image at once. Use vertical position, radial distance, grouped path order, or a controlled noise field to give the construction pass direction.

## Layer Ownership

Assign one job to each layer:

| Layer | Owner | Job |
| --- | --- | --- |
| Subject detail | Image plane or GLB | The actual object viewers inspect |
| Construction guides | SVG or Lottie | Drawing, measurement, and orientation |
| Material transition | Fragment shader | Paper-to-dark state change and activation mask |
| Emission | Shader / object material | Energy pulse, scans, and final accents |
| Bloom | Postprocess | Controlled light spread, never primary form |
| HUD | Semantic DOM | Sparse state and replay controls |

Do not render the same linework redundantly in SVG, Canvas, and WebGL merely to make it feel more complex.

## Required States

Author and inspect these visible states:

1. Opening: the object is immediately legible on a calm technical field.
2. Build: construction marks draw in a deliberate sequence.
3. Hold: the full blueprint can be inspected before transition.
4. Activation: the blackening and ignition fronts are visibly separate; no double-outline ghosting.
5. Resolution: the energized object is sharp, bright enough to read, and not consumed by bloom.
6. Replay and reduced motion: provide a stable resolved still when motion is reduced.

If the user explicitly asks to skip validation, honor that request. Otherwise inspect the opening, activation, and resolved desktop states and fix blank canvases, failed assets, clipping, text overlap, or loss of subject detail before handoff.

## Interface Rules

Use a full-bleed stage with quiet, operational chrome. Make the subject the first-viewport signal.

- Use compact labels, a timeline trace, and icon or clear-command controls only when they support the scene.
- Use a replay control when the sequence does not loop.
- Keep HUD text outside the subject silhouette.
- Avoid card stacks, marketing copy, fake dashboards, decorative bokeh, and unmotivated particle fields.
- Build desktop first when the user says mobile is out of scope. Do not spend effort on a separate mobile composition unless requested.

## Handoff

Report the chosen architecture, supplied asset roles, state sequence, interaction, key files, and any honest limitation such as fixed-camera imagery without a 3D model.
