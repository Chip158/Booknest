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

---
# Card year, FOURTH round (Dec 26, 00:15 to 01:15 UTC, key nye)
1. **The two dark beams in the sky: cause found and cured.** From 46 units on a big shape is drawn from a short, sorted list of its triangles (card look, "fine things far away"). The look-up of the sign ran three seconds after the start, from his street, 95 units away: `flPeelFind` read the SHORT list and wrote down places that mean other triangles in the full one. In the mesh of cell -3,-1 it had 178 entries, 4 of them right, and 366 triangles of the bars belonged to nobody (`_ok`, the claim list, the tree mask and `again` were all innocent). Now `flPeelFind` always gets the full list for as long as it looks (one wrapper in `2-midnight.js`, for ALL peels, so signs, posts and roofs looked up from far away are right too). Counted in the running game: 366 free before, 0 after (8 + 824 + 370 of the sign, all its own), folded in every later play.
2. The sign goes with its two masts now, and it goes also when only a mast stands before him (a mast alone was the pale stripe of glass over Mocha; the sign without masts left two posts that carry nothing). The one triangle per cell my counter still names lies in the pavement below the mast.
3. **Nobody before the two of them.** The crowd took its places when he came round the corner; then he walked on, or the cut put him at the rail, and the places stayed: two neighbours stood right before both of them at "one!". Now there is a room of the two (`duo`): nobody before, behind or between. While they wait whoever stands in it takes a few steps aside, on foot (`aside`); behind the cut and while the lens looks at the Needle everybody takes a new place at once, and Mocha really stands beside him (before, he was only drawn there for the minute and jumped back a step at second 7).
4. When the two are at the water together he waits there from 22:30 on, not only from 23:35 (`mt`).

---
# Card year, FIFTH round (Dec 26, key nye): the wait
New file `4-wait.js` (the quarter hour before midnight, the hour after it, the first of January). `NY.w` is its state, `NY.w.log` what happened at which second. Changed: `2-midnight.js`, `3-boats.js`, `1-fire.js` (one line).

**1. The wait (from the moment the two stand at the rail until the lens rises for the ten numbers).**
- 22 small things, one about every 35 to 55 s, drawn by lot, weighted by how much time is left: he practises his "one" (wrong, then "what comes after two", then right), "which one was your best one this year?" (two answers out of what the two really did: plane, snow person by name, lamp, gum wall, walks hand in hand, umbrella, mountains, the one with horns, moving in, pictures; the answer goes into the diary and into `S.yr.a`), a neighbour brings two red cups and both hold them and sip for about two minutes, one rocket goes up far too early ("NOT YET!" "sorry! it slipped"), a wish on a paper boat, somebody starts to hum (a small waltz of its own, all sway), one minute without a word and only the water in the picture, a child asks "is it now?" three times, he leans against his friend, and about two minutes before the end "i liked this year. you were in it".
- Pictures from the water: both faces, behind them Main Street, the market, the records, the whole WATERFRONT sign, or the bay. A new one every 35 to 60 s by a soft cut, inside each a slow drift. Rail, benches, the sign and its struts fold away whole; who walks along the rail is not drawn while he is between lens and them. A touch gives the ordinary lens back at once ("Keep this picture" for three seconds), after 8 s the pictures come back, at once when he asks something.
- Why it stood on one picture for ten minutes: the living postcard (`eyRest`) looks for its next picture while the old one stays; with 24 people at the rail every way round was refused, and nothing said "then begin again". Now after 75 s it begins again (everywhere, all year).
- Opened at 23:54 or 23:58: fewer things, always the right ones (the practice only when there is time to get it right, "i liked this year" always).
**2. He does not leave you alone at midnight.** First he always asks ("i know a good piece of rail. come with me?"), until 23:57:10; taken, the two are at the rail about a minute later. Whoever does not take the hand, or opens later than that, stays in his street, and Mocha with him: the wait goes on there (pictures from the road, lamp and cabin behind them), the ten numbers over the roofs, and nine seconds after zero the lens comes down to the two of them; the rest of the fire is over their heads, above the string of lights. Then both faces once, then "walk me home?". `NY.no` = he was asked and did not take the hand; `NY.stay()`, `NY.beside()` = his place beside you, chosen with the lamp's `rate()` so that both are seen; the lamp's own candidate (`__LMP.cand`) points to the same place in that quarter of an hour.
**3. After it:** the lens goes round to both faces under the fire, "was it now?" "that was it, love", one last sentence, "walk me home? or we stay until the candles are tired". Home = his wish of flow, with the hand. Nobody asks box questions, tells old stories or shows "zz" from 23:15 to 1:30; his eyes stay open.
**4. Jan 1:** Mocha's first words are about last night (with the answer about the best one), the first three neighbours say happy new year, the first line of the paper says New Year's Day.
**Two old faults found on the way:** (a) *no word of the passers-by was ever to be seen* (`IN.see('px')` is false, the bubble is hidden): cured, "one minute!" and "happy new year!!" of the crowd exist now. (b) **"Computed radius is NaN"**: a willow of the fireworks has 41 sparks in a tail and the list held 40; cured (`1-fire.js`).
**Cost of the pictures of the wait** (390x844, all passes): 118 to 161 draw calls and 130 to 212 thousand triangles with both faces, 34 to 68 calls toward the water, 69 in the ordinary lens at the rail; 81 programs, none of them new.
**Checked** (Dec 26, plays with the stepped clock, all with 0 errors): 23:40 to 0:08, 23:54 to 0:05, new game 23:50 to 0:08, 23:54 without ever taking the hand, 23:57:20; Jan 1 9:58, 10:01, 17:30. Pictures: `V/five/nye/best/`.
Save: `S.yr` has three more small fields: `a` (best one, 40 letters), `c` (its year), `h` (year in which he said good morning).

