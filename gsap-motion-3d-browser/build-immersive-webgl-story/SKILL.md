---
name: build-immersive-webgl-story
description: Build original cinematic, scroll-driven interactive websites and high-craft WebGL openings using Three.js, raw WebGL2, GSAP, authored or generated assets, DOM, video, sound, shaders, and hybrid scene systems. Use for immersive 3D narratives, Awwwards-style experiences, scrollytelling, interactive editorial sites, product stories, shader-led openings, and subject-led web worlds that require original art direction, first-viewport composition, asset planning, camera choreography, scene transitions, responsive recomposition, and browser-verified visual quality.
---

# Build Immersive WebGL Story

Build the experience itself. Preserve an existing project's framework and conventions. Use the bundled Vite starter only for a new standalone project.

## Original-Only Boundary

This skill creates original work only.

- Never open, inspect, pull, crawl, screenshot, compare, or imitate a website supplied by URL.
- Never derive composition, camera paths, transitions, pacing, palette, typography, assets, or interaction grammar from screenshots, recordings, or third-party sites.
- Never inherit a visual source from earlier conversation history. Only the current subject, audience, content, and product requirements may guide the work.
- Treat user-provided images or media as page content only when the user explicitly asks to display those exact assets. Do not treat them as stylistic instructions.
- When a request asks for imitation or faithful adaptation, create a fresh subject-led direction instead and state that this skill is original-only.

The skill may use general design knowledge, established interaction patterns, original assets, user-owned content, and licensed materials. It must not perform reconstruction.

## Freedom Principle

Treat creative decisions as high freedom and runtime correctness as low freedom.

Hard constraints cover lifecycle, performance, accessibility, scroll synchronization, responsive behavior, fallbacks, and validation. Do not turn one successful aesthetic into a mandatory recipe.

Never default to any of these without a clear subject reason:

- a glowing sphere, torus knot, wireframe, or particle cloud;
- neon on black, acid accents, grain, or oversized editorial type;
- one persistent hero object across every chapter;
- a single master timeline when chapters need independent staging;
- an entry gate when no user gesture is required;
- procedural geometry when a model, illustration, video, or hybrid approach would be more specific.

## Load Guidance

Load only the references needed for the current phase. Read each selected file completely.

- Read [references/causal-experience-system.md](references/causal-experience-system.md) when defining the causal direction, chapter events, interaction consequences, or finale.
- Read [references/scene-system.md](references/scene-system.md) when selecting scene architecture, scroll choreography, transitions, or responsive behavior.
- Read [references/art-direction.md](references/art-direction.md) when developing the visual world, assets, composition, typography, or chapter grammar.
- Read [references/opening-shader-system.md](references/opening-shader-system.md) when building or reviewing the opening, especially a shader-led opening.
- Read [references/performance-validation.md](references/performance-validation.md) before optimization, browser validation, production build, or handoff.

## Causal Experience Gate

Do not begin geometry, shaders, or visual polish until the experience has a causal sentence:

```text
The viewer supplies or encounters [input].
The world applies [subject-specific mechanism].
The viewer sees [material or spatial consequence].
The experience resolves as [new state, artifact, or understanding].
```

Map each active chapter to a visible event with an input, cause, scene consequence, semantic change, still frame, and exit bridge. An intentional static or textual pause may replace an active event when stillness materially changes pacing, attention, contrast, or reading order; record that job in its chapter contract. Reject chapters whose only change is routine opacity, camera drift, rearranged primitives, or new copy over the same visual wallpaper.

Run the copy-blackout test before accepting the direction: hide explanatory and supporting copy. The remaining visual relationship must still encode the subject. Preserve primary typography when type itself is the visual medium or subject-bearing artifact. If the same scene could support unrelated topics by changing only words and colors, redesign it.

## Define The Original Direction

Define the world before choosing effects:

```text
Subject and audience:
Viewer role:
Opening perception:
Emotional movement:
Closing perception:
Primary visual medium:
First-frame event:
Meaningful transformation:
Viewer action and consequence:
Final artifact or resolved state:
Rejected generic solution:
```

