---
name: artistic-experience-director
description: >
  Use for highest-intensity frontend art direction: full websites, portfolios, landing pages,
  interactive artifacts, major redesigns, Awwwards-level experiences, GSAP-rich motion systems,
  strong brand visual-language extraction, or DESIGN.md-style design systems that must feel
  authored, non-template, structurally original, and product-grade. For lightweight single-screen
  design, ordinary UI polish, or local component styling, prefer artistic-visual-design-pro instead.
---

# Artistic Experience Director

## Core Standard

Treat the website as an authored experience, not a styled document. The work must change how a viewer reads, moves, remembers, and judges the artifact.

The standard is not "pretty." The standard is: could this stand as a small exhibition, instrument, field study, manifesto, atlas, theatre, machine, ritual, archive, or impossible object?

## Load These References Only When Needed

- Read `references/director-playbook.md` for full website builds, major redesigns, Awwwards-level work, GSAP-rich experiences, or when the brief is still visually vague.
- Read `references/design-system-distillation.md` when the task asks for a design system, brand-inspired frontend, DESIGN.md, design-language extraction, product-grade component grammar, or a major frontend redesign that needs stronger UI rules before coding.
- Read `references/quality-gates.md` when the user says the result feels generic, AI-made, not artistic, "just colors/cards/fonts," or before claiming a high-stakes redesign is complete.
- Read `references/research-notes.md` when the user asks what was studied, when citing research, or when adding new reference material.

## What Artistic Means

An artistic web experience is not a page that looks like art. It is an authored perception system:

1. **Thesis:** it states a point of view through structure, not only text.
2. **Form:** it converts content into an experience type such as archive, theatre, instrument, ritual, or field study.
3. **Tension:** it preserves one productive conflict: huge/small, light/dark, grid/rhythm, ornament/void, ordinary/impossible, control/gesture.
4. **Material consequence:** type, image, motion, layout, controls, and empty space are visibly changed by the thesis.
5. **Memory:** the first screen and at least one later section contain a gesture a viewer can remember.
6. **Usefulness:** navigation, reading, CTAs, and responsive behavior remain clear.

If the answer to "what is the artwork here?" is only "the colors, fonts, or background," the work is not artistic yet.

## Product-Grade Design System Requirement

Art direction is not enough. Serious frontend work must also behave like a coherent product design system. Before building a full site, brand page, portfolio, high-stakes interface, or major redesign, define a compact **Design System Contract**:

```text
Design DNA:
Brand tension:
Visual primitives:
Token system:
Type system:
Layout grammar:
Component grammar:
Interaction grammar:
Light/dark behavior:
Responsive behavior:
Asset policy:
Forbidden defaults:
Preview proof:
```

The contract must be operational. Each line should become CSS variables, component rules, layout decisions, motion choices, image treatment, or testable preview states. Reject vague style words such as premium, clean, modern, sleek, playful, futuristic, or Apple-like unless they are translated into measurable rules.

When using another website or brand as inspiration, distill it into relationships and constraints. Do not clone brand assets, marks, exact copy, proprietary layouts, or a living company's trade dress. Extract reusable grammar: density, rhythm, contrast, component anatomy, spatial hierarchy, motion purpose, content pacing, and interaction affordances.

## Awwwards-Grade Anatomy

Awwwards-style work must satisfy four forces at once:

| Force | Required Evidence |
| --- | --- |
| Design | Screenshots have authored composition, focal path, spacing rhythm, and visual identity beyond a template. |
| Usability | The viewer always knows where they are, what matters, and how to act. |
| Creativity | One structural idea could not be produced by a default landing-page generator. |
| Content | The content changes the structure; the site does not use one repeated shell for every idea. |

Observed contemporary signals: kinetic identity, interaction design, animation, scrolling dramaturgy, horizontal layout, canvas/WebGL fields, GSAP timelines, type as spatial material, and portfolios that behave like the creator's own practice.

## Absolute Failure Conditions

Reject and redesign if any are true:

- The result is still describable as "hero + cards + sections."
- The main change is color, font, border radius, shadows, gradients, noise, or background decoration.
- Most content lives in one generic card component.
- The hero is a standard left-text/right-visual split without overlap, crop, stage depth, axis, ritual, or contradiction.
- Art references are only mentioned in prose and do not control layout, motion, interaction, or pacing.
- Motion does not change reading, state, hierarchy, or memory.
- The screenshot could plausibly come from a basic AI portfolio or SaaS template.
- The page has no risk, no tension, no authored gesture, and no visual thesis.

## Required Art Direction Contract

Before substantial building or editing, internally lock this compact contract. State it to the user only when the task is a major redesign, the user asks for a plan/rationale, or the final response needs proof of decisions made:

