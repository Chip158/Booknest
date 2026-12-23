# Round 3, Job B: rooms, second pass (LIFE-3 `rm`), report

Working copy: /tmp/r3/b/index.html (from base3 = before.html). Backups: backup-0..3.html. Log: PROGRESS.md.

## Where the code is
All edits are inside the two LIFE-3 blocks. `diff before.html index.html` only touches lines between `// ==== LIFE-3 RS (v20)` and `// ==== LIFE-3 RS END ====`, and between `// ==== Q19 BLOCK END ====` and `// ==== LIFE-3 END ====`. Round-3 work is marked "round 3".

- **Inline RS block.** New section `// ---------- round 3 (LIFE-3 second pass) ----------`:
  - `rmHoney`: calm honey oak, drawn at 128 px and tileable. Base colour is [162,137,108] (was #B08462 scaled down from 256 px). Planks vary ±12% in brightness and slightly in hue, the grain is faint, and the seams are a soft 1 px mid-brown #6E5A46 instead of #3A1A14.
  - `rmWashMesh` plus the shared `RMW.washM`: soft additive light washes, one merged mesh per room. The material has the same parameters as `rmPatch`, so it uses the same program. The texture is a 32² radial gradient.
  - `rmKnee`: a soft knee on plain toon parts that are too bright. It goes through the `lam()` cache, so it adds no programs.
  - `rmRecords3`: the records-shop changes.
  - Small edits in place:
    - `rmWallMat`: walnut with an upper colour is now a screened, lighter walnut.
    - The `honey` branch of `rmFloorMat` calls `rmHoney`.
    - Pet shop: floor tint #B8987E → #DCCFBC. The pets light moved from y 1.6 to 3.3 (it sat 0.2 above the cat-tree top). Pool .3 → .2. Then `rmKnee(R,.74,.3)`.
    - Records: lighter walnut, floor tint #E4DACB, then `rmRecords3`.
- **Main LIFE-3 block:**
  - `rmFireBuild` rewritten, with the new `rmFlick`; `rmFireTick` drives the glow.
  - `rmHomeWin`: the bedroom window is bigger and has a sill and a pot.
  - `rmHomePatchM` and the home branch of `rmPatchBuild`/`rmPatchCol`.
  - New `rmHomeWall`.
  - `rmWashCol` is called from the existing 6 Hz `rmTick`.
  - PREWARM entries `rm.wash`, `rm.patchHome` and `rm.fireGlow` (the last is the same program as `rm.wash`).

## The six items
1. **Honey floors** (grocery, pet shop; records and nursery share the texture).
   - New calm honey oak as above. The pet shop's warm tint is gone.
   - Pictures: the floors read as warm oak, not orange, by day and by night.
2. **Record shop by day.**
   - Walls: lighter screened walnut.
   - Posters: the picture rail at 4.6 no longer runs across the back-wall poster band (it cut through all three posters).
   - Counter: lifted from #2a1f1a/#3a2a22 to #4A3024/#6A4632.
   - Light washes (1 draw): on the two bin tops, the counter top, the poster wall, and a doubled warm pool on the listening-corner rug. Strength .30 by day, .38 at night.
   - Floor: tinted a little darker so the shop stays moody.
3. **Cabin hearth.**
   - The firebox back glows from ember at the foot to soot at the top.
   - Three layers of flat cone tongues: orange, gold and a pale core. They flicker every frame through `onBeforeRender`, scaling from the foot, with no allocation.
   - A warm glow on the hearth stone and the floor in front, flickering at 6 Hz.
   - Fire from 17 to 23 as before. By day: stacked logs and a faint ember.
4. **Mocha's bedroom window.**
   - The arch is 2.3 x 3.3 (was 1.8 x 2.7), lowered 0.18, with muntins scaled to match.
   - A deep walnut sill with an apron, and one small clay pot with a sprig and a yellow bud on it.
   - The floor patch is wider and longer (2.6 x 4.0). It has its own crisper pane texture (3 px soft edge, was 9) and is ×1.75 by day and ×1.25 at night.
   - The kitchen window is unchanged; it sits over the counter.
5. **Starter home back wall.** Quiet architecture only, in one merged toon mesh (1 draw, no shadows). It hides with the back wall (pushed onto `p.hideW[0][0]`), and the deepest piece is 0.04 off the paper.
   - A picture rail along the kitchen and living walls.
   - A pale rectangle where a picture hung, with its nail.
   - A smaller ghost frame with a nail, and a lone nail with a faint ghost in the kitchen.
   - An irregular patch of bare cool-grey plaster with a lighter square of fresh filler.
   - The house is still empty on day one: NEST on, no furniture added.
6. **Pet shop whites.**
   - The cat-tree top clipped because of the pets light (moved up, see above).
   - Toon parts brighter than .74 get a soft knee: pen boxes, shelf whites, cat-tree tan.

## Results by item (tests/judge-r3.py → tests/judge-r3-result.txt; frames in work/r3-*.png; before = before.html, after = index.html; 390x844, fresh save)
| Check | Result |
|---|---|
| Honey floor grocery 13 / 21 (floor-pixel HSV saturation) | **PASS** .574 → .462 (−20%) / .506 → .429 (−15%); R−B .39 → .29 |
| Honey floor pet shop 13 / 21 | **PASS** .744 → .577 (−22%) / .618 → .479 (−22%); plank variation (lum sd) .068 → .085 |
| Honey floor records, nursery | **PASS** (no higher than before): records −8% / −6% (darker on purpose), nursery −20% / −17% |
| Records 13:00 readable | **FAIL on the threshold I set myself** (frame mean +10%): measured +8% (69.1 → 74.8). Pixels darker than 40/255 went from 41.5% to 13.2%. The poster band mean went from 50.6 to 80.7 with contrast kept (sd 36). The miss comes from darkening the floor (#E4DACB) to keep the shop moody; without that tint it was +16%. I kept the darker floor because the pictures look better. |
| Records 21:00 still moody | **PASS**: mean 58.8 → 62.5 |
| Cabin 21:00 fire fills the firebox | **PASS**: fire-lit pixels in the opening (projected quad) 14% → 52% |
| Cabin 21:00 light on the floor in front | **PASS**: 17,031 px changed by the glow (it did not exist before) |
| Cabin 13:00 no fire by day | **PASS**: 3% (ember only) |
| Bedroom window larger | **PASS**: glass on screen 9,460 → 14,520 px (1.53x); sill pot present |
| Bedroom day patch clearer | **PASS**: patch pixels 7,402 → 11,057; mean lift 26.7 → 42.3 (21:00: 8,388 → 11,552) |
| Starter home empty, wall flat | **PASS**: NEST on before and after; 1 mesh, deepest piece 0.04 |
| Starter home bare back wall, measured at the paper face (tests/probe-bare.js) | 5.75 → **2.25** units |
| Pet shop / grocery 13:00 red clip | **PASS**: 3.16% → 1.33% / 1.08% → 0.64%; near-white 0% / 0.22% unchanged |
| Hanging lamps, 13 and 21 | **PASS**: per-room pend lists and lit material identical to before. Every dressed and old RS room uses the unscaled lit material. Market, cinema, phones, bikes and station were already `false` before (not RS rooms). |

## Round 2 LIFE-3 Accept lines, re-checked (tests/judge.py → tests/judge-result.txt; final file)
| Accept line | Result |
|---|---|
| Trim on hidden walls (5 rooms × 5 spots × 3 yaws) | **PASS**: 0 of 18 views (after), 0 of 23 (before.html; work/m-before-trim.json and work/m-after.json). See the note on the test below. |
| Glow points outside the room at 19:00 | Wendell's **FAIL, 3 points, the same as before** (item 2, built elsewhere). Home: 0. |
| Bedroom window at four weathers | **PASS**: smallest pairwise difference 10.4 (r2: 9.2); patch visible in 4 of 4 (10.7k to 11.7k px) |
| Grocery / pet shop red clip at 13:00 | **PASS**: 0.62% / 1.77% in this run. It varies about ±0.4 with who is inside; judge-r3 measured 1.33%. |
| Bare wall, first phone frame | 13 named rooms **PASS** (worst 1.5, Wendell's). The starter home still shows 5.5 in this generic test because it samples 5 cm in front of the home's wallpaper, so flat pieces cannot count. Measured at the paper face it is 2.25 (above). |
| Room draws median ≤ 80 | **PASS**: worst 54 (pet shop); records 31 → 32, home 31 → 33, cabin 24 → 25. Single-frame max 81 (pet shop) on a shadow-refresh frame. |
| Programs | **PASS +0**: 67 vs 67 after visiting every room; prewarm 67 → 67 |
| Texture | **PASS**: +0.070 MB estimate (two 32² canvases, one 32x256 wall variant). GPU texture count 199 vs 195. |
| Window redraw | **PASS**: max 0.1 ms |
| layoutLint | **PASS**: [] |
| Page errors in measuring runs | **PASS**: none |

**Note on the trim test.** On base3, the round 2 trim test reported 20 of 20 bad views, both before and after my changes. This was a test artefact, not a regression:
- V19 PERF's PF merge bakes the inner room, the rmWall groups included.
- When a wall hides, PF reacts on the next rendered frame. It hides that wall's pieces per geometry group with an invisible material.
- The old test measured synchronously, before any render, and counted vertices of invisible groups.
- tests/test-life3.js now waits 1.5 s after the yaw change and counts only vertices of drawn groups. With that, there were 0 bad views before and after.

## Other checks
- Smoke at 9, 15, 21 and 1 (390x844) on the final file: all `errs []` (work/smoke*.log).
- Saves: save60.json, save14.json and save-v18.json load with no page errors. No top-level key was lost, and the diary is the same or longer (work/saves-*.log). No save fields were added; save growth is 0.
- No new lights, no network, no G.* writes, no new timers (the 6 Hz job is round 2's `GOV.every`). No per-frame allocation (`rmFlick` only writes existing matrices).
- Walking lanes: everything new is flat on a wall, on a sill, on furniture tops, or a floor decal (`rmWash`, the fire glow). layoutLint is [].
- 844x390 and 1280x760: shots/landscape-844x390-after.png and shots/desktop-1280x760-after.png (records, cabin, grocery, pet shop look right, and the listening-corner pool shows).

## Shots (/tmp/r3/b/shots/)
- `sheet-<room>.png` for all 15 rooms: before 13 | after 13 | before 21 | after 21, at 390x844.
  - The six asked for: grocery, petstore, records, cabin, home (starter home), and `sheet-bedroom-window.png` (four weathers, before/after).
  - `sheet-mocha-bedroom-save60.png`: the furnished 60-day save.
- `overview-others-a13.png` and `overview-others-n21.png`: a quick pass over the other ten rooms. They are unchanged; only grocery, pet shop, records and nursery use the honey texture.
- `desktop-records-13-after.png`, `landscape-844x390-after.png`, `desktop-1280x760-after.png`.

## Tests (/tmp/r3/b/tests/)
- test-r3.js and judge-r3.py (the six items).
- test-life3.js and judge.py (round 2 Accept lines; trim fix; `TRIM_ONLY=1` runs the trim part only).
- test-window.js, test-saves.js `<save.json>`, probe-bare.js.
- roomshots.js, shots-any.js, shots-bed.js, sheets.sh, pair.py.
- drive.js and mkev.sh. mkev.sh makes eval-enabled test copies ev.html/evb.html; they are deleted after use and never shipped.

## Still weak / not sure
- Records frame brightness: +8% against my own +10% target, a deliberate trade for mood (see above).
- The starter home's plaster patch is a little odd at phone size; it can read as a flat grey-brown blob. The pale rectangles and nails are subtle by design.
- Pet shop clipping varies with townsfolk: 1.3 to 1.8%. The cat-tree top is still the brightest thing in the room.
- The fire glow flickers at 6 Hz (the tongues flicker every frame). It is fine on screen, but is not as smooth as the flames.
- The listening-corner pool is outside the first phone frame; it shows in 844x390 and desktop views.
- Wendell's three porch glow points (item 2) are untouched; they are built elsewhere.
- The texture figure is an estimate, not a GPU readback.
- Nothing is published or pushed. There are no git commands, as the brief says.

## Critic pass
A fresh critic played every room at 13 and 21 on 390x844, plus 844x390, 1280x760 and the save60 bedroom, and fixed what follows in place. All edits are inside the same two blocks and marked "critic pass". The full write-up is in CRITIC.md.
- **Starter-home plaster patch.** It read as a round grey blob. It is now a ragged torn-paper patch: a pale paper-core rim, warm-grey plaster inside and a trowelled filler square, raised off the dado.
- **Bedroom window.** It gets a slim walnut arch casing in the same baked batch (+0 draws, +0 programs), so the glass no longer reads as a sticker.
- **Hearth.** The glow now breathes every frame in phase with the outer flames (`rmGlowFl`, onBeforeRender, setRGB, no allocation) instead of 6 Hz steps. The tongues lean and taper and vary more in height.
- **Floors.** Records floor tint #E4DACB → #EEE3D3: by day it is now +10% (PASS; it was a FAIL at +8%), and at night it is still moody (63.9 against before 58.8). Nursery gets a faint warm tint #FFF1E6 because its oak turned olive under the green night light.
- **Re-run on the final file.** judge-r3 all PASS. judge.py has the same two non-Job-B FAILs as before: Wendell's porch glows, and the generic bare-wall sampler for the home; at the paper face it is 2.25. Programs 67, layoutLint [], smoke 9/15/21/1 `errs []`, all three saves load with nothing lost, and the diff stays inside the blocks.
- **Final sheets.** shots/final-*.png.
