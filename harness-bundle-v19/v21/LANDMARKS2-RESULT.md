# v21 `landmarks2`: RESULT (follow-up to `landmarks`)

`index.html` = `/tmp/v21/base/index.html` + `tests/lm-a.js` + `tests/lm-b.js` + owned edits, by `tests/apply.py`. First proof: the unchanged sources gave `before.html` byte for byte. Merge ancestor: `before.html`. No `__ev`; `BOOT.done();` last.

## 1. Postcard (block B, `LMV` = `LM.V`)
- On the terrace, on foot, on the bench, or watching Mocha there, the camera steps back behind the subject (11.8 back, 5.6 above the floor) with the wide lens (64 instead of 46, the game's own close-up lens). Needle in the left third, mountain and roofs beside it.
- Needle from mast tip to feet: about 504 of 844 px = **60 %** (before: 95 % and more, cut at the top).
- First look: turned to the view once, when you arrive by "Take me there", or when you stop after climbing the stair (never while the stick is held). After that your finger turns it.
- `V21.arrive.hill` (for `play`) = the same place, so its picture should hand over without a jump. NOT tested together with `play`.
- Haze is pushed out while you stand there (not in fog, half in rain and snow). `V21.hide` leaves out what is over 150 away. One lamp of the terrace moved out of the picture.
- Wrappers added: `placeCam`, `lensTick`, `fsBend`, `seatCam`, `flGoal`. None writes G.*.

## 2. The Fogwell (`LM.fog`, block A)
1926 brick on a pale stone foot, quoins, belt courses, cornice, parapet with a moon, two copper bays (columns A and D), sash windows, two iron escapes (over the door; west side, toward the hill), marquee with the name, cloth awnings, FOGWELL in red letters on the roof, water tower. Place, footprint, door, paths, collision unchanged.
- **Windows follow the units.** `condoB` now only fills `FOGWELL.cells` and claims the same `fogwell:2Aa ...` slots. Users checked: `FOGWELL.light`, `b8()` (count), `wltEval`, B39 `fwWin`. `FOGWELL.tex` and `.mapC` had no other user and are now null. Test: all units off, `FOGWELL.light('3B',true)`: only 3B lights. West side = unit A, east = C and the hall, north = A, B, C.
- Lobby, floor 3 and roof terrace look the same as before from inside.

## 3. Wheel camera
`+LM.WT` in `flGoal` (approved line).

## 4. Ferry
- `LM.board` is the way: pier -> tunnel mouth -> car deck -> sun deck. The two approved lines (`ferryq`, the trip's `a.bd`) use it; they write G.x/z, G.vx/vz and G.ride as before, nothing else of his.
- The tunnel was a solid block up to 2.4 high. It is a real car deck now, open at both ends.
- While he goes aboard, the watch camera stands on the pier and looks in through the mouth.
- Only the ride (`ferryq`) was watched. The trip's boarding uses the same path but was NOT run. In this build only Mocha boards; there is no boarding for the player to change.

## 5. Memory: the 290 MB is mostly uncollected garbage
After two forced GCs, 60 s after the town shows (`tests/mem.js`, MB, one run each):
| | V8 objects | typed arrays | sum |
|---|---|---|---|
| base | 84.9 | 106.7 | 191.6 |
| streets | 85.4 | 107.4 | 192.8 |
| landmarks before | 84.8 | 111.2 | 196.0 |
| **landmarks2** | 85.1 | 110.5 | **195.6** |
| streets + landmarks joined (`m-sl.html`) | 85.0 | 111.9 | 196.9 |
So the joined town keeps about 5 MB more than base, not 90. I did not reproduce the 290 reading; that it was taken without a GC is my inference. (`performance.memory` always says 202.2 here: it is rounded.)
- Done: `LM.pack` stores normals and colours of the late landmark parts in 8 bits (about 2 MB less; the Fogwell takes part of it back). The arrays are kept, because a lost graphics context and the fading roofs need them.
- STREETS: 1.2 MB over base, no big array or grid kept. The only large items are the two skyline canvases, needed again after a context loss. **No edit proposed for streets.**
- **Offer to the integrator (outside my lines, about 5.4 MB, one run):** in `Batcher.build`, replace `m.userData.cell=b.cell;parent.add(m);out.push(m)}` by `m.userData.cell=b.cell;if(parent===scene)LM.pack(g);parent.add(m);out.push(m)}`. Tried in a copy: 195.6 -> 190.2, no errors on the street and in the lobby. Not run through smoke, saves or tour.

## Numbers
| 390 x 844 | before | after | limit |
|---|---|---|---|
| Postcard, first look: snow / fall / spring 13 h | 212/306 k, 204/287 k, 198/243 k | **183/239 k, 185/225 k, 164/193 k** | 300/325 k |
| Postcard 17 h / 20 h rain | 216/313 k, 218/298 k | **185/244 k, 192/231 k** | 300/325 k |
| Foot of the Needle, winter / fall / spring / 21 h | 64/144, 59/125, 54/104, 66/148 k | 65/154, 60/136, 55/115, 68/159 k | 165/240 k |
| Fog Street, winter 13 h | 118/174 k | 118/188 k | 150/210 k |
| Market corner, winter / fall | 103/229, 99/230 k | 104/229, 100/230 k (two earlier fall runs: 242 k) | 150/240 k |
| **Mocha's gate**, winter / fall | 172/236, 166/238 k | 170/**251**, 165/**253** k | 190/225 k: over before, now about 15 k more |
| Main Street east, winter | 127/190 k | 127/191 k | 170/230 k |
| Programs winter / fall / spring / 21 h | 82/76/77/82 | 82/76/77/82 | 83 |
| Glows / pools of landmarks | 2/0 | 4/1 | 24/8 |
| Boot CPU, 5 pairs, median | 1780 ms | 1826 ms (**+46**) | +50 |
| Code in the two blocks | 58.5 KB | 74.9 KB (**+16.5**, 1.5 over the 15 allowed); the file grew 12 KB, as old `condoB` code went | |

## Checks (final build)
`node --check` ok. Smoke 1, 9, 15, 21: errs []. tour.js 390 x 844: ALL errs []. Saves: no key missing, nothing owned lost. `save60` `f8q 2>0` and 2 diary lines not found also happen on base/before. `save-v18` differs from run to run: one run `wants 5>3`, one `mbox 1>0`, two clean; `before` also showed `mbox 1>0`; I did not see `wants` shrink on base or before (one run each), so that one is unexplained, probably daily play. Walk probe: walls and piers as before.

## Pictures (`shots/`, before on top)
`final-BA-postcard` (each build's own first look: the camera is what changed; the OLD town from about the NEW camera is `before-same-camera-fall.png`), `final-BA-fogwell`, `final-BA-wheelride` (14, 28, 42, 56 s), `final-BA-ferry-boarding` (same seconds; he starts a little sooner now), `final-postcard-*`, `final-bench`, `final-postcard-landscape`.

## Still weak
- **Landscape 844 x 390:** the Needle fills nearly the whole height, and the view is 289 / 347 k, over 325 k.
- The Fogwell still stands behind the Needle; the legs cover its right half and the last letters of the roof sign.
- The Fogwell adds about 13 k triangles to Fog Street in fall (170 -> 183 k) over the old building, so it is over the 8 k card. Its own total was 17.4 k at the only count, before the last two trims.
- The name over the door is only lit by a halo at night.
- The wide lens changes over about half a second as you step on or off the terrace.
- Waiting for the ferry, Mocha can still be behind the hut roof (as before).
- The bulb sign WATERFRONT WHEEL had lost a layer in the pushed build (sign rows full); fixed with smaller letters.

# Critic pass
Findings and fixes: `CRITIC.md`. Where this section and the text above differ, this one counts (sections 1, 2 and 4, "Numbers", "Still weak").

| 390 x 844 | before | builder | **now** | limit |
|---|---|---|---|---|
| Mocha's gate, winter / fall | 236 / 238 k | 251 / 253 k | **239 / 241 k** | 225 k |
| Postcard, winter / fall / spring / 21 h | - | 239 / 227 / 195 / 243 k | **202 / 195 / 168 / 215 k** | 325 k |
| Landscape 844 x 390, snow / fall / dusk / 21 h | - | fall 347 k | **296 / 280 / 301 / 293 k** | 325 k |
| Fog Street, winter / fall | 174 / 170 k | 188 / 183 k | **182 / 177 k** | 210 k |
| Foot of the Needle, winter / fall | 144 / 125 k | 154 / 136 k | **144 / 125 k** | 240 k |
| Most draws, postcard / landscape | - | 185 / 289 | **173 / 293** | 300 |
| Code in the two blocks | 59.7 KB | 76.9 KB (+17.2 counted in bytes) | **74.1 KB (+14.4)** | +15 |
| Boot CPU, median of 7 pairs, two rounds | 1730, 1692 ms | +46 ms | **1724, 1701 ms (-6, +9)** | +50 |
| Programs, highest | 82 | 82 | **82** | 83 |

The fall, spring and 21 h rows, the boot figures and the portrait pictures were taken just before one last change: the rule for what is hidden from the lookout became a little stricter. After it I repeated winter, landscape, smoke, saves and tour.

Checks on the final file: `node --check` ok; smoke 1, 9, 15, 21 errs []; three saves, nothing lost (`save60` `f8q 2>0` as on base); tour.js 390 x 844 ALL errs []; walk probe ends where the builder's did; in and out of the Fogwell by its door; unit lights still by resident.
Sources: `tests/lm-a.js`, `lm-b.js`, `apply.py`; `tests/mk.sh` builds. How they came from the builder's: `tests/critic-src/`. New scripts: `who.js` (who draws what), `beh.js` (camera against a player), `ftrip.js` (whole ferry trip), `arr.js` (arrivals in the merge).
Pictures renewed; new: `final-ferry-trip`, `final-landscape-4`, `final-rail-market` (old and new in turn, in the joined town).
**To confirm:** the old ferry hut was removed outside the approved list.
