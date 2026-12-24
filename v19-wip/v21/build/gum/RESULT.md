# RESULT job gum: Bubblegum Alley (after the critic's round)

Files: `index.html` (md5 in `w/final.md5`), `BA-gum.png` (12 pictures, before above, after below), `BEST.png` (five phone pictures for the owner), `src/` (sources; `v.sh` builds, `tm.sh` makes the merged look-copy), `PROGRESS.md`. The builder's own report is in `w/RESULT-builder.md`.
**No line outside my two GUM blocks differs from base2** (compared again by script), so the merge is only the two blocks.

`BEST.png` is taken from the test copy `tm/`: this file merged with the finished `market` copy and the new people. The first and third picture use a photo lens, the second and fifth the real walking camera, the fourth is the real panel after real touches. `ts/`, `tm/`, `t/`, `ti/` must never be merged.

## What was wrong, worst first, and what I did
1. **A fault for the whole town, not in the report.** `GUM.see` existed twice; the second one broke the first, and the loop that lets buildings, roofs and trees step aside stopped with a silent error in every frame. Anywhere in town a tree or house could hide him. Found by reading and proven: at a fir (45.9,-70.2) base2 thins the tree, the builder's file did not, now it does again. `FL.err` must be empty; `check.sh` does not look at it.
2. **He walked through a doll's house.** The game cuts away everything up to 7 units before the lens. In here that took the ceiling, the bricks over the arch and the arch itself: sky and floating plates over his head. Now, while the line from the lens to him runs through open air, nothing is cut. Ceilings wear the wall sheet, the arch wall has an inside, the camera flies a little flatter in the covered way and fits under the arch. This changed the place more than anything else.
3. **The gum read as pale gravel.** Less grey, more colour, a third of the pieces pulled down by their weight, wet shine, 560 strands, dark old gum instead of red brick between the pieces, softer edges close up.
4. **Letters and drips looked like bones.** The rope twisted half way in upright strokes. Fixed; they are soft rolls now. Own fresh gum is brighter, white keeps its shape, his string is smooth.
5. **The sign hung in front of the lit box office, and across his head.** Looking at the merged copy showed that a sign over the arch would hide behind the market's canopy. So: a round pink enamel sign on the left foot of the arch, seen from the street, never in the way. ("Mind the wall" is gone.)
6. Smaller: marquee name cut by the last beam; ducts over the marquee; postcard's last letter behind the gum; grey strip as gutter (now bricks); blank blocks behind the barred windows (now jars, bread, pickles); odd shapes in the bridge windows (now curtains); black gap over the windows; bare corner of the court (posters); he could lean into the court's back wall; the market took a corner of the arch with it when it stepped aside.
7. New life: single drops off both edges of the long roof in rain, giggles behind the theatre doors on show nights, a far gull by day.

## Numbers (phone tier, winter 13:00)
| | Asked | Is |
|---|---|---|
| Shader programs | none new | 83, as base2 |
| View east in the alley | 190 draws / 250 k | 84 / 168 k (base2 189 / 269 k) |
| View east at the mouth | 190 / 250 k | 88 / 199 k (base2 197 / 289 k) |
| Before the arch, merged with market | house limit 380 / 330 k | 113 / 306 k |
| From the promenade, merged | 380 / 330 k | 212 / 304 k |
| **Market corner** | 150 / 240 k | **104 / 265 k** (base2 98 / 215 k) |
| **Own triangles** | 30 k | **gum 29 k plus about 46 k in the town's batches** |
| **New code** | 60 KB | **113 KB** |
| **Painting the gum** | 250 ms | **0.6 to 0.9 s**, in 4 ms slices after the start |
| Start, processor time | +50 ms | +51 on the final file; +62 and +94 on two builds shortly before (crates and jars cut after that) |

Other views, base2 -> mine: main west 122/157 -> 127/184, main east 132/195 -> 129/203, cafe 128/292 -> 127/306, fog street 114/150 -> 120/182, promenade 57/113 -> 59/139, alley west 81/181 -> 88/191, square, gate, needle, lookout the same. (View counts from the build one small step before the final one: two or three jars and the crates' worn letters changed.)

## Checks on the final file
`check.sh` (`w/chk12.log`): syntax, no `__ev`, 1 / 9 / 15 / 21 h, three saves, phone tour: no errors, no owned thing lost. In the two month-old saves the diary gets shorter (160 to 145-148) and short lists lose one or two entries; one run also dropped `interests.rides`. The builder measured the same in base2; I did not repeat that. 60 pieces in two saves and nonsense in the field: fine (one build before). Hide rules: `seen.js` (232 places) and `hall.js` (963 looks) found nothing left out by mistake, run before the last steps.
Walked by real stick upright: day, dusk, night, rain, snow, fall, spring. On its side (844 x 390): only a fall day and 20:42 in rain. Gum stuck by touch: blob, heart, star, string, letters.

## Still wrong or not done, honestly
1. The bold rows above are over budget. First to cut: shed and patch 5 k, court 5.7 k, theatre 13 k.
2. Nothing was seen on a real phone, and nobody has listened to the sounds. "Would a Seattle person name it?" was not asked to anybody; I judged from what I know of the place, not beside a photo.
3. In portrait he sees the wall from the side while walking (the camera turns along the alley); face to face only in the panel or with the phone turned.
4. When he stands right under the arch the camera is close (3.7 to 4.5 units), because the market keeps it out from under its canopy.
5. Words on the walls are hard to read while walking past. Neighbours still do not pose or stretch; Mocha holds no arm across himself; steam, breathing curtain, echo of steps are missing.
6. Seen from the court in fall, a maple can stand between him and the camera (it thins around him).
7. **Owner's choice:** at most 60 pieces, so the oldest one goes. The card also says "never disappears"; both cannot hold.
8. Flower boxes on the right wall of the covered way belong to the old market shell. They are gone in the merged copy.

## For the merge
- `market` and `gum` merge without conflict (`src/tm.sh`). After it, look at the arch from the street and walk in once.
- I wrap `flCam` (near plane, only between the walls), `ctlOcc` (tilt in the covered way), and cut the market's step-aside box at z -21.6 and x -46.42. If the hall ever gets a real opening to the alley, `GUM.shut` must know it.
- **For everybody: look at `FL.err` after each merge.** It must be undefined.
- My sign rows are full (447 of 448).