```text
Art thesis:
Experience form:
Viewer role:
Rejected template:
Structural rupture:
Design DNA:
Component grammar:
Source studies:
- [source] -> [observed relationship] -> [interface rule]
- [source] -> [observed relationship] -> [interface rule]
- [source] -> [observed relationship] -> [interface rule]
Awwwards patterns:
Motion score:
Static screenshot promise:
Preview proof:
```

Do not proceed past planning until the work has a structure-changing intervention, design DNA, and at least one concrete component or layout grammar that can be verified in the built UI. Keep the contract concise for small follow-up edits.

## Decision Tree

1. **Name the world:** Is the content a person, product, archive, tool, studio, research body, campaign, or object?
2. **Assign the viewer role:** visitor, operator, reader, collector, witness, buyer, collaborator, or participant.
3. **Choose one experience form:** see the table below.
4. **Reject the obvious template:** name the specific pattern being broken.
5. **Choose one structural rupture:** axis, stage, atlas, chamber, instrument, impossible object, ritual, field, or archive wall.
6. **Study three sources:** convert each source into an interface rule.
7. **Distill product grammar:** define tokens, type, component states, layout density, and responsive behavior before writing broad CSS.
8. **Define motion as score:** motion must reveal, measure, collect, transform, stage, or reframe.
9. **Build static first:** the screenshot must already work before animation.
10. **Preview like a design system:** inspect desktop, mobile, light/dark when supported, and representative component states.

## Experience Forms

Pick one primary form. It must change page structure.

| Form | Use When | Required Structure |
| --- | --- | --- |
| Exhibition | portfolio, artist, studio, luxury, cultural work | staged rooms, viewing distance, labels, light pools, object hierarchy |
| Instrument | AI/product/tool/technical work | gauges, measurements, live fields, state transitions, operator controls |
| Field Study | experimental personal site, research, process | annotations, specimen plates, coordinates, observation logs, evolving field |
| Manifesto | strong point of view, launch, campaign | oversized declarations, editorial axis, friction, compression, decisive CTAs |
| Atlas | many works, systems, skills | maps, coordinates, routes, indexes, layered categorization |
| Theatre | product narrative, reveal, transformation | scenes, curtains/masks, staged entrances, light and timing |
| Machine | systems, automation, data, AI | modular parts, feedback loops, active diagrams, clear causality |
| Ritual | premium, poetic, personal, invitation | repeated ceremonies, pauses, gestures, symbolic transitions |
| Archive | personal work, portfolio, case studies | records, slips, timestamps, tags, evidence walls, preserved fragments |
| Impossible Object | surreal, experimental, memorable brand | scale displacement, object contradiction, one impossible interaction |

## Mandatory Structure Mutation

For full-page builds and redesigns:

- Use at least **three different section grammars**. Example: poster opening, pinned theatre, archive wall, contact ritual.
- Replace at least one DOM/layout pattern, not only CSS.
- Present repeated content in at least two forms: records, plates, map points, scenes, specimens, instruments, or strips.
- Make navigation, cursor, labels, indexes, or section numbers part of the world.
- Give the contact/CTA area its own ritual or decision moment.
- Keep cards only when they behave as specimens, records, objects, or controls. Generic card soup fails.
- Define a component grammar for buttons, cards/records, nav, inputs, media frames, badges, and CTAs before polishing variants.
- Define a layout grammar for spacing, density, grid behavior, edge alignment, breakpoints, and intentional overflow.

## Source Study Protocol

Use artworks, websites, products, and brand systems as structural research, not style costumes.

For each source, write:

```text
[source] -> [relationship] -> [interface rule]
```

Strong:

```text
Hokusai, The Great Wave -> huge cropped force vs tiny stable anchor -> one hero object exits the viewport while the identity mark stays small and fixed
Mondrian, Broadway Boogie Woogie -> grid becomes rhythm -> navigation intersections pulse as route/state markers
Duchamp readymades -> ordinary object becomes art by changed context -> one common UI component is reframed without losing function
```

Weak:

```text
Use Hokusai colors.
Make it feel like Mondrian.
Add surreal shapes.
```

Safety: do not imitate a living artist's signature style. Extract relationships, constraints, and perceptual devices. Synthesize multiple sources into a new system.

For website/brand sources, use this format:

```text
[site/brand] -> [visible system relationship] -> [interface rule]
```

Strong:

```text
Linear -> dense calm surfaces + crisp status semantics -> use low-chroma fields, sharp hierarchy, tiny state markers, and compact issue-like records
Nike -> oversized kinetic product drama + direct action -> crop real product imagery aggressively and make CTAs feel like movement commands
Stripe -> technical trust + color-coded abstraction -> pair clean docs-like components with restrained gradients only where they explain systems
```

Weak:

```text
Make it like Linear.
Use Nike energy.
Add a Stripe gradient.
```

