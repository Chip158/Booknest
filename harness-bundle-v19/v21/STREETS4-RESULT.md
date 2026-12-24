# v21 `streets4`: tester findings in STREETS (follow-up to streets3)

`index.html` is built by `tests/build.sh` from `base2.html` + `src/`. With the untouched streets3 sources it gave `before.html` byte for byte. `tests/join.sh` merges into /tmp/v21/town3/index.html (0 conflicts) and makes `town1/`. `before.html` is the merge ancestor. +7,466 bytes (allowance 9 KB).

## First list
1. **Fallen leaves** (`ST.litG/litM/litW`, `ST.leafG`): one instance is now a flat patch of 19 small leaves (maple, oak, round; six fall colours, veins) plus one leaf folded along its midrib: 4 triangles. Half as many instances as before with 2, so the same triangles and the same 1 draw. The material has the falling leaves' settings; no new program. Spring: 36 notched petals a patch. Leaf piles use the same patches; the boxes of the leaf carpets became flat maple leaves.
2. **Empty lots**: the green sheets are gone. L1, L5, L7, L8, L9 have worn earth in an irregular outline that fades into the lawn's colour, with tufts along the edge (not on L5: it cost a draw); L2 is plain lawn with its old tufts. In winter nothing is drawn, so the lawn's own snow lies there. Corner Green's balls are leafy bushes in the season's colour, with snow caps in winter (`ST.bush`).
3. **Corn** (`ST.cornG/corn`): thin stalks up to 2.6 high, four hanging leaves, tassels, cobs on two of three, green to straw colours, about one in eight bent over, positions loosened, about one in six left out. The maze keeps its walls.
4. **Small**: the Lookout Hill post ends under the board, with a clear yellow arrow (the troll and ferry signs had the same fault, fixed too); the park's brick walk ends on the lake path in a round of setts; lake path and bank are one ground with soft edges, slow colour drift and bark chips; Wendell's two cone firs and all smooth bushes have the leafy shapes on the same places; the willow's leaves are always drawn, and the other shore things grow out of the ground between 75 and 58 units.

## Second list
1. **Crossings**. Real cause: the road's polygon offset (factor -1) lifts it by about one pixel's height, which beyond some 10 units is more than the 1.8 cm the paint stood above it. The bend is not the cause: over 2.9 units it differs by about 3 mm. The paint now lies in the sign batch, whose offset is -2 (0 extra draws, no new program), at y .104 instead of .118, and stripes no longer lie on top of each other. Looked at by day, night rain, dusk rain, falling snow and summer.
2. **Signs**: `SGN.full` is empty in the joined town in all four seasons. Shorter bench text, two lines shared by the four lake benches, slightly smaller lettering for WATERFRONT, shared gardens, ferry.
3. **Lamp posts**: before each picture the lamps in view (9 units margin) are sorted to the front and only those are drawn. A far lamp that is in view is still drawn in full: hiding it would pop. The shadow pass takes lamps in view plus all within 70. `tests/lampt.js`: 300 random cameras, 0 visible lamps missing, 3.3 of 29 drawn on average; hider and lamp wave keep their index.
4. **Promenade lamps**: these are the Seattle lamps of this job. By day the globes are lit milk glass and look round from all sides; at night they are round and glow, but still one flat colour (shading them would need a new program).

## Checks (tests/final.log)
- node --check ok; no `__ev` in index.html; `BOOT.done();` still last.
- Trees 285 = 285, gone [], new [], in all four seasons.
- Smoke 1, 9, 15, 21: errs [], alone and in the joined town. tour.js 390x844: ALL errs [].
- Three saves, alone and joined: no missing keys, 0 owned things lost. `f8q 2>0` (save60) shows in town3 without this job too. `mbox 1>0` (save-v18) came up in one of two runs, and not in town3's one run; streets2 and the first critic recorded it as mail delivered during the run.
- Programs, joined: 76 to 78 fall, spring, summer; 81 winter; the same range as before. 83 at the end of the winter tour. Glows and pools unchanged.

## Budget (tests/bud.sh, joined town, 13:00, triangles without walkers, before -> after)
| view | fall | winter | spring | summer |
|---|---|---|---|---|
| Main west | 286.2 -> 279.1k | 260.8 -> 243.2k | 240.2 -> 232.6k | 239.2 -> 231.7k |
| Main east | 215.5 -> 209.8k | 198.0 -> 192.4k | 172.0 -> 166.5k | 171.0 -> 165.5k |
| Fog Street | 230.7 -> 223.5k | 230.4 -> 223.3k | 201.8 -> 194.7k | 200.6 -> 193.4k |
| Lantern Square | 193.9 -> 186.2k | 297.0 -> 293.2k | 146.5 -> 130.1k | 145.7 -> 138.1k |
| Cedar Lake | 137.6 -> 122.8k | 139.9 -> 125.3k | 117.7 -> 101.5k | 119.6 -> 103.4k |
| market corner | 268.6 -> 261.2k | 244.2 -> 236.7k | 214.7 -> 206.8k | 213.3 -> 205.7k |
| Mocha's gate | 244.5 -> 238.3k | 210.2 -> 204.0k | 193.0 -> 186.9k | 193.9 -> 187.8k |

Triangles are lower in every row. Draws move by up to 8 either way between runs of the same build (walkers). Cedar Lake shows 2 more draws in spring and summer (60 -> 62, 61 -> 63), 3 fewer in fall, the same in winter; not traced.

## Pictures (before above, after below, same cameras)
`shots/final-BA-streets4.png` (fall, the main ones), `-fall2`, `-spring`, `-winter`, `-summer`, `-crossings-lamps`. In winter's first pair the camera had not settled the same way.

## Lines outside the two blocks (all through src/patch.py)
The place walk line (park only), `lotB`, the litter block, `kPile`, `kCarpet`, `mazeLay`, `pxBush` (not winter), the two firs in `cottage()`, `LAMPS`. The lane's pavers are slightly larger.

## Still weak
- Spring petals are small and sparse: easily missed from a distance.
- Leaves lie in patches near the round trees; open lawns have few. Far patches thin out to dark specks.
- In falling snow the crossings stay bare, as if swept.
- Close up the corn leaves are flat strips. The willow's crown is still four smooth cushions.
- Bushes right beside the camera show large flat leaves.
- The iron covers still sit in the old batch and may fade under the road from a distance, like the crossings did.
- The corn shocks by the shops and the square (`kCorn`) are still plain cones.
