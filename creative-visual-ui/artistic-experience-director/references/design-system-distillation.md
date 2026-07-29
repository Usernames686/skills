# Design System Distillation

Load this when a frontend needs a DESIGN.md-style design system, brand/website visual-language extraction, product-grade UI rules, or a stronger bridge between major art direction and implementation.

## Table Of Contents

1. Distillation Thesis
2. What To Extract From Strong DESIGN.md Files
3. Brand-System Extraction Workflow
4. DESIGN.md Contract Template
5. Component Grammar
6. Visual Language Archetypes
7. Preview Discipline
8. Anti-Copy And Anti-Template Rules

## 1. Distillation Thesis

The useful lesson from curated DESIGN.md libraries is not to copy famous websites. It is to make taste executable.

A strong design document gives an agent:

- visual DNA, not generic adjectives;
- exact tokens, not vibe words;
- component anatomy, not isolated screenshots;
- layout grammar, not arbitrary grids;
- responsive behavior, not desktop-only composition;
- light/dark rules, not inverted colors;
- forbidden defaults, not only positive examples;
- preview requirements, not trust in intention.

Use this reference to turn a brief into rules that can survive coding.

## 2. What To Extract From Strong DESIGN.md Files

Extract these layers before implementation:

| Layer | Extract | Must Become |
| --- | --- | --- |
| Brand DNA | emotional posture, audience, trust model, pace | one-sentence design thesis and tension |
| Color | surface hierarchy, accent logic, semantic states | CSS variables with use rules |
| Typography | scale, weight, rhythm, casing, numerals | type tokens and heading/body/caption specs |
| Layout | density, grid, alignment, whitespace, edge behavior | section and component layout rules |
| Components | nav, button, card/record, input, modal, table, media | anatomy, spacing, states, variants |
| Material | depth, shadow, border, blur, texture, image crop | restrained surface rules |
| Motion | transition speed, reveal logic, scroll/pointer role | shared easing and purpose |
| Content | voice, labels, empty states, data formatting | real UI copy patterns |
| Responsiveness | breakpoints, stacking, hidden/condensed content | mobile-first constraints |
| Preview | light/dark, state matrix, viewport checks | browser screenshots or static previews |

If a layer cannot affect code, remove it or translate it until it can.

## 3. Brand-System Extraction Workflow

When the user names a website, brand, or product as inspiration:

1. Identify the product category and user intent.
2. Study current visible evidence before claiming specifics: public pages, user screenshots, project assets, existing design docs, product pages, docs, app screens, marketing images, and interaction patterns.
3. Write a five-part fingerprint:
   - **Chroma:** palette range, contrast, accent discipline, semantic color.
   - **Type:** scale, weight, spacing, casing, editorial vs utilitarian posture.
   - **Geometry:** radius, stroke, grid, density, icon shape, object framing.
   - **Material:** shadow, border, blur, image treatment, depth, texture.
   - **Behavior:** motion pace, hover feedback, scroll logic, state transitions.
4. Convert the fingerprint into interface rules.
5. Add an anti-copy boundary: what not to reproduce.
6. Combine with the user's actual content and audience; never let the reference brand overpower the product being built.

If current evidence is unavailable, say so and use only generalized category principles. Do not invent exact colors, spacing, motion, components, or brand behavior from memory.

Use this format:

```text
Reference:
Category:
Fingerprint:
- Chroma:
- Type:
- Geometry:
- Material:
- Behavior:
Interface rules:
- ...
Do not copy:
- ...
```

## 4. DESIGN.md Contract Template

For substantial frontend work, create or update a project `DESIGN.md` only when no equivalent source exists and the task changes the design system. Do not create or edit DESIGN.md for local polish, single-component tweaks, or exploratory small edits.

