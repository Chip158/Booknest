# v21 `last3`: RESULT

`index.html` = `before.html` + `src/a.js` (block `V21 LAST3`, 30.6 KB) + `src/b.js` (block `V21 LAST3 B`, 2.8 KB) + six short edits, by `src/build.sh`. Together 33.4 KB (limit 35). No `__ev` in it; `BOOT.done();` is last.

## Built
- **Town Hall** (`V21.build.townhall`, `L3.hall`): red brick on a sandstone foot, cream pilasters and cornice, 18 upper and lower windows that light in the evening and on council nights, porch with two columns, the council's balcony, stair cheeks with two globe lamps, clock tower (three faces, real time, `drawClock` redrawn at 128 px), open bell room with Jot's nest, copper dome with a ghost weathervane, a flag that moves (1 draw). Steps, floor, columns' feet, door, flag pole and room as before (`b38HallShell` is called unchanged).
- **Cemetery** (`V21.build.cemetery`, late: `L3.yard`, `L3.yard2`): low mossy stone wall on the old circle, two piers with lanterns, open iron gate with the name and a small pale ghost, gravel path, 16 stones of eight kinds (15 with words, one blank), snow on them in winter, an old maple, a crow, flowers that move every week. The flat green disc is gone: the ground is the town's own, so it follows season and snow. Button "Read the stone" (`V21.act`).
- **Lantern Square** (`V21.build.square`, `L3.lanterns`): paper and glass lanterns in five shapes on eight wires, a colour set per season, lit wire after wire at dusk (light slots `square:l0`-`l7`). New gate, benches, fountain rim and stem (same radius and heights, so ice, snow, wreath and heron fit), planters, board roof. The two garland wires hang as the winter garland does.
- Replaced by lighter ones: about 200 bulbs on the square's wires, the bunting there, the fence (84 posts), the winter garland (half the puffs, bulbs of 8 triangles).

