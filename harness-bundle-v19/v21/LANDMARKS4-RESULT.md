# v21 `landmarks4`: RESULT

Merge ancestor `before.html` (= landmarks3; the unchanged sources gave it byte for byte). Sources: `tests/lm-a.js`, `lm-b.js`, `apply.py`; `tests/mk.sh` builds index.html, `tests/j.sh` also merges into town3 (0 conflicts). Everything below was tested in that merged town, except the cemetery arrival (tested in last3.html).

## Done
| # | What | How |
|---|---|---|
| 1 | Station wall | canopy lid `hd` 2.8 -> 2.45 (the one approved old line). No holes by day, dusk, night |
| 2 | Lookout Hill | `LM.hz` (height), `LM.slope`: one mesh on the lawn's own material (`groundMat`), so season and snow are the lawn's, down to the foot. Shrubs, rocks, soft foot, foot as collision. Ends before the promenade. The madrona beside the promenade keeps its place, its trunk now reaches the ground in a ring of stones |
| 3 | Platform | `LM.plat`: slabs with joints, a strip of studs along the yellow line |
| 4 | Fogwell lobby | `LM.lobG` (3 late parts) + a wrapper round `fwBuild` in block B. Fire corner with sofa and two armchairs you can sit in, desk with the letter boxes (names) behind Ambrose, flowers, chess, piano, luggage cart, rugs, tiles. The old lift, stair door, clock, ferns, parcels stay. 15 to 25 draws measured |
| 5 | Booth, huts, tower | booth with windows on three sides, counter, door; real windows on both huts, no strips through the roofs; the lighthouse tower takes no shadow, so no stripes |
| 6 | Arrivals | `V21.arrive.wheel`, `.ferry`, `.cemetery` (outside LAST3's gate, looking through it) |
| 7 | Ferry pier | hut and the two waiting cars thin out while they stand between the camera and the person it follows. The old lid of the hut never found its pieces (it searched `WORLD`, the late parts hang in `scene`) |
| 8 | Far cost | `LM.near`: lighthouse small things only within 85, rail and benches swap with plain bars at 50, the lookout's benches within 45 (hidden behind the parapet from below) |
| 9 | Sign sheet | no landmarks sign is full in the merged town. The one reported is WATERFRONT WHEEL at 26 px in last3.html; landmarks3 already has it at 20 px. All `SGN full` lines left are from `streets` |

**Collision, please note:** the old lobby had none (you walked through the desk). The new furniture is solid, only while floor 1 is shown.

## Numbers (merged town, before -> after, thousand triangles, 390 x 844; lowest of the runs)
| View | winter 13 h | fall 13 h | spring 13 h | winter 21 h |
|---|---|---|---|---|
| Market corner | 291 -> 284 | 290 -> 283 | 253 -> 246 | 269 -> 261 |
| Main Street west / east | 283 -> 279 / 242 -> 243 | 301 -> 297 / 242 -> 243 | 256 -> 252 / 196 -> 197 | 286 -> 283 / 247 -> 248 |
| Fog Street | 247 -> 244 | 242 -> 238 | 215 -> 212 | 251 -> 248 |
| Mocha's gate | 287 -> 287 | 288 -> 288 | 237 -> 237 | 292 -> 291 |
| Lookout | 247 -> 249 | 233 -> 234 | 208 -> 210 | 252 -> 253 |
| Promenade, Needle, alley | same or 1 less | same | same | same or 1 less |
Not steady: the square jumps between runs in both builds (192 to 201 k in fall). The cafe at 21 h read 323 -> 329 k in the last run and 323 -> 323 k in the run before; I did not look for the reason. Draws rise by up to 8 (lookout 137 -> 143, market corner 118 -> 125).
- Programs: the same set in winter and spring, compared key by key (81 and 77).
- Boot CPU, 5 pairs, median: 2005 -> 1982 ms (an earlier round 2267 -> 2240). Most of the new late parts stayed under 4 ms a slice; the bank's longest was 2 to 8 ms in different runs.
- Code in the two blocks: 74.6 -> 88.6 KB (+14.0 of 17). File +14.0 KB.

## Checks
node --check ok; no `__ev`; BOOT.done() last. Smoke 1, 9, 15, 21: errs []. tour.js: ALL errs []. Three saves: no key missing, nothing owned lost; `save60` `f8q 2>0` and 2 diary lines as on base, `save-v18` `mbox 1>0` as seen on base before. 24 Dec 18 h walk through all new places: errs [], LM.err 0. `tests/beh4.js`: no way into the bank (highest ground reached .14), every free spot of the lobby reachable from the door, lift, stairs and desk too; six times in and out without a leak. Postcard camera equal in winter and dusk to every digit, in fall within .0004.
Nothing newer than three r128 in my blocks (searched for removeFromParent, colorSpace, CapsuleGeometry and the like).

## Pictures (`shots/final-BA-*`, before on top)
platform, hill, huts: fall, winter, spring, summer, dusk, night. postcard, lobby-day, lobby-evening, ferry-pier, arrive-seasons, arrive-handover, arrive-cemetery. The platform, hill and huts sheets were taken before a last fix of hairline seams in the booth panels; the postcard and lobby sheets before the second list.

## Outside my lines
- **`FRO.wreath` (fronts) calls `removeFromParent()`**, which r128 does not have. On 24 Dec the console says `holiday layer: TypeError`. It is caught, but the holiday layer stops there. Seen in town3.
- `streets`: 6 to 7 `SGN full` signs stay empty (bench plates, SEEDS, "ferry").
- The sign post in front of LOOKOUT HILL's letters, and the square leaf litter, are still there (streets).
- A blue slit runs down the middle of the wheel's gangway where two rows of boards meet.

## Still open
- After an arrival the walking camera cannot show the whole wheel, only its foot, arch and booth. In fall a branch hangs into the ferry view after the hand-over.
- Seen from the promenade, the bank still has a pointed shoulder against the terrace wall.
- The ferry arrival shows the boat only while it is docked.
- The needle deck's fading lid (`deck`) probably has the same `WORLD` fault as the hut's; not tested, not touched.
- The lobby's front edge is still the dark void of all Fogwell floors; the lift is seen from behind.
- Mocha himself was not watched in the lobby or on the ferry in this round.
- LAST3 and this job were not joined: last3.html comes from an older town.
