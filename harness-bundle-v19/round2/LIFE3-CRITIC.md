# LIFE-3 critic pass

I played the builder's build (builder-final.html) and took my own 390x844 shots at 13:00 and 21:00 of grocery, petstore, records, nursery, studio, arcade, evergreen, lantern, cafe, bookstore, home and cabin. I also shot Mocha's bedroom window at 13, 18, 21 and 23 and looked at every picture at full size. My working shots are in crit/.

## What I found (worst first)
1. **The "cream bead" rooms were not cream.** Grocery, petstore, nursery and studio got rsWallTex('bead') without an upper colour, so the default plaster #A9765E and band #7A4E3E covered about 80% of each wall. Every dressed room came out the same heavy rust brown on an orange floor. That breaks the spec ("cream bead walls", "one cream surface") and the rooms lost their identity. Evergreen (plank) had the same rust upper wall, and the arcade and lantern had a rust frieze over their plum dado.
2. **Hanging lamps looked switched off.** In RS rooms, rmPrep moved the lamp parts into the room's LIT material, and rsTick scales that to 0.7 by day. The result: fxGlobe3 globes were flat grey discs, the old pendant shades were dull tan by day and night (they had been glowing white), and the lamps in the lantern shop looked dead.
3. **Pet shop basket hid the cat.** One hanging basket (0.9, 2.8, y 4.8) sat exactly over the cat-tree pedestal in the first phone frame.
4. **Known leftovers:** the record disc on the shop roof showed inside the shop; halos of side-wall sconces did not hide with their wall; the home's hanging lamp was not in p.pend.
5. Smaller things: the cats are lit by a pool that clips the cat-tree top in red, and the honey floor runs quite orange under warm light.

## What I fixed (work/inline.js and work/main.js, rebuilt with work/build.py; index.html = build output)
- **rmWallMat:** when an upper colour is given (any style except walnut), the frieze band above the picture rail is repainted as that colour × .74, so the top of the wall darkens softly into the void.
- **Wall colours:** grocery cream #DCC6A6, petstore warm cream #C9AF92, nursery sage #BFC7A0, studio putty #BCA894, evergreen oat plaster #C8B08E over the planks. Arcade and lantern now have deep plum bands instead of rust.
- **Hanging lamps:** RS rooms use the shared, unscaled RMW.litM (×.9, so a shade does not clip). Old pendant shades are #FFF0CC. Lamps now read as lit by day and night. There is no new program (same MeshBasic+vertexColors), and it is prewarmed as `rm.lit`.
- **Pet shop:** the basket moved to (3.3, 1.7). The pets pool went from .45 to .3. Non-flat #fffaf2 parts became #E2D2C0.
- **Record disc:** byId.records.spin is hidden while IN.pid is records. It runs in the 6 Hz rmTick job, so it can lag by up to 1/6 s, which is covered by the door fade.
- **Side-wall halos:** inRoom is wrapped (it calls the original first). RS halos within .9 of a side wall (and not at the back wall) follow the visibility of their rmWall group, and they are restored on leave. Verified with a forced flip (alpha 0.4 → 0 → 0.4 in cafe and Wendell's).
  - In normal play only right walls ever hide, and no RS room has a right-wall halo. So this guards a case that is rare today.
- **Home hanging lamp:** the study's globe3 now gets its own merged mesh in p.pend (home pend: 1 lamp). This works by letting the host-merge path mark lamp parts and by wrapping rsHome. The pendant merge was refactored into rmPendOne.
- **Cabin:** it has no hanging lamps by default (only the floor lantern), so there was nothing to add to p.pend.
- **Test hooks:** `__mocha.life3().halo` and `.disc`, plus `__mocha.life3.haloFlip()`.

## Before/after measurements (judge.py: builder's run → final run)
| | builder | final |
|---|---|---|
| Trim on hidden walls | 0 | 0 |
| Grocery red clip, 13:00 | 1.10% | 1.12% |
| Pet shop red clip, 13:00 | 3.85% | 3.66% (it reached 4.26% before I toned the pet light and the whites; it varies ±0.5 with which townsfolk are inside) |
| Bedroom window, smallest pairwise difference | 8.7 | 9.2 (patch visible in 4 of 4) |
| Worst room draws (median) | 75 (petstore) | 73 (petstore); cafe 67, all others ≤51 |
| Programs | 66/69 | 69 vs before 69 (+0) |
| Texture estimate | | +0.046 MB |
| Window redraw | | max 0.2 ms |
| layoutLint | | [] |

- Smoke at 9, 15, 21 and 1 (390x844): all `errs []`.
- save60.json and save-v18.json: load, nothing lost.
- Still FAIL, as before: Wendell's 3 porch glows outside the room (item 2, built elsewhere), and the empty starter home's 5.5-unit bare back wall (not one of the 13 named rooms; the same as before).

## Shots
- shots/final-day-1..3.png and shots/final-night-1..3.png: before.html | final, 12 rooms. I reshot both sides myself.
- shots/final-window.png: the bedroom window at four weathers.

## Still weak
- **Records** is very dark by day (walnut walls, black cone shades). It is moody rather than inviting.
- **Honey floors** are saturated orange in grocery and petstore.
- **Pet shop** shelf whites and the cat-tree top still clip a little.
- **Cabin hearth fire** is a small blob in a big black firebox. The cabin and the empty starter home still have large dark or bare areas.
- **Bedroom:** the window is small on the wall, and the day floor patch is faint.
- **Halo guard** only covers RS halos. Layout-room glow points ('r1' sprites) are not tied to walls.