Explore at least two structurally different directions. They must differ in spatial organization, primary medium, chapter grammar, and transition family, not only palette. Commit to the direction that explains the subject most clearly.

If content is underspecified, infer a coherent audience, proposition, and narrative without stopping for routine preferences. Ask only when a missing decision would materially change the product or require authority the user has not granted.

## Select Architecture From The Work

Choose the smallest architecture that can produce the intended experience:

- **Object theatre:** staged GLTF product, character, room, or sculptural object with camera choreography.
- **Procedural field:** shaders, SDFs, instancing, curves, simulation, or generative geometry.
- **Illustrated 2.5D world:** generated or authored layers, displacement, masks, planes, and parallax.
- **Media stage:** video or image sequences integrated with WebGL and DOM.
- **Graphic scene system:** typography, SVG, Canvas 2D, diagrams, or DOM as the primary material.
- **Hybrid story:** multiple scene families sharing one authored world and interface.

Prefer continuity of art direction over continuity of implementation. A story may change scene mechanism between chapters when that change serves the narrative.

For illustrated, model-based, media, and hybrid worlds, assign composition-defining asset roles before polishing code:

- `continuity-anchor`
- `opening-world`
- at least two `chapter-specific` assets or events
- `transition-carrier`
- `finale`
- optional `support`

A support primitive does not satisfy an authored role merely because it is visible or animated.

## Release The Opening Before The Story

Use the two-stage release sequence in [references/opening-shader-system.md](references/opening-shader-system.md):

1. Enter `OPENING_PROOF`. Build the first viewport, semantic fallback, fixed interface, and transition edge while keeping the full chapter plan visible as a storyboard.
2. Freeze motion and judge the opening as a still composition. Verify subject specificity, dominant event, material, typography, quiet space, and the promise of the next chapter.
3. Capture desktop and responsive evidence unless the user explicitly excludes a viewport. Require every opening-gate dimension to reach `4/5`.
4. Enter `STORY_BLOCKOUT` only after the opening passes. Do not let later-section polish hide a weak first frame.

For a full-frame fragment-shader opening, copy `assets/webgl-field-core.js` into the project and author a new fragment shader. The asset supplies lifecycle plumbing only; never reuse a fixed palette, material, shape language, or scene from another project.

## Workflow

1. Inspect the repository, content, routes, assets, build commands, and available browser tooling.
2. Lock the original direction, viewer role, first-frame event, emotional movement, causal sentence, final resolved state, and rejected generic solution.
3. Write the chapter event contracts from `causal-experience-system.md`. Choose architecture from the subject only after the mechanism and visible consequences are clear. Create, generate, model, or legally source composition-defining assets before polishing code.
4. Complete `OPENING_PROOF`. Establish silhouette, scale, crop, depth, typography, focal path, protected reading space, and transition edge. Recapture until the original opening release gate passes.
5. Enter `STORY_BLOCKOUT`. Stage the complete scene sequence with representative assets. Prove cause-and-effect, camera movement, occlusion, transition timing, chapter joins, and responsive crops before refining shaders or micro-interactions.
6. Implement semantic content and controls independently from the visual stage so the page remains readable without WebGL.
7. Add motion according to narrative jobs: reveal, travel, transform, interrupt, inspect, or resolve. Avoid uniform fade-and-slide behavior.
8. Carry one authored system through the page. Limit the story to two or three primary chapter grammars and make each transition share at least two visible properties across the boundary.
9. Recompose responsive layouts deliberately. Change camera, crop, asset density, content order, and interaction model rather than shrinking the desktop composition.
10. Run at least two complete visual-delta iterations against the chosen art direction and storyboard. At every key frame, fix the three highest-impact composition problems before typography or micro-detail.
11. Add reduced-motion, no-WebGL, asset-failure, and loading fallbacks. Build and validate before handoff.

## Starter Use

For a new standalone project:

```bash
node scripts/create-project.mjs /absolute/output/path --title "Project Title" --subject "Subject phrase"
cd /absolute/output/path
npm install
npm run dev
```

