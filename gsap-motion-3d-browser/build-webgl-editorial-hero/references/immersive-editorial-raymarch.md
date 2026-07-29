# Immersive Editorial Raymarch Hero

Use this recipe when a supplied reference resembles the verified FRONTIER/26 opening: monumental centered editorial type over a full-screen, softly lit, animated raymarched field.

## Contents

1. Verified visual fingerprint
2. Composition recipe
3. Material recipe
4. Motion recipe
5. Chrome and transition
6. Mobile translation
7. Anti-drift rules
8. Verification checklist

## 1. Verified Visual Fingerprint

### Viewport Geometry

- Full-bleed canvas with no frame or isolated object container.
- Hero occupies at least one viewport and may crop some supporting content below the fold.
- Content is centered on both axes with a constrained inner width around `1100-1250px`.
- The visual field remains visible behind every major text line.

### Typography

- Three-line centered display headline.
- Display serif or expressive variable serif at monumental scale.
- Tight line height around `0.88-0.95`.
- Middle line uses italic, lighter weight, or alternate axis settings.
- One line receives a luminous multicolor treatment; the other lines stay pale and solid.
- Small mono or sans kicker above, readable paragraph below, compact labels beneath.

### Visual Field

- One continuous periodic or folded surface fills the viewport.
- Forms are broad and smooth, with low spatial frequency. Avoid swarms of small details.
- Large curved surfaces enter and exit the viewport edges; no single object is fully framed.
- Background contrast varies slowly so the canvas feels spatial rather than graphic.

### Color And Light

- Dark violet or blue-black base.
- Pastel cyan, lilac, pink, and warm highlights move continuously across the material.
- Lighting combines diffuse shading, soft Fresnel edges, distance fog, vignette, and display gamma.
- A radial/edge scrim protects headline readability without hiding the field.
- Fine animated grain unifies text and canvas.

### Motion

- Field motion is slow, continuous, and ambient.
- Pointer movement shifts the field or camera with interpolation, not direct tracking.
- Headline lines rise from clipped wrappers with a strong ease and `0.1-0.15s` stagger.
- Scroll cue uses one restrained repeating motion.

### Chrome

- Thin translucent fixed header with small brand and navigation.
- Optional reading-progress hairline.
- Compact glass-like technology labels under the paragraph.
- Narrow ticker or ruled strip immediately after the hero.

## 2. Composition Recipe

Use this layer order:

```text
hero (full viewport, centered)
|- raymarch canvas (absolute, full bleed)
|- contrast scrim (absolute)
|- centered content
|  |- small kicker
|  |- 2-3 clipped headline rows
|  |- concise paragraph
|  `- compact labels
|- sparse fixed or absolute chrome
`- scroll cue
```

Target desktop proportions:

- Headline occupies roughly `65-80%` of viewport width.
- Headline and supporting content together occupy roughly `70-90%` of viewport height.
- Paragraph remains around `42-48ch`.
- Labels remain visually subordinate and may wrap into two rows.

Do not reinterpret this as an asymmetric poster, a left/right split, a dashboard, or a literal visualization when the user asks for the same homepage effect.

## 3. Material Recipe

For a fragment-shader implementation:

1. Render one full-screen triangle.
2. Create an aspect-correct camera ray.
3. March `64-88` iterations through a periodic distance estimate such as a gyroid, folded trigonometric surface, or related field.
4. Apply slow domain warp so the surface evolves without losing large forms.
5. Estimate normals with finite differences.
6. Combine diffuse light, Fresnel, depth fog, vignette, and gamma correction.
7. Use a continuous cosine or OKLCH-inspired palette instead of hard material IDs.

Start with `assets/editorial-raymarch-field.js` for an original field in the same technical family. Tune camera, scale, palette phase, warp, and speed for the user's subject.

Performance targets:

| Setting | Desktop | Mobile |
| --- | ---: | ---: |
| Ray steps | 72-88 | 56-72 |
| Render scale | 0.65-0.82 | 0.55-0.7 |
| DPR cap | 1.5 | 1.25 |
| Motion speed | 0.12-0.28 | same or slower |

## 4. Motion Recipe

- Use one entrance ease close to `cubic-bezier(.2,.7,.1,1)`.
- Reveal complete headline rows, not individual letters.
- Keep stagger between `100-150ms`.
- Smooth pointer with interpolation around `0.04-0.08` per frame.
- Stop the renderer when the hero leaves the viewport.
- Freeze a visually strong frame for reduced motion.

## 5. Chrome And Transition

- Header height should stay visually thin, around `48-64px`.
- Keep nav typography under `0.8rem`.
- Use blur and translucent fill sparingly so the header belongs to the field.
- Place the scroll cue at center bottom.
- Let the next ticker or ruled strip touch the hero edge to continue the page rhythm.

## 6. Mobile Translation

- Preserve centered hierarchy and the same headline row order.
- Reduce the headline to roughly `3-4rem` at narrow widths.
- Hide nonessential nav links.
- Keep the field full-bleed and reframe camera/UV scale rather than replacing it.
- Allow paragraph and labels to occupy more vertical space.
- Ensure the scroll cue remains visible without overlapping labels.

## 7. Anti-Drift Rules

Reject the implementation if it introduces:

- causal graphs, line networks, nodes, tubes, particles, dashboards, gauges, or literal diagrams;
- light paper backgrounds or Swiss-poster styling;
- left/right split composition;
- multiple section grammars before the opening effect is matched;
- fast camera motion, aggressive cursor following, or game-like interaction;
- small framed shader objects instead of a full-bleed field;
- flat two-color materials without soft light transitions;
- unrelated art-direction concepts that replace the supplied reference.

## 8. Verification Checklist

Compare rendered screenshots with the reference:

- full-bleed continuous field;
- broad smooth surfaces at viewport edges;
- centered 2-3 line monumental serif title;
- one italic or lighter emphasized line;
- pale solid text plus continuous accent color;
- supporting copy and labels remain subordinate;
- subtle pointer response and slow ambient movement;
- dark cinematic scrim and grain;
- sparse translucent header and centered scroll cue;
- mobile keeps the same visual genre and reading order.
