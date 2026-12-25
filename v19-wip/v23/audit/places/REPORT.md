# PLACES: Seattle and the map (v23 look-back)

About 40 phone views of the shipped town (October, July, Dec 24). Pictures: `samples/`, the rest `pic/`. Playable: `build/`.

## The verdict
The landmarks are good now. Missing are water people live on, height, and a reason to walk to the edge of the map. So I built that: **six floating homes at the end of Maple Row, and a yellow open seaplane that he flies himself over the whole town, Mocha in the other seat.**

## What holds the map back, worst first
1. **The south-west quarter is empty.** L7 37 draws / 32k triangles, L8 30/32, promenade south of the ferry 27/25; a street view has 110 to 180. Lawn, one lamp, water (`samples/1`). Exactly where a visitor looks for the houseboats and the seaplanes.
2. **The town looks best from above, and nobody sees it.** Wheel, Needle, ferry and tram carry him; he only watches. See `samples/2`, `samples/3`.
3. **The gum wall can be bare brown when he comes.** `GUM.paint` needs 1.46 s of processor time in 4 ms slices. On this slow machine the wall stayed plain plaster for 100 s and longer (`samples/7`), then it is superb. On his phone I guess 10 to 25 s, not measured. He called this place wrong first. **Repaired** in the sample: a small speckled sheet hangs there at once (`samples/6`).
4. **Seattle is steep, the town is flat.** One stair in the whole map (Lookout Hill), no street that climbs.
5. **No public art people touch.** The real town dresses up its cast-metal waiting people and paints its walls. Here: two rings on the lookout, and the troll.
6. **Conservatory (122, 82):** reads as a white wire cage: no shine of glass, no steam, one palm. The field round it is 19/30: the emptiest walk in the east.
7. **Pier 3 (L6):** a brown slab with a crane. The fishing harbour (masts, nets, a net shed) is missing.
8. **Library front:** a flat wall with book stripes; the real one folds and leans.
9. **Promenade (-57, -2), grey weather:** two thirds sky, no boat, no light on the far shore.
10. **Roofs from above:** flat brown lids on Drizzle Threads, Rain City Records, Cascade Mobile.

Market, wheel, needle, ferry, station, troll, lighthouse, cemetery and the lookout hold up. Mountains and far shores are lovely in clear weather.

## What I built (`otter/`, build: `bash v23/mk.sh OUT audit/places/otter/edits.py`)
**A. Otter Row** (`row.js`, `otters.js`). Dock x -61 to -104, z 61.4 to 64.6. Six different homes on cedar logs like the real old ones. Mailboxes, kayaks, bulbs, two chairs at the end facing the mountains, two otters asleep paw in paw. The town's walkers come by themselves (`V21.path`), fishing works there, Mocha has two new wishes in `holCands`. The lens stays out of the houses (`flBox`).

**B. The seaplane** (`plane.js`, `OTR.F`). Tag "Climb into the seaplane" at (-103, 63). It lifts off in 6 s and comes back with the town ahead; then the thumb steers: left, right, up, down. It cannot crash: `floorY` lifts it over roofs, `POLE` steers it past Needle and wheel, water is always a place to land. "Fly home" brings it back alone in about 25 s. The city's first own plane was such a two-seater on floats (1916); no name, no logo in the game.

**C. Airmail** (`airmail.js`). One parcel a day: three red balloons hang over one of eight gardens, "Let go", a small parachute. A miss is a nice walk for somebody. The "again tomorrow".

**D. P-Patch on L7** (`garden.js`). Eight beds by season, a shed, a scarecrow in a raincoat. One bed is his: tulips sown today sprout tonight and bloom the day after tomorrow, by real days (`S.plot`). It steps aside when the council builds there.

**Cost**
| | |
|---|---|
| Shader programs | 80 winter, 77 else: **no new one** |
| Eleven walking views, Dec 24 (`meas4.js`, base / mine) | square 144/252 to 160/265, east 107/155 to 109/178, all others within 3 draws |
| On the dock | 35 to 73 draws, 80 to 140k; from its end toward town 180/263k |
| In the air, portrait | mostly 110 to 230 draws, 130 to 250k; first sight of the whole town 250 to 279 / 342k |
| In the air, landscape | up to 348 draws / 410k: **over budget** |
| Triangles | row 53k, garden 12.5k, plane 5.2k, otters 1.5k, balloons 1.9k |
| Halos / pools | +6 / +12 |
| Page | +50 KB raw, +21 KB packed |
| Start | built after the picture is up (landmarks queue); longest slices 31 ms (a house), 13 ms (plane), busy machine. Start time itself not measured |

## What to build
1. **Finish Otter Row (M).** Split each house into `yield` steps (`put`), a far version from 70 units (`LM.near`), chimney smoke (`R.smk` is ready), warm light on the water, two tenants from the cast and a door to knock on.
2. **Finish the flight (M).** A far town for the air (one merged mesh beyond 100 units, needed before landscape is let in), the three roof lids, clouds to fly through, engine sound checked by ear, a proper "wanna come?" for Mocha (`p21RideAsk`). Twice a day the plane leaves and lands by itself.
3. **Airmail and P-Patch (S):** thanks by post next morning (`b36Note`), four seeds from Fern, bouquets to give away.
4. **The Waiting Five (M), Main Street stop at the cinema.** Five neighbours and a dog cast in metal, waiting for a tram that never suits them. The town dresses them: scarves in winter, sun hats in July. He hangs something of his own on one; next day somebody has added something.
5. **The other lots** (below). L8 S, L1 M, L9 S, field M, Pier 3 M.
6. **Stair Street (L).** North of Fog Street behind the Lantern: 40 steps between four narrow houses up to a terrace at y 8, with the lookout's `floorFn`.

### The empty lots
- **L1 Cinema Corner (55, 14):** the two carts get cooks, a roof, one long table, steam. On the cinema's bare side wall Sol and Mocha paint a mural for a week; he picks a colour each day.
- **L8 Maple Row West B (-22, 72):** nine old apple trees round an open field: snowman, blossom, film on a bed sheet, cider press.
- **L9 Corner Green (5, 72):** keep the chess table, add a bus shelter with a sofa, a lamp and a book box: dry when it rains.
- **Field round the conservatory (100 to 116, 70 to 96):** dahlia rows, in winter paper lanterns, and a round brick water tower at (106, 96), 14 high, stairs inside: a second lookout.
- **Pier 3 (-73, -80):** three small trawlers, net shed, a salmon barbecue on Saturdays.

## What not to do
- No monorail: its beam hides sky and signs in a portrait picture, and the tram has the job.
- No drawbridge: without a canal it is a prop.
- No crash, fuel, timer or score for the flight.
- No new houses in the middle of town. Do not touch mountains or skyline.

## Honest limits
Never on a real phone; engine sound not heard. With real touches: the tag, thumb steering, "Fly home" and the dock work without errors (`samples/9`). Everything else was driven by script, also putting Mocha in his seat. Not tried: flying during Krampus, visits or evening events; a save going back to the old game with `S.fly` and `S.plot`; Ultra; balloon gardens other than Wendell's and Morel's. The sign sheet is full, so letters are cut from sticks (`OTR.word`). Real places judged from memory and two searches.
