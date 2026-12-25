# Card look: white trees now, green ones in March

`edits.py` reads `veg frost light late winter grass shore fine down .js` and `lawn.png` beside it. `DOWN.md`. Tools `lab/`, pictures `pic/`.

## Done
1. **Hoar frost on the twigs.** Twigs grow out of the boughs of `pxMapleG`, shoots out of those, needles on top, blue inside, white at the tips. Five shapes on the chip for 155 trees, ready before the far landmarks. How much is drawn = frost x nearness. Full in snow, fog and cold hours, .85 on a mild afternoon, .7 on wet streets, a third in rain. Far trees keep forty white twigs in the snow batch (no draw).
2. **Lights in the fourteen street trees**, Nov 15 to end of February, one draw, follow the wave, the power cut and `wdPk`; frost and snow round them turn gold.
3. **He touches a tree and the frost falls** (old touch, new effect), grows back in a few minutes. Tips glitter now and then.
4. **Drifts** along his fence, Mocha's garden, tree feet. A clump slides off a fir when he or Mocha brushes past.
5. **Winter stalks** (decision 7): a quarter, half as high, only beside things that stand and at the shore, none near the lens after dark, pale.
6. **Lawn map** is a picture in the page (7 KB), council lots are cut out while the game runs.
7. **Three rings, three meshes**, asleep without lawn. Winter stalks at most 4k triangles. Flowers a third smaller at his feet.
8. **October and November as he knows them** plus the fourteen trees with leaves. `?fall=1` shows the new October.
9. **Way down** (`DOWN.md`): air, year and body already hang in it.
10. **Lake shore**: stones with snow caps, reeds, lilies in summer.
11. **Fine things far away** (`fine.js`, not in the plan): beyond 46 units triangles smaller than a point on the screen are not sent. Otter Row seen from his cabin has 50,000 triangles, half of them invisible. This brings Maple Row under its triangle limit and helps flight and opening.
12. Main Street walked by touch both ways: the view turned at most .01.

## Numbers
Draws / thousand triangles, all cards joined (`dir/meas5.js`):

| | west | east | corner | gate | square | lookout | programs |
|---|---|---|---|---|---|---|---|
| snow Dec 22 | 143/259 | 118/221 | 96/163 | 88/97 | **144/229** | 160/166 | 81 |
| Dec 24 19:30, full crowd | 153/**298** | 126/**267** | 100/173 | 88/102 | 149/231 | 166/176 | 81 |
| spring | 127/262 | 109/228 | 98/216 | 76/149 | 135/222 | 146/150 | 78 |
| summer | 117/147 | 99/140 | 91/206 | 72/149 | 143/262 | 144/152 | 78 |
| rain Nov (earlier build) | 127/222 | 120/200 | 92/153 | 78/80 | 129/190 | 147/144 | 77 |

- **Maple Row** (62, 61.5): 216/277. Without my card 204/308 to 316, over before me. My things cost 9k there, the fine list gives back about 45k. Triangles inside the limit, **draws not (195)**.
- With and without my card, Jan 6: +6 to +18 draws, +9k to +21k.
- Shapes 800 to 906 after eleven views. Points of light and pools: none added.
- Work at the start (busy machine): frost 86 ms and near needles in slices of 3; lawn map, sun picture, tree lights and fine lists only after everything stands. `D/start.js` in pairs at load 12: everything built +3 to +5 s after the first picture (about a third of that on a quiet machine); first picture 17.7 to 35.8 s without me, 23.2 to 26.5 with me, so **not decided: measure it quietly**. Page +66 KB (29 were the start files, 9 the lawn map), +32 KB zipped. No save field.
- Ten dates (new game, save14, B12) twice, the second time with the finished air, rooms and sound: `FL.err` 0, 0 errors, diary GONE 0. Lost graphics, saver, High, start in the cabin: fine.

## Old lines changed
`SEASON_KEY` (adds `LKFALL`, `LKOLD`), fir loop, `ST.maple`, `ST.crownG` skirt, shrub lines, `pxMaple`, `TB.build(VEG)`, willow in `V21.build.park`, `receiveShadow` in Batcher.build, sway and wind lines of the leaf material (they read the place in the town now), `LM.later('eyepath'`, a cloud line of `pxSkyFS`.

## For the joiner
- Frost meshes are called `frost`, **not** `lk...`: card hands folds away `lk*` by cutting the shape, and these shapes belong to many trees. They hide when `t.flPl.on`.
- Body pushes `()=>{BDY.eco=1}` into `LKX.down`: make it `v=>{BDY.eco=v}` with `at=5`, else it never comes back.
- `fine.js` swaps `mesh.geometry` of still meshes beyond 46 units. Who edits an index far away calls `LKX.fine.off()` first.

## Still wrong, not proven
- Christmas Eve crowd: Main Street 298k (295) and 267k (240). The frost steps back to a third there by itself; the rest is people.
- Wind, glitter and the clump off a fir: only code and stills, no film.
- Not seen: frost in fog, lilies close by, the flight over the frost, landscape, Ultra.
- No real phone. The frost is thin white lines: soft with edge smoothing (phone; most of my pictures), a little jagged without.
- Away from lamps at night a tree without lights still looks dark and thorny.
- Hill and slope have no grass.
