---
name: artistic-visual-design-pro
description: Use when a website, portfolio, app screen, poster, deck, brand page, dashboard, or interface needs a serious art-led redesign, anti-template critique, artwork-derived visual system, Awwwards-level composition, GSAP-ready motion direction, or proof that the result is not just colors, fonts, cards, or generic AI decoration.
---

# Artistic Visual Design Pro

## Core Standard

This skill is for art direction that changes structure. It fails if the result is only a nicer skin.

For full websites, portfolios, landing pages, and GSAP motion experiences, prefer the stronger sibling skill `artistic-experience-director` when available. If only this skill is loaded, follow the same core standard here: the artifact must have thesis, experience form, structural rupture, source-study consequences, and screenshot verification.

## What Counts As Artistic

An artistic design is not a page that "looks like art." It is a designed perception system:

- **Thesis:** one emotional and structural idea.
- **Form:** the content becomes an exhibition, instrument, field study, manifesto, atlas, theatre, machine, ritual, archive, or impossible object.
- **Tension:** preserve one conflict such as huge/small, light/dark, grid/rhythm, ornament/void, ordinary/impossible, control/gesture.
- **Consequence:** composition, type, image, motion, and components visibly change because of the thesis.
- **Memory:** the first viewport contains one gesture a viewer can remember.
- **Usefulness:** navigation, reading, CTAs, and responsive behavior remain clear.

If the work can still be summarized as "hero + cards + sections," redesign.

## Mandatory Contract Before Implementation

State this before editing or generating:

```text
Art thesis:
Experience form:
Viewer role:
Current template smell:
Structural rupture:
Source studies:
- [source] -> [observed relationship] -> [interface rule]
- [source] -> [observed relationship] -> [interface rule]
- [source] -> [observed relationship] -> [interface rule]
Signature gesture:
Motion role:
Static screenshot promise:
```

Do not start implementation until the `Structural rupture` changes layout, DOM, interaction, section grammar, or content form.

## Absolute Failure Conditions

Reject and redesign if any are true:

- Only colors, fonts, radius, shadows, gradients, grain, or decorative backgrounds changed.
- The hero remains a standard centered headline or left-copy/right-image split without rupture.
- Most content remains in one repeated rounded card component.
- Famous artists are named but do not control layout, motion, interaction, or pacing.
- Motion is only fade-ins, hover wobble, sparkle, or unrelated parallax.
- The first screenshot could be mistaken for a generic AI-generated portfolio, SaaS page, or template.
- The design has no authored tension.

## Experience Forms

Pick one primary form and let it control structure.

| Form | Best For | Required Structure |
| --- | --- | --- |
| Exhibition | portfolio, artist, studio, luxury | staged rooms, light pools, labels, object hierarchy |
| Instrument | AI/product/tool/technical work | measurements, gauges, states, operator controls |
| Field Study | research, process, experimental personal sites | annotations, specimens, coordinates, logs |
| Manifesto | campaigns, strong POV, launches | oversized declarations, axis, compression |
| Atlas | many works or systems | maps, routes, indexes, layered categories |
| Theatre | story/reveal/product transformation | pinned scenes, curtains, masks, timing |
| Machine | AI, automation, data systems | parts, loops, diagrams, causality |
| Ritual | premium, poetic, invitation | repeated gestures, pauses, symbolic transitions |
| Archive | portfolios, case studies, personal history | slips, timestamps, records, fragments |
| Impossible Object | surreal or memorable brand | one familiar UI object displaced or contradicted |

## Artwork-Derived Source Studies

Use artworks as relationship research, not style costumes.

| Source | Relationship To Extract | Interface Rule |
| --- | --- | --- |
| Hokusai, The Great Wave | huge foreground force vs tiny stable anchor | overscale one object/field; keep identity or CTA small and stable |
| Caravaggio, The Supper at Emmaus | recognition through light and edge tension | reveal the main action inside a focused light event |
| Mondrian, Broadway Boogie Woogie | grid becomes rhythm | make grid intersections active state or route markers |
| Matisse cut-outs | positive/negative physical placement | use flat masks that crop, hold, and interrupt content |
| Hilma af Klint diagrams | serial symbols evolving by state | create semantic glyph families for navigation or sections |
| Rodchenko posters | diagonal type/image collision | force reading through one editorial axis |
| Duchamp readymades | ordinary object becomes conceptual by context | reframe one common UI component without breaking function |
| Rothko fields | slow emotional color with soft edges | make sections emotional fields, not decorative backgrounds |
| Degas crops | off-center instant and backstage view | crop work/process as observed fragments |
| Kusama repetition | accumulation becomes environment | use repeated marks as spatial logic with calm control islands |
| Bauhaus diagrams | functional geometry | make controls honest, legible, and system-shaped |
| Kandinsky point-line-plane | visual score | assign shapes/lines to states, intensity, or categories |

