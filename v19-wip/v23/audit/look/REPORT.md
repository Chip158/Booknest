# LOOK: the art director's audit (v23)

Seen in the present game: 148 outside views at 390x844, dsf 2 (sheets `p/s-*.jpg`, singles `p/a/`): October noon 30 places; winter morning, dusk, night, snow; spring noon, rain, dusk; summer noon, dusk, night. The game draws 1.5 pixels a point and stretches, so dsf 3 shows nothing more.

**Verdict:** Buildings, signs, dusk and night are already a picture book. Plain daylight is not: from March to November he walks between a flat green sheet, paper trees and an empty blue wall.

## What holds it back, worst first

1. **Lawns are a painted floor.** Lake, Needle, Maple Row, all lots: one bright texture, nothing stands on it (`p/s-sum.jpg`, `p/s-fall2.jpg`).
2. **Trees are folded paper.** Crowns of 5 faceted lobes (`ST.crownG`), firs of 5 smooth cones (`firTierG`). In spring a pink plastic lump fills the frame on the square (`p/s-spre.jpg`, second picture). The willow in the lake is a yellow jellyfish.
3. **Main Street has no tree**, though it is the street he sees most.
4. **Half of the picture is empty.** In spring and summer 61 to 62 % of the upper half is flat (blocks of 12 x 12 points with almost no change, `t/flat.py`).
5. **Noon light has no shape.** The sun stands so high that nothing throws a form on the paving, which fills the lower 40 % of every portrait picture.
6. **Every surface is one even colour**: long walls, roads, lawns.
7. Winter by day: large empty snow, smooth firs.
8. Lake shore: one soft brown band without stones. Leaves in the air have dark outlines and turn grey.

## The sample (runs; look at the pairs first)

`edits.py` + `veg.js`, `light.js`, `late.js`. Build: `bash build.sh NAME`. Ready: `sample/test`, `sample/pack`. `LK=A` or `LK=ABC` builds parts (B and C belong together).

| Pictures | |
|---|---|
| `p/pair-spring.jpg`, `pair-spring2`, `pair-summer`, `pair-summer2`, `pair-fall`, `pair-fall2`, `pair-winter`, `pair-winter2` | the same eight places, before above, after below |
| `p/ask-spr.jpg`, `p/ask-sum.jpg` | **the pair per season to show the owner** |
| `p/evening.jpg` | April 6:48 pm: today, new, new with stronger evening light |
| `p/s-F.jpg`, `p/s-n.jpg` | new in fog, rain and night |

**A. Leaves.** Real little leaves on every crown (`lkCrown`, 420 each), needle combs on the firs (`lkNeedle`), leaves on shrubs (`lkBushL`), hanging threads on the willow (`lkWillow`). Geometry in the existing `vegM`: no texture, no program, smooth edges, each leaf trembles. Built late (`LM.later('leaves')`, nearest cell first), hidden beyond about 60 units.
Fourteen street trees in the gaps of Main Street (`LKST` in `veg.js`), collision included.

**B. Living grass.** Tufts and flowers wherever the lawn is open, in three rings before the lens. They bend in gusts and give way to his feet and to Mocha. The graphics chip places them; the page only sends the camera and two positions. Where lawn is, the game finds out itself by looking at the town once from above (`LKX.mask`), so paths, stalls and lots stay free. In winter: dry stalks in the snow.

**C. Light with a shape.** Patch `lk` in all toon materials: slow cloud shadows over the town, and under round trees moving spots of sun instead of a blot. Patch `lw`: a broad wash of warm and cool over walls, roads and lawns. The noon sun stands lower (62 instead of 80 in `sun.position.y`), more sun, bluer shade.

**D. Sky.** A third, larger fleet of clouds higher up (one line in `pxSkyFS`).

### Cost (draws / thousand triangles, October noon, eleven views)

