# v21 job `landmarks`: RESULT

Copy: `/tmp/v21/landmarks/index.html` (made from `before.html` by `tests/apply.py` = block A `tests/lm-a.js` + block B `tests/lm-b.js` + the owned-line edits listed below). No `__ev` in it, `BOOT.done();` still last.

## What I built (all in `// ==== V21 LANDMARKS A/B ====`, namespace `LM`)

| Place | Builder / function | What it is now |
|---|---|---|
| Lookout Hill (postcard) | `V21.build.hill`, `LM.hill` (`V21.std.hill=0`) | Terrace 16 x 9 at y 10 with rough-stone retaining walls, a stone parapet with iron rail on the three open sides; grass banks below; **stair of five flights of 12 (rise .167) with landings**, stone cheeks, iron hand rails, grass banks along it (own `floorFn` `lmstair`/`lmterrace`, path `lookout`, segs, camera boxes); two kit benches with plates, telescope on a step (scope 1.15), the two steel rings and a brass footprint (rings frame the Needle from the footprint), two lamps, a hedge, three madronas (red peeling trunks, `LM.madrona`); view wedge cleared with `treeNo` (11 circles to (20,-60)); the old hill near the cemetery is grass with nine firs (`LM.fir`, own block). `V21.arrive.hill` = cam (-50,15.6,-112.5) look (6,20,-72) |
| Bridge Troll | `V21.build.troll`, `LM.clay` + `LM.sdMesh` | No creek. Earth bank #8A7458 rising to the back with ferns; a half circle of setts; **the troll as one skin over 30 soft lumps** (skull, brow, cheek bags, nose, lips with the mouth cut, five beard strands, nine hair ridges combed back, shoulders), right forearm flat with four fingers (seat for two at y 1.12), left hand on the car; **hubcap eye** (rim, 8 slots, glint sprite that follows you a little and holds the moon at night); round sea-green car with one cracked headlight and plate RAIN 18; bridge deck 10 up on two round columns r 1.1 with two steel arches and rails; a pumpkin, a cake tin, a scarf, a "please climb" plate. Folds darker, moss on hair/shoulders. 9.5 k triangles for him, 23 ms boot for the meshing. (`wkClay` lives in another scope, so `LM.clay` is an own copy of the idea.) |
| Sky Needle | `V21.build.needle`, `LM.nd`, `LM.camNeedle` | Three pairs of slim legs at 0/120/240 deg (feet r 6.2, pinch r 1.5 at y 25, r 3.6 at y 38.5, ties every 4), core r .55, two lift rails at 60 deg and two at 180 deg, glass ring at y 8, saucer cone with 24 fins, glass band (glows at night), halo r 7.8 on 24 spokes with 24 bulbs, **open deck at y 41.3** with leaning panes, 8 slim posts, golden roof #E79A3C, mast in three steps, red blinker (`p.tip`). Foot: glass spiral hall r 3.2 open to the street and lift (14 segs), ring path, ticket window, two round flower beds, **SKY NEEDLE in metal letters on the ground**. Collision: six leg circles, core circle, hall segs (`V21.drop(V21.circ,'needle')`). Deck benches + seats at the old spots, y 41.3 |
| Ferry | `LM.boat` (called by the owned ferry line), `LM.wake` | M/V PUDDLEJUMPER as `K.part`: 30 x 7 x 9, black boot, white, green band, the same at both ends, open car tunnel with five toy cars and yellow light, 14 windows a side (glow at night), sun deck at 4.5 (Mocha's spot `ferry.x+2.4`, kept free), rail, benches, life rings, two wheelhouses, twin stacks with green bands, mast and flag, name on both sides. Foam V and trail only while it moves. `FERRY.dockX` -104.5 (bow stops at the ramp) |
| Ferry Dock | `V21.build.ferry` (+ `LM.prom`) | Plank pier with gaps (`LM.deck`), bundles of three pilings, two green gantry towers 8 high with the beam and the apron ramp, painted lanes 1 2 3, two waiting cars, the hut moved to (-68.2,48.9) with glass windows, a lit inside, the name FERRY painted on its roof, a NEXT SAILING board |
| Promenade | `LM.prom`, `LM.railZ`, `LM.benchZ`, `LM.seats1` | Iron rail with a wooden top along the sea wall (gaps at the four ramps and the market's z -22 to -6), nine kit benches + seats (z -96..37, none in the market zone), one thing every 12 units: telescope, crab pots + rope, planter with grasses, life ring post, little library in a red buoy, chip stand with a gull |
| Gus's houseboat | in `LM.prom` (`V21.std.boat=0`) | Blue hull, cream deck, cedar shingle walls with windows, curved roof, porch with rail, chair, planters, stove pipe, lit inside; **gangway pier** from the promenade (`V21.pier` `lmhb`, 2.0 wide) with rails and posts |
| Waterfront Wheel | `V21.build.wheel`, `LM.cabTick` | Plane turned .61 rad so Main Street sees the circle; A-legs to the hub on both sides; two rims + inner rims, 24 bars, 48 spokes; ~170 bulbs on rims and spokes (night); hub with a lit star; **24 cabins (white, dark blue glass, one red) as ONE moving mesh** updated from the 24 `p.gond` groups (Mocha still rides in `p.gond[i]`); plank deck over the water (-99..-69), pilings, rails; striped booth, rope lane, bulb arch with WATERFRONT WHEEL in tube letters |
| Point Lighthouse | `V21.build.lighthouse`, `LM.camLight` | Eight-sided white tower (r 3.2 to 2.4, same height 20), two red bands that follow the wall, four windows going round, green door with steps, **gallery deck at y 20 r 3.7** on 8 brackets with an iron rail (Mocha's `p.x-2.9` stands on it), lantern room with a stacked glowing lens, red cap, heron vane; keeper's cottage 5.4 x 4.8 with red roof, lit window, geraniums, bench, fog bell; sandy point with stony edge, drift logs, three tide pools with stars, beach grass, a rowing boat (walkable: two `V21.pier` boxes) |
| Glass Conservatory | `V21.build.conservatory`, `LM.camCons` | Palm house 7 x 12 with a barrel roof to 6.6, white ribs every unit on a brick foot, fan window and double door; two lower wings; palms, a banana, ferns in a raised bed, lit warm at night; the name on an enamel plate by the door. Outside only (no room) |
| Arcade deck | block A (`V21.std.arcadeDeck=0`) | planks with gaps, beams, pilings instead of one brown slab |
| Lift | block B | white and gold capsule on `NEL.m` (old glass tube hidden) and a twin capsule on the far rails going the other way |
| Lights-on hour | block B `V21.night` | lighthouse beam (`fsBeacons`), then the Needle's halo, then the conservatory's, staggered by darkness |

## Owned lines changed (all in `tests/apply.py`, each an exact replace)
ferry group (old boxes -> `LM.boat`), `FERRY.dockX` -92 -> -104.5; old quay plank benches removed; rail posts hidden (the rail is now drawn by `LM.prom`); promenade benches/seats -> `LM.seats1()`; Needle deck seats and lift rail line removed (in my builders/seats); camera boxes needle/lighthouse/conservatory/ferry booth/troll -> `LM.cam*`; `flPeel booth` follows the hut; `fsWheel` uses `p.R0`; `fsBeacons` blinks the Needle tip and keeps the beam, calls `LM.beat`.

## Numbers (before = before.html, after = index.html; save14, 13:00 Dec 22 unless said)
| | before | after | limit |
|---|---|---|---|
| Shader programs (winter, meas) | 83 | **82** (81 in an idle page) | 83 |
| Glows / pools added | | **2 / 0** (Needle band, conservatory; + 3 old-style sprites kept: Needle tip, lighthouse beam, hubcap glint) | 24 / 8 |
| Sign sheet rows 896-959 | 0 | 2 packed rows, to 949 of 960, `SGN.full` empty | 64 |
| Boot CPU (cpu.js, 6 pairs, medians) | 2103 ms | 2066 ms (earlier pairs 2246 / 2139) | +50 ms |
| Late building after the start (`LM.ld`, one landmark per slice) | | 180 to 270 ms in 15 slices, the longest 19 to 38 ms (dock, hill, troll head) | slices of 4 ms asked: not met |
| Troll meshing (`LM.ms`) | | 22 to 30 ms (in the late slices) | |
| Foot of the Needle (meas `needle`) | 58 / 133 k | **65 / 144 k** (fall 59 / 125 k); arrival camera 59 / 140 k | 165 / 240 k |
| Promenade (meas) | 55 / 113 k | **60 / 142 k** (fall 54 / 150 k) | 120 / 220 k |
| Lookout, whole town (postcard camera) | 214 / 264 k (old hill) | **206-220 / 300-311 k** at 13, 17, 20 h (lowest of 3: 214 / 319 k winter) | 300 / 325 k |
| Wheel at dusk (lowest of 3) | 115 / 224 k | **68 / 143 k** (a frame with the shadow redraw: 136 / 325 k) | 165 / 240 k |
| Troll / lighthouse / conservatory views | 41/87 k, 49/86 k | 43-47 / 109-135 k, 51 / 103-109 k, 44 / 109 k | 165 / 240 k |
| Other views (meas, winter): main west, market corner, square | 118/157 k, 99/215 k, 220/285 k | 123/196 k, 104/246 k, 220/306 k | 215/320, **150/240**, 120/230 k |
| Triangles of the landmarks (late parts) | | Needle 15 k, wheel 13 k + rim 11 k, dock 37 k, promenade 26 k, hill 26 k, conservatory 9 k, troll 25 k, lighthouse 8 k, boat 15 k | one landmark 8 k asked: the dock, hill, troll and Needle are over |
| smoke 1, 9, 15, 21 | | errs [] each | |
| saves (save14, save60, save-v18) | | nothing missing, nothing lost; `f8q 2>0` (save60) also on the base; one run of save14 showed `mbox 2>1` (a letter read during the minute, not in the other three runs, I touch no mail) | |
| tour.js 390 x 844 | | ALL errs [] | |
| trees | | only the `treeNo` wedge to the Needle and two circles at the lighthouse are off; the seeded list is untouched | |

## How I tested
`tests/syn.sh` (apply + `node --check` + test copy), `tests/diag.js` (boot errors, `LM.ms`), `/tmp/v21/tools/cam.js` fixed cameras, `tests/meas.js` (budgets), `tests/chk.sh` (smoke 1 9 15 21, three saves, tour 390 x 844), `/tmp/v21/tools/cpu.js` 6 pairs. Pictures: `shots/BA-landmarks.png` (before above, after below: snow Needle foot, fall lookout, fall lighthouse, spring troll, dusk wheel, rain ferry), proofs `shots/proof-*.png` (postcard at 13, 17, 20; troll; Needle between its feet; ferry and pier; wheel; lighthouse; conservatory; the footprint view through the rings), dev shots `shots/d-*.png`, night `shots/n-*.png`.

"Cover the name": the troll, lookout, lighthouse carry no name at all; the Needle only on the ground, the wheel only in bulbs over the gate, the ferry on the hut roof and the hull. From the proof pictures: Needle (hourglass legs, saucer, halo) yes; wheel (white closed cabins, pier) yes; ferry (white/green double-ender, gantries) yes; troll (hubcap eye, car, under a bridge) yes; lighthouse yes as "a lighthouse", not a specific Seattle one; conservatory yes as "Volunteer Park's", by the fan window and the white palm house; lookout: the view is right (Needle + mountain), the rings are only a hint of the real sculpture.

## Still weak (honest)
- **Late slices are not 4 ms.** Every landmark is built after the start in its own part (that keeps boot CPU flat), but some parts take 19 to 38 ms in one go: a hitch in the first second after the town shows. Splitting the dock, the hill and the troll head further (or the clay mesher into a generator) is the cure.
- **Triangles:** the dock, promenade, hill, Needle and troll are each more than the 8 k per landmark the card asks; the market corner view (246 k) is over its 240 k because the lookout, lighthouse and promenade are seen from there. The postcard sits at its limit (300-319 k of 325 k).
- **Not built from 9.7 / 9.3 / 9.5:** gulls following the ferry, people at the rail, the ferry horn/foghorn in turns, the fog rule (only the Needle's hat), a car rumbling over the troll's bridge, drips from the deck, the troll's snow hat and his Oct 31 cake, the stone sigh when you sit, the wheel's light patterns and its streak in the water, the music box, the lighthouse's two turning cones (the beam is still the old sprite), December lights on the mast, uplight on the legs, live minutes on NEXT SAILING, the painter on Sundays, the telescope's four things to find.
- **Lights-on hour is partial:** the halos wake in turn (beam, Needle, conservatory) but all `night` vertex light (windows, bulbs, lens) comes on together.
- **Mocha:** not walked through every trip by test. The deck heights match his lines (Needle deck 41.3 for `yt+.15`, gallery top 20.0 for `p.h+.28`, sun deck 4.5 for 4.6, cabins at the old radius 13), but I did not watch a whole lift ride, climb, wheel ride and crossing. He does not perch on the troll's nose (that needs an act).
- **Looks:** the Needle's foot hall is plain; the halo spokes are crude; the conservatory's ribs are thick and the barrel reads as a cage at night; the ferry hut's walls are big pale boards; the troll's hands are blobs and his face shading is blotchy close up; the rings on the lookout are plain circles (the real sculpture is a steel form with holes); the stair of the lookout is a heavy stone mass from Needle Way.
- **Postcard:** the Fogwell stands right behind the Needle (not mine) and the town barely shows behind it; the lawn between hill and Needle is empty.
- The stand-in quay (z -22 to -6) is still the market's; my rail stops at -22.5 / -5.5.

## Seen outside my area
- The Fogwell (condo, 22 high, water tower) stands right behind the Needle in the postcard and steals half of it; a lower or darker roof line there would make the picture.
- The grey office boxes of the far city stand behind the lighthouse, one seems to stand in the sea (B9, `streets`).
- A seeded maple stands at the foot of the lookout stair; the lawn between the lookout and the Needle is empty (streets / nature).
- `save60`: `f8q 2>0` shrinks on the base file too (not mine).
- K.bench with `t:` a number gives NaN geometry (`K.text(1)`); KIT could say "t: string or 0".
- Rows of the sign sheet run out quickly with px 40 to 56 letters: the landmarks' 64 rows held only two rows of big signs; I use px 20 to 28.

## Requests for lines I do not own
- Mocha on the ferry (`G.ride==='ferry'` line, `ferry.position.x+2.4`, y 4.6): fine with the new boat; if `play` lets you ride, the sun deck is at 4.5 and free from length -4 to 4.
- Wheel ride camera (line with `w.ry` in the follow camera): the wheel plane is now turned `LM.WT`=.61 inside its place; add it to the yaw.
- Lighthouse `lhStep` (`p.h+.28`) matches the new gallery top (20.0); nothing needed.
- `play`: `V21.arrive` filled for hill, needle, troll, ferry, wheel, lighthouse, conservatory; `V21.at.promenade` holds the bench spots.

## Critic pass (fresh critic, after the builder)
Full write-up: `CRITIC.md`. Sources edited the same way (`tests/lm-a.js`, then `tests/apply.py`), and all changes are inside block A. Block B and the 15 owned-line edits are unchanged. The builder's sources before this pass: `tests/*.orig.js`, `tests/apply.orig.py`.

**Fixed**
- **Idle slices**: the runner resumes generator builders. It stops after 2 ms, keeps K's frame and reseeds at every yield, so the result is the same each day. Every builder, `LM.deck` and the troll mesher are generators. There are fewer font/px pairs, and three texts are warmed at boot. 44 to 51 slices, median 2.2 to 2.7 ms; 4 to 15 pieces are still 5 to 21 ms (single kit calls such as signs, first bench or roof, or a GC pause). Before: 15 slices of up to 19 to 38 ms. Boot CPU (cpu.js, 5 pairs): base 1741 ms, final 1697 ms median.
- **Troll's hands**: four knuckled fingers and a thumb per hand (tubes, knuckle and tip balls, nails). The right hand lies flat, and the left grips over the car's roof and side.
- **Promenade rail**: it is now a collision line, with gaps at the wheel deck, houseboat, ferry, arcade and market. It starts at -96.5, so the lighthouse point is open. No thing stands in an entrance.
- **Triangles**: `LM.rail` (30 instead of 72 triangles a unit) for every rail; firs with 7 sides; fewer rocks on the point. Promenade 26.0 -> 19.0 k, hill 25.8 -> 20.7 k, troll body 17.4 -> 12.3 k.
- **Conservatory**: the glass gets UVs (the gleam shows on every pane), ribs .028, mullions .04, the fan is a sunburst ring instead of a web.
- **Lighthouse at night**: the lantern glass glows with the lens (it was opaque and hid it). The old beam sprite is a soft round halo and does not clash with the eight-sided tower.
- Comments shortened, dead stubs removed. **New code 58.8 KB** (was 59.6).

**Numbers (final build, meas.js 390 x 844, save14)**
| view | winter 13 h | fall 13 h | spring 13 h | winter 21 h | limit |
|---|---|---|---|---|---|
| market corner | 103 / 229 k | 99 / 230 k | 97 / 201 k | 101 / 182 k | 150 / 240 k |
| promenade | 60 / 137 k | 54 / 145 k | 50 / 104 k | 58 / 141 k | 120 / 220 k |
| foot of the Needle | 64 / 144 k | 59 / 125 k | 54 / 104 k | 66 / 148 k | 165 / 240 k |
| lookout (meas camera) | 68 / 130 k | 64 / 116 k | 63 / 93 k | 70 / 134 k | 300 / 325 k |
| postcard camera (cam.js, fall 13 / 17 / 20 h) | 206 / 289 k, 207 / 293 k, 215 / 298 k | | | | 300 / 325 k |
| programs | 82 | 76 | 77 | 82 | 83 |
Glows / pools of this job: 2 / 0 of 24 / 8.

**Checks**: `node --check` ok. Smoke at 1, 9, 15, 21 h: errs [] each. Saves (save14, save60, save-v18): nothing missing or lost (`f8q 2>0` in save60 is also on the base). tour.js at 390 x 844: ALL errs []. No `__ev`; `BOOT.done();` is last. Mocha's lift ride, lighthouse climb, a whole wheel turn and a ferry crossing were watched (`tests/trip.js`): he stands on the decks every time. Walk probe (`tests/walk.js`, `walk2.js`): no walking through the rail, no falling off pier ends.

**Still open**: the 8 k-per-landmark limit (Needle 15 k, promenade 19 k, hill 21 k, dock 12 k, boat about 10 k); windows, bulbs and lens wake together (one `night` slot); the postcard in portrait is mostly the Needle; blotchy troll face shading close up.

**Requests**:
- Wheel ride camera (line 21450): add `LM.WT` to the yaw. Without it the camera looks 35 degrees into the wheel plane for part of the ride.
- Ferry boarding: the target `ferry.z+3` makes him walk through the hull side for about 3 s, and the camera clips into the hull. Board at the tunnel end instead.
