# v21 `streets2`: RESULT (follow-up to streets)

`tests/build.sh` builds `index.html` from `base2.html` (the start file streets was built from; `src/patch.py` needs it) and `src/a.js`, `src/b.js`. With the untouched sources it gave `before.html` byte for byte. `tests/join.sh` also merges into the joined town (now /tmp/v21/last3/before.html): 0 conflicts. Everything new sits in blocks STREETS A and B.

## 1. The lawn across from the market: a photo spot (block A, "v21 streets2: the lawn across...")
- A round of setts, r 2.45 at (-43.4, 8.95), level with the pavement: brass camera inlay, two brass feet, a lead-in from the pavement.
- Three low stone beds, a border along the pavement, stepping stones to the promenade, flagstones to the east.
- Fall: mums. Winter: evergreen cushions with a little snow, white, red and pink flowers. Spring: tulips.
- Highest point .483 (spring), .397 (fall), .381 (winter). No draws of its own (town batch). Beds block walkers (`V21.circ`).
- **The arrival camera does not show this lawn.** `V21.arrive.market` stands at (-42.3, 2.4, 3.2) and looks north; the lawn is behind it. I judged from the walking view that has the lawn in its lower part (standing at (-40, 9), camera behind) and from meas.js `market-corner`.
- Café Trivia (base event, Tuesdays 19:00 to 20:30) puts its table at (-39, 7.4) and its board at (-41.6, 8.2) on this lawn. The beds keep clear of both; the board stands on the edge of the round. See `shots/proof-trivia-night.png`.

## 2. Snow over the road at the west end
- On a dry winter day there is no snow on the road there (raycasts and pictures, streets alone and joined town). I could reproduce it only while snow falls or lies: the snow cover's noise is nearly solid around x -45 to -56, so road, promenade and lawn became one white field. I took this to be what the critic saw.
- Redone after the coordinator's review (the first version, setts laid as tracks with a cross row, read as a ladder and is gone).
- Now: `ST.tracks` is one flat overlay (72 triangles, 1 draw) over the road from x -53 to -29 with a painted picture (`ST.paintTracks`, painted the first time snow lies). It multiplies, so it only darkens what is under it and follows day, dusk and night by itself.
  - Two soft, slightly wandering slush tracks of uneven width, broken where snow closed over, fading out at both ends. The snow shader's own bare brick shows through them.
  - An uneven soft shade under the lip at x -53, so the road's end reads as a kerb line.
- Shown (block B) only while `SNOWG.value > .35`, the camera is near and no haze lies in between. Nothing is drawn otherwise. It shares an existing shader program (81 before and after in snow).
- West of x -53 is the promenade, not road; there is no kerb at x -55 itself.

## 3. Post and white cloth seen from (-21, -1): not streets
- Without the market job: `market(p,grp)` in the base, before.html line 4671. The post is the `cyl(.07,.07,2.2,'#6b5a3a',x+2.2,...)` in line 4677, at (-21.3, -6.6). The cloth is the striped awning `box(4.8,.2,2.4,am,x,3,...)` in line 4675.
- In the joined town both are gone. A green market post stands near that camera instead: `MKA.frame`, `slim(x,-6.0)` at x -21.25, town/index.html line 6367. Owner: market. Not touched.

## 4. Main Street east: nothing added
Counted in one frame per build (`tests/exact.js`): 127 draws / 202,359 triangles before and after alone; 117 / 245,002 before and after in the newest joined town; the list of static batches drawn is identical. meas.js gives the same within its noise.

## Budget rows (meas.js, 13:00, joined town = /tmp/v21/last3/before.html, draws/triangles)
| view | fall before | fall after | winter before | winter after |
|---|---|---|---|---|
| market-corner | 114/292k | 114/294k | 120/292k | 118/294k |
| main-mid-west | 122/297k | 125/301k | 121/279k | 121/281k |
| main-mid-east | 113/242k | 118/245k | 116/242k | 116/242k |
| cafe | 126/278k | 126/280k | 138/305k | 138/307k |

Main east in fall differs by walkers only: counted in one frame per build it is 117 draws / 245,002 triangles before and after.

**market-corner was already at 292k (281k in the older town snapshot), above its 240k limit, before this job.** This job adds about 2k.

## Checks on the final build
- `node --check` ok; no `__ev`; `BOOT.done();` still last.
- Smoke 1, 9, 15, 21: errs []. Joined town at 13:00: errs [].
- Saves: no missing keys, 0 owned things lost in all three. List entries that shrink: `f8q 2>0` (save60) and, on some runs, `mbox` by one (before.html: seen on save-v18; this build: on save-v18 and once on save60, which three before.html runs did not show; my code touches no save data), and save60 reports 2 to 3 diary lines "not found". before.html does the same in all of these.
- tour.js 390x844: errs [].
- Programs: 76 to 77 fall and spring (77 before), 80 to 81 winter joined, also in snow (81 before), 83 at the end of the winter tour. Glows and pools unchanged.
- Trees 285 = 285, gone [], new []. Path nodes 474 = 474.

## Pictures
- `shots/final-BA-streets2.png` (newest joined town; before above, after below): lawn in fall, spring, winter; snow at 13:00 from (-55, 0) west, (-49, 1) west, (-52, 0) east; snow at 17:00 from (-55, 0) west and (-52, 0) east.
- `shots/proof-trivia-night.png`: trivia evening, the spot from above, fall from closer, fall night.

## Still weak
- The gap between the south and west beds is too narrow to walk through; the lead-in, the south-east gap and the way to the stones are open.
- A fir (seeded, not moved) hides the west bed from some angles.
