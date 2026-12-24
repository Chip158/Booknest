# RESULT job gum: Bubblegum Alley

Files: `index.html` (md5 in `w/final.md5`), `BA-gum.png` (12 pictures, before above, after below: snow 13:00 arch and close-up, fall east, spring west, dusk 17:00 box office, rain 20:00 from the promenade), `src/` (my sources: `mka.sh` builds, `inj.py` puts them into base2), `PROGRESS.md`.
**No line outside my two blocks was changed** (checked by comparing with base2), so the merge is only the two blocks.

"Before" in the sheet is the stand-in of base2 (dots on a wall), not the gum wall of the live game.

## First day test: the real walking camera
Grey boxes, real stick, 390 x 844: not tight. Covered way (4 wide): camera 8.8 behind him, under the ceiling. Alley (now 4.7 wide, see below): 10.3 behind, under the lid. Against a wall the view turns along the alley by itself. He walks past Mocha standing in the covered way without getting stuck (Mocha was held still for that; two moving at once not tried). So the arch stayed 3.4 wide, `inside` has nothing to change.
Two things came out of it: the arch sign covered him while the camera was still outside, now arch, sign and the wall over them step aside (`gumarch`); and the market "steps aside" when he has his back to it and took my wall along, now the gum stays.

## What is there
- **The gum** is a height field: about 22 000 pieces are pressed onto and into each other, then lit once. That gives thickness, dents, thumb prints, folds, small shadows. Patches lean to one colour (people chew from the same pack), so it does not read as confetti. On top, real 3D: an uneven wall surface, lumps, strings, drips, thick rolls on sills, pipe, door and arch. Words, hearts, Mocha in white gum.
- Arch, covered way, box office on the axis, theatre with a two-faced marquee (text by weekday), stage door lamp, bridge, ducts, five barred windows, staff door, pink bin, gum machine, 14 poster places (two designs change weekly), postcard wall, court with van, cat, net, "GUM this way", Hollis' shed and patch, bench and lamp on the old lot.
- Light: 8 pools, 10 halos (allowed 8 / 10). Running light on the marquee after dusk, a moth at the lamp that is never off, drips.
- People: two to four breaks a day are spent here, a queue at 19:33, Ambrose at the tickets, out at 21:30, Sol at the postcard Mon and Thu. Mocha: two new things to do, and he stops at his portrait. Only entries in the plan lists; nothing writes G.act, G.target, G.mode.
- **Stick some gum**: 8 colours, blob, heart, star, string, two letters. Hold = flatter, with a thumb print; wobble and a snapping string when the finger leaves. Undo, "Find mine" with its age, three a day free, then 1 coin (asks). A neighbour's heart or a small white one from Mocha appears beside some of yours after days. `S.you.gum` (at most 60, 1.6 KB) and `S.you.gumd`, with a fix function and a merge for two devices.

## Numbers
| | Asked | Is |
|---|---|---|
| Shader programs | none new | 83 = same as base2 |
| Sign sheet, halos, pools | 192 rows, 10, 8 | all used up exactly |
| View east inside the alley (x -40.5) | 190 draws / 250 k | 82 / 163 k |
| Same view at the very mouth (x -47.5) | 190 / 250 k | **196 / 280 k** (base2: 194 / 272 k) |
| Draws of my own | 10 | about 8 (gum 3, yours 1, cobbles 2, postcard 1, moth 1) |
| **Triangles** | 30 k | **not met**: gum 22 k plus about 45 k in the town's shared batches |
| **New code** | 60 KB | **not met: about 104 KB** |
| **Painting the gum** | 250 ms | **not met here**: 0.45 to 1.6 s in all, in 4 ms slices after the start; the machine was very busy (load 7 to 10), so this is an upper bound. Until then plain brown |
| Start time | +50 ms | **cannot be told**: +83 ms in one run, -109 ms in the next, noise is larger than the difference. Before I moved the gum shapes after the start it was +244 |

Other views, winter 13:00, draws/k triangles, base2 -> mine: main west 117/157 -> 121/191, main east 131/195 -> 134/206, **market corner 98/215 -> 103/274**, cafe 127/281 -> 126/306, fog street 114/150 -> 118/197, promenade 58/113 -> 55/138, alley 82/181 -> 87/234. The increase comes from sharing batches with the neighbours: a cell is drawn whole.

## Checks
CHECKLINE
60 pieces in two saves: all 60 there; nonsense in the field is cleaned, no error. Trees: 285, none moved. In the two month-old saves the diary gets shorter (160 to about 150) and short lists like `toTell`, `wants`, `recent` change by one: **base2 does the same**, I do not touch them.
The twelve pictures were taken just before the last change, which touched only the gum panel.

## Still wrong or not done, honestly
1. Triangles and code size are over the budget (above). First to cut: shed and patch 5.5 k, court 5.3 k, theatre 8.9 k.
2. Nothing was seen on a real phone. The close-up is a little soft there (192 points a unit); one 2048 x 1024 picture, about 11 MB with its smaller copies.
3. Flower boxes stick out of the right wall of the covered way. They belong to the old market shell (`polWall`) and go away as soon as `V21.build.market` exists. **Look at this after the merge.**
4. Sounds: only `pop`, `tok`, `plip`, `rustle` are wired, and I could not listen to them. The long echo of steps, far gulls and giggles behind the doors are missing.
5. Not built: steam from a grille, breathing curtain, a real drip line at the lid's edge in rain, NPCs that visibly pose or stretch (they stand and look, or reach). Mocha does not hold an arm across himself (his figure is not mine).
6. With 60 up, the oldest piece makes room for a new one (the panel says so). The card says both "at most 60" and "never disappears"; that cannot both hold. **Owner's choice.**
7. The alley is 4.7 wide instead of 5: the market's back stands .3 further out, else its windows would have had no depth.
8. The theatre's text on weekdays, and the word "Impact" lettering, look different per phone because the font falls back.
9. The question "would a Seattle person name it from one picture" was not asked to anybody.

## For the others
`V21.at.alley`, `V21.at.boxoffice` (standing places), `V21.arrive.gumwall`, `GUM.near_(x,z)`, `GUM.open()`. My sign rows are full: one more text and it prints `SGN full`.
