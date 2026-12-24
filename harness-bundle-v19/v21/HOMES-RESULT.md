# v21 job `homes`: result

Copy: `/tmp/v21/homes/index.html` (from base2 = `before.html`). New code only in `// ==== V21 HOMES A ====` (shapes) and `// ==== V21 HOMES B ====` (behaviour), plus owned lines (list below). The source of both blocks and of every owned-line edit is in `tests/src/` (`hA.js`, `hB.js`, `edits.py`); `python3 tests/src/splice.py` rebuilds `index.html` from `before.html` and asserts every edit matches exactly once.

## What I built (function names)

**Mocha's door (7.1)**, the first thing in the job
- `hmShell` → middle part: a little pointed vestibule in front of the middle volume (where the door already was, local z D/2+2.2, so the collision box `HOCC` and the stoop heights in `floorAt` keep working). `hmDoorFrame`: grey-lilac stone surround .3 deep: quoined jambs, voussoirs on a pointed arch (`hmArch`), a proud keystone, a square hood mould with ghost cut-outs in the spandrels, a threshold stone.
- The leaf: pointed, 1.9 clear, 3.32 to the tip, coral `#C9604F` boards (`hmLeafDraw` paints the door-atlas cell; `DSTY.mocha` and the leaf size are set from `dollhouse`, so the leaf still swings in the shared door mesh).
- `hmLeaf` (block B), a part riding the leaf's pivot (it swings with the door): two black iron strap hinges that end in fern fronds and fiddleheads, a brass letter slot at `BODY.slot`, a little ghost knocker with a brass ring at `BODY.knock`, and the ghost-shaped window at 1.9 above the floor. `hmTick` makes it glow honey when he is home after dark (`occOf('home')`), dims it now and then as his shadow passes, adds one halo; dark blue glass otherwise. In winter a wreath hangs on the leaf (it swings with it: the audit's floating wreath is gone for his door).
- One iron lantern with *his* (pale ghost-blue) light on the vestibule at x 1.56; the note hook moved to the left of the door.
- `hmYardIn`: landing and two steps on the heights the walk already knows, a coir mat "boo, come in", red boots, an umbrella stand with two umbrellas; brick gate pillars with stone caps and two low iron lanterns; an iron arch over the gate with roses by season (bare canes, a little snow and three red hips in winter; leaves and pink flowers in spring; red roses in summer; hips in fall); an iron name plate with a ghost cut out on the right pillar (no floating "Mocha's" pill; it does not cover his door); lavender and rosemary beds. House number moved onto the left pillar.
- `hmPorch`: the three lanterns' halos and a pool join `PORCH.home` (his porch rule, the "for you" card moved to the new lantern).

**Mocha's house (7.2)**: plum `#6A5478`, lace `#F0E6EC`, shingles `#5B4E76` / `#4F4468`, coral only on the door.
- `hmShell`, three parts (left gable, middle, right gable; each `K.part` with the house's own shell materials from `hmMats`, so the cut-away fade keeps working): left gable 8 wide, .8 forward, ridge 11, a tall moon-shuttered kitchen window with a flower box and a round window in the gable; middle 12 wide, eave 5.2, two arched windows, a veranda either side of the vestibule (turned posts `hmPost`, rails, lace frieze `hmLace`, plank deck, shed roofs); right gable ridge 10, an arched bedroom window with ghost shutters, a round bath window; lace boards on all front rakes (`hmRakeLace`), two crooked chimneys (smoke via `p.chimney` + `p.hearthLit`: when he is home in the morning, the evening, or winter).
- `hmHat`: the turret keeps its tower and camera boxes; its witch hat is the kit's `hat` roof with the tip bent over by .9.
- `hmBack`: boards and real windows on the back and both sides over the old painted gothic texture (hidden when nobody can see it from where the camera is).
- Windows use the house's own light slots (`home:kitchen/living/hall/bedroom/bath/turret`): dark blue when he is out, honey room by room when he is in, nothing burning by day.
- Snow: his roofs take the town's snow on upward faces (flag in `wsnFlag`'s home branch) instead of the whole roof turning white. Holiday strings follow the new front (`hmHolPins` in `homeLights` and its wrapper).