## Awwwards-Level Structural Patterns

Use at least two for serious web work.

| Pattern | Requirement |
| --- | --- |
| Pinned Scene | Pin a section while text, media, masks, or state change with scroll. |
| Horizontal Rail | Works move laterally through vertical scroll or visible drag/overflow. |
| Kinetic Typography | Type is split, staggered, scrubbed, masked, cropped, or spatially transformed. |
| Cursor As Instrument | Cursor changes measurement, focus, field, or object state. |
| Canvas/WebGL Field | A live field responds to pointer/scroll/content state, not decorative noise. |
| Masked Reveal | Content appears through clip-path, SVG mask, aperture, scale, or light. |
| Section Grammar Shift | Major sections use different layout logic tied to content. |
| Index System | Numbers, coordinates, timestamps, routes, tags, or readings become identity. |
| Motion Continuity | Timelines share easing, duration, and state logic. |
| Static Poster Frame | Any screenshot is composed before motion is considered. |

## Motion Score

Use GSAP when motion needs timeline control, scroll linkage, or runtime state. Name the job of every motion:

- **Reveal:** expose meaning through light, mask, crop, or staging.
- **Measure:** show state, progress, field index, coordinates, or live system readings.
- **Collect:** pull fragments into an archive, rail, or evidence wall.
- **Transform:** mutate one object/component as the viewer advances.
- **Interrupt:** create one memorable break in reading pace.

Required for rich motion:

- Use `gsap.timeline()` for choreography.
- Use `ScrollTrigger` for scroll-linked scenes, pinning, scrub, or section state.
- Use `gsap.utils`, function values, or CSS variables for coherent dynamic systems.
- Respect `prefers-reduced-motion`.
- Prefer `autoAlpha`, transforms, `clipPath`, CSS variables, SVG strokes, and canvas uniforms over layout-heavy animation.
- Avoid ScrollTrigger pinning that produces blank full-page screenshots.

## Implementation Guardrails

- Build semantic HTML and stable static CSS first.
- Define art tokens before writing major CSS: field, ink, light, accent, grain, rule, void, crop, rhythm, symbol, motion.
- Define product tokens before component work: surface, text, muted, border, accent, danger/success/warning/info, radius, shadow, spacing, type scale, motion, focus ring.
- Use real visual assets, canvas, SVG, generated bitmaps, or meaningful material systems when the artifact needs visual richness.
- Avoid one-note palettes, random orbs, generic bento grids, nested cards, glassmorphism-as-style, stock gradients, and decorative blobs.
- Use responsive constraints: `aspect-ratio`, grid tracks, min/max sizes, container-relative sizing, and predictable overflow.
- Text must remain readable and must not overlap incoherently on desktop or mobile.
- UI controls must look and behave like controls, even in an experimental composition.
- Build component states, not screenshots only: default, hover/focus, active/selected, disabled, loading, empty, and error states where relevant.
- For substantial frontend builds, create or update a local `DESIGN.md` only when the project lacks an equivalent design source of truth and the task changes tokens, components, layout, interaction, or mode behavior. Do not create documentation for local polish, single-component styling, or experimental small edits.

## Redesign Protocol

For an existing site:

1. Identify the old template smell in one sentence.
2. Choose an experience form and viewer role.
3. Pick one structural rupture that changes DOM/layout.
4. Map three source studies into interface rules.
5. Create a Design System Contract and component grammar.
6. Replace at least one repeated component pattern.
7. Build static composition.
8. Add motion score.
9. Inspect desktop, mobile, and light/dark or representative states when supported.
10. If the screenshot still reads as template, repeat from step 3.

## Quality Gate

Before final response, score 1-5:

| Dimension | Pass Condition |
| --- | --- |
| Composition | Clear authored focal path and spatial system. |
| Template Resistance | Cannot be summarized as common landing-page blocks. |
| Art Consequence | Source studies visibly control structure, not decoration. |
| Motion Meaning | Motion changes reading, state, pacing, or memory. |
| Content Fit | Form matches the person's/product's purpose and audience. |
| Usability | Navigation, CTA, reading, and responsive behavior remain clear. |
| System Coherence | Tokens, typography, components, states, and responsive rules feel authored together. |
| Craft | Spacing, contrast, performance, and screenshots are intentional. |

Fail if Composition, Template Resistance, Art Consequence, or System Coherence is under 4.

## Final Response Contract

After building or revising, report:

```text
Implementation evidence:
- [file/selector/component] -> [structural change]
Verification:
- [browser/screenshot/test result]
Quality gate:
- Composition:
- Template Resistance:
- Art Consequence:
- System Coherence:
- Motion Meaning:
Remaining risks:
```

Never claim "artistic" from intent alone. Claim it only from visible structure and verified screenshots.
