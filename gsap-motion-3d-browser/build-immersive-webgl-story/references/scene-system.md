# Scene System

Choose architecture from the visual job. Do not force a continuous single-object scene onto a story that needs cuts, diagrams, characters, media, or different spatial grammars.

## Layer Model

Keep responsibilities separable even when implementations overlap:

1. **Visual stage:** Three.js/WebGL, Canvas 2D, SVG, video, images, or render targets.
2. **Semantic story:** chapters, readable copy, links, and document structure.
3. **Interface:** navigation, progress, sound, entry, notes, cursor, or controls.
4. **Fallback:** stable image/DOM composition for reduced motion, asset failure, or no WebGL.

The stage may contain one scene, several scenes rendered through one renderer, post-processing passes, or layered media. Prefer one active renderer and one render loop unless there is a concrete reason not to.

## Architecture Patterns

Choose architecture from the subject, content, and intended transformation. Do not choose it only by implementation speed.

### Continuous World

Use one scene and mutable state when the camera travels through a coherent space or one subject transforms continuously.

### Scene Sequence

Use named scenes, groups, or render targets when chapters need spatial discontinuity. Transition with occlusion, portals, masks, crossfades, match cuts, or hard cuts selected from the art direction.

### Layered 2.5D

Use planes, sprites, mattes, depth maps, displacement, and DOM/SVG overlays for illustrated or photographic worlds. Preserve correct alpha, filtering, crop, and depth order.

### Hybrid Stage

Combine 3D with video, image sequences, Canvas 2D, SVG, or DOM. Decide which medium owns each visible layer and synchronize them through explicit state.

### Full-Frame Shader Field

Use raw WebGL2 when one fragment field owns the viewport and no spatial Three.js scene is required. Copy `assets/webgl-field-core.js`, author a project-specific fragment shader, and map scroll through explicit uniforms. Keep typography, navigation, and fallback composition in semantic DOM. Do not run a raw field beside a second full-screen Three.js renderer unless the visual architecture genuinely requires both.

### Graphic Stage

Use orthographic Three.js, SVG, Canvas 2D, or DOM when the concept is primarily typographic, diagrammatic, or flat. Do not add perspective 3D solely to satisfy the word WebGL.

## State Model

Use the simplest explicit state that matches the sequence.

Continuous example:

```js
const story = {
  progress: 0,
  camera: 0,
  reveal: 0,
  materialMix: 0,
};
```

Discontinuous example:

```js
const story = {
  scene: "arrival",
  localProgress: 0,
  transition: 0,
  mediaTime: 0,
};
```

GSAP writes state; the render loop applies it. Avoid hidden coupling between DOM callbacks and scene objects.

## Scroll Choreography

Choose one of these instead of defaulting to a master timeline:

- one master scrubbed timeline for continuous travel;
- top-level chapter timelines for independent scenes;
- pinned or sticky stages with local progress;
- Observer/gesture control for discrete steps;
- media-time scrubbing for video or frame sequences;
- native scroll plus CSS sticky when JavaScript pinning adds no value.

Create triggers in document order. Keep ScrollTrigger on top-level timelines/tweens. Do not combine `scrub` and `toggleActions` on the same trigger.

Use direct scroll mapping only where causality should be exact. Entrances, cuts, camera settling, and interaction feedback may use authored easing.

## Camera And Transition Blockout

Before material polish, verify:

- camera target, path, FOV, near/far planes, and horizon;
- subject silhouette and viewport percentage at key states;
- transition visibility at slow and fast scroll speeds;
- no blank frames between scene families;
- text remains readable at the transition's busiest moment;
- mobile has its own camera/crop plan.

## Asset Modes

- **Procedural:** primitives, shaders, curves, simulations, or instancing.
- **Model-based:** GLB/GLTF products, characters, rooms, or sculpted worlds.
- **Illustrated:** generated/authored images, sprites, cutouts, depth maps, or texture atlases.
- **Media:** video, image sequences, animated textures, or recorded material.
- **Hybrid:** a deliberate combination, often the strongest choice for a highly specific subject.

For illustrated, model-based, media, or hybrid work, tag planned assets by visual job: `continuity-anchor`, `opening-world`, `chapter-specific`, `transition-carrier`, `finale`, or `support`. A support primitive does not satisfy an authored role merely because it is visible or animated.

Create or secure composition-defining assets before shader polish. If an asset is still unavailable at blockout, use a silhouette with the intended footprint and record the replacement task in the asset plan. Do not let temporary boxes become the final visual language by inertia.

Inspect asset scale, pivot, texture size, alpha, color space, animation clips, and license before staging.

## Entry And Loading

Use an entry gate only for audio/video activation, pointer lock, performance preflight, or an intentional narrative threshold. Show honest progress only when first-frame assets take measurable time. Never add a fake delay.

Preload the minimum opening assets and progressively load later scenes. Asset failure must leave a composed fallback rather than a blank canvas.

## Responsive Recomposition

Use `gsap.matchMedia()` or framework equivalents when scene states differ by viewport. Change camera, crop, object placement, content order, asset resolution, scene density, and interaction mode. Touch interfaces should not depend on hover or precision pointer input.

## Lifecycle

- Resize only on dimension changes and refresh scroll measurements after layout assets settle.
- Cap DPR and quality by capability.
- Pause hidden/offscreen work and media.
- Dispose geometries, materials, textures, render targets, controls, and triggers.
- Handle `webglcontextlost`; restore when practical or show the fallback.
- Avoid allocations, buffer rebuilds, and tween creation inside the render loop.
- For raw WebGL2, rebuild programs after `webglcontextrestored` or reveal the composed fallback if restoration fails.
