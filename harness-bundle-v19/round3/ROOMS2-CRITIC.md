# Round 3 Job B (rooms, second pass): critic pass

Critic worked on /tmp/r3/b/index.html in place. builder-final.html and before.html are untouched. Critic edits are marked "critic pass" in the code.

## What I checked
- Read BRIEF-COMMON, BRIEF (Job B), plan.md (sections 0.4 to 0.6 and LIFE-3), life-notes, the builder's REPORT and PROGRESS.
- Looked at every builder sheet at full size: all 15 rooms at 13:00 and 21:00 (390x844), the bedroom window in four weathers, the save60 bedroom, and the landscape and desktop views. I zoomed into the fire, the starter-home wall and the bedroom window.
- Sampled floor pixels for hue and saturation (grocery, pet shop, records, nursery, 13 and 21).
- After my fixes I re-shot everything:
  - all 15 rooms at 13 and 21 (390x844);
  - the window in four weathers, and the save60 bedroom;
  - 844x390 at 21:00 (records, cabin, pet shop, home, nursery);
  - 1280x760 at 13:00 (records, grocery, cabin);
  - before.html at the same spots, for the before|after sheets.
- Re-ran the builder's tests (test-r3 + judge-r3, test-life3 + judge, test-window, probe-bare), test-saves for all three saves, smoke at 9/15/21/1, and the diff against before.html.

