---
name: artistic-experience-director
description: Direct and implement complete high-craft websites, portfolios, landing pages, interactive artifacts, multi-scene narratives, and product-grade visual systems. Use when a task needs art direction plus architecture, authored assets, multiple section grammars, meaningful motion, responsive recomposition, and browser-verified quality. Prefer artistic-visual-design-pro for a bounded surface and build-immersive-webgl-story for an original WebGL story when that specialized skill is available.
---

# Artistic Experience Director

Treat the website as an authored experience and a usable system. Make the structure, assets, motion, and controls belong to the subject.

## Scope And Routing

Use this skill for:

- complete websites, portfolios, launches, campaigns, and studios;
- multi-section product or brand experiences;
- interactive narratives with several scene families;
- major redesigns that change layout, content grammar, interaction, and visual system together;
- a DESIGN.md-style system that must govern a substantial frontend.

Route one screen or bounded surface to `artistic-visual-design-pro`. Route original multi-scene WebGL stories to `build-immersive-webgl-story` when that skill is available. Route a reference-sensitive WebGL opening to `build-webgl-editorial-hero`.

## Freedom Principle

Keep runtime correctness, accessibility, asset integrity, and verification strict. Keep creative direction open.

Do not force the site into a dark theme, a huge serif headline, a card grid, a raymarch field, a specific artist, a fixed number of scene types, or a list of fashionable Awwwards patterns. Choose form, medium, palette, interaction, and pacing from the content, audience, reference, and assets.

## Director Brief

Before substantial implementation, define:

```text
Subject and audience:
Viewer role:
Emotional and informational movement:
First-viewport event:
Experience form:
Rejected template:
Productive tension:
Scene sequence:
Asset and technique plan:
Interaction jobs:
Target viewports:
Static screenshot promise:
Acceptance evidence:
```

Use one primary experience form when it helps: exhibition, instrument, field study, manifesto, atlas, theatre, machine, ritual, archive, or an impossible object. A form is useful only when it changes page structure. A site can change form between sections when the content demands it.

## Reference And Research

For a supplied URL, screenshot, recording, or brand reference:

1. Observe the opening, intermediate states, transition, pointer behavior, and ending at the target viewport.
2. Separate copied identity from reusable relationships: density, crop, focal path, material response, pacing, navigation, and content order.
3. Write a short fidelity brief with must-match relationships, free variables, unavailable assets, and matched screenshot states.
4. Replace proprietary identity and assets with authored or licensed equivalents.

For original work, use subject research, user assets, domain conventions, and optional artwork studies. Read [references/research-notes.md](references/research-notes.md) only when research evidence is needed. Read [references/director-playbook.md](references/director-playbook.md) for a vague or high-intensity brief, [references/design-system-distillation.md](references/design-system-distillation.md) for system work, and [references/quality-gates.md](references/quality-gates.md) when the result feels generic or before a high-stakes handoff.

## Architecture Selection

Choose the smallest system that can produce the experience:

- **Graphic stage:** DOM, CSS, SVG, or Canvas for type, diagrams, indexes, and flat states.
- **Illustrated 2.5D:** authored images, cutouts, depth layers, masks, displacement, and parallax.
- **Media stage:** video or image sequence when time and real movement matter.
- **Object theatre:** GLTF or 3D when inspection, camera, or material is central.
- **Procedural field:** shaders, instancing, simulation, or curves when the field itself is the subject.
- **Hybrid story:** scene-specific media sharing one visual world.

Do not use procedural geometry to stand in for a real character, product, place, or artwork when a specific asset is needed. Change scene grammar when the content changes; continuity can come from type, material, camera, an index, a character, or a recurring motif.

## Design System Contract

For product-grade work, define a compact operational contract:

```text
Design DNA:
Brand or content tension:
Visual primitives:
Semantic color and surface tokens:
Type roles and scale:
Layout grammar:
Component grammar:
Interaction and motion grammar:
Light/dark behavior:
Responsive behavior:
Asset policy:
Forbidden defaults:
Preview states:
```

