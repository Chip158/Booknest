# speed: the start and the running speed

Files: `edits.py` (people in pieces, unchanged) · `start.js` (own block, put in by `layer.py`) · `layer.py` (after all cards) · `kit.py` (people + three small things on the finished page). Tools `t/`. Pictures `pic/`.

## What is new
1. **The first view is built before the first picture.** The start used to make Mocha's living room ready, then the lamp card took him outdoors and the whole street was made ready a second time, in pictures nobody saw. Now the start knows the lens of the opening (`LMP.L`): roofs, clock tower, shingles, garlands, wheel and market stand from the first picture on (`pic/before-after-opening.jpg`; before, the clock tower and the houses round the square were missing or blinked for 2 to 3 s).
2. **One row for everything late** (`lateGo(name,fn)`): thirteen builders took their slice in the same moment. Now the most important piece goes first (baking, houses by distance, frost, landmarks, market, gum, rooms), within a quarter of a picture (a third on a slow phone, more when he stands still).
3. Landmarks go into the town mesh by mesh, the wave picture is worked out in 25 pieces, only the shaders of the first view are handed over before the picture, unseen test drawings use 24 x 24 points.
4. **The far rule's brake** is off during the opening; memory of far shapes on the chip is given back after it and once a minute (437 far shapes before, 57 after).
5. **Sun:** its square moves in steps of 8 instead of 4: the still town is drawn into it 50 to 58 times a round instead of 92 to 98 (goal 6 in the cheap way; not drawn ahead).
6. **Settings, "How is your phone doing":** four new rows: pictures right now, pictures in the last flight, sound, given up to keep pace (`pic/settings.png`).

## Numbers
Machine never quiet (load 11 to 17), so: pairs right after each other, seconds, and the page's own processor time in brackets (other programs do not count there). old = v22/join/c4, w1 = first wave, now = this.

| | old | w1 | now |
|---|---|---|---|
| `start.js` case, Dec 28 13:00, save14 (starts in his cabin): first picture | 15.8 (2.77) · 17.9 (2.69) · 15.8 (2.89) | 35.2 (3.49) | 16.9 (2.86) · 19.8 (2.67) · 14.3 (2.67) |
| same, everything built | 35.9 · 44.0 · 38.2 | 66.5 | 35.0 · 42.0 · 29.9 |
| Jul 20 14:00, save14, software chip: first picture | 16.1 (2.39) | 34.0 (3.54) | **23.8 (2.91)** |
| same, everything built | 49.3 | 71.8 | 32.9 |
| Jul 20, like a phone (chip quick, shaders beside): first | 9.2 · 6.6 (2.15) | 13.9 · 10.1 (3.2) | 8.8 · 9.0 (2.6) |
| same, everything built | 17.2 · 14.0 | 22.2 · 18.9 | 17.6 · 18.4 |
| Dec 28 13:00 with the opening, like a phone, processor 4 times slower: first picture | 33.0 · 30.3 (from town built: 2.6 · 3.2) | 54.3 (12.6) | 37.3 · 26.3 (5.1 · 4.6) |
| same, everything built | 81.2 · 68.6 | 92.3 | 81.7 · 54.8 |

- **Goal 1:** Dec 28 reached (+.2 on average, built 1 to 8 s sooner than old). **Jul 20 not reached on the software chip (+7.7 s under this load, w1 +18)**: the old game opened in a room, now the whole town is the first picture and the software chip translates about 60 shaders for it. Like a phone it is +.5 s of processor time.
- **Goal 2** (film on a held clock, 30 pictures a second, `t/sf.js`): in 10 s after the fog the longest picture was 66 to 83 ms on the loaded machine, median 15. Late pieces: gum 8 ms at most (best of four), landmarks, houses and frost 12 to 20 under load; not yet under 8: one rug of the rooms' picture sheet (42), sheets going to the chip, cloths up to 50 under load.
- **Goal 3:** Dec 24 19:30 west 156/220, east 128/201, corner 105/171, square 140/230; Dec 31 west 153/190, square 141/229; Maple Row 189 to 207 / 214 (limit 195, people move). `lm-otter` is no longer in that picture: air's far form does it. Programs 81. Shapes on the chip 1,185 after the opening and 13 views (**over 950**, the opening brings about 200), 1,121 after a walk and one clean-up. Three rounds through the town (4,500 pictures): memory 274, 278, 278 MB, shapes 1,263, 1,351, 1,348: level. Not an hour.
- Page: this card adds nothing (2.79 MB before and after; 2.80 with `body` and `rooms` of this round). **With everybody's working folders of 20:05 it is 2.82 MB, over the limit.**

## Slow phone (18 pictures a second on a held clock, Dec 28)
Glow after 12 to 15 s, then every 6 s: grass, fireworks, window light, leaves, windows, plane, people; softer picture from 60 s, battery level at 68 s. When it runs at 30 again: grass back after 45 s, glow after 90 s; at most two steps come back a visit, and only if the town did not fall to the battery level before.

## Old lines changed (`layer.py`, each fits once)
All `setTimeout` tails of the late builders, `FRO` and `LM` loops, `Batcher.build` (new `steps`), `LM.next`, the start in V22 FIX SPEED, `pxWaterTex`, `pxLazy`, the sun's snapping (2 lines), two lines of the settings page. Of other cards, only if found: one line of `look` (frost), two of `lamp` (`more=`, `++n<4`).

## For the others
- Late work: `lateGo('name',fn)` puts your next piece in the row (fn does 2 to 4 ms and calls lateGo again). Order in `PR`. Tests: `lateGo.no=1` stops it, `lateGo.log` counts.
- The opening must be set in the first tick (`LMP.arr=1`, `LMP.L`), as now. My build of 20:05 with all working folders started without a fault.

## Still wrong, not proven
- No phone, no Safari. Spikes of 50 to 80 ms in the first ten seconds remain (stages b41, b19, mocha: old code).
- Nothing in the way down looks at things in his hand by itself; I read the seven steps, none touches rod, ball or stick. Plane and lamp at 18 pictures a second: not watched, only the opening's clock.
- The place of the people in the way down (`at=5`) is repaired in town's folder; my long run used the first wave, there they came last.
- The sun's next square is not drawn ahead.

---
# Fifth round (Dec 26, key town)
`start.js`, `first`: in the opening the fronts of the first picture are built to the end, and the wheel, 2.6 s at most (before: after .42 s of work it stopped).
