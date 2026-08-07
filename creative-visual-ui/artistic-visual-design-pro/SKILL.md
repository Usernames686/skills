---
name: artistic-visual-design-pro
description: "Implement or substantially redesign a bounded high-craft visual surface: a website screen, product surface, portfolio section, launch page, poster, deck, or interface flow. Use when the user expects code or an artifact change plus art-led composition, real asset treatment, meaningful interaction, and browser-verified quality. Prefer artistic-experience-director for complete multi-section sites and build-immersive-webgl-story for original scroll-driven WebGL worlds."
---

# Artistic Visual Design Pro

Implement a visual system that changes perception and remains usable. This skill is for a bounded surface or a focused redesign, not a fixed “Awwwards” recipe.

## Scope And Routing

Use this skill when the output is a coded artifact or a concrete visual redesign with a bounded surface:

- one screen or hero;
- a product surface, dashboard view, or workflow step;
- a portfolio or brand section;
- a poster/deck page;
- a focused interaction or visual treatment.

Use `artistic-experience-director` when the task spans a complete website, several page grammars, a portfolio system, or a major design system. Use `build-immersive-webgl-story` for original multi-scene scroll narratives. Use `build-webgl-editorial-hero` when the primary deliverable is a reference-sensitive WebGL opening.

## Freedom Principle

Set low freedom only for runtime integrity, readability, accessibility, asset correctness, and verification. Leave high freedom for layout, color, type, medium, source material, and interaction.

Do not require famous-art references, one structural rupture, one color family, a dark theme, WebGL, GSAP, cards, or any specific effect. The content, audience, reference, and available assets decide those choices.

## Before Editing

Write a compact implementation brief:

```text
Subject and audience:
Viewer task:
Current artifact and largest mismatch:
Desired first-glance event:
Register: product / brand / editorial / deck / other
Dominant medium:
Layout or content-shape change:
Interaction job:
Asset plan and fallback:
Target viewports:
Acceptance evidence:
```

For a supplied URL or screenshot, inspect it at the actual target viewport and extract relationships rather than copying identity, copy, logo, or proprietary assets.

## Register Selection

Choose the visual grammar that matches the task:

- **Product:** density, state semantics, focus, repeated actions, trustworthy hierarchy.
- **Brand:** identity, material, campaign rhythm, memorable gesture, clear action.
- **Editorial:** pacing, image crop, annotation, reading order, section rhythm.
- **Deck:** projection legibility, slide rhythm, evidence placement, keyboard navigation.
- **Experimental:** a specific subject rule must explain the unusual interaction.

A product UI should not become a poster, and a brand surface should not inherit dashboard card soup merely because both are “premium.”

## Asset And Medium Policy

Prefer the most specific available material:

1. user-provided or licensed assets;
2. generated bitmap artwork, textures, cutouts, or variants;
3. authored SVG, Canvas, DOM, WebGL, video, image sequences, or 3D models;
4. procedural visuals only when their behavior expresses the subject.

Inspect dimensions, alpha, crop, color space, loading state, and failure behavior before staging. Do not use blur, bloom, particles, gradient blobs, or primitive characters as replacements for a missing real subject when the viewer needs to inspect it.

If a character or object has only one still image, use it as a cutout, staged plate, controlled parallax layer, or restrained material animation. Do not imply a convincing walk, facial animation, or physical simulation without sequence frames, video, a model, or a rig. State that limitation and design around it.

## Composition Contract

Build the static frame before motion:

- identify the focal subject and its viewport share;
- protect one deliberate empty region;
- define foreground, middle distance, and background when depth matters;
- place type in relation to the subject, not in a default centered block;
- keep fixed navigation subordinate and readable;
- make every repeated element a record, specimen, control, route, or meaningful grouping rather than a generic card.

Change at least one structural relationship when the current artifact is generic: crop, stage, axis, route, record format, reading order, image treatment, or control grammar. Do not add a rupture for its own sake.

## Interaction Score

Assign every motion or interaction a job:

- reveal;
- inspect;
- compare;
- navigate;
- measure;
- collect;
- transform;
- resolve.

Select from the medium that can perform the job: mask, ink, drag, image sequence, staged cut, portal, 2.5D parallax, 3D camera, typography, or quiet state transition. Use one primary motion hierarchy; do not animate every layer with equal intensity. Scroll-linked motion should be reversible unless the content requires a discrete commit.

For GSAP or ScrollTrigger work, use top-level timelines, direct scrub mapping for causality, transforms and opacity for performance, and reduced-motion branches.

## Implementation Workflow

1. Inspect the repository, existing visual conventions, assets, runtime, and browser tooling.
2. Capture a baseline screenshot if the artifact already exists.
3. Choose the register, medium, content shape, and acceptance viewports.
4. Build or repair the static composition and semantic DOM first.
5. Add the smallest meaningful interaction that changes reading or state.
6. Add supporting motion, asset loading, focus states, error states, and fallback behavior.
7. Test real assets and missing-asset behavior; do not leave placeholders in the main visual.
8. Capture opening, intermediate, and ending states at the declared viewports.
9. Correct the three largest perceptual mismatches before micro-polish.
10. Run the project build and relevant browser checks.

Honor the user's viewport scope. If the user explicitly asks for desktop only, prioritize desktop while still preventing catastrophic overflow or unusable controls; do not invent a mobile redesign that changes the concept.

## Anti-Template Review

Reject and redesign when:

- the result can be summarized as hero, cards, sections, and a generic CTA;
- the main change is palette, font, radius, shadow, gradient, grain, or background decoration;
- real content is hidden behind atmospheric imagery;
- a repeated card or bento grid has no distinct role;
- animation is only fade-up, hover wobble, sparkle, or unrelated parallax;
- controls do not look or behave like controls;
- the first viewport has no authored focal path;
- the chosen effect is disconnected from the subject or available assets;
- text, controls, or dynamic labels overlap, clip, or shift layout.

## Quality Gate

Score 1-5 only after rendered inspection:

| Dimension | Pass condition |
| --- | --- |
| Content fit | Structure and medium follow the subject and audience. |
| Composition | Static opening, middle, and ending are intentional. |
| Material | Assets are specific, crisp, correctly cropped, and loaded. |
| Interaction meaning | Motion changes reading, state, inspection, or memory. |
| System coherence | Type, spacing, controls, states, and color share rules. |
| Usability | Reading, focus, navigation, and actions remain clear. |
| Performance | No unnecessary allocations, blank canvas, or avoidable heavy layers. |

Do not average away a weak core dimension. Report files changed, screenshots and states checked, build result, quality scores, and remaining limitations.
