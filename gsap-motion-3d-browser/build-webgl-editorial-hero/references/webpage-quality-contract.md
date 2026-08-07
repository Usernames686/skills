# Webpage Quality Contract

Use this contract for the rendered quality of every output. It applies after the first-viewport gate and also applies to original full-page work.

## 1. One Authored System

A polished hero does not excuse a generic page below it.

- Define a small, legible set of type roles; add a display, supporting, mono, or utility face only when each has a distinct job.
- Reuse a consistent spacing rhythm, edge inset, rule treatment, and alignment logic.
- Carry one recognizable visual motif from the hero into later sections: crop behavior, material edge, line rhythm, aperture, field, or typographic gesture.
- Use a coherent set of section grammars sized to the content. Vary pace without making every section look like a different website.
- Let palette changes have a structural reason such as chapter change, content mode, or closing emphasis.

Reject disconnected color bands, arbitrary poster sections, repeated generic cards, and downstream layouts that could belong to any brand.

## 2. Composition And Hierarchy

- Every viewport has one dominant event, one secondary reading path, and quiet space.
- Large type must occupy intentional visual mass rather than merely using a large font size.
- Supporting copy, labels, controls, and navigation remain subordinate to the main event.
- Section openings use alignment and scale consistently; avoid alternating layouts just to create variety.
- The first viewport leaves a controlled hint of what follows without crowding the focal composition.
- Repeated items use stable dimensions so hover, loading, and copy changes do not shift the layout.

Run a squint test and grayscale test on the desktop hero, one middle section, and the closing section.

## 3. Typography Craft

- Load and verify the intended fonts before judging screenshots.
- Choose line breaks manually for display type; do not leave important headings to accidental wrapping.
- Keep letter spacing at `0` unless an existing brand system explicitly requires otherwise.
- Use breakpoint-specific font sizes rather than viewport-width font scaling.
- Keep body copy readable, normally around `45-70ch`, with a clear contrast step below display type.
- Ensure the longest word fits with visible breathing room at every declared viewport.
- Avoid multiple unrelated display treatments, excessive all-caps, and tiny low-contrast utility text.

Typography fails if the page would lose its identity when the WebGL canvas is hidden.

## 4. Visual Material

- The primary visual must reveal a real material, object, image, field, or spatial state; it cannot be empty decoration.
- Tune crop, scale, lighting, fog, edge treatment, and contrast from screenshots, not shader intent.
- Broad forms need clean silhouettes. Raise render scale or improve distance-field smoothing when edges look stair-stepped.
- Use grain, vignette, bloom, Fresnel, and blur only when each has a visible job.
- Do not substitute CSS gradients, random particles, or stock abstract shapes for a reference's spatial material.
- Downstream visuals must receive equal framing and color care; placeholder canvases fail the page even if the hero is strong.

## 5. Motion Choreography

- Define one motion hierarchy: ambient field, primary reveal, section transition, then micro-interaction.
- Use one easing family and a small duration scale.
- Keep ambient motion slow enough that a still frame remains composed.
- Pointer response is interpolated and subordinate; it must not feel game-like unless the brief asks for it.
- Scroll motion changes framing, state, or reading order instead of merely translating everything.
- Pause offscreen work and avoid animating layout properties in continuous loops.
- Reduced motion keeps hierarchy and meaning without relying on an accidental frozen frame.

Reject pages where every heading fades upward, every card floats, or unrelated animations compete simultaneously.

## 6. Section Continuity

Inspect three joins: hero to second section, middle transition, and closing transition.

- A transition must share at least two properties across the boundary: color, rule, scale, motion direction, crop, texture, or type role.
- The second section answers the promise of the hero rather than beginning a new landing-page template.
- Horizontal chapters, galleries, or lists must have a clear entry and exit state.
- Closing sections should resolve the page's visual tension rather than defaulting to an oversized call-to-action block.

## 7. Viewport Composition

- Inspect `1440x900` by default and every additional viewport declared by the user or project.
- When mobile is in scope, reframe the WebGL camera or UV scale rather than only reducing render resolution.
- Preserve the same visual genre and focal order across supported breakpoints.
- Remove or reorganize secondary chrome before shrinking critical text.
- Verify every supported section for overlap, accidental crop, horizontal overflow, and fixed-header collisions.
- On touch surfaces, keep targets usable and never hide required content behind hover-only interaction.

## 8. Finish Quality

Verify in a real browser:

- intended fonts report loaded;
- local and remote assets return successfully;
- no shader, module, page, or console errors;
- no layout shift after fonts and media settle;
- focus states are visible and consistent;
- links, navigation, scroll cues, and controls work;
- no-WebGL fallback preserves composition and contrast;
- reduced-motion state is complete;
- canvas and important image regions have nonblank pixel variance;
- pointer or scroll interactions change pixels when expected;
- the local server is running when the page requires one.

## 9. Full-Page Coherence Gate

Capture and inspect:

- desktop hero;
- desktop hero-to-second-section transition;
- desktop middle section;
- desktop closing section;
- hero, middle, and closing states at every additional declared viewport;
- reduced-motion hero;
- no-WebGL hero.

Score every dimension from rendered evidence:

| Dimension | Passing standard |
| --- | --- |
| Full-Page Coherence | One authored system remains recognizable from opening to close |
| Typography Craft | Type hierarchy, line breaks, fit, and font loading are deliberate |
| Visual Material | Primary and downstream visuals have convincing depth and framing |
| Motion Choreography | Motion has hierarchy, restraint, and meaningful transitions |
| Viewport Composition | Every supported viewport preserves the concept through intentional recomposition |
| Finish Quality | States, interactions, assets, fallbacks, and browser behavior are complete |

Every dimension must score at least `4/5`. Do not average away a weak section. If the middle or closing section looks generic, continue refining the page even when the hero passes.
