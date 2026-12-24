# v21 `landmarks`: critic pass

Played the finished build at 390 x 844, mostly from where he walks, with a Seattle eye. Pictures in `shots/c/` (working shots), `shots/final-BA-landmarks.png` (the same six cameras as `BA-landmarks.png`: before on top, after below) and `shots/final-proof-*.png` (the builder's proof cameras re-shot on the final build). I looked at every one of them at full size.

Pipeline is unchanged: `tests/lm-a.js` + `tests/lm-b.js` + `tests/apply.py` (the same 15 owned-line edits, none added) -> `index.html`. Edits stay inside `// ==== V21 LANDMARKS A/B ====`; `builder-final.html` is untouched. Originals of the sources before this pass: `tests/lm-a.orig.js`, `lm-b.orig.js`, `apply.orig.py`.

## Findings and what I did

| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | high | **Late building in 15 hitches of 19 to 38 ms** in the first second | The idle runner now takes generator builders and resumes them: it checks the time after every piece and stops after 2 ms, then waits 12 ms. It restores K's frame and reseeds at every yield, so the result is the same every day. All landmark builders, `LM.deck` and the troll mesher (`LM.sdMesh`, which yields every 3 rows) are generators now. Wheel bulbs, the houseboat, the hut and the terrace walls were split into pieces. Text sizes were cut to fewer font/px pairs, and the three costliest are painted once at boot (cached). **Result (final build, 4 runs): 44 to 51 slices, median 2.2 to 2.7 ms; 4 to 15 of them over 4 ms. The worst are 11 to 21 ms: a single kit call (a sign, the first bench or roof) or a GC pause, and which piece it is varies from run to run on this shared machine. Before: 15 slices, the longest 19 to 38 ms.** Total late work 120 to 215 ms, as before. |
| 2 | high | **Troll's hands were blobs** (the photo spot) | The finger ellipsoids are gone from the clay. Each hand now has four knuckled stone fingers and a thumb, built from tapered tubes with knuckle and tip balls and a paler nail. The right hand lies flat (the seat for two stays on its back). The left hand grips over the round car, with the fingertips curling down its side. The tube colour matches the clay. Arms are meshed at 34 x 18 instead of 40 x 22. Proof: `shots/c/tr3.png`, `shots/c/tr-near.png` |
| 3 | high | **You walk through the promenade rail** (it had no collision). Its gaps did not match the piers: it ran across the wheel deck's entrance and across Gus's gangway, and stood in front of the lighthouse point. A thing (every 12 units) stood in the houseboat entrance | The rail is a collision line (`V21.seg`) wherever it is drawn. Gaps now at the wheel deck (8.8 to 19.2) and the houseboat (-41.8 to -39.4). The rail starts at -96.5 (the point is open, and its pier has edges). `promZ` keeps things 3 units from each entrance. Walk probe `tests/walk.js`, `walk2.js`: the rail stops you at z 30; the wheel deck, houseboat, ferry and arcade piers are reached through their gaps. |
| 4 | medium | **Over the triangle limits**: market corner 246 k (limit 240), postcard 300 to 319 k (325), several landmarks far over 8 k | `LM.rail` is a cheap rail with the same look (posts, two bars, a wooden top): 30 triangles a unit instead of 72. It is used for every rail (promenade, terrace, troll bridge, wheel deck, ferry, houseboat). Firs on the old hill have 7 sides instead of 10, and the point has fewer, lower rocks. **Market corner 230 to 242 k across runs; final meas: see RESULT.md. Postcard 289 / 293 / 298 k at 13 / 17 / 20 h. Promenade part 26.0 -> 19.0 k, hill 25.8 -> 20.7 k, troll body 17.4 -> 12.3 k (+ head 4.0 k, arms about 3 k incl. fingers).** Still over 8 k: Needle 15.2 k, promenade 19 k, hill 20.7 k, dock 12.3 k, boat about 10 k. |
| 5 | medium | **Conservatory read as a white cage**: no glass visible, heavy ribs, a spider-web fan | The glass faces get UVs, so every pane shows the town's glass gleam. Ribs are .028 instead of .045, end mullions .04 instead of .06, and the fan rays start at the inner half ring (a sunburst, not a web). `shots/c/co3.png` (13 h, side, 20 h rain) |
| 6 | medium | **The lighthouse lamp was dark at night**: an opaque blue cylinder (the "glass") hid the glowing lens, so only the old sprite halo showed | The lantern glass glows with the lens at night. By day it stays pale glass. The old beam sprite is a round soft halo behind the lamp room and does **not** clash with the eight-sided tower (`shots/c/beam2.png`, `beam3.png`) |
| 7 | low | 3 KB of the 60 KB went to comments; two dead stubs (`camLight`, `camCons` defined twice), `LM.WT` set twice | Comments shortened, the stubs removed. New code **58.8 KB** (was 59.6) with all of the above |

## Checked and fine
- **Mocha's trips, watched end to end** (`tests/trip.js`, logs in this pass, pictures `shots/c/trip-*.png`):
  - Needle: waits, rides the capsule up (y 1.6 -> 39 in 12 s), then stays on the open deck at y 42.2, floating over the 41.3 floor inside the panes and under the roof edge. The camera stays outside the roof radius.
  - Lighthouse: "98 steps" up, then stays at y 20.6 on the gallery (top 20.0), inside the rail, outside the lamp room.
  - Wheel: a full turn of 84 s (y 2.2 -> 28.2 -> 2.9), in his cabin, then gets off.
  - Ferry: walks up the dock, boards at x -102, rides at y 5.3 on the sun deck (4.56) out to x -297.6 and back, beside the stacks.
- **Wheel ride camera without `LM.WT`**: the yaw ignores the .61 turn, so for part of the ride the camera looks 35 degrees into the wheel plane. Cabins stack edge-on and spokes cross the view (`trip-wheel-30.png`), but it stays readable and he stays in the frame. The request stands: add `LM.WT` to the yaw in the `G.ride==='wheel'` camera line (21450), which is not mine.
- Walking: between the Needle's feet from six sides to the core; up the stair onto the terrace (wall stops you at x -50.5); the dock end stops at -88.5 (no fall), the dock sides at 41.5 / 50.5, the point pier at -71.5, the arcade at -89.5.
- Programs ≤ 83, glows 2 / pools 0 of 24 / 8 (see RESULT.md numbers).
- `V21.arrive`: hill, needle, troll, ferry, wheel, lighthouse and conservatory each have a spot to stand, a camera at eye height (2.2 to 2.6; the terrace camera at 15.6, i.e. 5.6 over the terrace floor) aimed at the landmark, and a matching sound. Sensible.
- Trees: only `treeNo` (the view wedge and the lighthouse circles), unchanged by me.
- "Cover the name": Needle (hourglass legs, saucer, halo, golden roof) yes; wheel (closed white cabins on a pier) yes; ferry (white and green double-ender, gantries) yes; troll (hubcap eye, car under a real hand now, under the bridge) yes, much better close up; lighthouse yes as a lighthouse; conservatory now reads as a glass palm house, not a cage.

## What remains (honest)
- **Slices**: median about 2.4 ms, but 4 to 15 pieces of 5 to 21 ms remain. Each is a single kit call that cannot be split from here, such as a `K.sign` tube sign, the first `K.bench` or roof of the session, or a GC pause.
- **Per-object 8 k**: Needle, promenade, hill, dock and boat are still over. A further cut would need cheaper kit benches (666 triangles each, 9 on the promenade) or lamps, which belong to the kit.
- **Lights-on hour**: only the halos (beam, Needle band, conservatory) are staggered. Windows, bulbs and the lens all share the town's `night` slot, so they wake together. Staggering them needs light slots of their own, which no job may add (shader and slot budget). Not done.
- **Postcard composition**: from the terrace at 390 x 844 the Needle fills the picture. The town and the bay barely show; the mountain is a sliver at the right. The Fogwell condo (not mine) stands right behind the Needle. I did not move the arrival camera: the terrace has no room further back.
- **Ferry boarding**: for about 3 s he walks through the hull side at car-deck height (the boarding target is `ferry.z+3`, not my line). The follow camera then clips into the white hull wall (`trip-ferry-15.png`). Request to `play`: board through the tunnel end (target x = ferry.x ± 14).
- Mocha sits high in his wheel cabin (head over the roof), as before (`mSeatY` is not mine).
- The lookout rail lost the kit rail's little iron rings when it became the cheap rail. It reads plainer and closer to the real pipe rail.
- Troll face shading is still blotchy close up (AO banding of the ray mesh); the hands are clean.

## The card's list (PLAN 9 and the brief)
| Item | Pass / fail |
|---|---|
| Eight repairs (spokes, piers, ferry stop, bands, signs, benches, name boards) | pass (builder; re-seen) |
| Lookout: Needle, town, mountain in one phone picture | partial: Needle and mountain yes, town barely |
| Troll: hubcap, car, seat for two, fingers .55 thick | pass (fingers now real) |
| Needle: legs pinch and flare, open deck, Mocha stands on it | pass |
| Ferry: double-ender, dock gantries, stops at the ramp, Mocha on the sun deck | pass |
| Wheel turned to Main Street, cabins move, ride works | pass (camera line request) |
| Lighthouse: gallery he stands on, lamp lit at night | pass (lamp fixed) |
| Conservatory: reads as glass palm house | pass (after fix) |
| Nobody stands on water / no walking through rails | pass (rail fixed) |
| Each landmark view ≤ 165 / 240 k; postcard ≤ 300 / 325 k | pass (see RESULT.md) |
| One landmark ≤ 8 k triangles | fail for Needle, promenade, hill, dock, boat |
| Late pictures in 4 ms slices | mostly: median 2.2 to 2.7 ms, 4 to 15 pieces of 5 to 21 ms |
| Lights wake one after another | partial (halos only) |
| Programs ≤ 83, glows/pools within 24/8, code ≤ 60 KB, smoke, saves, tour | pass |