## Findings (severity) and what I did
| # | Finding | Sev | Action |
|---|---|---|---|
| 1 | Starter-home "patched plaster" read as a round grey-brown pita or stone stuck on the wall (the builder flagged it too). The two curled paper edges did not show at all. | high | **Fixed.** I replaced it with a ragged torn-paper outline: a rectangle with a jagged top edge, a thin pale rim of torn paper core around warm-grey plaster, and a crisp trowelled square of filler. I raised it so it does not touch the dado, and removed the two invisible paper-edge boxes. It is still 1 merged mesh, flat (≤.016 off the paper) and hides with the back wall. At phone size it now reads as a torn patch of wallpaper. |
| 2 | Mocha's bedroom window had no casing. The glass edge met the wallpaper bare, so the larger arch read like a sticker. | medium | **Fixed.** I added a slim walnut arch casing (ShapeGeometry with the glass arch as a hole) in the same baked batch as the sill: +0 draws, +0 programs. The window now reads as a real window in all four weathers. The pot sits on the sill at the right and does not clip the casing or the glass. |
| 3 | Hearth glow stepped at 6 Hz while the flames moved every frame. | medium | **Fixed.** `rmGlowFl` (onBeforeRender on the glow mesh) sets the glow colour every frame with `setRGB`, so there is no allocation. It uses the same 7.1/13.7 rad/s phase as the outer flame layer, so the floor light breathes with the flames. The 6 Hz tick no longer writes the glow. The day ember is unchanged (.06). |
| 4 | The flame tongues were evenly spaced, upright, identical cones and read as a saw-tooth crown. | low–med | **Improved.** The tongues now lean and taper (a u² shear per tongue) and their heights vary more. It reads more like flame and still fills the firebox (56% fire-lit pixels). It is still stylised, see Remains. |
| 5 | Records by day: the floor tint #E4DACB made the planks grey and dull, and the brightness test missed (+8% against +10%). | medium | **Fixed.** Floor tint is now #EEE3D3. 13:00 frame mean is +10% (69.1 → 76.2), so the check now PASSes. 21:00 is still moody (58.8 → 63.9, ≥.95 needed). Poster band 50.6 → 80.7 with contrast kept. |
| 6 | Nursery at 21:00: the calm, cooler oak turned olive under the green-yellow night pool (floor pixel 173,161,107). | low–med | **Fixed.** A faint warm floor tint #FFF1E6 (same program). The floor now reads as tan oak at night. Saturation is still below before (−9% at 13 and −8% at 21, needed ≤ before). |
| 7 | Grocery and pet shop honey floors. | — | Checked. They read as calm warm oak and no longer orange: saturation −20/−15% and −22/−22%, and the planks and seams read at phone size. Kept as is. |
| 8 | Cat-tree top is the brightest thing in the pet shop. | low | **Judged OK, not changed.** It no longer clips (230,166,101), and as the lit perch with the cat on it, it is the room's natural hero. Red clip at 13:00 is 1.24% (needed <2%). |
| 9 | The listening-corner pool is outside the first phone frame. | low | **Not changed.** It is where the corner is. It shows at 844x390 and 1280x760 (gramophone, chair and purple rug, softly lit). Moving the corner would mean moving furniture. |
| 10 | Save60: the fairy string now crosses the top of the larger arch glass. | low | **Left.** It reads as lights strung across a window, which is natural and cozy. |
| 11 | Records walls (screened walnut) look slightly milky by day at 1280x760. | low | Left. It is a deliberate readability trade, and the night view is good. Noted in Remains. |
| 12 | The other nine rooms (Wendell's, cafe, bookstore, library, thrift, studio, arcade, evergreen, lantern) at 13 and 21. | — | Checked against the builder's sheets: unchanged, no regressions (final-others-13/21.png). |

## Edits (all inside the allowed blocks)
- RS inline block:
  - records floor tint `#E4DACB` → `#EEE3D3`;
  - nursery `rmFloor(p,R,'honey',0,'#FFF1E6')`.
- Main LIFE-3 block:
  - `rmHomeWall` plaster patch rewritten (`tear()`);
  - `rmHomeWin` walnut arch casing;
  - `rmFireBuild` tongue lean and taper, plus `glow.onBeforeRender=rmGlowFl`;
  - new `rmGlowFl`;
  - the glow write removed from `rmFireTick`.
- Diff against before.html: 17 hunks, 0 changed lines outside `// ==== LIFE-3 RS (v20)`…`RS END` and `Q19 BLOCK END`…`LIFE-3 END`. No `__ev` left; the ev.html and evb.html test copies are deleted.

## Test results (final file)
- judge-r3 (work/crit/judge-r3-critic.txt): **all PASS**, including records 13:00 readable (+10%, which was a FAIL before the critic pass). Fire fills its firebox 14% → 56%; glow 491 → 17,920 px; window 1.53x; day patch lift 26.7 → 42.2; pet shop clip 1.24%; programs 67/67; no page errors.
- judge.py (round 2 Accept lines, work/crit/judge-critic.txt):
  - PASS: trim 0 bad views; home glow points 0; window four weathers (min diff 13.4, patch in 4 of 4); grocery and pet shop clip 0.69% / 2.10%; draws worst median 60 (cafe); programs 67 (+0); texture +0.007 MB; window redraw 0.1 ms; layoutLint []; no errors.
  - FAIL (same as the builder's run, not Job B): Wendell's 3 porch glow points, which are built elsewhere; and "home 5.5" in the generic bare-wall test, which samples 5 cm in front of the paper. At the paper face, probe-bare.js gives **2.25** units (≤2.5 PASS).
- Smoke 390x844 at 9, 15, 21 and 1: all `errs []`.
- Saves: save60, save14 and save-v18 load with no page errors. No top-level key is lost, and every diary is the same length or longer (160→160, 73→87, 58→147).

## Remains (honest)
- The fire is still stylised flat cones. It is cozy and believable at phone size, but a closer desktop look shows the geometry.
- The records walnut walls are slightly milky by day on desktop. Records by day passes at exactly +10%, so the margin is thin.
- The listening-corner pool is off the first phone frame (by layout).
- The cat-tree top is still the brightest surface in the pet shop (not clipping).
- Wendell's porch glow points are untouched (owned elsewhere).

## Accept checklist (BRIEF Job B, plan LIFE-3, every job)
| Line | Result |
|---|---|
| 1. Honey floors calm, not orange (grocery, pet shop); less saturation, more plank variation, seams not black | PASS (grocery −20/−15%, pet shop −22/−22%, plank sd up in the pet shop, seams #6E5A46) |
| 2. Record shop by day moody but readable: bins, counter, posters lit, warm pool at listening corner | PASS (13:00 +10%, dark px 41.5%→13.2%, posters 50.6→80.7; corner pool present, outside the first phone frame) |
| 3. Cabin fire fills its firebox, soft light on the floor in front | PASS (56% of the opening, glow 17,920 px, now per-frame) |
| 4. Bedroom window larger, sill with one small thing, day patch clearer | PASS (1.53x, sill + pot + new casing, lift 26.7→42.2) |
| 5. Starter home still empty on day one; quiet architecture on the bare back wall | PASS (NEST on; rail, pale rectangles, nails, torn plaster patch; bare run 5.75→2.25 at the paper face) |
| 6. Pet shop whites that clip | PASS (red clip 3.16%→1.24%, near-white 0%) |
| Limits: +0 programs | PASS (67 → 67) |
| Limits: room draws median ≤ 80 | PASS (worst 60) |
| Limits: nothing blocks a walking lane | PASS (layoutLint [], all new pieces flat or on walls) |
| Limits: lamps lit by day and night | PASS (pend lists and lit material identical at 13 and 21) |
| No new lights, no save fields, no per-frame allocation, timers via GOV.every, materials via PREWARM | PASS (rmGlowFl uses setRGB only; no new materials or programs) |
| LIFE-3: no trim of hidden walls | PASS (0) |
| LIFE-3: no glow points outside the room at 19:00 | home PASS; Wendell's FAIL (3, same as before, owned elsewhere) |
| LIFE-3: bedroom window four weathers clearly different, patch in ≥3 | PASS (4 of 4) |
| LIFE-3: grocery and pet shop red clip <4% at 13:00 | PASS |
| LIFE-3: no bare wall >2.5 in the first phone frame | PASS for 14 rooms in the generic test; home 2.25 at the paper face (generic sampler 5.5, see above) |
| LIFE-3: texture +0.5 MB, window redraw <1 ms | PASS (+0.007 MB est., 0.1 ms) |
| Smoke 9/15/21/1 errs [] | PASS |
| save60 / save14 / save-v18 load, nothing lost | PASS |
| 390x844, 844x390, 1280x760 looked at | PASS (final-*.png) |
| Edits only inside the LIFE-3 rm block and RS recipe block | PASS (diff checked) |
| Off Your Look, outfits, characters; no G.act/G.target/G.mode writes | PASS (none touched) |

## Final sheets (/tmp/r3/b/shots/)
- final-grocery.png, final-petstore.png, final-records.png, final-nursery.png, final-cabin.png, final-home.png: before 13 | after 13 | before 21 | after 21, at 390x844.
- final-bedroom-window.png (four weathers, before/after) and final-bedroom-save60.png.
- final-landscape-844x390-before-after.png (records and cabin at 21), final-desktop-1280x760-before-after.png (records at 13).
- final-landscape-844x390-21.png and final-desktop-1280x760-13.png (after only, more rooms).
- final-others-13.png and final-others-21.png (the nine rooms with no change).
