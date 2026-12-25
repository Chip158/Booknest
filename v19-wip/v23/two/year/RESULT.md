# Card year, second round (New Year's Eve)
Files as before: `edits.py`, `0-sea.js`, `1-fire.js`, `2-midnight.js`, `3-boats.js`; tests in `t/` (new: `openat.js` = page opened N seconds from midnight, `look.js` = free lens, more cases in `suite.js`).

**The minute is new on the promenade. One single take:**
- 23:59:46 the lens rises over the heads and swings past the lit market. **10** the Needle goes dark. **9 to 3** we hang over the water and look up Main Street behind the two of them, all of it lit, and with every number the dark comes one block nearer. The lens comes down with it. **2** the letters over the street, **1** the lamps at the rail. Mocha says "one!" with his face to us, lit by nothing but candles.
- **Zero** the first gold chrysanthemum opens over the street, the lens flies back and up, and the light runs up Main Street under it. The boom of the first one comes at once. At second 5 the lens goes round past the big wheel and stands behind them; the rest of the show is over the bay.
- From everywhere else: straight up over his roof, then over Main Street: the dark runs away from him down to the water, and the light comes back from there.
- The lens stays with the fire until the ghost has waved (97 s). A tap or a push gives him the street at once.

**Repaired**
- **Mocha could be away on a night train on Dec 31.** Found in a test. No trip may touch Dec 31 16:00 to Jan 1 1:30, and one that would comes home before (two functions of the old game).
- No signs over Mocha's or his head from -62 s to +100 s ("zz", stars).
- The sky and the snow get darker with every number; signs, hearth windows and shop lamps too.
- Tails of the fireworks are lines, no rows of dots.
- Everything open closes at -14 s: talk, map, diary, messages, shop, pictures, gum, rod, face of a snow person, half folded boat. A thumb on the stick lets go. Hand in hand ends.
- "Go down to the water": who stands beside him (Mocha) comes along.
- He counts as "has seen it" only when he saw four numbers and the zero. Page opened in the last 15 s: no half countdown over the opening picture, they wait for him and begin again at ten; if the people are still being built, up to 27 s longer.
- Rides: the far rule of card air is on during these minutes (wheel 420 -> 240 draws).
- Names under the numbers have a dark halo.
- Louder, still soft: measured on the meters for a phone speaker (loudest .1 s): page turn -41, bursts -35, the first -33 (computed), crackle -49 (was -58), cheer -44 (was -49), bells -45, horns -45. 0 clicks.
- He stands at the rail but behind a tree or before the arcade (the two outer paper tables, the piers): 18 s before midnight one soft cut puts him, Mocha and the crowd in the free middle.

**Old lines changed** (`edits.py`): as in the first round, plus two in the old trips: a line `function wtrNY` before `wtrTripClash`, one condition in it, one in `wtrTripFit`.
**For others:** `__LMP.dim(f,o)` with `o.po`, `o.line` (see `lamp/DIM.md`). The lens is `__LMP.look(...,'yr')` (priority 12). `NY.quit()` closes everything that lies open. `NY.calls()` = my sign is up.

**Numbers, joined game, stepped clock**: promenade over midnight 47 to 182 draws, 63 to 219k triangles in the pictures I took (limit 180/240); over the roofs 131 to 220 draws while the lens rises over his roof, 130 to 180 from number 10 on, at most 213k. Wheel 200 to 257 / 234 to 277k (was 422/439k). Programs 81 to 82, mine 0. Fullest picture below 9,000 points. Page: both cards together +3.5 KB packed over the first wave.

**Seen by the stepped clock:** promenade middle, both outer tables, his street, Main Street, his door, on the ice, foot of the Needle, wheel, plane, with the map open, with the diary open, page opened 12 s before midnight (no half countdown, sign pressed, 24 people, the whole minute), 5 s after it (sign pressed) and at 00:30 (sign not pressed: they begin again over the roofs), 21:00, boats, Jan 1 morning letter, 19:30 rockets.
**Seen in real time with real touches:** opened 23:53, sign pressed, whole minute and show on the promenade; whole minute and show from his door without a touch; in his cabin: the room gets darker with the numbers, "Look outside" pressed at 6 s, the rockets over the bay, then they begin again (I stopped there).

**Final files:** five starts of BRIEF2 (Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20, Jul 20 new game) joined with speed, rooms, body of the second round: 0 errors, 78 to 82 programs, `dup.js` done 1, `tdz.js` the same four lines. After that one condition changed (the letters over the street are gone during the breath, so "1, Mocha" stands before stars); the minute and an evening of the lamp were run again with it, corner READY too: 0 errors. Battery saver: the minute looked at once, all of it is there.

**Not proven**
- In bed and in Mocha's house: the same path as his cabin, not seen. He gets up when he presses the sign (written after the run in which he sat down on the promenade).
- In the middle of fishing, of a snow person's face, of the gum wall: closing is written, not seen. A ride to the top of the Needle ended before midnight in my run.
- Page opened at 00:04, phone asleep over midnight: only the code (the first wave saw the sleeping page).
- On a page that is only a minute old two dark wires of the WATERFRONT sign stayed in the sky of the show (once, stepped clock, the town was still being built behind it).
- An overnight trip on Dec 31: the rule is written and starts without errors, the train home was not watched.
- No phone, no ear. The song and the voices are not on my meters.
- One console error "Computed radius is NaN" once, in a long run with five midnights in one page after skating; never again in six later runs with a detector on.

---
# Card year, THIRD round (Dec 25): repairs only
1. **The minute is free of furniture.** Rail, benches and paper tables before the two of them are folded away as whole things from -11.3 s to +6.7 s, while the lens looks elsewhere (`NY.PL`, own peels; benches and rail of card body are asked to fold too). The soft see-through hole of the walking lens is off in the scene.
2. **The bare back of the market sign is gone** from the picture (folded away for these seconds, and the lens stands a little south of the street).
3. The two stand side by side with free faces, Mocha looks into the lens on the last numbers (drawing only). Everybody is brought to the free middle (-57.2, 1.5) at -18 s.
4. Whoever stands at the Needle is called to the water too. When he is at home Mocha waits by the water and not at the Needle: from his street one sees a small white ghost at the end of Main Street, and his words come from there.
5. The WATERFRONT sign is looked up as a whole when the town stands and takes back what another lens had claimed (the beam and the scraps in the sky over the bay). I could not make the fault appear myself.