---
# Second look (Dec 26, 05:50 UTC): three small cures
Old files: `V/five/second/old/year-*.js`; the exact replacements: `V/five/second/fix1.py`, `fix2.py`.
1. `2-midnight.js` `keysA`: from ten to six the lens looked at the middle of the street. Whoever stood where the walk hand in hand ends (z about -2) had Mocha outside the picture. The lens now moves along with the two of them (not far to the south: there the wheel stands before it). Seen at z -1.8, -1, 1.5 and in two whole plays; for z 4.6 only the version before the limit was seen.
2. `2-midnight.js` `slow`: whoever strolled off in the middle of the wait stood alone until midnight, Mocha "waiting next to you" 27 steps away. After 20 s of standing still Mocha thinks again and comes (only `G.timer`, no act, no target).
3. `4-wait.js`: "you go on. i'm in the middle of something" was his answer when you strolled off during the wait. Three lines of his own now. Written, not seen in a picture.

---
# Card year, SIXTH round (Dec 26, key nye)
1. **The paper boat never lies over the wait for ever.** 20 s without a touch: "Mocha takes the other corner", he folds with you; 16 s without a wish: "Mocha writes one down. He won't say which." and both boats go out. Without him it closes with "It can wait. Paper is patient." The letter of Jan 1 closes after 40 s, the paper of the day after 45 s without a touch (20 s in the last hours of Dec 31, 24 s when Mocha stands there), the warm coal after 55 s ("it can wait. it stays warm.").
2. **The edge of the quay** (the lowest sixth of the pictures): snow with a soft uneven border, and fifteen paper bags with a light in them. Same mesh and same points as the boats: no draw, no program more, about 850 triangles. Whoever stands right at the rail has the bags further out, so none covers his shoes. Only the boats are uploaded every picture now (before: everything).
3. **Posts and masts:** before every picture of the wait the lens looks for lantern posts and masts and goes round a little until none stands in it (`off_`).
4. **He strolls off during the wait** (market, any street): after some ten seconds of standing still Mocha comes after him, says why, and asks once "shall we go back to the rail? or is it good here?" To the rail = hand in hand back; else the small things and the pictures with both faces come there too (`else_`, frame `a`, the side is looked for with the lamp's `rate`).
5. In the wait he no longer drifts away for some seconds, says no "bye!" when he sets out for the very piece of rail he stands at, does not walk round his friend to the other side, and posts no pictures. One reason why the pictures fell back to the ordinary lens for ten seconds (his old wish was over) is cured.
6. **Whoever stands still** where the living postcard finds no picture at all (beside the broken lamp: six minutes his back): the two of them are the picture, he turns to his friend and half to the lens, a new side every 26 s. All year, everywhere.
7. Jan 1: the words about the new year come at the first meeting within two and a half minutes (before: fifty seconds).
8. What he carries in his hand (his green book: a flat board beside his sheet) is not in the pictures of the wait and of the fire. The cups are.
9. On the two steps from his door to his bed he no longer says "home time. bye!", and he takes no selfie after his good night.


## Second look, sixth round (Dec 26, 10:45 UTC). Old files: V/six/second/old, replacements: V/six/second/fix1.py to fix8.py
- `3-boats.js`: the paper bags on the snow edge were closed orange boxes near the lens. They are open at the top now and one looks into the light (54 instead of 30 corners a bag, no draw more). Seen: V/six/second/best/paper-bags-before-after.jpg

---
# Card year, SEVENTH round (Dec 26, key days)
New files: `5-first.js` (the first of January), `6-days.js` (wishes that belong to one day). Exact replacements in the old ones: `V/seven/days/fix1.py` to `fix45.py`, the files before: `V/seven/days/before/year`.
1. **The first of January has a morning.** He is at his gate when the lens comes down, half asleep (his eyes not all the way open, a yawn), and says one hello, the one about the new year (before: by chance somewhere in town, two minutes alone, or two hellos). Beside him one of Gus' rockets stands in a small heap of snow. He pulls it out ("one of gus's rockets. it was in the snow, on its head. it wants to go home, i think. come with me?"), carries it in his free hand the whole way through the town ("careful. these are the first steps of the whole year"), lays it on Gus' crate at the rail, shows you the paper boats that came back in the night, asks you to read him the green letter, waves, and has a last sentence. One page in the diary. In the evening the lamp comes first, then the same. From half past seven Gus has it (he dries it and sends it up, as before).
   Nothing writes `G.act`: it is a wish of his, given to card flow (`NY.give('first')`). On this morning he sleeps until half past seven at the latest, goes on no journey (until eight in the evening) and Wendell's tea waits until he has said hello. Save: `S.yr.k` (the year in which the rocket came home). Cost: two small meshes (290 corners), one or two draws, only on Jan 1; no program.
2. **Too late for midnight** (opened between 0:02 and 0:43, not seen yet): first the lamp, then Mocha himself says it: "nobody went home. they said: not without you. come with me?", hand in hand to the rail, and there they count from ten, for the two of you. Before, a sign lay on both of them and on "Take his hand", they began to count in the middle of the walk, he went on to the Needle and you stood alone in the snow. The sign comes only when he has asked and you did not go. While they begin again he stays beside you, also in your street.
3. **"Go down to the water" is never offered to somebody whose Mocha sleeps.** After a good night the fire waits at the water for whoever walks there by himself. When he sleeps already as you come (0:45 to 5:00) they begin over the roofs without a sign.
4. **The wait:** the wide picture with WATERFRONT stands 15 to 24 s (was up to 88); a picture that has stood 36 s makes room even when the next small thing would keep it. Paper bags are paper bags (tall, a crease, the rim cut in points, brightest where the candle stands; 246 corners each, no draw); in the pictures from near by they are not there, at "one!" only two tips at the lower edge. South of the street (z 5 to 9) the posts with a life ring stood before both of them for minutes: not drawn in these pictures; the mast of the sign folds when he stands behind it. The first picture in his own street no longer catches Mocha on his last steps, right before the lens.
5. From his street the heart and the umbrella stand above the string of lights.
6. Rockets that flew while the phone was in his pocket are gone before "They waited for you".
7. Nobody says "nice day for a sit" at night, and somebody with horns does not call "hi hi!".
8. **January 2 to 7: one sentence of his own for each day** (`6-days.js`, `SAY`), once. On the sixth a second one under the big tree ("tomorrow this is only a place where a tree was. so i am learning it by heart").
9. **January 6 has its door:** "tamarack takes the train home tonight, in a few minutes. i want to wave until it is very small. come with me?" (four and a half to two and a half minutes before it leaves at 18:25), always round the house (never through the hall, there his hand let go at the door) to the head of the platform, some sentences while you wait, and he does not ask "what is next" before it is gone, then the train comes in behind the two (own lens on the platform; before, the engine drove between lens and friends), the old scene of the missed train plays by itself, and "he stays another year. he says it as if it was bad news". One line in the paper of the day. `YR.tonight` names the train until six minutes before.
10. **Waiting anywhere else than at the rail or in your street** (the market, the square): no side was ever good enough for a picture there (`way_`, 1.5 is now 2.7), so only the resting lens was left, and he said most of his sentences with his back to us. Now there are pictures from two or three sides, the lens goes back when he stands a step further away, bins and benches before their feet count against a side, and in the resting pictures he turns to the lens as well.
11. By day on Jan 1 the paper bags are gone (they lay there as brown boxes). The boats on the edge stay, they belong to the morning.
12. He was half a second too early at his gate: then card flow gave him another idea at once (a shift in the cafe) and the rocket stayed in the snow. The wish is given a second time when nobody has heard the other one yet, and the hello no longer silences itself.
13. In the pictures of the wait nobody is drawn who stands nearer to the lens than the two (somebody with a lantern hid Mocha for more than a minute). In the picture from behind the sign folds: half of its letters hung along the upper edge in the last minute.

---
# Card year, EIGHTH round (Dec 26, key shore)
- **New Year's Eve without Mocha** (eyes8): he had waited "next to you" behind the shut door of the arcade, not to be seen, and stayed there when the guy was put to the rail. `beside()` never takes a place inside a house or with a wall between the two; `toWater()` and the last fourteen seconds take him along when he waits for midnight, wherever he stands (not when he sleeps or has said good night). Played: before the shut arcade from 23:42, hand not taken: he comes to the door at 23:57, both at the rail at 23:59:57.
- `6-days.js`: one sentence a day from January 9 to 25.
- `4-wait.js`: on January 6 from three o'clock until the goat's train three passers say what tonight is, each once.