Every line must become a token, component rule, layout decision, asset treatment, motion choice, or testable state. Avoid vague adjectives unless translated into observable rules. For experimental or editorial work, keep the contract small; do not build a product-system ceremony where it adds no value.

## Scene And Content Grammar

A full site must have a deliberate reading sequence. Use enough distinct grammars to serve the content, not a quota:

- opening poster, field, or object;
- archive, evidence wall, map, instrument, or comparison;
- process, story, or product interaction;
- closing decision, contact ritual, or quiet resolution.

Repeated content must have a semantic role: record, specimen, route stop, control, evidence plate, metric, or scene. Generic card soup fails. Navigation, labels, coordinates, section numbers, or cursor behavior may become part of the world when that improves orientation.

## Asset Policy

Prefer user-provided, licensed, generated, or original assets. Inspect dimensions, alpha, crop, color space, loading cost, and fallback before staging.

If a subject needs real movement, prefer a video, image sequence, rigged model, or authored state set. A single still may support cutout, parallax, camera staging, or material motion, but it cannot honestly provide a convincing walk or facial performance. Design within that limit and disclose it.

## Motion Score

Name the job of each major motion:

- **Reveal:** make a subject legible through crop, light, mask, or staging.
- **Measure:** expose state, progress, coordinates, or evidence.
- **Collect:** gather fragments into a record, route, or conclusion.
- **Transform:** change a subject or component's meaning.
- **Interrupt:** create one intentional change in pace.
- **Resolve:** settle complexity into an actionable state.

Use direct scroll mapping where causality should be exact; use easing for arrival, camera settling, and feedback. Use GSAP, ScrollTrigger, Canvas, WebGL, video time, or native CSS according to the job. Avoid one master timeline when independent chapters need separate state. Respect reduced motion and keep semantic content usable before the visual stage is ready.

## Build In Fidelity Order

1. Inspect repository, routes, framework, existing conventions, assets, and browser tools.
2. Capture a baseline and agree on target viewports and key states.
3. Write the brief, scene sequence, asset plan, and system contract when applicable.
4. Build the first viewport as a strong static frame.
5. Block the complete sequence with simple, specific materials and real copy.
6. Verify camera, crop, focal path, transition timing, and section grammar.
7. Add authored assets, interaction, motion, loading, focus, error, and fallback states.
8. Capture opening, intermediate, transition, and ending screenshots.
9. Fix the three largest perceptual deltas, then polish typography and micro-detail.
10. Run build, browser, performance, reduced-motion, and no-visual-stage checks.

Honor the user's viewport scope. When the user asks for desktop-only work, prioritize desktop and prevent catastrophic overflow; do not silently invent a separate mobile concept. When mobile is in scope, recompose it deliberately rather than shrinking desktop.

## Failure Conditions

Stop and redesign when:

- the site remains hero, cards, sections, and generic CTA;
- the main change is palette, type, radius, shadow, grain, or background decoration;
- sections use the same grammar despite different content;
- the main visual is atmospheric but the user needs to inspect a real subject;
- motion is only fade-up, hover wobble, sparkle, or unrelated parallax;
- an effect is disconnected from the subject or asset;
- a transition leaves a blank frame or hides semantic content;
- text, controls, or states overlap, clip, or shift layout;
- no screenshot proves the actual experience.

## Quality Gate

Score 1-5 after rendered inspection:

| Dimension | Pass condition |
| --- | --- |
| Composition | Opening, middle, and ending have a clear focal path. |
| Content fit | Content changes the structure and visual medium. |
| Material | Assets are specific, crisp, correctly framed, and resilient. |
| Motion meaning | Motion changes reading, state, pacing, or memory. |
| System coherence | Tokens, type, components, and scene grammar agree. |
| Usability | Orientation, reading, focus, and actions remain clear. |
| Performance | Work is proportional to the defining event and lifecycle is sound. |
| Verification | Screenshots, console/network, build, and fallback evidence exist. |

Do not average away a failed core dimension. Report implementation evidence, target states, scores, build result, and remaining limitations.
