# RESULT job `market`: the market outside (after the critic, Dec 24)

File: `S/v21/build/market/index.html` (from `base2.html`, md5 in `work/final2.md5`), built by `python3 src/inj.py` from `src/a1..a5.js`, `b.js`, `edits.py`.
Pictures: `BEST.png` (five for the owner, new people in), `BA-market.png` (12, before above, after below), `BA-market-all.png` (seven card cameras, five weathers, before left, after right).
All "after" pictures show my copy **merged with today's `gum` and `inside` and the new people** (`crit/np.sh` makes that test copy). They are not in `index.html`.

## What the critic changed, worst first
1. **The big sign.** The feet of MARKET were cut off by the panel, the clock stood on C and T, "MARKE T" had a hole. Now: raised .6, letters bolder and closer, clock 10 percent smaller and beside them. The whole sign with the clock fits into one phone picture from across the street. Letters have square ends (T was too narrow, A lower than E) and kerning.
2. **Nobody was there.** The hall had people, the arcade outside none: `inside` never used the places. Now 12 townspeople come by timetable (block B, wrap of `tPlan`): they choose fruit and flowers, look at the fish, sit on the stools with a chowder, until 20:30. Different every day. A stool with somebody on it is taken.
3. **Evening.** Everything was grey and three stalls were under cloth from 18:00. Now the lamps warm goods, posts, ceiling and floor, the cream panel is floodlit, and the stalls stay open to look at until 21:00. Cloth 21:00 to 7:36.
4. **Camera under the roof.** It showed the roof cut open and a flower box in the air. Now it stays out of the arcade: walking along the stalls gives an oblique picture of the whole front.
5. **Penny** looked like a bear. New model: round body, long gold snout, short legs, ears that fall forward.
6. **Found by real touches:** her button only came at 1.9 (now 2.6); from a stool he stood up *inside* the counter (now to the back, and the stalls are solid inside); he got stuck in the nook beside the arch (two crates close it).
7. Each stall now says over the edge what it sells (FRESH FISH, COME IN IT IS DRY, FRUIT AND GREENS, FLOWERS); that band was empty. The winter garland hangs above the words.
8. Upper windows: four different rooms and roller blinds (all had the same dark "vase"). Crossing bars no longer like birch bark. Ice no longer white in the sun. Record board moved off the post, where it hid the opening hours. The two halves of the A-board meet at the top. The hose no longer floats.
9. **Water end:** the boxes to sit on looked like suitcases, now driftwood logs. New: a compass in the slabs, a handrail down the middle of the steps, crab pots with buoys. The strip of lawn between terrace and arcade is paved.
10. The tree in the lens at the photo spot (-46.6, 12.4) is gone (`treeNo`). `V21.arrive.market` now shows the postcard view.

## Numbers (`tools/meas.js`, lowest of two)
| | Card | Now | base2 |
|---|---|---|---|
| Market corner, winter 13:00 | 150 / 240 k | **111 / 240 k** | 99 / 215 k |
| fall 13:00 | | **109 / 242 k** | 95 / 215 k |
| rainy night 20:00 | | 106 / 179 k | 94 / 146 k |
| Main Street looking west, winter | 215 / 320 k | 121 / 187 k | 120 / 157 k |
| Merged with gum, inside, new people (fall) | | 114 / 263 k | |
| Shader programs | none new | 83 / 76 / 77 | 83 / 77 / 77 |
| Halos, pools added | 16 / 10 | 13 / 7 | |
| Start, processor time (5 pairs) | +50 ms | **+52 ms** (2 085 -> 2 137, busy machine), plus 185 ms in small steps afterwards, longest 39 | |
| Sign rows, price cards | 256, 8 | 194, 8 | |

## Not met, honestly
1. Triangles of the job itself 74 k, card says 45 k. The corner view is at its limit (one of two runs jumped to 253 / 255 k, the known shadow jump). About 45 k of it is the hall seen through the open door.
2. **Code 95 KB, limit 60 KB.**
3. The close card cameras `fishbay` and `flowers` (z -2.4) still cut the stall signs at the edges. The game's own camera shows them whole.
4. In portrait, close to the arcade, the top of PUBLIC is out of the picture: it is 9 high. It is whole from the middle of the street on.
5. Bulbs do not swing, nothing drips off the ice. Bricks lie straight, not in arches. Snow on the sign is modelled for the whole winter.
6. Stools do not stop him (kit rule).
7. Fonts for the small boards show as a serif on this machine; not seen on a phone. Speed was counted, never felt on a phone.
8. The desktop layout does not know `V21.act` (kit): no button for Penny or the telescope there.

## Checks on this very file (`work/check2.txt`)
Syntax clean, no `__ev`, smoke at 1, 9, 15, 21 without errors, three saves load with no key missing and nothing owned lost, phone tour without errors. The small differences in the month-old saves (diary, toTell, recent) are the same with base2; one run also showed `wearing 3>2` and `wants 12>11`, not seen again in two more. Collisions: `crit/walk2.js`. Real touches: `crit/touch.js`, `touch2.js`. Follow view with Mocha: `crit/fol.js`.

## For the merge and the other jobs
- Old lines changed: `market()`, the five awning boxes in `flBuild`, `marigoldLay`, the row `muertos:market`. Nothing else outside the two blocks. Today's `gum` and `inside` merge without conflict.
- `inside`, `play`: I wrap `tPlan` and `tWhere` for wren, chip, luma, dale, birch, tabitha, marigold, pippin, otis, kip, willa, bea (none of the people `inside` times). New places `mkfr1/2 mkfl1/2 mkfi1/2 mkst0..3 mkpg` in `TSP`.
- `fronts`: the A-boards of **all** shops have both halves leaning the same way (chalk nodes, second one needs `rotation.x=-.22`); I corrected only the market's.
- `landmarks`: the dark blue railing posts of the promenade (z above -5.5) do not match the green rails here, and one stands before him in the view from the west.
- `streets`: the lower quarter of the postcard view is bare lawn (x -52 to -36, z 5.5 to 12). It is the best place in town for a low flower bed or a paved photo spot; keep it below .5 high.
- `inside`: while `gum` exists, the west wall belongs to `gum`.