```markdown
# Design System

## Design DNA

- Thesis:
- Audience:
- Brand tension:
- Visual primitives:
- Forbidden defaults:

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| --surface | ... | primary page field |
| --surface-raised | ... | panels, menus |
| --text | ... | main copy |
| --text-muted | ... | secondary copy |
| --border | ... | separators |
| --accent | ... | primary action |
| --success / --warning / --danger | ... | semantic states |
| --radius | ... | component geometry |
| --shadow | ... | depth rule |
| --space-* | ... | spacing scale |
| --motion-* | ... | shared timing |

## Typography

- Display:
- Heading:
- Body:
- Caption/metadata:
- Numeric/data:
- Line length:

## Layout Grammar

- Grid:
- Section rhythm:
- Density:
- Edge alignment:
- Mobile stacking:
- Intentional overflow/cropping:

## Component Grammar

- Navigation:
- Buttons:
- Links:
- Cards/records:
- Inputs/selects:
- Tables/lists:
- Media:
- Modals/overlays:
- Empty/loading/error:

## Interaction And Motion

- Hover/focus:
- Selection:
- Page transitions:
- Scroll behavior:
- Reduced motion:

## Preview Requirements

- Desktop:
- Mobile:
- Light mode:
- Dark mode:
- Representative component states:
```

Keep it short enough to use. The purpose is implementation discipline, not documentation theater.

## 5. Component Grammar

Every recurring UI element needs anatomy and behavior:

```text
Component:
Purpose:
Anatomy:
Spacing:
Type:
Color:
States:
Responsive behavior:
Motion:
Misuse:
```

Component rules:

- Buttons are commands; links are navigation.
- Cards must have a role: record, specimen, control, object, route, proof, or alert.
- Badges must encode status, category, count, or phase; do not use them as decoration.
- Nav must express the site's world: route, index, coordinates, chamber, instrument, or archive.
- Media frames must have crop logic and focal rules.
- Forms must preserve affordance, focus, error, and disabled states even inside experimental layouts.

## 6. Visual Language Archetypes

Use archetypes as starting grammars, not skins.

| Archetype | Good For | System Rules |
| --- | --- | --- |
| Precision Product | SaaS, devtools, dashboards | restrained chroma, crisp borders, compact records, visible state semantics |
| Editorial Commerce | consumer brands, fashion, launches | oversized imagery, direct action language, strong crop, campaign pacing |
| Technical Trust | fintech, infra, security | calm surfaces, clear data hierarchy, semantic color, proof-heavy components |
| Creative Studio | portfolios, agencies, artists | section grammar shifts, expressive type, image as object, authored transitions |
| Luxury Object | automotive, premium objects | high contrast, disciplined silence, material detail, staged viewing distance |
| Living Tool | AI, automation, interactive products | gauges, controls, live fields, measurement labels, stateful motion |
| Cultural Archive | research, publishing, case studies | records, timestamps, annotations, indexes, specimen plates |

Before coding, choose one primary archetype and one tension that complicates it.

## 7. Preview Discipline

For serious output, verify more than the happy-path desktop screenshot.

Minimum preview matrix:

| Preview | Check |
| --- | --- |
| Desktop first viewport | memorable gesture, focal path, no generic hero |
| Desktop mid-page | section grammar changed, repeated content not card soup |
| Mobile first viewport | type fits, CTA usable, no incoherent overlap |
| Mobile content | stacking preserves hierarchy and rhythm |
| Light/dark if supported | not simple inversion; contrast and depth still work |
| Component states | hover/focus/selected/disabled/loading/error are coherent |
| Motion-off | critical content remains visible and ordered |

If the project can run in a browser, inspect it. If a browser is unavailable, state that risk and verify statically through code and layout reasoning.

## 8. Anti-Copy And Anti-Template Rules

Reject:

- "Make it like [brand]" without translated interface rules.
- Direct copies of logos, proprietary illustrations, exact section layouts, or trade dress.
- Unverified claims about a brand's current UI when no source, screenshot, or project artifact was inspected.
- One-page style guides that contain only palette and font.
- Dark-mode inversion without separate surface hierarchy.
- Component sets without states.
- Beautiful hero screens with broken mobile content.
- Repeated cards for every content type.
- Design systems that are not used in the implementation.

Strong behavior:

- Distill public references into reusable grammar.
- Let the user's content alter the system.
- Build tokens before polish.
- Implement components from the grammar.
- Preview multiple states and viewports before claiming quality.
