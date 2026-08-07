# Quality Rubric

## Select The Gate

Use the Reference Fidelity Gate when the user supplies a visual reference. Use the Original Direction Gate otherwise. Do not apply generic anti-template rules in a way that removes a defining reference characteristic.

For every full webpage, also apply [webpage-quality-contract.md](webpage-quality-contract.md). Hero fidelity and full-page quality are separate requirements; both must pass.

## Reference Fidelity Gate

Before using this full rubric, pass [first-viewport-gate.md](first-viewport-gate.md). The first viewport gate is blocking: a page with polished downstream sections cannot compensate for a failing hero.

Reject the result if any answer is no:

1. Was the supplied reference actually rendered or inspected?
2. Was its visual fingerprint written before implementation?
3. Are at least five reference invariants visible in the result?
4. Does the first viewport preserve the reference's alignment and focal hierarchy?
5. Does the primary visual field use the same category of material and scale?
6. Does typography preserve the same role, rhythm, and dominance?
7. Does motion preserve the same pace and interaction intensity?
8. Do all declared viewports remain in the same visual genre?
9. Were branding, copy, proprietary assets, and exact shapes changed?
10. Were matched screenshots compared at every declared viewport?

Score `1-5`; every dimension must reach `4`:

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Reference Grammar Fidelity | unrelated genre | partial resemblance | same visual relationships at first glance |
| Material Fidelity | different engine/texture | related abstract effect | same full-bleed spatial material family |
| Composition Fidelity | changed layout | some matching alignment | matching focal scale, placement, and hierarchy |
| Typography Fidelity | generic type | similar scale | matching editorial rhythm and emphasis structure |
| Motion Fidelity | different pace | approximate response | matching ambient pace, reveal, and pointer restraint |
| Adaptation Quality | copied or disconnected | topic inserted | new subject feels native inside the reference grammar |
| Craft | broken or crude | technically acceptable | polished lighting, spacing, performance, and responsive finish |

## Original Direction Gate

Reject the result if any answer is no:

1. Can the art thesis be stated without aesthetic adjectives?
2. Did the thesis change structure, scene behavior, and reading order?
3. Is the first-frame gesture memorable without motion?
4. Does the scene encode a subject-specific relationship?
5. Does interaction reveal, measure, transform, stage, or reframe meaning?
6. Are all declared viewports intentionally composed?
7. Is the no-motion/no-WebGL state complete?
8. Would a viewer struggle to call it a standard AI landing page?

Score Composition, Template Resistance, Art Consequence, Content Fit, Motion Meaning, System Coherence, Usability, and Craft from `1-5`. Composition, Template Resistance, Art Consequence, Content Fit, and System Coherence must reach `4`.

## Reference-Specific Smell Detector

When matching an immersive editorial raymarch homepage, restart if three or more are present:

- a diagram, graph, instrument, or dashboard replaces the material field;
- the title becomes asymmetric or moves to one side;
- the background becomes light, flat, or poster-like;
- the canvas is framed as an object;
- typography switches to a utilitarian sans-only system;
- multiple accent colors become hard-coded categories;
- pointer interaction becomes direct manipulation;
- supporting labels compete with the headline;
- mobile uses a different composition genre;
- downstream sections are designed before the first viewport matches.

## Shared Screenshot Inspection

Inspect the default desktop first viewport, its transition, every additional declared viewport, and the reduced-motion state.

Check:

- canvas is nonblank and correctly framed;
- no incoherent overlap;
- text remains readable over the field;
- the longest word fits;
- critical content is visible before JavaScript;
- fallback remains composed;
- pointer or scroll state changes rendered pixels when expected;
- console and asset errors are absent.

If technical checks pass but the selected visual gate fails, do not ship.

## Downstream Release Check

In Reference Fidelity Mode, inspect the implementation history or current artifact before accepting downstream work:

- A recorded First Viewport Release Gate must exist.
- Its paired screenshots must use the same declared dimensions and matched state.
- Every required first-viewport score must be at least `4/5`.
- No blocking check may be waived because later sections look polished.

If the record is missing or incomplete, return to `HERO_ONLY` and evaluate the hero before continuing.

## Full-Page Quality Gate

Reject the final page if any answer is no:

1. Does one visual system remain recognizable from hero to closing section?
2. Are middle and closing sections as intentionally composed as the hero?
3. Do typography, spacing, color, geometry, and motion follow consistent roles?
4. Do section transitions share visible material or compositional logic?
5. Are downstream visuals authored rather than placeholders?
6. Do additional declared viewports preserve the concept through recomposition?
7. Are interactive, loading, reduced-motion, and fallback states finished?
8. Were full-page screenshots inspected rather than only the hero?

Use the six dimensions and screenshot set in [webpage-quality-contract.md](webpage-quality-contract.md). Every dimension must reach `4/5`.