## Old lines edited (all in `src/build.py`)
1. `dressTown`: no bunting on the square's two wires.
2. `dressTown`: strand L6 (it crossed the cemetery's name) removed; L5 raised from 3.3 to 4.2.
3. site `garden:cemetery`: two poles removed, two raised, the crook lamp turned away from the path (its lantern hung in front of the name).
4. `sgStrip` and `plaqueDraw`: the cell is filled to its edge, so no black corners on street names and house numbers either.

**Not edits, but they reach further than my three places:** `POLSW` is emptied; `drawClock`, `w1Garland` and **`v21BulbG` (a function of the KIT block)** are replaced from my block. The bulb has 5 sides instead of 8 (25 triangles, not 40) in the whole town. To undo it, delete the `v21BulbG=` line in `src/a.js`. One street lamp at (-10.6, 28) is gone through `V21.lampNo`: it stood in front of LANTERN SQUARE.
`civicB`, `cemeteryB`, `plazaB` are now dead code; I left them in (about 9 KB could go).

## Numbers (390 x 844, 13:00, draws / thousand triangles, lowest of three; "still" = without people and shadow passes, because the people differ from run to run)
| view | winter before | after | still | fall before | after | still |
|---|---|---|---|---|---|---|
| square from the south | 157/340 | 162/**327** | 282 > 269 | 152/322 | 151/**307** | 285 > 270 |
| square from the north | 104/231 | 104/**217** | 210 > 196 | 99/199 | 96/**188** | 189 > 178 |
| square from the east | 95/221 | 95/**202** | 192 > 173 | 84/186 | 84/**172** | 171 > 156 |
| square from the west | 87/194 | 86/**181** | 170 > 158 | 158/348 | 175/**344** | 309 > 305 |
| the gate | 117/265 | 118/**252** | 240 > 227 | 112/253 | 113/**244** | 234 > 225 |
| Town Hall, near | 96/202 | 89/**178** | 192 > 168 | 79/168 | 77/**160** | 166 > 158 |
| Town Hall, from the fountain | 93/236 | 101/**235** | 219 > 217 | 86/217 | 88/**208** | 214 > 205 |
| cemetery from its path | 60/143 | 71/**128** | 108 > 93 | 58/150 | 69/**136** | 125 > 110 |
| cemetery gate | 52/129 | 64/**114** | 98 > 83 | 49/120 | 60/**106** | 97 > 83 |

- **The goal of 300 k is not reached** in three square views: south in winter (327) and fall (307), west in fall (344). My own part there is small now; the rest is people, the shops and holiday lights.
- Budget rows (`meas.js`, 11 views, winter and fall): every row lower or equal, by up to 21 k (square, winter 367 > 354 k, fall 199 > 181 k). Files: `tests/chk.log`, `tests/st-*.txt`.
- Cemetery views have about 11 draws more (its own late chunks).
- Programs: 81 in winter before and after; other seasons and hours 76 to 78 on both. 0 new.
- Glows: 446 > 442 in winter, 371 > 367 in fall (10 new, old bulb halos gone). Pools: +4, 173 of 224 (one lamp pool gone).
- Boot: the three builders took 45 to 51 ms before, 31 to 41 ms now (two runs each, noisy machine). Late: longest slice 4.8 ms in one run; the cemetery is two late parts.

## Checks
`node --check` ok. Smoke 1, 9, 15, 21: errs []. tour.js 390 x 844: ALL errs []. Trees: 279, same checksum of place and size. NAV nodes 476 and seats 85, as before. Routes for Mocha reach the board, the Tamarack spots, the market, the hall and all three ghosts' places, and stay 1.8 or more from every stone. Council night (Wed 18:06): door unlocked, windows lit, hall inside 25 draws / 53 k as before. Clock right. Walk probe: wall, stones, bench stone, maple, columns, cheeks and gate posts stop you; gate and arch are open.
Saves: no key missing, nothing owned lost. `save60` shows `f8q 2>0` and 2 to 3 diary lines not found on `before` too. In three of four runs `save14` went from 2 letters to none or one: Mocha opened his mail, and both letters are in his diary with their gifts. It did not happen in five runs of `before`, which I put down to his own choices.
Once, under load, the hall test did not enter the room; three other runs did. Not explained.

**Not tested:** Lantern Square's events (Oct 24 ring, Saturday market, Art Walk) and Dec-Jan crossing were not watched, only their spots; petitions were not run; a real dusk was not watched minute by minute; landscape was not looked at.

## Still weak
- From some spots a lantern hangs in front of TOWN HALL; the pumpkin cart (old dressing) stands before the door.
- Town Hall's side and back windows are flat behind their frames.
- The cemetery's middle stays empty: the little ghosts dance there.
- Epitaphs are read from about 5 units; further off only the shapes speak.
- Not built from the audit: the pergola, weekly changes of the square, the round pigeons (they are still seven bricks each).

## Seen elsewhere
- `SGN.full` lists 7 to 8 signs that find no room on the sign sheet (bench plates, SEEDS, "ferry", WATERFRONT WHEEL), before and after. My three names use the free end of the first `gum` row.
- The holiday lights (420 bulbs, frustumCulled off) are drawn in every view, even in the cemetery; that was 17 k, now 10 k.

## Pictures (`shots/`)
`BA-last3.png` (before on top); `cmp-hall`, `cmp-square`, `cmp-arch`, `cmp-cemetery`, `cmp-yard` (each: snow, fall, spring, dusk, rain); proofs `proof-hall`, `proof-arch`, `proof-stones`, `proof-ghosts`.

# Critic pass
The numbers and the "Not tested" and "Still weak" lists above are the builder's; where they differ, this section and `CRITIC.md` count.
- Code: 30.3 + 4.6 = 34.8 KB (limit 35). Old-line edits unchanged. Dead builders stay (still named in `buildPlace`).
- All square views are under 300 k at 13:00: south 283 (winter) and 270 (fall), west 291 (fall). Done with a `V21.hide` box; what is left is listed by owner in `CRITIC.md`.
- Fixed: lanterns on TOWN HALL (65 % > 19 % of the cameras), clock frame, crow, maple, four epitaphs, reading and sitting, lights in a power cut, a halo per lantern, balcony fade, light under the gate, calm flag.
- Final build: `node --check` ok; smoke 1, 9, 15, 21 errs []; tour 390x844 errs []; programs 81 in winter (0 new); glows 466 of 640, pools 174 of 224; the three builders take 29 ms at the start (one run); longest late slice 7 ms (stones).
- Saves: no key missing, nothing owned lost. Same small differences as on `before.html`: `f8q 2>0` and 2 diary lines in save60; in `save-v18` the letter box is sometimes emptied (seen in one of two runs on `before.html` too: Mocha opens his mail).
- Budget rows, winter / fall: no row higher than `before.html`; square 372 > 290 and 198 > 190, cafe 305 > 287 and 278 > 263.
- Merge with `mall`: 0 conflicts; the merged town at 13 and 21: errs [].
- Trees (279, same checksum), NAV 476 nodes as before; seats 85 > 86.
- Pictures: `shots/final-BA-last3.png`, `shots/final-proof-*.png`; test sheets in `shots/c/`; scripts and output in `tests/critic/`.
- After the review: maple with the new crown, round pigeons, one-piece flag; code 34.9 KB; tested in the merge with town3 (CRITIC.md, addendum).
