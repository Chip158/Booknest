# v21 `streets`: critic pass

Fresh critic on the builder's finished job. I played it as a demanding Seattle player at 390x844 from where he walks. The tools were walk.js, br.js, ev.js and the instrumented copy described below. I looked at every picture at full size, fixed what I could in place, and checked again.

All edits went through the builder's own sources: `src/a.js` (block A), `src/b.js` (block B) and `src/patch.py` (the owned `fsDucks` line). `tests/build.sh` rebuilds the game. The builder's sources are kept in `critic/*.builder.js|py`, and `builder-final.html` is untouched.

A diff of index.html against before.html shows only the owned lines (`autSettTex` dash, `lotB`, skyline loop, maple block, `LAMPS` x3, park seats, `fsDucks`, `pxLake`, haze line) and the two STREETS blocks.

## Final checks (all rerun on the final build)
| check | result |
|---|---|
| `node --check` of the joined scripts | ok. No `__ev` in index.html, `BOOT.done();` still last before `})();` |
| smoke 1, 9, 15, 21 | errs [] at every hour (critic/chk.log) |
| saves | save14: missing [], lost 0. save60: lost 0, `f8q 2>0` and "not found 3" (base2 shows the same). save-v18: lost 0. One run showed `mbox 1>0` (mail delivered during the run); a rerun shows shrunk [] |
| tour.js 390x844 | ALL errs [] |
| programs | fall 77, spring 78, winter 82 to 83 (max 83). Nothing new compiles during play: the lake's map variant of the sea material is the one winter already uses |
| glows / pools | 447/148 winter, 373/141 fall: +5/+4 of the 6/6 allowance (critic added none) |
| trees (cmp.js) | 285 = 285, gone [], new [] |

## Budget rows (walk view, 13:00 fall, save14; two runs each, before.html then final)
| view | before | builder | final | card |
|---|---|---|---|---|
| Main Street east (10,3.5 looking east) | 126-127 / 193k | 132 / 211k (+18k) | 127 / 202-203k (**+10k**) | +3 draws, +12k |
| Main Street west | 117-120 / 173k | 120 / 182-186k | 120-124 / 181k (+8k) | |
| Fog Street | 112-114 / 145-146k | 115 / 161k (+16k) | 113-115 / 154k (+9k) | |
| Cedar Lake (96,22) | 77-79 / 167-168k | 86-90 / 183-187k | 89 / 178k (+10k, **+10 draws**) | lake + far city ≤ today |

## Findings, severity, and what I did
1. **Too many triangles in every street view, worst on Main east (+18k) (high).** I instrumented a copy, wrapping the kit's `put` and the kit calls, to count triangles per section:
   - **Lamps.** The Seattle lamp cost 688 triangles against the old lantern's 304. All 11 are drawn in every view (`frustumCulled=false`), and the posts are drawn again in the shadow pass. I rebuilt it with the same profile and three globes at about 330 triangles: lathe 6 sides, open-ended arm, cups and knees, 7x4 globes. The globes are unlit, so they still read round. Saves about 4k in every view.
   - **Hydrants and bins.** The kit hydrant was 642 triangles and the kit bin 648. I redrew them with the same outline and colours (`hyd`, `bin2` in block A) at about 260 and 250.
   - **Lane bin, forecourts, trike, willow.** The lane bin is removed. The forecourt brick edge uses .6 bricks instead of .42 and 7 leaves per corner instead of 9. The trike wheels have 9 sides. The willow's 18 hanging strands moved into the near-only shore part.
   - **Result:** every street view is now at or under +10k. Draws: Main east and Fog are at +0 to +3.
2. **The rainbow crossing was stacked like a zebra (medium, Seattle eye).** On Capitol Hill the six bands run kerb to kerb, the way you walk. Fixed: the six bands now run across the street, each cut in three so no face is longer than 2.6 (final-corner-rainbow-west.png).
3. **Crossings at y .118: I found the cause (medium).** It is not z-fighting with a decal. The base gives `roadMat` a polygon offset of factor -1, units -3.5, on the line `for(const [m,f,u] of [[autWalkM,-.5,-1.5],[roadMat,-1,-3.5],[BLOB.m,...`. That pulls the road toward the camera over anything in the vc batch within about 1.5 cm, steeper at grazing angles. The raycasts show the road top at exactly .100 and the covers at .1035 to .1068.
   - **A proper seat needs a draw.** It would mean a `K.part(fn,false,{...PBM,vc:m})` with a vc clone at factor -2, units -6, the program the batch already compiles. That costs +1 draw in every view, or +1 for each corner in view.
   - **I kept .118.** 1.8 cm is under a pixel from the walking camera; it reads like thick crossing paint. The draw is better spent elsewhere.
   - **For the integrator:** if the road's offset is ever lowered, the crossings can sit at .102.
4. **Ducks swam on the ice in winter (medium).** In `fsDucks`: in snow, the five ducks sit in a huddle on the ice by the jetty and the rowing boat, and they do not move (final-lake-winter-ducks.png).
5. **Fall maple clouds faceted close up (medium; partly fixed).**
   - **Change:** the cloud now has 8 sides instead of 7 and lobes .1 deep instead of .2 (zigzag 1.11/.9 instead of 1.2/.8), so it reads as a soft clump at walking distance. It is 64 triangles instead of 56.
   - **Tried and dropped:** 10x5 removed the facets close up but cost +5k on Main east.
   - **Still there:** when the camera stands right under a canopy (lake view from 96,40), you still see big soft facets (final-lake-fall.png). The fix there is the camera's near fade, which is not mine.
