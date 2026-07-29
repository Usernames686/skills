---
name: build-immersive-webgl-story
description: Build or redesign cinematic, scroll-driven interactive websites using Three.js/WebGL, GSAP, DOM, video, generated imagery, shaders, or hybrid scene systems. Use for immersive 3D narratives, Awwwards-style experiences, scrollytelling, interactive editorial sites, faithful visual-grammar adaptation from a URL/screenshot/video, or original subject-led web worlds that require camera choreography, scene transitions, responsive recomposition, and browser-verified quality.
---

# Build Immersive WebGL Story

Build the experience itself. Preserve an existing project's framework and conventions. Use the bundled Vite starter only for a new standalone project.

## Freedom Principle

Treat creative decisions as high freedom and runtime correctness as low freedom.

Hard constraints cover lifecycle, performance, accessibility, scroll synchronization, responsive behavior, fallbacks, and validation. Do not turn one successful aesthetic into a mandatory recipe.

Never default to any of these without subject or reference evidence:

- a glowing sphere, torus knot, wireframe, or particle cloud;
- neon on black, acid accents, grain, or oversized editorial type;
- one persistent hero object across every chapter;
- a single master timeline when chapters need independent staging;
- an entry gate when no user gesture is required;
- procedural geometry when a model, illustration, video, or hybrid approach would be more specific.

## Load References

- Always read [references/scene-system.md](references/scene-system.md) and [references/performance-validation.md](references/performance-validation.md).
- Read [references/art-direction.md](references/art-direction.md) for original concepts, major redesigns, or when the visual language is unresolved.
- When a URL, screenshot, screen recording, or reference site is supplied, also read [references/reference-reconstruction.md](references/reference-reconstruction.md) and inspect the reference directly before designing.

## Choose The Mode

### Reference Reconstruction

Recreate the reference's experiential grammar, not its identity or source artifacts.

Extract and rank:

1. viewport composition and primary silhouette;
2. scene/camera behavior at matched scroll states;
3. transition mechanism, pacing, masks, and depth;
4. asset mixture: 3D, illustration, video, typography, texture, or DOM;
5. material, lighting, color, and atmospheric treatment;
6. fixed interface, interaction, sound, and responsive behavior.

Write a compact fidelity brief before coding:

```text
Must-match invariants:
Free variables:
Scene sequence:
Asset and technique plan:
Unavailable/proprietary elements and replacements:
Matched screenshot states:
```

Do not call a result reference-faithful merely because the palette, grain, or headline size is similar.

### Original Direction

Define the world before choosing effects:

```text
Subject and audience:
Viewer role:
Emotional movement:
Primary visual medium:
First-frame event:
Meaningful transformation:
Rejected generic solution:
```

Consider at least two structurally different directions, then commit to one. The selected medium may be abstract, literal, illustrative, cinematic, graphic, or hybrid.

## Select Architecture From The Work

Choose the smallest architecture that can produce the required experience:

- **Object theatre:** staged GLTF/product/character with camera choreography.
- **Procedural field:** shaders, SDFs, instancing, curves, simulation, or generative geometry.
- **Illustrated 2.5D world:** generated or authored layers, displacement, masks, planes, and parallax.
- **Media stage:** video/image sequences integrated with WebGL or DOM transitions.
- **Graphic scene system:** typography, SVG, Canvas 2D, diagrams, or DOM as the primary visual material.
- **Hybrid story:** multiple techniques or scene families sharing one visual world.

Prefer continuity of art direction over continuity of implementation. A story may change scene mechanism between chapters when that change serves the narrative.

## Workflow

1. Inspect the repository, content, routes, assets, build commands, and available browser tooling.
2. In reference mode, capture the opening and several matched scroll states before implementation. In original mode, lock the world and first-frame event.
3. Choose the architecture and asset plan. Generate or source specific assets early when they determine composition.
4. Build the first viewport as a strong static frame. Match silhouette, scale, crop, depth, typography, and focal path before adding polish.
5. Block the complete scene sequence with simple materials. Prove camera movement, staging, and transition timing before refining shaders or micro-interactions.
6. Implement semantic content and controls independently from the visual stage so the page remains readable without WebGL.
7. Add motion according to narrative jobs: reveal, travel, transform, interrupt, inspect, or resolve. Avoid uniform fade-and-slide behavior.
8. Recompose mobile deliberately. Change camera, crop, asset density, content order, and interaction model rather than shrinking desktop.
9. Run the visual-delta loop in [references/performance-validation.md](references/performance-validation.md). Fix the three highest-impact mismatches, recapture, and repeat.
10. Add reduced-motion, no-WebGL, asset-failure, and loading fallbacks. Build and validate before handoff.

## Starter Use

For a new standalone project:

```bash
node scripts/create-project.mjs /absolute/output/path --title "Project Title" --subject "Subject phrase"
cd /absolute/output/path
npm install
npm run dev
```

The starter is deliberately visually neutral. It provides renderer lifecycle, smooth scrolling, ScrollTrigger wiring, responsive sizing, and fallbacks only. Replace all placeholder HTML, CSS, and scene content. Do not treat its layout or colors as art direction.

Before handoff:

```bash
node scripts/validate-project.mjs /absolute/output/path
npm run build
```

## Technical Contract

- Use Three.js for actual 3D. Combine it with DOM, SVG, Canvas 2D, video, generated imagery, or framework-native rendering when the concept requires it.
- Prefer one renderer and one active render loop, but allow multiple scenes, render passes, or render targets. Use additional renderers only when architecture requires them and lifecycle remains controlled.
- Register ScrollTrigger once. Keep ScrollTriggers on top-level tweens or timelines.
- Use `ease: "none"` for direct scrub mapping. Use lag, snapping, inertia, or easing only as an intentional part of the interaction.
- Animate transforms, opacity, camera values, masks, media time, and shader uniforms. Avoid layout thrashing.
- Keep scene state explicit. A single mutable state object is useful for continuous journeys; a small state graph is often better for discontinuous chapters.
- Cap DPR and complexity, pause hidden work, dispose resources, and handle WebGL context loss.
- Keep critical copy, navigation, and commands usable without WebGL.
- Give every remote asset a reason and a fallback. Never copy proprietary assets from a reference.

## Quality Contract

- The first viewport must communicate the subject or reference world immediately.
- Match the dominant silhouette and spatial hierarchy before surface detail.
- Let content determine scene grammar. Do not force every chapter into the same composition.
- Motion must change viewpoint, state, meaning, or reading order.
- Static screenshots must remain composed at the opening, at least one intermediate state, and the ending.
- Avoid accidental template fingerprints from previous projects or the starter.

## Completion Gate

Do not claim completion until all pass:

- desktop screenshot at `1440x900` or larger;
- mobile screenshot around `390x844`;
- reference mode: screenshots captured at matched states and the largest visible deltas addressed;
- nonblank visual stage confirmed by visible pixel variation;
- no incoherent overlap, clipped controls, unreadable copy, or horizontal overflow;
- no unexplained console, network, shader, or asset errors;
- entry, navigation, replay, audio/video, and pointer controls tested when present;
- reduced-motion and no-WebGL fallbacks usable;
- production build successful.

Report the mode, architecture, fidelity brief or original direction, scene sequence, major files, validation states, build result, and remaining limitations.
