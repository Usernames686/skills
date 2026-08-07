# Director Playbook

Load this for full website builds, major redesigns, Awwwards-level briefs, personal portfolios, GSAP motion systems, and user complaints that a design is generic or "AI-like."

## Table Of Contents

1. Art Direction Inputs
2. Composition Archetypes
3. Artwork Distillation Library
4. Awwwards Pattern Library
5. Section Grammar Mutations
6. Motion System Architecture
7. Frontend Token System
8. Product Design System Layer
9. Bad vs Strong Interventions

## 1. Art Direction Inputs

Start every serious design with five inputs:

| Input | Question | Strong Answer |
| --- | --- | --- |
| Thesis | What should this make the viewer believe or feel? | "This portfolio is an operating table for AI-native experiments." |
| World | What does the content do? | Measures, archives, performs, reveals, sells, proves, remembers, distorts. |
| Viewer Role | Who is the viewer inside the world? | Operator, witness, collector, reader, buyer, collaborator. |
| Tension | What conflict creates energy? | Huge/small, light/dark, strict/free, archive/live, ordinary/impossible. |
| Gesture | What will be remembered? | A pinned theatre reveal, impossible UI object, living field, or evidence wall. |

## 2. Composition Archetypes

Choose one dominant archetype or a deliberate sequence of compatible archetypes. Use it only when it improves the content structure, and let it alter DOM/layout rather than only CSS.

| Archetype | Use For | Required Structure | Motion Fit |
| --- | --- | --- | --- |
| Split-Axis Poster | manifestos, campaigns, strong personal identity | one diagonal/vertical/broken axis; type and media collide along it | text masks, image slices, axis-following scroll |
| Pinned Theatre | product story, transformation, narrative portfolio | pinned stage; scene layers; changing copy/media/light | ScrollTrigger pin, curtains, aperture, staged entrances |
| Evidence Atlas | portfolios, research, multi-work sites | coordinates, maps, records, routes, indexes, specimen plates | horizontal rail, route progress, active coordinates |
| Living Instrument | AI tools, systems, technical portfolios | measurements, gauges, state panels, pointer/scroll readings | live counters, cursor as probe, canvas field |
| Impossible Object | surreal personal/brand page | one familiar UI object scaled, displaced, renamed, or physically contradicted | object morph, scroll transformation, reveal by context |
| Archive Wall | case studies, personal work, process | records, pinned slips, timestamps, fragments, labels, evidence hierarchy | collect/reorder fragments, hover inspection |
| Field Immersion | poetic/luxury/cultural sites | emotional color fields, slow viewing, sparse controls, soft boundaries | field shifts, light sweeps, slow parallax |
| Cut-Paper Stage | playful creative tools, editorial, education | flat shapes crop and hold content; strong positive/negative forms | shape masks, physical placement, gentle offsets |
| Diagram Cosmology | symbolic products, AI, research, education | recurring glyphs, nodes, routes, section-state symbols | node activation, line drawing, symbol evolution |
| Gallery Chamber | artist, studio, luxury, object pages | rooms, light pools, labels, viewing distance, object staging | light reveal, room transitions, object focus |

## 3. Artwork Distillation Library

Use these as relationships to extract, not surfaces to copy.

| Source | Relationship | Interface Rule |
| --- | --- | --- |
| Hokusai, The Great Wave | huge foreground force vs tiny stable anchor | overscale one object or field; keep identity/CTA as a small fixed anchor |
| Caravaggio, The Supper at Emmaus | recognition through light, gesture, and edge tension | reveal primary action inside a focused light event |
| Rembrandt group portraits | protagonists separated from dense procession by light | use light/value to pull key work from a crowd of evidence |
| Mondrian, Broadway Boogie Woogie | grid becomes rhythm and city movement | make grid intersections active states, not passive alignment |
| Matisse cut-outs | physical placement and positive/negative counterforms | use large flat masks that crop, hold, and interrupt content |
| Hilma af Klint diagrams | symbols evolve in a serial cosmology | create glyph families that change by section/state |
| Rodchenko posters | diagonal urgency and type/image collision | force reading through one editorial axis |
| Duchamp readymades | ordinary object becomes conceptual by context | invert one familiar component while preserving its function |
| Rothko color fields | slow emotional field with edge vibration | make sections emotional fields, not backgrounds |
| Degas crops | off-center instant and backstage view | crop process/work as observed fragments, not posed hero imagery |
| Kusama repetition | accumulation becomes environment | use repetition as spatial logic; keep controls as calm islands |
| Malevich Black Square | reduction as event | remove noise until one geometric act carries hierarchy |
| Kandinsky point-line-plane | visual score and psychological tension | assign shapes/lines to state, route, intensity, or category |
| Bauhaus diagrams | functional geometry and material honesty | make controls legible and geometric without mysticism |
| Surrealism | precise impossible relation | make one contradiction exact, calm, and useful |

## 4. Awwwards Pattern Library