**Inside while he owns little (7.3)**
- The radio stands on the floor by his blanket until there is a desk (`hmNestVis`); the window bug (E1) was already fixed in base2 (`inNest`).
- `hmNest`: the living room is one lived-in room: its two inner walls are shown in the empty house (paper on the living side, a lighter dado), the doorways to kitchen and bedroom hang with dust sheets on cords (`hmCloth`, the front third tied back so the walk along the front stays open; never solid). Each sheet comes down when that room gets its first piece (stove/fridge or any thing placed beyond x -6.2; bed or anything beyond x 4.2).
- The nest: a patched blanket lean-to on two broom handles with a string of fairy lights, his blanket bed with pillow and quilt under it (spot `blanket` moved there), moving boxes in his writing (`SOCKS`, `KITCHEN?`, `DO NOT OPEN (crying)`, `mugs (1)`), a candle in a jar and one mug on the box he uses as a table (spots `boxA/boxB` moved), chalk outlines on the floor where couch, desk and rug will go ("couch!", "desk", "rug here?"). The boxes are solid (`hmNestSol` in `nestSol`).
- `hmWeek`: one small thing every day of the first week (day 2 rug, 3 lamp, 4 crate shelf, 5 plant, 6 his drawing where the old picture hung, 7 kettle, 8 chair), each only while nothing bought already does that job.
- Panelling `#5E4433` → `#6A4A38`, the picture rail lighter.
- The nest is built 1.2 s after the start (`setTimeout` in block B) to keep it out of the boot.

**The neighbours (7.4)**
- `hmBungalow` (pink `#D98F86` Juniper and Sol, blue `#8FA9BF` Rosalind and Tabitha, cream trim): front-gabled, wide eaves on knee brackets, shingled gables with an attic window, lap siding, corner boards, a porch the whole front width on tapered posts with brick feet and sided knee walls, its own low gable, 4-over-1 windows (front pairs, sides, back), a real 2.6 door with three lights, a chimney, a walk, shrubs. Pink: coffee sacks ("BEANS"), Sol's easel with a painting, wind chimes, one odd mint shutter with a heart. Blue: two chairs, books on the knee wall, Tabitha's umbrella. Light by who is home through the existing `pink:main/up`, `blue:main/up` slots. Porch decks are walkable (`V21.floorFn`), knee walls block (`V21.seg`), the porch roof peels when you stand under it (`V21.peel`). Holiday strings hang on the porch beams (`V21.line.h0/h1`); their autumn dressing moved in front of the porches.
- `hmWilla`: walls leaning forward and to one side, stone foot, half-timbered stucco, a sagging shingle roof with moss `#6E7A4A` (snow on it in winter), a round window, a bay full of bottles, jars and hanging herbs (a lit stage), a dormer with a lit window, a crooked chimney, her moon door in an upright frame under a little hood on crooked posts, a rain chain, round stepping stones, the pot on three feet that bubbles (`hmWillaTick`) and throws green light at night (halo + pool), her broom, Honey's bee boxes, a crow on the ridge that turns its head, the herb ring and glowing mushrooms (as before).
- `hmWendell` + `hmWendellIn`: outside a cross gable over the bay with the cat-lamp window, a patch of newer shingles in another colour, a woodpile under a lean-to, a rain barrel under a downpipe, a bird feeder, the back kitchen window that steams at breakfast and supper (`hmWendellTick`), and in snow his walk shovelled. Inside: river stones over the fireplace and up the chimney breast, a mantel with three photos of the two of them, a blanket over his armchair, a second mug, checkers in play on the footstool, a patchwork quilt with soft edges hanging over the bed.

