# RESULT job gum: Bubblegum Alley

Files: `index.html` (md5 in `w/final.md5`), `BA-gum.png` (12 pictures, before above, after below: snow 13:00 arch and close-up, fall east, spring west, dusk 17:00 box office, rain 20:00 from the promenade), `src/` (my sources: `mka.sh` builds, `inj.py` puts them into base2), `PROGRESS.md`.
**No line outside my two blocks was changed** (checked by comparing with base2), so the merge is only the two blocks.

The sheet was taken again from the final file. "Before" in it is the stand-in of base2 (dots on a wall), not the gum wall of the live game.

## First day test: the real walking camera
Grey boxes, real stick, 390 x 844: not tight. Covered way (4 wide): camera 8.8 behind him, under the ceiling. Alley (now 4.7 wide, see below): 10.3 behind, under the lid. Against a wall the view turns along the alley by itself. He walks past Mocha standing in the covered way without getting stuck (Mocha was held still for that; two moving at once not tried). So the arch stayed 3.4 wide, `inside` has nothing to change.
Two things came out of it: the arch sign covered him while the camera was still outside, now arch, sign and the wall over them step aside (`gumarch`); and the market "steps aside" when he has his back to it and took my wall along, now the gum stays.

## What is there
- **The gum** is a height field: about 22 000 pieces are pressed onto and into each other, then lit once. That gives thickness, dents, thumb prints, folds, small shadows. Patches lean to one colour (people chew from the same pack), so it does not read as confetti. On top, real 3D: an uneven wall surface, lumps, strings, drips, thick rolls on sills, pipe, door and arch. Words, hearts, Mocha in white gum.
- Arch, covered way, box office on the axis, theatre with a two-faced marquee (text by weekday), stage door lamp, bridge, ducts, five barred windows, staff door, pink bin, gum machine, 14 poster places (two designs change weekly), postcard wall, court with van, cat, net, "GUM this way", Hollis' shed and patch, bench and lamp on the old lot.
- Light: 8 pools, 10 halos (allowed 8 / 10). Running light on the marquee after dusk, a moth at the lamp that is never off, drips.
- People: two to four breaks a day are spent here, a queue at 19:33, Ambrose at the tickets, out at 21:30, Sol at the postcard Mon and Thu. Mocha: two new things to do, and he stops at his portrait. Only entries in the plan lists; nothing writes G.act, G.target, G.mode.
- **Stick some gum**: 8 colours, blob, heart, star, string, two letters. Hold = flatter, with a thumb print; wobble and a snapping string when the finger leaves. Undo, "Find mine" with its age, three a day free, then 1 coin (asks). A neighbour's heart or a small white one from Mocha appears beside some of yours after days. `S.you.gum` (at most 60, 1.6 KB) and `S.you.gumd`, with a fix function and a merge for two devices.

## Numbers (winter, 13:00, phone tier)
Start, painting and programs are from the final file; the view counts were taken one small step before it (only the seven threshold stones came after). In-alley views: the middle of 14 readings; other views: the lowest of three runs.

| | Asked | Is |
|---|---|---|
| Shader programs | none new | 83, the same set as base2 (both show 84 now and then) |
| Sign sheet, halos, pools | 192 rows, 10, 8 | all used up exactly |
| View east deep in the alley (x -40.5) | 190 draws / 250 k | **83 / 170 k**, base2 189 / 276 k |
| View east at the mouth (x -47.5) | 190 / 250 k | **84 / 180 k**, base2 196 / 289 k; for a single moment on arriving 197 / 274 k |
| Promenade before the mouth, 20:00 | house limit 380 / 330 k | 217 / 301 k, base2 207 / 232 k |
| Draws of my own | 10 | about 8 (gum 3, yours 1, cobbles 2, postcard 1, moth 1) |
| Start (processor time, five pairs) | +50 ms | **+49 ms** (2 114 to 2 163); an earlier run said +60 |
| **Triangles of my own** | 30 k | **not met**: gum 22 k plus about 45 k in the town's shared batches |
| **New code** | 60 KB | **not met: 106 KB** |
| **Painting the gum** | 250 ms | **not met: 0.6 to 0.75 s** here in all, up to 1.5 s when the machine is busy; in 4 ms slices after the start, plain brown until then |

