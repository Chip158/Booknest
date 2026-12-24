# v21 `homes`: critic pass

I played the finished build at 390x844 from where he walks, looked at every picture at full size, fixed what I could inside the HOMES blocks, and reran the checks. All my edits are in `tests/src/hA.js` and `hB.js`. `edits.py` is unchanged, and `python3 tests/src/splice.py` rebuilds `index.html`. A diff against `builder-final.html` shows changes only between `// ==== V21 HOMES A ====` and its END marker, and between `// ==== V21 HOMES B ====` and its END marker. My scripts, logs and working pictures are in `tests/critic/`.

## Checks (final file)
| Check | Result |
|---|---|
| `node --check`, no `__ev`, `BOOT.done()` last | ok (`tests/critic/check-final2.log`) |
| Smoke at 1, 9, 15, 21 | errs [] each |
| Three saves | nothing lost. save14 lost 0. save60 lost 0: it shrinks `f8q 2>0`, and in one run `mbox 2>1`, and base2 shows the same. save-v18 lost 0 |
| tour.js at 390x844 (Dec 22, save14) | ALL errs [], programs 83 |
| Shader programs (`tests/critic/progs.js`; boot, six walking views, his room, Wendell's room, out again) | Oct 13:00: 76. Oct 20:00 rain: 77. Oct 22:00 night: 77. Dec 13:00 snow: 83. Dec 17:00 dusk: 83. Apr 13:00: 77. Base2 gives **exactly the same numbers**. The one program that compiles after boot (76 to 77, or 82 to 83, at the first walking view) also happens in base2, so it is not ours. The maximum is 83. |
| meas.js, Oct 20 13:00, save14 (`tests/critic/meas-t*.log`) | mocha-gate **171 / 240 k** (builder 171 / 253 k, base2 167 / 227 k). The other views match base2 within noise. "square" jumps between 81/171 k and 151/231 k in both builds |
| Glows / pools | 368 / 139 (base2 368 / 137; +2 is within the allowance of 6 / 4) |
| Boot, CPU of the page (cpu.js, 5 pairs) | base2 median 1717 ms, homes 1765 ms: **+48 ms** (budget 50) |
| New code | file +54.8 KB over base2 (budget 60) |
| Trees (cmp.js) | 285 and 285, none gone, none new |
| JS heap after a forced GC (CDP `HeapProfiler.collectGarbage` x3, Oct 20 13:00, save14, 6 s after shown; `tests/critic/heap.js`, two runs each) | **base2 82.0 / 82.1 MB, homes 85.7 / 85.2 MB (+3.4 MB)** |

About the heap: the homes job adds about 3.4 MB. Of that, about 1 MB is the geometry of our own parts (42 meshes). I keep those arrays on purpose:
- `pf` re-bakes from the source meshes when something changes.
- The porch peel rewrites their index arrays.
- Context loss needs them.

The batch arrays are already freed (`B.clear()` after build), and the door-atlas canvas is shared. I found nothing big that is safe to free. The jump from about 200 MB to 290 MB in the joined town does not come from this job.

## Findings, by severity, and what I did

**High**
1. **The gate view was 253 k triangles against the plan's 225 k.** I cut it to **240 k**, with 171 draws and the same door view:
   - **The pink bungalow is now a part of its own.** It shared a town batch chunk (36 x 36 cell, x 0–36, z 36–72) with Wendell's house. That chunk's bounding sphere reaches into the gate frustum, so it was drawn in full from his gate (3.5 k in base2, 14 k after the builder). It now has its meshes flagged `dyn`, so `pf` leaves it whole and the porch roof still peels. I checked that: `porch:pink` peels on 8 parts. It is culled by its own sphere.
   - **Wendell's woodpile, barrel and feeder** are a small part of their own in WORLD, for the same reason. Adding them to his place group instead had widened his merged place, which then drew in the side view. The logs are now 6-sided (was 7).
   - **His two gable fronts** (kitchen tall window with moon shutters and flower box; bedroom arch window with ghost shutters) are separate `dyn` parts `hmShellLw` and `hmShellRw`. They are 6 to 14 to the side of the door and are culled at the gate. Before, `pf` had merged all three shell parts into one mesh (r 16.9), so the builder's three-part split did nothing.
   - **Tried and reverted:** the two arched middle windows as a part. Their joint sphere is always in view, so it cost +3 draws.

   **Still over:** 240 k against 225 k. Base2 already shows 227 k from this camera, and our share is +13 k (builder: +26 k). The rest of the house is in view or is hidden by big spheres. Going further means a plainer door view or cutting kit internals (the `K.win` shutters and the `K.roof` shingle rows), which are not mine.
2. **The door was not pointed.** With the leaf's springing at 2.36 the two arcs met as a semicircle, and the keystone hid the rest. It is now an **equilateral lancet**:
   - Leaf `HMLEAF.ys` is 1.675 and the frame springs at 2.295.
   - The keystone is raised and narrowed so the tip shows.
   - The top fern hinge was moved in, shortened and lifted above the ghost window, so it stays on the arch and no longer crosses the window. The first lowered version did cross it; I fixed that too.
   - Head clearance at the body's shoulders (x ±.5) is 2.9 or more (BODY.doorH 2.7).
3. **His back and side windows showed blank plum panels.** The old painted wall sits just behind `hmBack`'s boards and hid the sashes and glass. The windows now stand .1 proud with a shallow reveal. Glass, sashes and the dark room show from the back walk.

**Medium**
4. **Wendell's front was still the old painted texture** (a big plain yellow wall) under a flat prism roof. Both are within the card (`cottage()` and its style). Now, in `hmWendell`:
   - lap boards over the front, with the door's opening kept (the painted texture stays underneath because it holds the opening);
   - two real 4-light sash windows, on the living and hall slots, and corner boards;
   - a shingle `K.roof` gable with board gable walls in place of the flat prism, which is removed;
   - the builder's roof patch reseated on the new pitch.

   All of it is in his shell part, so it fades with his cut-away and takes snow.
5. **Porch goods could be walked through.** Juniper's coffee sacks, Sol's easel, Rosalind's two chairs and Tabitha's umbrella now have `V21.seg` boxes. The way to each front door stays clear.
6. **The nest "pop".** On this machine the nest is built at about 0.86 s, well before `BOOT.shown` (about 4.3 s), so there is no visible pop. On a fast phone the town could show before 1.2 s, so `hmNestLate` now also runs on the first tick after `BOOT.shown`. It is built at most once, and no frame of the room is drawn without it after the town shows.

**Low, added from the card**
7. **A winter snowman beside the pink bungalow**: coal eyes, carrot, stick arms, a plum scarf. It is solid. The bungalows are 60 apart, so "between" them has no single spot.

## What remains (honestly)
- **Gate view: 240 k triangles** against 225 k (see 1). **Side view:** walk.js reads 238 to 262 draws and 280 to 286 k triangles, against 220 / 265 k. Base2 is about 223 to 241 draws and 261 to 266 k from the same spot, so the side view was over before this job and still is.
- **Steps .45 / .22** (not .15) and **the door in a projecting vestibule** stay as requests for `floorAt` and `HOCC`, which are not owned. It reads as a little gothic porch with the veranda either side, not a box stuck on.
- **Not built, and not reachable from the HOMES blocks:**
  - Mocha sitting on his step or sweeping, Wendell on his porch, Tabitha reading in the rain. There is no socket for his weighted candidates in our blocks, and I did not touch G.act, G.target or G.mode.
  - Running gutters and drops from the veranda: these need the rain particle code.
  - Violet smoke for Willa: the chimney smoke colour is fixed grey in the `FXP` loop. This is a request.
- **Snow on the bungalows' shingle roofs is faint.** It is the same in the builder's build (only the fascias whiten).
- **The back of his house** is boards plus three windows. It is no longer more than one third plain, but it is the plainest face.
- In the room views the near floor is large. The chalk outlines and the rug carry it.

## The card's list
| Item | Pass/fail |
|---|---|
| Pointed coral door 1.9 / 3.3, iron fern hinges, ghost window glowing only when he is home after dark, ghost knocker 1.25, slot .9, grey-lilac stone .3 deep | **pass** (pointed since this pass) |
| Two steps .15 | fail (.45 / .22, needs `floorAt`) |
| Mat, boots, umbrella stand, wall lantern at x 1.6 with his light | pass |
| Gate: low iron lanterns, iron name plate with a ghost, roses by season | pass |
| Three volumes, plum, lace, shingles, bent witch hat, two crooked chimneys, moon/ghost shutters | pass |
| Windows dark when he is out, honey when in, none by day | pass |
| 12 k triangles / 4 draws for the house | fail (about 20 k in view; gate 240 k, 171 draws) |
| Nest, dust sheets, boxes in his writing, chalk outlines, radio on the floor, lighter panelling, one thing a day | pass |
| Willa: lean, moss, round window, bay, dormer, pot glowing green, broom, bees, crow | pass. Violet smoke fails (request) |
| Bungalows: full porches, tapered posts, 4-over-1, 2.6 doors, dressing, light by who is home | pass |
| Wendell: cross gable, cat lamp, roof patch, woodpile, barrel, feeder, steam, shovelled walk, inside | **pass** (the front is real boards and windows now) |
| Rain gutters / drops, Willa's rain chain moving | fail (not built) |
| Snowman | pass (beside the pink bungalow) |
| People: Mocha on the step / sweeping / waving, Wendell on his porch, Tabitha reading | fail (behaviour; play/life jobs) |
| Holiday strings follow the new front | pass (Dec pictures) |
| Budgets: gate 190 / 225 k, side 220 / 265 k, rooms 60 draws | gate draws pass, gate triangles fail (240 k). Side fails (it failed before this job too). Rooms pass (47 day 14, 38 new game, 51 save60) |
| Programs ≤ 83, glows ≤ 6, pools ≤ 4, boot ≤ 50 ms, code ≤ 60 KB | pass |

## Pictures
- `shots/final-BA-homes.png`: base2 above, this build below. Same cameras as `BA-homes.png`: snow 13:00, fall 13:00, spring 13:00, dusk 17:00, rain 20:00 at his house, and the pink house in fall.
- `shots/final-proof-mocha.png`: his door by day, up close, dusk, night (the ghost window lit, he is home), snow (wreath on the door), spring, the side of the yard, and the back walk.
- `shots/final-proof-neighbours.png`: pink by day, pink in snow with the snowman, blue, Wendell by day and in snow (the new front), Willa by day and at night, pink at night in rain.
- `shots/final-proof-room.png`: his room on a new game at 20:00 (wide and living), day 14, save60, and Wendell's fireplace.
- The single pictures are `shots/proof/c-*.png` and `shots/ba/c1-*.png`.