6. **The far city was a flat card from the north end (medium; improved).**
   - **Added to the strip picture:** faint floor lines and mullions on every tower face, and a far cedar ridge (two greens, rolling height) in front of the towers. The towers now stand in a forest instead of rising off the lawn (final-city-north-fall.png, final-city-north-dusk.png). Still 1 draw, nothing new.
   - **Still there:** there is no parallax. It is one strip.
7. **The white pole near the lake's west path, traced (low; not mine).** It is a base dressing item: the white crook lamp of site `garden:park`, `kCrook(73.8,20.4,Math.PI/2)` beside `kMums`. Its arm points away from the path, so from the path it reads as a bare white stick (final-lake-winter-pole.png). Dressing sites belong to homes/market by section 11. For the integrator: turn it to `ry=-Math.PI/2`, or move it to about (73.2,19.4) so the lantern hangs over the path.
8. **`LWV.off` changed at runtime from block B (low; safe).** `LWV.off` is read only in `lampK()`, as the colour a head lerps from toward `LWV.col`.
   - **Effect:** setting it to milk glass `#EDE3CC` and re-applying `lampK` for heads with k < .5 only changes the daytime head colour. The wave's timing, halos and pools are untouched: the same `glowSet` and `poolSet` values are applied again, and `LWV.dirty` is set.
   - **For the integrator:** this is a runtime override in STREETS B. If the lamp-wave owner changes the `LWV.off` default, the streets value wins, because block B runs later.
9. **Plain lawn by the lake (low).** I added 30 grass and fern tufts in the lake's near-only part, along both edges of the bark path, in fall and spring colours, none in snow. The winter lawn there is still a lot of plain snow.
10. **Added from the card's unbuilt list:** the raccoon in the Fog Street bin. At night a masked grey head with ears, a white snout and two eyes that glow at night (K.glow) rises over the rim, ducks down and comes up again. It is a K.part, drawn only at night and within 40 units (final-raccoon.png).

## What I checked and found fine
- **Corners:** every street corner looking both ways (fall c1/c2/c3), and spring and winter at Main x Needle. Crossings read from walking distance, and no lamp stands in front of a sign.
- **Street ends:** all five, in fall: WATERFRONT masts, Needle square with the stair signpost, TROLL TRAIL, shared gardens gate, ferry arrow and nets.
- **The lane:** brick with a centre drain.
- **Lake:** blue in fall and spring, frozen from the edge in winter. The heron and the ducks are on the ice.
- **Rain at 20:00:** the wet setts mirror the lamps.
- **Snow:** the streets of this town are cleared in snow (before and after), so cleared crossings and slabs are consistent and do not read as stickers.
- **Walking:** hydrants, bins, post boxes and beds keep their `V21.circ` and `V21.seg` blockers. The kit benches have no blocker, like the old benches. Their seats match their positions (same `cos(a)*22.6`, `sin(a)*18.3`).
- **No camera above a roof you stand under:** I found no case on these streets.

## What remains (honestly)
- **Lake view draws:** +10 to +12 (ducks 5 parts, the shore part, benches, shadows). The card wants lake plus far city no more than today. Merging the ducks into one moving part would save about 4.
- **Crossings** stay at .118 (see 3).
- **Maple close-up facets** under a canopy (see 5). The far city has no parallax (see 6).
- **Plain floor:** from the lake's south bench in winter (snow lawn), and in the Main and Needle views, where the setts fill the lower third. The setts are textured, not plain, but they are the same everywhere.
- **Not built (card):** ghost light under the purple glass, the "what should stand here?" board, rain in joints and gutters, lamps on 1 s apart (the old square wave runs), ducks coming when you sit, tree pits, kiosk, flower stall, narrow house, painted wall in the lane, Mocha's behaviours, chess players, keepers at back doors.
- **Purple glass:** no proof picture at night. My glass camera missed it; the builder's dusk pictures show it.

## Card checklist
| item | pass/fail |
|---|---|
| lake white plate fixed | pass |
| forecourts on Main and Fog, no door on lawn | pass |
| purple glass, glowing at night | pass (ghost light: not built) |
| setts without dash; crossings at six corners; rainbow at Needle x Main | pass (rainbow orientation fixed by critic) |
| iron covers, one treasure | pass |
| hydrant, post box, bin, trike, dance steps | pass; raccoon added by critic; bike racks not built |
| Seattle lamps on Main and Fog, milk glass by day | pass |
| five street ends | pass |
| street walls / gaps | partial (one gap: wall with arch) |
| lots in season colours + four scenes | pass (board not built) |
| the lane | pass (painted wall not built) |
| Cedar Lake outline, island, jetty, path, benches, ducks, heron | pass (ducks no longer swim on ice) |
| fall maples as leaf clouds, ≤420 triangles | pass (about 400) |
| far city strip, haze | pass (improved by critic; no parallax) |
| fall ground switch | not built |
| budget +3 draws / +12k per street view | pass for street views (+0 to +3, +8 to +10k); lake view draws over |
| programs ≤ 83, nothing new | pass |

## Pictures
- `shots/final-BA-streets.png`: the builder's BA cameras. Above is before.html (`shots/ba/b*`), below is the final build (`shots/final-ba/f*`).
- `shots/final-*.png`: corner-rainbow-west, corner-east, corner-fog-cedar-north, end-main-west, end-needle-north, city-north-fall, city-north-dusk, lake-fall, lake-winter-ducks, lake-winter-pole, lake-spring, raccoon, fog-bin-night, rain-main-east, lane-spring.
- All proof shots are in `shots/final-proof/`, made by `critic/proof.sh`.