Other views, base2 -> mine: main west 115/157 -> 121/183, main east 131/195 -> 129/203, **market corner 98/215 -> 102/262 (plan: 240 k)**, cafe 126/280 -> 126/306, fog street 112/150 -> 114/182, square 154/248 -> 156/280 (jumps to about 219/285 in both files), promenade 55/113 -> 55/138, alley looking west 79/181 -> 81/183, the rest the same. What is left of the increase comes from sharing batches with the neighbours: a map cell is drawn whole.

## Checks on the final file
- `check.sh`: syntax clean, no `__ev`, 1, 9, 15, 21 h without errors, the three saves load, tour on the phone without errors.
- 60 pieces in two saves: all 60 there; nonsense in the field is cleaned, no error. Trees: 285, none moved (counted before the last small steps).
- In the two month-old saves the diary gets shorter (160 to about 150) and short lists like `toTell`, `wants`, `recent` change by one or two; now and then the weakest interest (`rides`) drops out. **Tested: base2 does the same** (it keeps 40 interests: 2 of 9 runs, mine 3 of 9). I do not touch any of them.
- He and Mocha pass each other in the covered way. The real button, all shapes, undo, coin, find, done: by day (final file) and at 21:00 (a few steps before).
- With the new cute people (swapkit, only in the test copy `ts/`): his head, the doors, the panel, the lamps and the camera that follows Mocha fit.

## Last round (after the usage limit): what I found by looking, and fixed
1. **The town shone through the barred windows** when the market "steps aside" for the camera. Its box now ends behind my wall (`b1.js`, first lines).
2. **Every second heart looked like a pair of lips** (a crease across it), stars too. Now a thumb print.
3. **A bright green line** where the cobbles meet the promenade. Now a row of worn threshold stones.
4. The whole **market hall (57 k triangles) was drawn behind the wall** while he stood in the alley, and my gum was drawn from streets that cannot see it. `GUM.shut` and `GUM.see` in block B leave both out, for the camera that takes the picture, so photos stay right. Proof with a positive control: `src/hall.js` (963 looks, nothing of the hall in sight), `src/seen.js` (about 770 places before the last steps, 154 again at the end; only from 70 units away 5 to 10 points of 40 000 are lost).

## Still wrong or not done, honestly
1. Triangles, code size and painting time are over the budget (above). First to cut: shed and patch 5.5 k, court 5.3 k, theatre 8.9 k.
2. Nothing was seen on a real phone. The close-up is a little soft there (192 points a unit); one 2048 x 1024 picture, about 11 MB with its smaller copies.
3. Flower boxes stick out of the right wall of the covered way. They belong to the old market shell (`polWall`) and go away as soon as `V21.build.market` exists. **Look at this after the merge.**
4. Sounds: only `pop`, `tok`, `plip`, `rustle` are wired, and I could not listen to them. The long echo of steps, far gulls and giggles behind the doors are missing.
5. Not built: steam from a grille, breathing curtain, a real drip line at the lid's edge in rain, NPCs that visibly pose or stretch (they stand and look, or reach). Mocha does not hold an arm across himself (his figure is not mine).
6. With 60 up, the oldest piece makes room for a new one (the panel says so). The card says both "at most 60" and "never disappears"; that cannot both hold. **Owner's choice.**
7. The alley is 4.7 wide instead of 5: the market's back stands .3 further out, else its windows would have had no depth.
8. The theatre's text on weekdays, and the word "Impact" lettering, look different per phone because the font falls back.
9. The question "would a Seattle person name it from one picture" was not asked to anybody.

## For the merge and the others
- **`market`:** the market's peel box is cut at z -21.6 in my block B (it is computed from whatever size the place has then, so it also works with `V21.build.market`). If the hall ever gets a real opening to the alley, `GUM.shut` must know it.
- After the merge look at: the flower boxes (point 3), the arch beside the new sign corner, the threshold stones at x -53 against the new quay.
- `V21.at.alley`, `V21.at.boxoffice` (standing places), `V21.arrive.gumwall`, `GUM.near_(x,z)`, `GUM.open()`. My sign rows are full: one more text and it prints `SGN full`.
