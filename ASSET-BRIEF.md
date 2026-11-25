# PDI Pro: Prompt pack (GPT image + Omni Flash video + Blender)

Save every file into `public/assets/` with the **exact file name** shown. The site picks it up automatically.

---

## Step 0: Make the "master car" first (most important)

Every image must show **the same car**, or the page won't feel like one story. Generate this first, then **attach it as a reference image** to every later prompt and add: *"Use the attached image as reference: exactly the same car, same colour, same design."*

**A0 · `master-car.png`** (GPT image, 3:2, not used on the site, only as the reference)
```
Studio reference sheet of one modern premium mid-size SUV, original design, no brand logo, no badge, no text on the car. Metallic graphite grey paint, black alloy wheels with five twin spokes, slim LED headlights, black roof rails, tinted windows. Shown three times on a seamless black studio background: front three-quarter view, side view, rear three-quarter view. Warm amber rim light from behind (#FF9A4A), cool white soft key light from the front right, glossy black floor reflection. Photoreal, automotive commercial photography, ultra detailed, sharp focus.
```

**Style line, added to the end of every prompt below:**
```
Photoreal automotive commercial photography, dark premium mood, black and graphite tones, warm amber rim light, cool white key light, high contrast, ultra detailed, no text, no watermark, no brand logos.
```

---

## 1. Hero (built last, but the assets come first)

> **For the hero I recommend Blender instead of AI video** (see the Blender section). AI video can't make the solid orbit and the X-ray orbit match frame for frame, and the scroll effect needs that. If you still want to try AI, use these:

**H1 · `hero-solid.png`** (GPT image, 16:9)
```
The SUV from the reference standing on a circular glowing turntable platform in a dark luxury car showroom, front three-quarter view from eye level, car centred with empty space around it. Thin warm light ring around the platform edge, polished black floor with reflections, blurred glass walls and soft bokeh lights in the background.
```

**H2 · `hero-xray.png`** (GPT image edit of H1)
```
Edit the attached image: keep the exact same car position, angle, platform and background. Turn the car body into a transparent X-ray cutaway: glass-like body shell with white edge highlights, visible engine block glowing warm orange, battery, thin glowing wiring harness, black leather seats, brake discs visible through the wheels. Technical visualisation, photoreal.
```

**H3 · `hero-orbit-solid.mp4`** (Omni Flash, image-to-video from H1, 8 s, 16:9)
```
Slow smooth camera orbit around the car on the turntable, 180 degrees, constant speed, camera at eye level, car stays centred and the same size, no cuts, no zoom, no other motion, cinematic lighting, reflections moving on the floor.
```

**H4 · `hero-orbit-xray.mp4`** (Omni Flash, image-to-video from H2, same prompt as H3)

**H5 · `showroom-bg.jpg`** (GPT image, 16:9)
```
Empty dark luxury car showroom with no car, polished black floor, tall glass walls, soft warm bokeh lights in the distance, a few thin linear ceiling lights, lots of dark negative space in the centre.
```

---

## 2. Why PDI: damage slider

**W1 · `why-clean.jpg`** (GPT image, 3:2)
```
The SUV from the reference parked in a clean modern vehicle delivery bay, exact side profile facing right, whole car visible with space around it, bright even lighting, perfect showroom paint, grey epoxy floor, white wall with subtle light strips.
```

**W2 · `why-flaws.jpg`** (GPT image **edit** of W1, framing must stay identical)
```
Edit the attached image. Keep everything identical, same framing and lighting, but add subtle realistic defects a buyer would miss: slight colour mismatch on the rear door (repainted panel), a fine 4 cm scratch on the front bumper, a small dent on the front fender, a slightly scuffed rear tyre sidewall. Subtle, believable, not exaggerated.
```

**W3 · `inspector-tablet.mp4`** (optional, Omni Flash, 6 s)
```
An Indian car inspector in a black polo shirt with small white "PDI PRO" text on the chest slowly walks along the SUV holding a tablet, scanning the body, slow push-in camera, dark premium showroom, shallow depth of field.
```

---

## 3. Process road

**P1 · `car-top.png`** (GPT image, transparent background, 2:1)
```
The SUV from the reference seen exactly from above (top-down bird's-eye view), pointing right, whole car visible, isolated on a transparent background, soft shadow underneath, headlights on.
```

---

## 4. Services: floating parts (all with transparent backgrounds, 1:1, 1600 px)