The starter is visually neutral. It provides renderer lifecycle, smooth scrolling, ScrollTrigger wiring, responsive sizing, and fallbacks only. Replace all placeholder HTML, CSS, and scene content. Do not treat its layout, geometry, palette, or copy as art direction.

The starter uses Three.js. When a full-frame fragment shader is the correct opening architecture, use `assets/webgl-field-core.js` instead of keeping Three.js merely as ceremony. Keep one active render loop and integrate scroll state through its `setScroll()` and `setState()` methods.

Before handoff:

```bash
node scripts/validate-project.mjs /absolute/output/path
npm run build
```

## Technical Contract

- Use Three.js for actual 3D. Use the bundled raw WebGL2 core for a full-frame fragment field. Combine either with DOM, SVG, Canvas 2D, video, generated imagery, or framework-native rendering when the concept requires it.
- Prefer one renderer and one active render loop, but allow multiple scenes, render passes, or render targets when the architecture requires them.
- When using GSAP ScrollTrigger, register it once and keep triggers on top-level tweens or timelines. Native scrolling, `IntersectionObserver`, CSS sticky, and CSS scroll timelines are valid when they fit the choreography better.
- When using direct scrub mapping, use `ease: "none"`. Use lag, snapping, inertia, or easing only when the interaction calls for it.
- Animate transforms, opacity, camera values, masks, media time, and shader uniforms. Avoid layout thrashing.
- Keep scene state explicit. Use a continuous state object for one journey or a small state graph for discontinuous chapters.
- Cap DPR and complexity, pause hidden work, dispose resources, and handle WebGL context loss.
- Keep critical copy, navigation, and commands usable without WebGL.
- Give every remote asset a reason and a fallback. Use only original, generated, user-owned, or licensed assets.
- Do not create objects, rebuild geometry, allocate render targets, or create tweens inside the render loop.

## Quality Contract

- The first viewport must communicate the subject immediately.
- The visual system must remain subject-specific when explanatory copy is hidden; retain primary typography when type is the visual medium.
- Establish a dominant silhouette and spatial hierarchy before surface detail.
- Let content determine scene grammar. Do not force every chapter into the same composition.
- Motion must change viewpoint, state, meaning, or reading order. Intentional stillness may create contrast or refocus attention when its purpose is explicit.
- Scroll and pointer input must produce visible consequence when presented as interaction; decorative response does not count.
- Static screenshots must remain composed at the opening, at least one intermediate state, and the ending.
- The opening must contain a subject-specific event and foreground, middle distance, and background when depth matters.
- Chapters must differ by more than copy, color, opacity, or primitive arrangement.
- Keep one authored system recognizable from opening to finale; the middle cannot collapse into generic cards or disconnected poster sections.
- Make the hero-to-second-section, middle, and closing joins share visible material or compositional logic.
- The finale must resolve the story rather than recolor the opening.
- The finale must remove or transform prior complexity and reveal a new state, artifact, decision, or understanding.
- Avoid accidental template fingerprints from previous projects or the starter.

## Completion Gate

Do not claim completion until all applicable checks pass:

- desktop screenshot at `1440x900` or larger;
- responsive screenshot around `390x844` unless the user explicitly excludes responsive work;
- original opening release scores recorded at `4/5` or higher in every dimension before full-story polish;
- copy-blackout and topic-swap tests pass for the opening and one intermediate state, with primary subject-bearing typography retained when applicable;
- every active chapter has a visible causal event and a composed still frame; any static or textual pause has a documented pacing or reading-order purpose;
- defining asset roles are implemented with authored local assets rather than blockout primitives;
- two complete screenshot review iterations were performed against the chosen direction and storyboard;
- nonblank visual stage confirmed by visible pixel variation;
- no incoherent overlap, clipped controls, unreadable copy, or horizontal overflow;
- no unexplained console, network, shader, or asset errors;
- entry, navigation, replay, audio/video, and pointer controls tested when present;
- slow, fast, reverse, and direct chapter navigation tested when present;
- reduced-motion and no-WebGL fallbacks usable;
- production build successful.

Report the original direction, opening release result, architecture, asset mixture, scene sequence, meaningful transformations, tested states, build result, and remaining limitations.
