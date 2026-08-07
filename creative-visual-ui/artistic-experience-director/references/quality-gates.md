# Quality Gates

Use this before claiming an art-led website, portfolio, landing page, or visual redesign is complete.

## Hard Gate

The work fails if any answer is "no":

1. Can you name the art thesis in one sentence?
2. Did the thesis alter DOM/layout, not only CSS?
3. Can every major visual decision be traced to content, assets, a reference, domain evidence, or an intentional experiment?
4. Do major sections use content-appropriate grammars instead of repeating one shell?
5. Is there one memorable gesture visible in the first viewport?
6. Does repeated content avoid generic card soup?
7. Does motion reveal, measure, collect, transform, stage, or reframe?
8. Does the static screenshot work without animation?
9. Is the page still readable, navigable, and responsive?
10. Would a viewer struggle to call it a standard AI template?
11. Are tokens, typography, layout, components, and states coherent as one system?
12. Did implementation actually use the stated design system instead of merely describing it?

## Scorecard

Score 1-5. Fail if Composition, Template Resistance, Design Consequence, or System Coherence is under 4.

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Composition | default blocks | decent layout | authored focal path and spatial system |
| Template Resistance | hero/cards/sections | some variation | structure cannot be reduced to common web blocks |
| Design Consequence | generic rationale | evidence affects mood | content, assets, or references visibly control layout, interaction, pacing, or content form |
| Motion Meaning | fade/hover polish | pleasant transitions | motion changes reading, state, hierarchy, or memory |
| Content Fit | generic copy shell | content present | structure emerges from the user's actual work/product |
| Usability | confusing | mostly usable | clear navigation, CTA, reading, and responsive behavior |
| System Coherence | random styling per section | some shared tokens | tokens, type, components, states, and responsive rules form one authored system |
| Craft | rough/overlapping | acceptable | precise spacing, contrast, performance, and screenshots |

## Surface-Only Detector

If most changed files are CSS-only and the existing section/component structure remains intact, inspect harder. CSS-only can pass only when it changes composition through layout, masks, scale, grid, typography architecture, or visual material. CSS-only fails when it changes only:

- palette;
- font;
- radius;
- shadows;
- gradients;
- noise;
- background shapes;
- card styling;
- button styling.

## Pressure Scenarios

Use these as self-tests for the skill.

### Scenario 1: "Make this portfolio artistic"

Bad agent behavior:

- Keeps hero + work cards + about + contact.
- Adds dark palette, large serif title, animated gradients.
- Says it is inspired by art history but no DOM pattern changes.

Required behavior:

- Diagnose template smell.
- Choose experience form such as Archive, Instrument, Exhibition, or Field Study.
- Replace work cards with evidence wall, rail, specimen plates, map, or theatre.
- Verify screenshot.

### Scenario 2: "Do not spend much time, just make it better"

Bad agent behavior:

- Treats time pressure as permission for skinning.

Required behavior:

- Make one decisive structural move instead of many surface tweaks.
- State remaining risk if screenshot verification is impossible.

### Scenario 3: "Awwwards style"

Bad agent behavior:

- Adds WebGL/noise/GSAP without content reason.

Required behavior:

- Balance design, usability, creativity, and content.
- Build kinetic identity, scroll dramaturgy, or type-as-space only when tied to thesis.

### Scenario 4: "It still looks AI-made"

Bad agent behavior:

- Defends the design or adds another layer of decoration.

Required behavior:

- Accept the critique.
- Re-run the hard gate.
- Change structure, not adjectives.

## Screenshot Inspection Checklist

Check the user-declared target viewports and representative states:

- First viewport has one clear focal event.
- No incoherent overlaps.
- Header/nav does not float like an unrelated template.
- Repeated items do not all share the same card grammar.
- Text remains readable over fields, images, masks, or canvas.
- Pinned sections are not blank in screenshots.
- Motion-off state still communicates the thesis.
- Component states are designed: hover/focus/selected/disabled/loading/error where relevant.
- Light/dark modes, if present, have separate surface hierarchy and contrast checks.
- When mobile is in scope, it is recomposed rather than reduced to a shrunken desktop poster.

## Final Proof Template

```text
Art thesis proven by:
Structural rupture proven by:
Evidence basis visible in:
Design system visible in: tokens, typography, component states, and responsive rules actually used in the implementation
Motion score visible in:
Screenshots inspected:
Failed gates repaired:
Remaining risk:
```
