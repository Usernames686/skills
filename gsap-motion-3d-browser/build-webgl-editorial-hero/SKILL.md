---
name: build-webgl-editorial-hero
description: >-
  Build high-craft editorial WebGL openings and coherent full webpages in two modes: faithfully adapt the visual grammar of a user-supplied URL or screenshot, or create an original subject-driven immersive hero when no reference is supplied. Use for full-screen raymarched fields, generative shader mastheads, cinematic WebGL landing pages, FRONTIER/26-like homepages, premium frontend quality, and requests such as "make the homepage feel like this reference" or "use a similar effect." When a reference is explicit, prioritize structural and material fidelity over unrelated concept invention while avoiding copied branding, text, and proprietary assets.
---

# Build WebGL Editorial Hero

Build the effect the user asked for. Do not replace a clear reference with a different artistic metaphor merely to appear original.

## Choose The Mode

### Reference Fidelity Mode

Use when the user supplies a URL, screenshot, video, or existing page and asks for the same, similar, inspired-by, or matching effect.

Preserve the reference's defining relationships: viewport composition, subject scale, visual field, type hierarchy, alignment, material, color behavior, motion pace, chrome density, and transition into the next section. Change branding, copy, exact shapes, and code.

### Original Direction Mode

Use when no specific visual reference is supplied. Develop a subject-specific art thesis and original structural concept.

## Load The Right References

- Always read [references/quality-rubric.md](references/quality-rubric.md) and [references/webpage-quality-contract.md](references/webpage-quality-contract.md).
- In Reference Fidelity Mode, inspect the supplied reference directly and read [references/first-viewport-gate.md](references/first-viewport-gate.md). If it uses a centered editorial title over a full-screen luminous raymarched field, also read [references/immersive-editorial-raymarch.md](references/immersive-editorial-raymarch.md).
- In Original Direction Mode, read [references/design-and-shader-system.md](references/design-and-shader-system.md).

Use `assets/webgl-renderer-core.js` as lifecycle plumbing. Use `assets/editorial-raymarch-field.js` only when the extracted reference fingerprint calls for a continuous luminous volumetric field. Neither asset defines the page copy or branding.

## Reference Fidelity Workflow

1. Inspect the repository and render the supplied URL or screenshot at desktop and mobile sizes.
2. Inspect source code when available to identify whether the effect is WebGL, Three.js, Canvas 2D, video, CSS, or a combination.
3. Write a compact fingerprint:

```text
Viewport geometry:
Primary visual field:
Type hierarchy and alignment:
Color and light behavior:
Motion and pointer behavior:
Chrome and next-section transition:
Technical engine:
Five invariants to preserve:
Elements that must not be copied:
```

4. Enter `HERO_ONLY`. Implement only the first viewport plus one narrow transition placeholder. Do not design downstream sections yet.
5. Run the First Viewport Release Gate in [references/first-viewport-gate.md](references/first-viewport-gate.md). Compare reference and implementation at desktop and mobile sizes.
6. Stay in `HERO_ONLY` while any required dimension scores below `4/5` or any blocking check fails. Correct the hero and repeat the gate.
7. Enter `FULL_PAGE` only after recording a passing gate. Keep the reference's deliberate composition and extend below the fold using its pacing and density.
8. Apply the Full-Page Coherence Gate in [references/webpage-quality-contract.md](references/webpage-quality-contract.md). Derive downstream typography, geometry, color, media treatment, and transitions from the opening rather than switching to a separate template.
9. Adapt the user's subject through copy, palette tuning, field parameters, and supporting content without replacing the core effect.

Do not generate three unrelated concepts in this mode. The reference already supplies the primary direction.

## First Viewport Release Rule

In Reference Fidelity Mode, the first viewport is a blocking deliverable, not one section among many.

- `HERO_ONLY`: permitted output is the hero, fixed chrome, and a minimal transition edge or ticker needed to judge the viewport.
- `FULL_PAGE`: permitted only after desktop and mobile hero screenshots pass the release gate.
- Do not create project grids, feature cards, dashboards, long narrative sections, footers, or polished downstream content while in `HERO_ONLY`.
- A technically functioning canvas does not pass the gate. Composition, material, typography, motion, readability, responsive framing, and fallback must pass visually.
- If the user asks only for a hero, stop after the passing gate; do not invent a full page.

## Original Direction Workflow

1. Inspect the repository, content, assets, framework, and browser tooling.
2. Define world, viewer role, thesis, tension, rejected template, structural rupture, scene semantics, motion job, and static poster promise.
3. Generate three incompatible concepts with different structures and engines.
4. Select the concept with the strongest content fit and memorable first-frame gesture.
5. Build a composed static state before motion.
6. Make pointer, scroll, or content state reveal, measure, transform, stage, or reframe meaning.
7. Complete the transition into the next content grammar and apply [references/webpage-quality-contract.md](references/webpage-quality-contract.md) before shipping.

