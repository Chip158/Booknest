# Card year: New Year's Eve (section 13 B)
Files: `edits.py`, `0-sea.js` (stands before the water material), `1-fire.js`, `2-midnight.js`, `3-boats.js`. Pictures in `pics/`. Tools in `t/`: `suite.js` (many midnights in one page, time in my hand), `live.js` (real time, touches), `dates.js`.

**What he sees**
- **Fireworks** are new: eleven kinds (ball, double, chrysanthemum, ring, willow, palm, crackle, heart, umbrella, ghost, small), open fast, hang, sink, tails as lines, white-hot heart, glitter at the end, embers redden. A slow phone sees the same picture, fewer frames. 1 draw, 0 programs. July 4 and `fwForce` use the same.
- **In the water** they lie as long broken paths of glints in their colour (four lights in the sea shader, no draw).
- **On people, snow, streets** and at most 30 % on Mocha's sheet: `YR.c`.
- **The countdown.** Promenade: at -14 s the lens goes out over the water. One sees him, Mocha and the neighbours, paper boats before them, the market sign and the Needle behind, and the town goes dark with every number. At 3 the lens goes round over the heads, the first rocket climbs, zero. Anywhere else outdoors: up over the roofs, the dark runs down Main Street, at zero the light comes back from the water. In the plane: no lens of mine, the bursts stand before him and he flies through the tails. In a room: numbers without names, muffled booms, a button.
- **The show**, 95 s: opening, a quiet middle of gold rain with "Auld Lang Syne", finale, silence, then a ghost of light that waves ("is that. is that ME"). Then single ones until 00:20.
- **24 neighbours** come from 23:20 to where he stands (promenade or Needle) and leave a lane free.
- **He cannot miss it.** 23:56 one button "Go down to the water" when he is somewhere else (one tap, soft cut), again at 23:58:30 in a room. Whoever did not see zero (page away, room, scene of the lamp, opened at 00:05) gets "They waited for you." and the ten numbers once more, until 5 in the morning.
- **Paper boats** from 16:30: crate with paper at three places, two folds with the thumb, three words, candle, and the lens goes down to the water with his boat and Mocha's.
- **21:00** small fireworks, **Jan 1** wet boats, the letter with the mitten print, **19:30** Gus's eight rockets.
- Mocha: a wish of his own (`holCands`/`localChoose`, 93 %) to stand next to him; else the Needle as before.

**Old lines changed**: `PATCH.push(pxSea());const waterMat=` (one wrapper before it), the two midnight toasts in `holFrame`. Replaced: `fwFrame`, `fwLaunch`, `fwBurst`, `fwSpawn`, `FW.pts`, `ylNYE`. Wrapped: `WX.at` (it is clear before every fire), `say`, `musSync`, `arrive`, `localChoose`, `holCands`, `svUnion`, `KR.busy`, `f6Busy`, want of the peel `lens:wf`.
**Uses**: `YR` (sound), `__LMP.dim` (lamp), `__FAR` (air), `OTR.F`, `LKX.down` (look), `BDY.hey`: all but `YR` inside try.
**Save**: `S.yr={y,b,w,r}`, under 60 bytes, fix and svUnion.

**Numbers, joined game (my card with the working copies of lamp, air, sound)**: promenade over midnight 60 to 140 draws / 104 to 235k (limit 180/240), over the roofs 149 to 168 / 198 to 243k, from the Needle's foot the same. My own: +1 draw fireworks, +2 boats (Dec 31 16:30 to Jan 1), 0 else. Programs 81. At most 6,400 points (2.5 ms here, usually below 1); 55 % on the way down of `look`. Page +28 KB packed (70 KB raw, the plan said 25; the joined page stands at 2.77 of 2.80 MB). Boom -26 dB, bells -34, a door knock of the game -20.

**Run**: 0 errors, `FL.err` 0 on Dec 28 13:00, Dec 31 23:57 (old and new save), Jan 6, Jan 12, Oct 20, Apr 20, Jul 20 new, Jul 4 21:57, Jan 1 00:05 and 19:28. (Final files, with air, body, look, rooms, sound READY; Jan 1 19:28 one build earlier.) Eleven views on Dec 24 inside section 5, diary GONE 0. Over midnight in real time: Maple Row untouched, the button to the water, a new game, the page away from 23:49 to 00:05. With my own clock: promenade, Main Street, Needle, plane, room, talk, 21:00, 19:30, boats.

**For the joiner**
- Mocha: nothing writes `G.act`, `G.target`, `G.mode`. For midnight I shorten `G.timer` of what he is doing when you stand at the water, and at -14 s, behind the turning lens, I set his place near you if he is already on his way.
- Names at the top level: only `YRU`. Tests reach the rest by `YR.ny`, `YR.fw`.
- `YR.tonight` is wrapped for Dec 31 (the boats); on all other days it answers as card sound says.
- The far lights of card lamp show their streaks above the horizon when the lens is low on the promenade: `NOTE-for-lamp.md`.
- `__LMP.dim` must be there: without it nothing goes dark, the rest works.

**Left out**: umbrellas down (it is clear anyway), pools of light on the ground, a lens for the countdown in the plane; the snow person's name for the boat is guessed from `S.snw`/`S.snow`.

**Not proven**: any real phone, any ear. Two phones on one save, an old version opening the save. The plane flew by itself, no thumb. In real time on this slow machine the crowd and Mocha came late to the water; with my clock they were there. Bed: only the room was run.