## Structural Interventions

Choose one and implement it deeply:

| Intervention | What Must Change |
| --- | --- |
| Poster Axis | One diagonal, vertical, or broken editorial axis organizes type and media. |
| Gallery Chamber | Content sits in staged rooms with labels, distance, and light. |
| Archive Wall | Work appears as records, slips, fragments, plates, and timestamps. |
| Diagram System | UI becomes a meaningful map of nodes, routes, symbols, and states. |
| Field Immersion | Color/light/material field changes by section and reading pace. |
| Impossible Object | One ordinary component is scaled, displaced, renamed, or contradicted. |
| Cut-Paper Stage | Large flat forms crop and hold content like placed material. |
| Living Instrument | Cursor, scroll, counters, or controls measure the page-world. |
| Pinned Theatre | Scroll stages changing scenes, masks, media, and copy. |

The intervention must affect at least three of: hero, navigation, section layout, work presentation, CTA/contact, motion, typography, image treatment.

## Anti-Template Checker

| Smell | Why It Fails | Repair |
| --- | --- | --- |
| Purple/blue gradient hero | default AI SaaS | replace with field, chamber, axis, or object logic |
| Floating rounded cards everywhere | generic shell | use records, plates, walls, maps, stages, strips |
| Abstract blobs/orbs | decoration without meaning | use light, symbolic geometry, crop, or material field |
| Bento grid without narrative | modern but empty | assign each module a role in evidence, route, or rhythm |
| Artist names in prose | name-dropping | require source -> relationship -> interface rule |
| Motion on everything | fake sophistication | one compositional motion system |
| Black/gold luxury | lazy premium | add ritual, material logic, and tension between ornament and silence |

## Frontend Art Tokens

Define tokens before major CSS:

```css
:root {
  --field: 18 18 16;
  --ink: 244 238 226;
  --accent: 238 82 56;
  --light: 255 219 164;
  --rule: 1px;
  --void-ratio: 0.38;
  --crop-force: 0.62;
  --symbol-scale: 1;
  --grain-opacity: 0.08;
  --motion-long: 1200ms;
  --motion-short: 420ms;
}
```

Token use rules:

- `--field` and `--light` stage content; they are not random gradients.
- `--void-ratio` protects deliberate empty space.
- `--crop-force` must affect masks, image overflow, hero scale, or section cuts.
- `--symbol-scale` must affect a semantic glyph/state system.
- Motion tokens must be shared across components.

## Motion Direction

Motion must do one of these jobs: reveal, measure, collect, transform, interrupt, stage, or reframe.

For GSAP-rich work:

- Use a master `gsap.timeline()` for entrance choreography.
- Use `ScrollTrigger` for pinned scenes, scrubbed changes, masks, and section state.
- Use shared easing and duration tokens.
- Respect `prefers-reduced-motion`.
- Keep critical content visible without JavaScript.
- Avoid blank pinned screenshots.

## Required Redesign Workflow

1. Diagnose the current template smell.
2. Choose experience form and viewer role.
3. Pick one structural intervention.
4. Map three source studies into interface rules.
5. Replace at least one DOM/layout pattern.
6. Build static composition.
7. Add motion only where it changes meaning.
8. Inspect screenshots on desktop and mobile when possible.
9. If it still reads as template, make a larger structural move.

## Scorecard

Score 1-5. Fail if Composition, Template Resistance, or Art Consequence is under 4.

| Dimension | Pass Condition |
| --- | --- |
| Composition | Clear authored focal path and spatial system. |
| Template Resistance | Cannot be reduced to common landing-page blocks. |
| Art Consequence | Source studies visibly control structure, not decoration. |
| Motion Meaning | Motion changes reading, state, pacing, or memory. |
| Content Fit | The form matches the user's actual content and audience. |
| Usability | Navigation, CTA, reading, and responsive behavior remain clear. |
| Craft | Spacing, contrast, performance, and screenshots are intentional. |

## Output Format

After implementation or critique:

```text
Implementation evidence:
- [file/selector/component] -> [structural change]
Verification:
- [browser/screenshot/test result]
Quality gate:
- Composition:
- Template Resistance:
- Art Consequence:
- Motion Meaning:
Remaining risks:
```

Never claim the work is artistic because it intends to be. Prove it through visible structure, source-study consequence, and verified screenshots.
