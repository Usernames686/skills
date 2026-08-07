# Media Selection

Choose the medium from the visible job. The highest-craft result often uses WebGL to animate authored material rather than asking WebGL to invent all visible detail.

## Selection Questions

Answer these before choosing the engine:

1. What must the viewer inspect: a real product, person, place, image, object, material field, diagram, or text?
2. Does the defining event require real temporal detail, camera depth, local material response, or only graphic state?
3. Which assets already exist, and which can be generated or commissioned?
4. What must remain crisp and semantically readable?
5. Which interaction changes meaning rather than adding decoration?
6. What is the fallback when the primary medium fails?

## Architecture Matrix

| Visible job | Strong default | Use WebGL for | Avoid |
| --- | --- | --- | --- |
| Authored illustration or collage | layered 2.5D planes and masks | crop, parallax, local displacement, depth, transition | repainting the image with primitives |
| Real character movement | video, image sequence, rigged model | compositing, depth, material treatment | pretending a still cutout has a full walk cycle |
| Product inspection | GLTF, high-resolution images, turntable sequence | camera, material, hotspots, comparison | dark atmospheric crop that hides the object |
| Painterly temporal surface | video texture or authored sequence | synchronization, masks, subtle distortion | blur-only “fluidity” |
| Volumetric or optical field | fragment shader or raymarch | the primary field itself | adding a literal dashboard or unrelated object |
| Data or system relation | SVG, Canvas, DOM, or orthographic scene | large-scale state transitions | random particles in place of information |
| Editorial typography | DOM/CSS/SVG | masks, texture reveal, spatial compositing | rendering critical copy only inside canvas |
| Controlled destruction | authored fragments, simulation, or image sequence | instancing, force fields, resolution states | generic explosion with no before/after meaning |

## Authored Still And 2.5D

Use when the still image already carries the desired craft.

Possible layers:

- clean background plate;
- transparent subject or object;
- foreground occluder;
- shadow or contact matte;
- atmospheric or ink pass;
- typography and chrome in DOM.

Keep each layer's job explicit. Use cover crop based on source and viewport aspect. Preserve alpha edges, texture resolution, and color space. Use deformation sparingly and keep the subject recognizable.

Create process depth through camera-relative scale, occlusion, masks, local material change, scene replacement, or authored afterimages. Do not simply float the cutout with pointer coordinates.

## Image Sequence Or Video

Use when the eye will judge motion quality:

- walking, running, facial performance, cloth, smoke, liquid, product rotation, disassembly, or complex transformation;
- a reference effect with specific timing and silhouette changes;
- painterly animation that would look synthetic if regenerated procedurally.

Map scroll to frame or media time directly when causality should be exact. Preload enough frames for the opening, show a stable poster while loading, and cap memory. Use transparent video only when browser support and file size are acceptable; otherwise composite a keyed or matted sequence.

## GLTF Or Three.js Object

Use when viewpoint, depth, lighting, or material inspection defines the experience.

Check:

- model scale and pivot;
- texture resolution and color space;
- animation clips;
- camera and target;
- lighting and environment;
- reduced-motion pose;
- loading and model failure.

Do not use a low-detail primitive stand-in as the final subject when the model is the product.

## Shader Or Raymarch Field

Use when the field is the visible subject: interference, volume, refraction, optical material, fluid boundary, distance field, or full-frame transformation.

Define the material claim before shader technique:

```text
What the field is:
How it changes:
What the pointer or scroll reveals:
Why a still image or video is insufficient:
Screenshot-safe state:
Fallback material:
```

Tune broad silhouette, contrast, edge character, and focal path before adding grain, bloom, fog, vignette, Fresnel, or chromatic effects. Blur and bloom cannot substitute for form.

## Hybrid Stage

Use a hybrid only when each layer has one owner:

```text
Background:
Primary subject:
Foreground or occlusion:
Typography:
Interaction:
Transition:
Fallback:
```

Do not duplicate the same visual across DOM, Canvas, and WebGL merely to create complexity. Keep one active render loop and synchronize all media through explicit state.

## Asset Commissioning

When a missing asset determines quality, ask for or generate it early. Specify:

- exact subject and viewpoint;
- clean plate versus subject layer;
- target crop and aspect ratio;
- transparency or chroma key;
- lighting and palette relationship;
- forbidden text, logos, and decorative framing;
- sequence count or video duration when motion is required.

Generate assets to support composition, not to decorate a layout that is already structurally weak.

## Selection Failure Check

Reconsider the medium when:

- the defining subject is not inspectable;
- the animation exposes missing frames or fake anatomy;
- the reference depends on material behavior the chosen engine cannot reproduce;
- the hero works only because of blur, darkness, or bloom;
- the fallback becomes unrelated to the main composition;
- most effort goes into technical novelty rather than the visible relationship.
