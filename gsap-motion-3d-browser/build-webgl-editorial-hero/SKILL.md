---
name: build-webgl-editorial-hero
description: Build or redesign a high-craft editorial opening and the coherent webpage that follows it using WebGL, Three.js, authored imagery, 2.5D layers, video, image sequences, shaders, Canvas, SVG, or hybrid media. Use when a URL, screenshot, or video defines a first-viewport effect to adapt, or when an original subject needs a cinematic interactive hero. Prioritize first-frame composition, material fidelity, asset specificity, meaningful motion, transition quality, and browser-verified output rather than defaulting to a raymarch shader.
---

# Build WebGL Editorial Hero

Build the opening the subject or reference requires. WebGL is a stage capability, not a required visual style.

## Scope

Use this skill when the first viewport is the defining deliverable:

- a reference-sensitive hero or masthead;
- a cinematic editorial opening;
- a full webpage whose visual grammar must grow from that opening;
- a WebGL, 2.5D, video, image-sequence, or hybrid first-frame interaction.

Use `build-immersive-webgl-story` for original multi-chapter scroll worlds where the entire experience, not only the opening, is the primary problem.

## Choose The Mode

### Reference Fidelity Mode

Use when the user supplies a URL, screenshot, video, or existing page and asks for the same, similar, inspired-by, or matching effect.

Preserve the defining relationships: viewport composition, subject scale, focal path, material category, type hierarchy, motion pace, pointer behavior, chrome density, and transition into the next section. Change identity, branding, copy, exact shapes, proprietary assets, and source code.

### Original Direction Mode

Use when no specific visual reference is supplied. Define a subject-led world, first-frame event, dominant medium, meaningful transformation, and rejected generic solution.

## Freedom Principle

Keep lifecycle, performance, accessibility, fallbacks, asset correctness, and rendered validation strict. Keep engine, medium, layout, palette, interaction, and art direction open.

Do not default to raymarching, particles, a glowing object, a dark field, centered monumental type, or pointer distortion. Do not reject those techniques when the reference or subject actually calls for them.

## Inspect Before Building

In Reference Fidelity Mode, inspect the reference directly at the user-declared viewport and record matched states:

```text
Viewport and crop:
Dominant subject or field:
Type hierarchy and alignment:
Material and edge character:
Motion and pointer behavior:
Chrome and transition edge:
Likely media/engine:
Five relationships to preserve:
Identity and assets not to copy:
Matched screenshot states:
```

In Original Direction Mode, write:

```text
Subject and audience:
Viewer role:
Opening perception:
Dominant medium:
First-frame event:
Meaningful transformation:
Transition promise:
Rejected generic solution:
Target viewports:
```

## Select The Medium From The Visible Job

Read [references/media-selection.md](references/media-selection.md) before choosing the engine.

Possible architectures include:

- authored still plus cutouts, depth layers, masks, and parallax;
- image sequence or video when real temporal detail matters;
- GLTF or Three.js when camera, inspection, or physical material matters;
- raw WebGL or shader field when the surface itself is the subject;
- DOM, SVG, or Canvas when typography, diagram, or graphic state is primary;
- a hybrid where each visible layer has one explicit owner.

Use `assets/webgl-renderer-core.js` only as lifecycle plumbing for raw WebGL. Use `assets/editorial-raymarch-field.js` and read [references/immersive-editorial-raymarch.md](references/immersive-editorial-raymarch.md) only when the observed fingerprint specifically calls for a continuous luminous volumetric field.

## Asset Standard

Source or create the defining visual early. Prefer user-provided, licensed, generated, or original assets. Inspect dimensions, alpha, crop, color space, loading cost, and fallback.

Do not generate a vague procedural substitute for a product, person, place, artwork, or object that the viewer must inspect. A single still can support 2.5D staging, controlled deformation, parallax, masking, or material response; it cannot honestly provide a full walk cycle, facial performance, or complex physical destruction without additional frames, video, a rig, or a model.

## First Viewport Release Gate

Treat the opening as a blocking deliverable before polishing downstream sections.

1. Build only the hero, fixed chrome, and the minimum transition edge required to judge it.
2. Capture the reference and implementation at the same declared viewport and state.
3. Check silhouette, scale, crop, focal hierarchy, material, type, motion, pointer behavior, and transition.
4. Correct the three largest perceptual deltas.
5. Repeat until the opening passes [references/first-viewport-gate.md](references/first-viewport-gate.md).
6. Build the rest of the page only after the hero is stable.

If the user asks only for a hero, stop after it passes. Do not invent downstream sections.

## Original Direction Workflow

1. Inspect repository, content, assets, framework, and browser tools.
2. Consider at least two structurally different directions when the brief is open; do not create concept theater when one direction is already implied.
3. Select the strongest content-to-medium relationship.
4. Build the static poster frame before motion.
5. Add one primary interaction whose job is reveal, inspect, compare, transform, stage, or reframe.
6. Complete the transition into the next content grammar.
7. Apply [references/webpage-quality-contract.md](references/webpage-quality-contract.md) when building beyond the hero.

Read [references/design-and-shader-system.md](references/design-and-shader-system.md) only when original concept divergence or shader design is genuinely needed.

## Motion And Process Depth

A process should have named states, not one shallow continuous wobble:

```text
Entry:
Activation:
Transformation:
Resolution:
Reverse-scroll behavior:
Reduced-motion state:
```

Use scroll, pointer, time, or content state according to the causal relationship. Ink, mask, aperture, controlled explosion, image sequence, camera travel, displacement, type motion, or object transformation may all be valid. Avoid using blur as the main evidence that something is happening.

Keep the static opening, an intermediate state, and the resolved state composed as still frames. When motion depends on unavailable frames or rigging, redesign around the asset instead of faking anatomy.

## Shared Technical Contract

- Use one renderer and one controlled loop unless architecture requires otherwise.
- Pass explicit state such as resolution, time, pointer, scroll, scene, and media time.
- Cap DPR, texture size, render scale, and iteration budgets.
- Resize only when dimensions change.
- Pause hidden and offscreen work.
- Handle context loss and asset failure.
- Keep critical copy visible before JavaScript.
- Provide a composed reduced-motion and no-WebGL state.
- Verify nonblank rendering from screenshots and visible pixel variation, not context creation alone.
- Keep pointer effects smoothed and subordinate unless direct manipulation is the concept.

## Full-Page Continuity

When the task extends below the hero:

- carry recognizable type roles, edge logic, asset treatment, and motion hierarchy;
- let later sections change pace without becoming unrelated templates;
- make the second section answer the promise of the opening;
- give the closing a resolution rather than a generic oversized CTA;
- verify downstream assets and interactions with the same care as the hero.

## Failure Conditions

Revise when:

- a specific reference is replaced with an unrelated artistic metaphor;
- the engine category changes the visible genre;
- a shader is technically impressive but the first frame is generic;
- a real subject is replaced by fog, bloom, particles, gradients, or primitive geometry;
- the title, chrome, and visual field compete without hierarchy;
- the interaction is only shallow drift, blur, or cursor chasing;
- downstream sections become card stacks or unrelated poster bands;
- the canvas is blank, assets fail, copy overlaps, or the fallback is empty;
- quality is claimed without matched screenshots.

## Final Gate

Use [references/quality-rubric.md](references/quality-rubric.md). Inspect the user-declared desktop or device viewports, opening, interaction state, transition, reduced motion, fallback, console, assets, and build.

Report the mode, fingerprint or original brief, selected medium, first-viewport gate result, key files, screenshots or states inspected, build result, and remaining asset or fidelity limits.
