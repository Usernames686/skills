# Reference Reconstruction

Use this when a URL, screenshot, or recording defines the desired experience.

## Goal

Reproduce the reference's perceptual and interaction system while replacing its identity, wording, proprietary assets, and exact geometry. Fidelity means that a viewer recognizes the same kind of experience at the same moments, not merely a similar palette.

## 1. Observe Before Interpreting

Open the reference at desktop and mobile sizes when possible. Complete entry interactions, move the pointer, scroll slowly, scroll quickly, revisit transitions, and test sound or media controls.

Capture:

- entry/loading state;
- first stable viewport;
- the start, midpoint, and exit of each major scene family;
- one transition frame where two scenes coexist;
- final state;
- mobile opening and one mobile transition.

Record normalized scroll progress or section anchors for every capture. Do not compare unrelated moments.

## 2. Decompose The Experience

### Stage

- Is the main image 3D geometry, shader, video, illustration, DOM, or a mixture?
- Is the camera moving, is the world moving, or are both static while masks change?
- Does the scene occupy the full viewport, a crop, a portal, or several layers?
- What remains fixed while the world changes?

### Composition

- Primary silhouette and its percentage of the viewport.
- Horizon, vanishing point, viewing height, and protected empty space.
- Foreground/midground/background depth and occlusion order.
- Type position relative to the visual: over, behind, cut by, orbiting, or outside.
- Persistent anchors such as a character, mark, cursor, guide, or progress system.

### Motion

- Scroll-to-motion ratio and total scroll distance.
- Camera path: dolly, orbit, pan, roll, FOV, target, or cut.
- Object behavior: deformation, assembly, reveal, replacement, or parallax.
- Transition mechanism: tunnel, wipe, occlusion, match cut, portal, light shift, texture swap, or scene cut.
- Ambient motion speed and whether it pauses during reading.
- Pointer behavior and whether it changes inspection, direction, material, or only decoration.

### Material And Atmosphere

- Flat, painterly, photographic, physical, illustrative, or synthetic.
- Edge character: crisp, feathered, noisy, outlined, posterized, or depth-softened.
- Grain/noise location: geometry, texture, post-process, DOM overlay, or absent.
- Lighting direction, contrast range, fog, bloom, shadows, and color transitions.

### Content And Interface

- Chapter density and reading duration.
- Repeated content forms: scenes, notes, diagrams, specimens, clips, or panels.
- Fixed interface size, placement, state changes, and sound behavior.
- How mobile changes order, viewpoint, controls, and assets.

## 3. Infer The Technique Without Copying Source

Choose a legal, maintainable mechanism that produces the same perception:

| Visible behavior | Possible implementation |
| --- | --- |
| Layered illustrated landscape | generated/authored images on planes, depth maps, displacement, parallax |
| Camera travels through repeated forms | instanced geometry, spline camera, portal scenes, LOD |
| Painterly animated surface | video texture, animated texture atlas, shader distortion, generated frame sequence |
| Graphic character in a 3D world | alpha plane, sprite, billboard, rigged GLTF, illustrated cutout |
| Scene changes behind a stable subject | multiple scenes/render targets, texture swap, occlusion wipe, match cut |
| Circular or diagrammatic chapter | SVG/DOM overlay, orthographic Three.js, Canvas 2D, hybrid composition |
| Grain across every medium | one controlled post-process or overlay, not unrelated noise layers |

Do not assume WebGL must generate every visible pixel. Hybrid techniques often achieve higher fidelity and stronger authorship.

## 4. Write The Fidelity Brief

Separate constraints from opportunities:

```text
Must-match invariants:
- 3 to 6 relationships whose loss would change the experience

Free variables:
- subject, copy, identity, exact geometry, palette variations, asset replacements

Scene sequence:
- state, visual job, camera/object change, transition in/out

Asset and technique plan:
- asset, source/license, format, rendering method, fallback

Unavailable/proprietary elements:
- what cannot be reused and the perceptual replacement

Matched screenshot states:
- viewport, section/normalized progress, expected focal event
```

Limit must-match invariants to the defining relationships. Too many invariants turn adaptation into cloning and suppress useful invention.

## 5. Build In Fidelity Order

### Pass A: Spatial Blockout

Use plain materials and low-detail assets. Match:

1. silhouette;
2. scale and crop;
3. camera and horizon;
4. text/visual relationship;
5. scene timing.

Do not polish shaders while these are wrong.

### Pass B: Material World

Add the asset mixture, lighting, texture behavior, depth, masks, and transitions. Preserve the blockout composition.

### Pass C: Editorial And Interaction

Refine typography, fixed interface, pointer, sound, pacing, responsive recomposition, and fallback states.

## 6. Run A Matched-State Delta Review

At every captured state, compare reference and implementation in this order:

1. dominant silhouette;
2. spatial hierarchy and focal path;
3. camera/viewpoint and depth;
4. transition phase and timing;
5. material/lighting/color;
6. typography and interface;
7. micro-detail.

Name the three largest visible differences, fix them, and recapture. Repeat until remaining differences are intentional, legally necessary, or explicitly documented.

Reject these false matches:

- same colors but different spatial experience;
- same large type but no comparable scene staging;
- one abstract object standing in for a multi-scene world;
- random particles standing in for authored texture or atmosphere;
- repeated fades standing in for camera travel, portals, or match cuts;
- desktop mimicry with a generic stacked mobile page.

## 7. Preserve Creative Freedom

The reference controls relationships, not every implementation choice. Once the must-match invariants are satisfied, allow original geometry, generated assets, copy, pacing details, interactions, and responsive solutions to improve fit for the new subject.

Do not copy logos, text, proprietary models, downloadable site assets, source code, or living-brand trade dress.
