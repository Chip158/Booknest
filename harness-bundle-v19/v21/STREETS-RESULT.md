# v21 job `streets`: RESULT

Built from `before.html` (base2) with `src/patch.py`: it writes the owned old lines (exact replacements, each must hit once) and blocks A and B (`src/a.js`, `src/b.js`, 36 KB together) into `index.html`. To rebuild: `tests/build.sh` (it also makes the test copy `t1/`).

## What I built (by function / place)
- **Lake fix** (`pxLake`): outside winter the lake gets a 4x4 alpha-0 map, so it takes the winter path: living water. The white plate in fall is gone (BA column 2).
- **Cedar Lake** (`V21.build.park`, replaces `park()`): natural outline with two bays (one ShapeGeometry, uv over the oval so the winter ice still freezes from the edge), an island cut out with a leaning willow (gold in fall, bare in winter), mud edge and bank ring, stones, reeds, lily pads, a 6-long plank jetty with a red rowing boat, a 1.8 bark path on the walking ring, four kit benches facing the water (the old plank benches and the SQUARE benches are gone; seats keep their table rows, seat height now BODY.bench), heron on the ice in winter, the shore in `V21.seg`. Ducks: a mallard pair and three ducklings with neck, wing and tail, swimming in a line (`fsDucks` rewritten). Shore details are one `K.part` drawn only within 75 units, ducks within 48 (B tick).
- **Road** (`autSettTex`): setts without the white dash. **Crossings** at all six corners on every arm (cream bars on brick, 2 m), one **rainbow crossing** at Needle Way and Main (plan colours). They sit at y .118: below about .11 the road hides them (cause unknown, see below).
- **Forecourts** on Main and Fog Street (14 places): warm concrete slabs 1.8 scored over dark joints, a brick edge at the wall foot, doormat stone, cellar hatches, drains, fall leaves in the corners; floor .20 in `V21.floor`; the old door paths tucked under (scale .4). No shop door opens onto lawn any more on these two streets.
- **Purple glass blocks** (3x2 grids of .2) before the café (3) and the record shop (2), glowing at night (`K.glow('night')`).
- **Iron covers** (9, one brass-marked "treasure" cover by the market corner, positions in `V21.st.covers`), **street things** at the kerb (hydrants 4, blue post boxes 3, bins 3, a delivery trike, bronze dance steps before the records), all in `V21.circ`.
- **Lamps** (`LAMPS`, owned): Main and Fog Street get the Seattle form (green post 4.45 with an arm, three round globes .42); elsewhere the old lantern. Two instanced pairs; the lamp list is sorted so each pair draws only its own instances; `setMatrixAt/getMatrixAt/setColorAt` are routed so lampK, the wave and the close-up hider keep one index space. Milk glass by day (`LWV.off` set to #EDE3CC from block B, own head material whose brightness follows nightAmt).
- **Five street ends**: Main west two 7-high masts with a lit blue wave and WATERFRONT (tube letters, both faces, halo); Needle Way north a small sett square with a lamp3 (halo+pool), a bench and a signpost "LOOKOUT HILL / public stair ←" (stair is landmarks', from x -13); Cedar north two bollards, chain, TROLL TRAIL sign, gravel path with ferns to x 104; Cedar south picket fence with an open gate, "shared gardens" sign, four raised beds with seasonal crops, barrel, seed crate; Maple Row west net rack, upturned boat on trestles, crab pots, red "ferry ↗" arrow.
- **Lots** (`lotB`): ground in season colours (`V21.st.lotC`, no neon green in October). L1 Cinema Corner two food carts with stools and a string of bulbs; L2 meadow with a rope swing frame; L9 chess table with two stools; Pier 3 small crane and crab pots.
- **The lane** behind phones/petstore/library/evergreen (two pieces because the studio's back wall stands at z -31): brick pavers, centre drain, five back doors with step and lantern (2 halos+2 pools), bins, a washing line at 3.5 (clears 2.75), floors at .06, trees kept out by `treeNo` (none stood there: tree count unchanged).
- **Street wall** in the gap bookshop–cinema: brick garden wall 2.2 with coping, an arch with a lantern (halo+pool), ivy.
- **Fall maples** (the maple block, owned): four or five loose leaf clouds on two visible boughs, gold inside, redder outside, about 390 triangles; the same `RT()` calls in the same order, so every tree stands where it stood (cmp.js: 285 = 285, gone [], new []).
- **Far city**: the 26 boxes are gone (their `rand()` calls are still made); one bent strip (1024x256 picture, 1 draw) at radius 195 north: 18 towers in two depths with hazy feet, a white old one with a pyramid top, a dark stepped one, a round-shouldered one, two cranes (star of lights in December), firs and small roofs in front; windows from the town's window table (slots sky:0-15), lit at dusk only on tower faces.
- **Haze**: far things lean to the hill colour in every season (fall .2, winter .26, spring/summer .38 as before).

## Tests (tests/, output in chk.log, ba.log, proof.log)
- `node --check` of the joined scripts: ok. No `__ev` in index.html, `BOOT.done();` still last.
- smoke 1, 9, 15, 21: errs [] (chk.log).
- saves: save14, save60, save-v18: missing [], lost 0; save60 shows `f8q 2>0` and "not found 2" — base2 shows the same (`not found 3`), not mine.
- tour.js 390x844: ALL errs [].
- programs: winter 83 → 82-83 (unchanged); fall/spring 77 → 78: the lake now uses the map variant of the sea material that winter already compiles. No new program in winter.
- halos / pools: +5 / +4 of the 6 / 6 allowance (447/148 winter, 373/141 fall).

## Budget rows (walk view, 13:00 fall, save14; single runs, ±5 draws noise)
| view | before | after | allowed |
|---|---|---|---|
| Main Street west (10,3.5) | 119/173k | 118-124/186-190k | 215/320k |
| Main Street east | 131/196k | 131-133/213-220k | 170/230k |
| Fog Street (20,-44) | 110/145k | 113/161k | 150/210k |
| Lantern Square | 81/180k | 82/179k | 120/230k |
| Cedar Lake | 79/173k | 85-90/183-187k | |
My card's own target (+3 draws, +12k triangles per street view) is met for draws (the two lamp kinds cost +2 and a shadow) but not for triangles: +13 to +24k (Main east the worst: lamps +5k, lane +5k, lake, kerb things).

## Pictures
- `shots/BA-streets.png`: before above, after below: 13:00 snow (Main x Needle corner), 13:00 fall (lake; Needle Way north with the far city), 13:00 spring (Main west), 17:00 dusk (Main west end), 20:00 rain (Main east).
- `shots/proof/`: corners both ways (c1 Main x Needle, c2 Fog x Cedar, c3 Maple x Needle), the five ends (fall), lake fall/winter/spring (lake1, lake2), spring corner/Fog/lane/Cedar south, far city at dusk (`dusk-city2.png`; `dusk-city.png` is blocked by the Needle's foot).

## Still weak (honestly)
- Triangles over my own +12k per view (see table). Bins (648 each) and the lane are the cheapest cuts.
- Crossings at y .118 float 1.8 cm over the road; something between .10 and .11 draws over them (the cover discs at .1035 show, so it is local; not found).
- Maple clouds still look faceted close up (lowpoly blobs); from walking distance they read as leafy clumps on boughs.
- The far city is a flat card when you stand at the north end; no cedar forest silhouette behind it.
- Not done from the card: raccoon in the bin at night, ghost light under the purple glass, joints filling/gutters in rain, snow caps on my new things beyond what the batch gives, lamps coming on 1 s apart (the old wave from the square runs), ducks coming when you sit, Mocha behaviours (hop over the glass, read covers, feed ducks), keepers at back doors, chess players, the "what should stand here?" board, tree pits, the kiosk/flower stall/narrow house gaps (only one gap got a wall), the Pier 3 nets, fall ground as a switch.
- Ducks keep swimming in winter (on the ice).
- One white pole near the lake's west path (lake2 shot) is not mine; I did not trace it.

## Seen outside my area
- The Needle's foot fills the view camera `|h|10,2.4,-50|0,14,-200` (landmarks).
- Night measures change by up to ±5 draws between runs with no code change (walkers).

## Lines I edited that I own
`autSettTex` (dash), `pxLake`, `fsDucks`, `park()` via `V21.build.park`, park benches in `b11Props`, `lotB` ground, `LAMPS`, the skyline loop, the fall maple block, the haze line in the sky hook. Nothing else outside my two blocks.

## Critic pass (Dec 24)
A fresh critic played the job, fixed things in place through `src/a.js`, `src/b.js` and `src/patch.py`, and reran every check. The full report is in CRITIC.md.

**What changed:**
- **Seattle lamp:** about 330 triangles instead of 688.
- **Hydrants and bins:** redrawn with the same look at about 260 and 250 triangles instead of about 640.
- **Lane bin** removed.
- **Lighter forecourt edge, trike and willow strands:** the forecourt brick edge uses bigger bricks and fewer leaves, the trike wheels have fewer sides, and the willow's strands are drawn only near the lake.
- **Rainbow crossing:** the bands now run kerb to kerb, as on Capitol Hill.
- **Ducks:** they huddle on the ice in winter instead of swimming.
- **Maple clouds:** rounder (8 sides, shallower lobes).
- **Far city:** floor lines on the towers and a cedar ridge at their feet.
- **Lake path:** 30 tufts along the bark path.
- **Raccoon:** it now looks out of the Fog Street bin at night.

**Budget now (13:00 fall, two runs):**

| view | before | builder | after the critic |
|---|---|---|---|
| Main east | 193k | 211k | 202-203k (+10k) |
| Main west | 173k | 182-186k | 181k (+8k) |
| Fog | 145k | 161k | 154k (+9k) |
| Lake | 167k | 183-187k | 178k (+10k) |

The street views meet the card. Lake draws are still +10 to +12.

**Crossings:** the cause of the .118 seat is `roadMat`'s polygon offset (-1/-3.5, base line `[roadMat,-1,-3.5]`). It is left at .118; a proper seat would cost a draw.

**White pole:** it is the base white crook lamp of the dressing site `garden:park` (`kCrook(73.8,20.4,...)`), for the integrator.

**`LWV.off`** is read only by `lampK`, so the change is safe. It is a runtime override from STREETS B, noted for the integrator.

**Checks:** smoke at 1, 9, 15 and 21 errs []; saves lost 0; tour ALL errs []; programs ≤ 83; trees 285 = 285; glows/pools +5/+4.

**Pictures:** shots/final-BA-streets.png and shots/final-*.png.