| | before | after |
|---|---|---|
| west | 129/186 | 133/259 |
| east | 109/119 | 120/200 |
| corner | 90/165 | 94/222 |
| café | 65/84 | 90/209 |
| Fog Street | 90/90 | 99/161 |
| gate | 71/78 | 75/158 |
| **square** | 128/220 | **141/314 (over 300)** |
| promenade | 43/73 | 54/143 |
| Needle | 40/55 | 50/131 |
| alley | 81/153 | 83/213 |
| lookout | 155/158 | 167/236 |

- People walk about, so views swing. January, Main Street west: 115/141 to 125/173.
- **Programs: +1** (`gr`, the grass): 77 to 78, in January 81 to 82. Also 2 to 5 small texture reads per pixel on toon surfaces. Not timed.
- Page: +23 KB plain, +9 KB zipped.
- Late work on the overloaded machine (load 11 to 16): leaves 64 to 303 ms in all, largest piece 4 to 42 ms; the look from above 80 to 195 ms **in one piece**. Start time was not measured.
- `FL.err`, `LUM.err`, `LKX.err` empty, no console errors in all four seasons, rain, fog and night.
- Flat share of the upper half: spring 62 to 57 %, summer 61 to 56 %, October 62 to 54 %.

## What to build

1. **Take A + B + C + D. L.** Still to finish:
   - Square under 300k: grass costs about 53k triangles even where no lawn is near. Make the three rings three meshes and hide each one without lawn (+2 draws).
   - The lawn map as a small picture in the page (or drawn in quarters) instead of one long piece. After lost graphics it must be drawn again (**not done**).
   - `fsAdapt`: grass to half as the first step down. Battery saver already switches grass and leaves off.
   - Walk Main Street with real touches: near trees turn the camera a little (seen at (-20, 3.5)).
   - Flowers are still a little large at his feet.
2. **The hill and the slope** (`lmslope`) have no grass yet: store height in the map. **S.**
3. **Lake shore**: stones, reeds in clumps, wet edge, lily pads in summer. **S to M.** Worst neighbour of the new grass.
4. **What the meadow gives him tomorrow. M.** Flowers open over days; he picks a bunch and it stands in the cabin; fireflies rise from the grass in July; clover to find; a path stays where he always walks. That is a reason to come back.
5. **Winter day: drifts with blue hollows, footprints everywhere, snow falling from boughs. M.**
6. **Sharper picture as a switch** (`tierPR` 1.5 to 2). **S.** Leaves and blades gain most from it. Only after his phone has shown the grass runs smoothly.

## What NOT to do

- No leaf pictures with cut-out edges: at 1.5 pixels they flicker, and they cost programs.
- No shadows thrown by single leaves or blades.
- No outlines, no paper grain, no paint filter.
- Do not lower the noon sun further: at 50 his own sidewalk lay in shade all day (I tried).
- Do not raise `LUM.cfg.day` in spring and summer: with .9 the foreground goes black (`p/evening.jpg`); .35 is right with the new trees.
- No tree in Drizzle Alley (-22.3, 7) or within 3 units of a street-name post: tried, both hide something.

## Questions for the owner (with pictures)

- `ask-spr.jpg`, `ask-sum.jpg`: "Shall spring and summer look like B?"
- `pair-fall.jpg`: he approved October by day. Ask before changing it.

## Honest gaps

- **No real phone.** The grass (about 110,000 small points a picture) and the extra reads are the risk.
- Wind, gusts, sun spots and bending grass were seen only in stills (`p/strip-wind.jpg`, weak proof).
- The fall pairs come from one step before the last build (one tree at (-22.3, 7) instead of (-38.8, 7.8), one at 58.8 instead of 57.2); the winter pairs have only the second difference. The camera turns by itself, so some "after" views look a little further left or right.
- Rooms, photos, the follow camera, High and Ultra, saves and Christmas Eve were not tested with the sample. In the present game I did not look at fog or October dusk.