Add to each prompt: *"isolated on a transparent background, floating, three-quarter angle, studio lit with warm amber rim light, photoreal product render."*

| File | Prompt |
|---|---|
| `part-engine.png` | `Modern turbocharged car engine block, black and chrome, intake manifold and belts visible` |
| `part-battery.png` | `Premium car battery module, matte black casing, glowing orange terminals, subtle wiring` |
| `part-door.png` | `Single SUV front door shell in metallic graphite grey paint, glossy reflections` |
| `part-seat.png` | `Premium car front seat, black leather with tan stitching, headrest, side bolsters` |
| `part-brake.png` | `Ventilated brake disc with a matte black performance caliper, slightly glowing edge` |

---

## 5. Interactive car model

**M1 · `model-xray.jpg`** (GPT image, 2:1, **no labels or text**)
```
The SUV from the reference as a transparent X-ray cutaway, front three-quarter view from slightly above, centred with empty dark space around it: glass-like body shell, engine glowing warm orange, battery, wiring harness, seats, brake discs and tyres visible. Dark studio, soft floor reflection. No labels, no text, no UI.
```

**Close-ups** (GPT image, 16:9), one per part:

| File | Prompt |
|---|---|
| `zoom-engine.jpg` | `Close-up of a new SUV engine bay, an inspector's torch beam lighting the engine, gloved hand checking a fluid cap` |
| `zoom-electronics.jpg` | `OBD diagnostic scanner plugged in under a car dashboard, tablet beside it showing a diagnostics screen with green check marks` |
| `zoom-body.jpg` | `Paint thickness gauge pressed against a graphite grey car door, digital display showing a reading, close-up macro` |
| `zoom-interior.jpg` | `Modern SUV interior at dusk, lit infotainment screen and climate controls, black leather, soft ambient lighting` |
| `zoom-brakes.jpg` | `Brake disc and black caliper seen through a black alloy wheel, close-up, torch light` |
| `zoom-tyres.jpg` | `Gloved hand measuring tyre tread depth with a gauge, DOT date code visible on the sidewall, close-up` |

---

## 6. Report

**R1 · `report-car.jpg`** (GPT image, 16:10)
```
The SUV from the reference, clean front three-quarter view in a bright modern delivery bay, catalogue photo style.
```

---

## 7. Why choose us

**T1 · `tech-portrait.jpg`** (GPT image, 4:5)
```
An Indian automotive inspector in a black polo shirt with small white "PDI PRO" text on the back, standing beside the white version of the SUV in a warm-lit luxury showroom, holding a tablet, seen from behind and the side, cinematic, shallow depth of field.
```

**T2 · `tech-portrait.mp4`** (Omni Flash, image-to-video from T1, 6 s loop)
```
Almost still cinemagraph: only the tablet screen glow flickers and the reflections on the car shift slightly, the person barely moves, locked camera, seamless loop.
```

---

## 9. CTA

**C1 · `cta-drive.jpg`** (GPT image, 21:9)
```
The SUV from the reference driving away on a winding mountain highway at dusk, seen from behind, tail lights glowing red, snowy peaks and orange sky, guardrail on the right, car on the right third of the frame, dark empty space on the left for text.
```

**C2 · `cta-drive.mp4`** (Omni Flash, image-to-video from C1, 8–10 s)
```
Slow tracking shot following the SUV from behind as it drives along the mountain road, tail lights glowing, gentle camera movement, cinematic dusk light, seamless loop, no cuts.
```

---

## Blender (recommended for the hero)

Blender gives a **frame-perfect** solid orbit and X-ray orbit, which AI video can't. What I need:

1. **A 3D car model**: a generic modern SUV with no brand badge, as `.glb`, `.fbx` or `.blend`. It can be free under CC-BY (Sketchfab) or bought (CGTrader, around $20–80). Check that the licence allows commercial use.
2. **Blender open** with the MCP add-on enabled and connected, so I can control it from here.

With that, I'll build the scene: turntable, showroom lighting, a solid paint material and an X-ray material. I'll render a 120-frame 180° orbit twice (solid and X-ray, identical camera), plus a top-down car (`car-top.png`), and if you like the floating part renders.

---

## Priority

1. **A0 master car** (needed for everything else)
2. W1 + W2 (damage slider)
3. Part cut-outs ×5
4. M1 + the 6 close-ups
5. C1 + C2 (CTA)
6. T1 + T2, R1, P1
7. Hero: Blender (or H1–H5)