## How I tested
`tests/walk.js` (walking views at 390x844 through the game's own camera), `tests/room.js` (rooms; fixed for saves without `DISPLAY`), `/tmp/v21/tools/cam.js`, `tests/ba.sh` (BA sheet), `tests/proof.sh` (proof pictures), `tests/check.sh` (syntax, no `__ev`, `BOOT.done()` last, smoke 1/9/15/21, three saves, tour 390x844), `tests/meas.js` (budget views), `tests/tourp.js` (tour + list of shader programs, diffed against before), `tests/ev.js`. Logs: `tests/*.log`.

## Numbers (before → after), final file
| Check | Before (`before.html`) | After |
|---|---|---|
| Shader programs, end of the 390x844 tour (winter) | 83 | **83** (`tests/tourp.js` lists both; no new program) |
| Programs at boot (fall) | 77 | 76-77 |
| `meas.js` mocha-gate (40,56, save14, Oct 20 13:00), draws / tris | 167 / 227 k | **171 / 253 k** |
| Walking view `side` (52,58,.6) | 241 / 266 k | 237-251 / 290 k |
| Other meas views (main W/E, market, café, Fog St, promenade, Needle, alley, lookout) | | unchanged within noise (square 150/231 k appears in both builds now and then) |
| His room, day 14 (room.js, game camera) | 33 draws / 19 k | **48 draws / 24 k** (57 before I merged nest parts; budget 60) |
| His room, new game | 26 draws / 17 k | 37 draws / 19 k |
| Halos (GLOWPTS) | 368 | 368 (4 old lantern halos out, gate x2 + wall lantern + ghost window in) |
| Light pools | 137 | 139 (+2 of 4: his door, Willa's pot) |
| Sign sheet, homes rows 960-1023 | 0 | one row 960-998, 14 cells, nothing full |
| New code in the file | | 52.4 KB (≤ 60) |
| Boot, CPU of the page (tools/cpu.js, 3 pairs) | median 1976 ms | median 2025 ms (**+49 ms**, budget 50); `HMS.ms` inside the builders 80-110 ms wall time on this loaded machine |
| check.sh | | syntax ok, no `__ev`, `BOOT.done()` last; smoke 1/9/15/21 errs []; tour 390x844 errs [] |
| Saves | save14, save60, save-v18 | nothing lost: missing keys [], lost 0; save60 shows `f8q 2>0` and 1-3 "not found" diary lines in **both** builds (the catch-up rolls lines into the archive) |

Proof pictures (`shots/`): `BA-homes.png` (before above, after below: snow 13:00 Dec 22, fall 13:00 Oct 20, spring 13:00 Apr 20, dusk 17:00 Dec 22, rain 20:00 Oct 20 at his house; the pink house in fall), `proof-mocha.png` (his door at 390x844 from where he walks: day, night with the ghost window lit, snow, spring; the house from the street; the back), `proof-neighbours.png` (Willa day/night/spring, pink day/night, blue, Wendell day/snow, Wendell's fireplace), `proof-room.png` (his room on day 14 and on day 1 at 20:00). Single pictures in `shots/proof/`, BA singles in `shots/ba/`, working shots in `shots/work/`.

## Budget rows for my views
- Gate view: 171 draws (≤ 190 ok), **253 k triangles: over the plan's 225 k** (the plan's 225 k was "+25 k over 200 k" with another camera; with this camera the start file already shows 227 k, and I add +26 k). What it costs: his front shell ~13 k (three parts), yard 4.6 k, the leaf's iron 1.2 k, the hat 1 k. I already cut: shadows only from walls and roofs, lace as flat faces, beds in the town batch, the back and sides not drawn from the front, the nest not drawn while the house is shut and you are outside.
- Side view: draws were over 220 before and still are; triangles +24 k over the start file.
- His rooms ≤ 60 draws: 48 (day 14).

## What is still wrong (honestly)
- **Triangles at his gate are over the plan's number** (253 k vs 225 k). A further cut means fewer windows/lace/roses, i.e. a plainer door view; I did not do that without asking.
- The house is not "12 k triangles, 4 draws": it is about 23 k and ~20 draws (but the old house was ~140 meshes; the gate view went 167 → 171 draws).
- The steps cannot be ".15": `floorAt` (not mine) hard-codes his stoop at .66 / .425 / 0, so the steps are .45 and .22. The door stays at local z D/2+2.2 because the collision box `HOCC` (not mine) ends at 9.3; that is why the door sits in a projecting vestibule with the veranda either side, not at the back of a deep veranda.
- The veranda decks beside the vestibule are behind `HOCC`: nobody can walk onto them (nobody walks through them either).
- His shadow "passing" the ghost window is only a dimming, not a silhouette. Mocha sitting on the step, sweeping, waving from the window, Wendell on his porch, Tabitha reading in the rain, the bird feeder being filled at eight: behaviour, not built (play / life jobs).
- Rain: no running gutters or drops from the veranda; Willa's rain chain is still. Willa's smoke is the town's grey, not violet. No snowman between the bungalows.
- Wendell's house front is still the old painted wall texture (only the cross gable, roof patch, woodpile, barrel, feeder, back window are new); his porch swing does not move.
- Willa's cottage leans; at a steep angle the upright door frame and the leaning wall show a small step at the top.
- The nest appears 1.2 s after the start (built late to keep the boot under 50 ms); in that second the empty house shows the old bare set.
- The first-week items count days from `S.born` (real days), so a test on day 1 shows none; they hide when a bought lamp or a couch does the job.
- The rose arch in summer and spring is small on the phone; from the gate view the roses read mostly as a few flowers.
- Side and back walls: boards and windows are new, but the side windows are not yet tied to curtains/rooms beyond the slots.

## What I saw outside my area
- `inNest` (base2) already hides the free-standing window glass in the empty house (audit E1).
- The shell fade for his house (`h.shell.forEach(...m.transparent=m.opacity<.999...)`, frame code) ignores `userData.alpha`, so see-through materials in `p.shell` turn opaque; I fade his glass myself (`hmTick`).
- Some old code writes texts with whatever `K.job` was set last (bench plates such as "Please talk to strangers."); my builders now give `K.job` back so nothing lands in the homes rows, but other jobs should do the same.
- Town materials get flags after the places are built (`PBM.vc.userData.wetR`, `PBM.vcS.userData.gsnow`); any clone made earlier gets its own shader program. `hmSync` copies them for mine; other jobs that clone `PBM.vc`/`WALM` will hit this.
- A brick paving block lies in front of Willa's door (not mine, looks like a lane patch).
- `meas.js` view "square" jumps between 80/171 k and 150/231 k in both builds.

## Requests for lines I do not own
- `floorAt` (stoop line for x 40 ± 1.9): lower risers (.15) if the owner wants the plan's two steps.
- `HOCC` (home occupancy/collision box): if the door should move back to the front wall (z D/2) and the veranda become walkable, HOCC's front must move to z 7 with a cut at the door.
- `nestSol` (called from `nestVis`, which I own): I added one call `for(const b of hmNestSol())box(...b)` so the moving boxes are solid; please treat it as mine or re-home it at the merge.
- `DSTY.mocha` (door atlas style) and `p.doors[0]` size are set at run time from `dollhouse`; `DOORSPEC` itself is untouched.

## Owned lines I changed (all in `tests/src/edits.py`)
`dollhouse` (colours, the old front/bay/roofs/finials/porch lanterns/gate balls/sign/roses replaced by `hmShell`/`hmYard`/`hmBack`/`hmHat`, door size + atlas style, stoop), `b14Home` (nest spots, nest geometry, `nestBox`, note hook, late nest), `nestVis` (+`hmNestVis`), `rmHomeWall` (rail colour), `wsnFlag` home branch (snow flag), `homeLights` and its wrapper (strings), house number plates (`plq`), `neighborHouse` call → `hmBungalow`, porch dressing sites pink/blue, `cottageB` → `hmWilla`, `npchome` (+`hmWendell`), `LAYOUTS.neighbor.fn` (+`hmWendellIn`).

## Critic pass (fresh critic, after the builder)
Full report: `CRITIC.md`. Sources: `tests/src/hA.js`, `hB.js` (edits.py unchanged); critic scripts and logs: `tests/critic/`.

What changed:
- **Gate view 253 k → 240 k triangles (171 draws), with the same door view.** The pink bungalow is now a part of its own (dyn, so pf leaves it whole and the porch roof still peels). Wendell's woodpile, barrel and feeder are a small part of their own. His two gable fronts are culled parts. Both had been drawn from his gate inside a shared town chunk or the merged house mesh.
- **His door is a true lancet** (leaf springs at 1.675, frame at 2.295, keystone raised). The top fern hinge clears the ghost window.
- **Back and side windows show glass and sashes.** They had been hidden by the old painted wall just behind the boards.
- **Wendell's front:** lap boards, two real windows, corner boards and a shingle gable roof, replacing the painted texture and the flat prism roof.
- **Porch goods are solid** (sacks, easel, chairs, umbrella). There is a winter snowman at the pink bungalow.
- **The nest** is also built on the first tick after `BOOT.shown`, so it can never pop in after the town shows.

Numbers (final):
| Check | Result |
|---|---|
| Programs | 76/77/83 across fall, rain, night, snow, dusk and spring, and in the rooms; identical to base2 |
| Glows / pools | 368 / 139 |
| Boot | +48 ms CPU (5 pairs) |
| Code | +54.8 KB |
| JS heap after GC | base2 82.0 MB, homes 85.5 MB |
| Smoke | 1, 9, 15 and 21 errs [] |
| Saves | three load, nothing lost |
| Tour | 390x844 clean |

Still open:
- Gate triangles are 240 k against 225 k (base2 already shows 227 k).
- The side view is over 220 / 265 k, as it was before this job.
- Requests remain for `floorAt` (steps), `HOCC` (door depth) and the smoke colour for Willa.
- Not built, because it needs behaviour or particle code: Mocha, Wendell and Tabitha behaviour, running gutters and drops.