| Pattern | Strong Implementation | Weak Implementation |
| --- | --- | --- |
| Kinetic Identity | motion, cursor, transitions, labels, and type share one concept | random entrance animations |
| Scroll Dramaturgy | scroll changes scene, state, or evidence order | fade-in every section |
| Type As Space | type is cropped, pinned, masked, repeated, or made architectural | big headline with decorative font |
| Media As Object | image/video has staging, crop logic, and material presence | stock image in rounded card |
| Interface As Instrument | controls measure or transform the world | neon cursor follower |
| Progressive Disclosure | information appears through deliberate pacing | hidden content for novelty |
| Horizontal Work System | work moves as route/archive/strip with clear affordance | carousel because it looks modern |
| WebGL/Canvas Field | field responds to content, pointer, or scroll | abstract background noise |

## 5. Section Grammar Mutations

Use enough major grammars to serve the content without repeating one generic shell:

| Section | Template Smell | Mutation |
| --- | --- | --- |
| Hero | centered headline or split text/image | poster axis, staged chamber, impossible object, field instrument |
| Work | uniform cards | evidence wall, route map, horizontal rail, specimen table, theatre scenes |
| Method | three feature cards | operating diagram, annotated process strip, field notes, measurement panel |
| About | portrait plus bio | archive fragments, studio ritual, timeline as object, witness statement |
| Contact | CTA card | closing ceremony, operator handoff, invitation slip, final instrument reading |

## 6. Motion System Architecture

Define motion as a reusable score:

```text
Motion thesis:
Shared ease:
Shared duration:
Scroll roles:
Pointer roles:
Reduced-motion fallback:
Screenshot-safe state:
```

Use:

- Use a master entrance timeline only when the opening benefits from shared choreography.
- Section timelines for pinned or staged areas.
- `ScrollTrigger.matchMedia()` or equivalent responsive setup when layout changes by viewport.
- CSS variables for values that need to affect canvas, masks, light, or fields.
- Cleanup in framework components.

Avoid:

- animating layout properties when transforms work;
- pinning empty wrappers;
- hiding critical content before JS loads;
- infinite motion that competes with reading;
- mixing too many easings.

## 7. Frontend Token System

Create tokens that encode both art direction and product behavior:

```css
:root {
  /* Illustrative values only; derive real tokens from the subject. */
  --field: 18 18 16;
  --ink: 244 238 226;
  --accent: 238 82 56;
  --light: 255 219 164;
  --surface: 18 18 16;
  --surface-raised: 28 28 25;
  --text: 244 238 226;
  --text-muted: 167 158 142;
  --border: 255 255 255 / 0.12;
  --focus: 238 82 56;
  --success: 66 184 131;
  --warning: 235 178 72;
  --danger: 236 90 90;
  --rule: 1px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --void-ratio: 0.38;
  --crop-force: 0.62;
  --symbol-scale: 1;
  --grain-opacity: 0.08;
  --motion-long: 1200ms;
  --motion-short: 420ms;
}
```

Token rules:

- `--field` and `--light` must create readable staging, not random gradients.
- Product tokens must cover surface, text, border, accent, semantic state, radius, spacing, focus, and motion.
- `--void-ratio` protects deliberate emptiness.
- `--crop-force` must affect masks, image overflow, or hero scale.
- `--symbol-scale` must affect a semantic glyph/state system.
- Motion tokens must be shared across components.
- Tokens fail if they are defined but not used in component rules.

## 8. Product Design System Layer

For serious frontend work, define a system before polishing screens.

| Layer | Required Decision |
| --- | --- |
| Design DNA | thesis, audience, brand tension, visual primitives, forbidden defaults |
| Layout Grammar | grid, density, section rhythm, edge alignment, overflow/crop behavior |
| Component Grammar | nav, buttons, links, records/cards, inputs, tables/lists, media, overlays |
| State Grammar | hover, focus, selected, disabled, loading, empty, error, success |
| Mode Grammar | light/dark or theme rules when supported |
| Responsive Grammar | breakpoints, stacking, compression, touch targets, text wrapping |
| Preview Proof | screenshots or static inspection across representative states |

Use DESIGN.md-style documents as implementation contracts only for substantial design-system changes. If the project has no design source of truth and the task changes tokens, components, layout, interaction, or mode behavior, create a concise `DESIGN.md` and build from it. If it already has one, update it only when the design change alters those rules. Do not create documentation for local polish, single-component styling, or exploratory small edits.

## 9. Bad vs Strong Interventions

| Bad | Why It Fails | Strong |
| --- | --- | --- |
| "Changed to black/gold and a serif font." | Skin only. | Recast as Gallery Chamber with light pools, labels, and staged objects. |
| "Added animated blobs." | Decoration without structure. | Canvas field measures pointer/scroll and alters section readings. |
| "Made cards more premium." | Keeps generic content shell. | Turn work cards into archive records, specimen plates, or route stops. |
| "Added artist names to rationale." | No visible consequence. | Convert each source into a layout, crop, motion, or interaction rule. |
| "Every section fades in." | Motion is not meaning. | Scroll pins a theatre scene where evidence, masks, and text transform. |
| "Hero still split but prettier." | Template persists. | Break split with axis collision, foreground scale, or impossible object. |
| "Generated a style guide but ignored it." | Documentation did not control implementation. | Use tokens and component grammar directly in CSS/components. |
| "Looks good only in one unchecked viewport." | The declared delivery surface is not verified. | Preview the requested viewports, states, overflow, and mode behavior before final. |