## Immersive Editorial Field Contract

When the reference matches the verified FRONTIER/26-style opening:

- Fill the viewport with one continuous raymarched material field. Do not substitute diagrams, tubes, node graphs, particles, dashboards, or isolated 3D objects.
- Center a two- or three-line editorial headline over the field. Use one emphasized italic or lighter line to create rhythm.
- Let the title dominate the first frame; keep kicker, body copy, labels, and navigation small.
- Use broad, slow-moving surfaces with smooth normal lighting, soft Fresnel edges, fog, vignette, and a restrained contrast scrim.
- Keep pointer response subtle and inertial. The background should breathe, not chase the cursor.
- Stage headline lines through clipped upward reveals with a small stagger.
- Use sparse fixed chrome, a scroll cue, and a narrow ticker or content edge as the transition below the hero.
- Preserve the same centered reading order on mobile while reducing type size and label density.

## Shared Technical Contract

- Use WebGL2 with a full-screen triangle for fragment-shader fields.
- Pass resolution, time, smoothed pointer, scroll, and optional state uniforms.
- Cap DPR, render scale, and iteration budgets.
- Resize buffers only when dimensions change.
- Stop rendering offscreen and while the document is hidden.
- Handle context loss and WebGL absence with a composed fallback.
- Honor `prefers-reduced-motion` with a strong static state.
- Keep critical copy visible before JavaScript loads.
- Verify nonblank rendering from screenshot-region pixel variance, not context creation or post-composite `readPixels` alone.

## Webpage Craft Contract

- One page uses one authored visual system. Downstream sections may change pace or color, but must inherit recognizable type roles, spacing logic, geometry, and motion behavior from the opening.
- Treat typography as composition: load the intended fonts, use deliberate line breaks, preserve optical hierarchy, and inspect the longest line at every target viewport.
- Primary visuals must have material depth and intentional framing. Do not use generic gradients, random geometry, or placeholder canvases as substitutes for art direction.
- Use one motion hierarchy and easing family. Motion stages attention; it does not make every element announce itself.
- Mobile is a recomposition, not a scaled screenshot. Preserve the memorable gesture while changing crop, density, and reading order where needed.
- Finish states matter: navigation, hover/focus, loading, reduced motion, no-WebGL, long copy, and section transitions must all look designed.
- Run the Full-Page Coherence Gate in [references/webpage-quality-contract.md](references/webpage-quality-contract.md) on rendered screenshots.

## Failure Conditions

Reference Fidelity Mode fails when:

- Downstream sections are designed or polished before the First Viewport Release Gate passes.
- The agent proceeds to `FULL_PAGE` without recording desktop and mobile screenshots and gate scores.
- The first viewport no longer resembles the reference's structural or material grammar.
- A continuous volumetric field is replaced by a literal diagram, instrument, graph, tube network, line weave, or unrelated metaphor.
- Centered monumental typography becomes a split layout, poster grid, dashboard, or scattered type composition.
- The reference's slow cinematic movement becomes busy interaction or data animation.
- The palette, lighting, scale, or chrome density changes enough to create a different genre.
- The agent claims inspiration without showing a rendered side-by-side or clearly comparable screenshots.

Original Direction Mode fails when the result is a generic hero, decorative shader, left-copy/right-visual split, card stack, or interchangeable topic shell.

Both modes fail when mobile overlaps, the canvas is blank, copy is unreadable, the fallback is empty, assets fail, or the console contains shader errors.

Both modes also fail when the hero is polished but the rest of the page becomes a generic card stack, arbitrary color bands, unrelated poster layouts, filler copy, or visually disconnected sections.

## Final Gate

Capture at least `1440x900` and `390x844`.

- In Reference Fidelity Mode, pass the First Viewport Release Gate before evaluating or building the rest of the page. Reference Grammar Fidelity, Material Fidelity, Composition Fidelity, Typography Fidelity, and Motion Fidelity must each score at least 4/5.
- In Original Direction Mode, Composition, Template Resistance, Art Consequence, Content Fit, and System Coherence must each score at least 4/5.
- For any full webpage, Full-Page Coherence, Typography Craft, Visual Material, Motion Choreography, Responsive Composition, and Finish Quality must each score at least 4/5 under the webpage quality contract.

Report the selected mode, extracted fingerprint or art thesis, the recorded `HERO_ONLY -> FULL_PAGE` gate result when applicable, files changed, screenshots inspected, scores, and remaining risks. Do not claim fidelity or artistic quality from intent alone.
