# RESULT, second round: card air, "he flies"

Pictures of this round: `pics2/`. New files: `p5-air.js` (wind, tips, shadow, leaves), `p6-line.js` (washing line, sailing boats). `garden-with-his-bed.txt` keeps the tulip bed for spring; it is out of the page.

## What is new
1. **Nothing stands between lens and plane.** The line from plane to lens is walked every picture against houses, trees, Needle, wheel, lighthouse, ferry and Otter Row; the lens comes in front of what it would meet. Sails near that line are hidden. Measured with rays in the real picture (see Tested).
2. **It feels like flying.** The wings lean first (38 degrees, .5 s), the way follows. Down is fast (18), up is slow (13). Leaning in drops it a little, coming out lifts it. The lens hangs on a soft rope (rises later, falls back when he runs) and the world leans 13 degrees with every turn. Never quite still air, more in rain and snow.
3. **What one sees of the speed:** lines of wind, a thread of mist from the wing tips in steep turns, white caps, a foam track and fans of water under him when he skims the bay, his own shadow on water and streets, leaves in October, petals in April (the town's own falling ones, called to where he flies). Two draws, no new program.
4. **The thumb.** No second dead zone, softer curve; the first finger steers wherever it lands (left or right hand), a second one looks round; the ring follows a thumb that wanders off, so turning back answers at once. Same flight at 12, 20, 30, 60 and 120 pictures a second.
5. **The way out** goes under the washing line of Otter Row (six socks, a striped bathing suit, a white sheet with two eyes: "that white one is my cousin"), over the ferry and round by the north, so that wheel, market and Needle come round the corner together. Before: five seconds of empty sea.
6. **What one can dare:** under the line, down Main Street between the roofs (floor 8.5, the houses hold him softly in the middle), once round the Needle, wheel or lighthouse. No score: Mocha is quiet, turns round and says thank you, and the diary remembers it.
7. **Low over the open bay** an orca and her child jump right across his way (first flights always, later every second; at night only their breath).
8. **Three landings:** home, the market steps, the lighthouse. Come slowly near on the water and it ties itself up; the tag is there again. Left behind it finds its own way home when nobody looks.
9. **Mocha:** two or three lines for fifteen places (another one each flight), leans the other way, lifts off the seat when it drops, one sleeve up in steep turns, own words at midnight.
10. **How he finds it:** once a day on at most three days, until he has flown, it comes over his head and rocks its wings, and Mocha has seen it too ("did you SEE that?"). The line on the Today card, Reed's letter and the opening were seen on the screen too. Mocha asks "come and see the yellow plane with me?".
11. **After the hand in hand walk** the tag is there at once (.3 s; was 3 to 4 s and sometimes never: he stood 5 units away and "Talk to Mocha" came first), and the lens turns to the plane by itself.
12. **Start picture** from under the wing: both faces. **End picture:** he, Mocha, the plane, the mountains.
13. **Otter Row:** two lanterns by the plane, all night; from far doors, corner posts, chimneys, piles, the lamps on their strings; one switch for the whole row at 62 units (before, seen from the middle of Maple Row, the western houses were missing). The knock answers at the door, not as a notice.
14. **Far rule:** a second brake for small things; the Fogwell is always whole (its brick could vanish for a moment and leave the windows); rides on wheel and Needle use it (wish of nye: 366/465k to 211/308k).
15. **The dock (note of flow):** the rail began exactly at the inner corner between the dock and its T, and whoever came round it hung there: 32 of 52 directions of the thumb. Now the T ends with its boards (x -101.5), the rail begins at -100.9 and a joint without a rail lies between: 0 of 44, and walked with real touches from the rod, from the chairs and back.
16. **At midnight** the countdown and "Happy New Year" stand below the Fly home button while he flies (they ran into each other; on a phone with a notch more so).
17. The four sailing boats were a box and a cone; now they are boats.

## Numbers
- Lens alone, winter: over the square 236 / 320k (dusk, Jan 5; over the 300k by the crowd, one draw of 32k), Main Street low 195 / 246k, market 203 / 278k, harbour 190 / 239k; April 171 / 203k, October 189 / 229k, lowest quality 196 / 256k. These lists were taken before the brake for small things (14) and the single switch of the row.
- Walking, snow (meas5): west 127/178 (was 97/114: the whole row shows from there now), east 112/189, corner 97/176, cafe 81/114, fog 94/106, gate 82/88, square 135/220, promenade 51/77, needle 50/85, alley 82/157, lookout 131/183. All inside.
- Programs 81 winter, 78 else: none new. Late pieces of this card: longest slice 35 ms at about tenfold load (first piece of the row), the new ones 2 to 3 ms.
- **Page: +9.7 KB packed (gzip, index and town, same neighbours) against my first wave, not 4.** The tulip bed went out (1 KB). More could go only with things one sees. The whole join at 20:59 packs to 2.806 million bytes (gzip), 5.6 KB over the 2.80 limit: together, not by this card alone.
- Save: `S.fly` got `s` (times it came over his head, at most 3) and `k` (day of the last time). With fix and union.

## Tested
- `t/sim.js` (the real step code, no browser): 600 ways home, all arrive, mean 27 s, longest 53 s; 60 minutes of wild thumb: no NaN, never nearer than 4 to a roof; take-off from all three landings with the ferry at nine places; the thumb at 60 pictures (push, let go, left right left, shaking); Main Street from five entries, four stay in the middle; landings.
- `t/block.js`: 1,500 moments of wild and sightseeing flight, rays from the lens to four points of the plane. Real hits: 2, both at the turret of Mocha's house, cured since (it is in the list and a wall now). The other hits were people (their mesh answers rays wrongly).
- Real touches: right thumb, left thumb, two fingers, second finger lifted, thumb that wanders out of the ring, pinch, tap on Mocha in the air (it used to end the flight; now he turns round: "hi. eyes on the sky please"), tag, Fly home, landing at the market steps and off again.
- Seen on the screen: Jan 5 dusk (film), Jan 12 night, Dec 28 midday, Dec 31 midnight from the plane (with the first-wave year card), Apr 20, Oct 20, Jul 20 new game, rain, snow, phone on its side, lowest quality, Ultra.
- Fly home at seven moments, two minutes wild stick, phone turned, teleport, day round, opening pass, three flights in a row: 0 errors.
- **Last builds.** g5 = the final files, joined with the second round of speed, rooms, body, lamp, corner and year: Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20, Jul 20 new game: each loaded, took off and flew, 0 errors; dup "done 1", tdz the same four lines; midnight from the plane with the new year card. g3 (the same but for one line of style and the neighbours): eleven views, Fly home at seven moments, two minutes wild, phone turned, day round, three flights in a row, the dock by touch, a short flight by day.
- Wild thumb against wheel, Needle, turret (their rings hold room for the wings): at the side he comes in by one picture of travel (.3 at 60 pictures, 1.2 at 10); over the top of the wheel the floats pass 2.5 above it. Nothing is touched.

## Old lines changed
As in the first wave, and one more: in the wall list of the walker `for(const [a,b,c,d,o] of PIERS)` skips a pier whose fifth number is 2 (edits.py, 2b). New wraps: `ctlDown`, `STICK.move`, `tap`, `seaFx` (all four only while he flies), `flPrompt`, `hhInv`. The four `sails` get new bodies. `LM.nr` no longer holds the row (`OTR.nr`, `OTR.rg`).

## For the joiner
- Use `__LMP.arrEnd(1)` before `__LMP.arr=3` in tests: else the opening stays half open (`lmpon`, `__FAR.on=1`) and every tag is invisible.
- `t/run.js DIR OUT date hour scenario.js` plays a scenario with stopped clock; the scenarios are `t/sc-*.js` (`sc-film.js` is the film, `sc-t.js` the short round for every date).
- `OTR.F.m` = where the plane lies, `OTR.F.MO` = the three landings, `OTR.F.over()` = over his head.

## Still wrong
- Over the square at dusk the view is a little over 300k until the brake closes.
- One flight home in a few hundred takes one round more (53 s).
- While the lens turns to the plane after the hand walk, a pile can pass before the two for a moment.
- The orca's splash is made for being seen from a pier: right under the plane its foam has straight cuts at the water line for a third of a second.
- The bubble covers a part of the view above Mocha; on a narrow phone he says a lot in the first twenty seconds.
- Main Street from too far south (z over 5): the houses lift him over the roofs instead of leading him in.

## Not proven
- Never on a phone: speed, heat, the feel of the thumb. The thumb is judged from numbers at 60 pictures a second and from films with a stopped clock.
- Sound never heard: the engine from the ground (new: soft, only within 80 units), the splash, the whoosh under the line.
- The rays, the long film and the pictures of April, October, July, night, Ultra and lowest quality are from builds of the last two hours, not from the very last one; what ran on the last ones stands under Tested.
- The gardens of the airmail (first wave) were not run again.
- Not joined yet with the second round of look, hands, sound, winter and flow (not READY at 20:59).
- `lm-otter` in cells: not done, not needed (it is not drawn beyond 62 units).

# Third round (key eve)
- No umbrella in the open plane: he pulls up his hood (`youUmb` answers nothing while he flies).
- Mocha leaves 13 s between two sentences in the first 28 s in the air (was 8), later 9.
- Start picture: the lens stands .06 further round, no strut across his face.
- Main Street from the bay: whoever comes down beside the street (up to 16 to the side) is taken into it, past the wheel. `V/three/eve/airt/sim.js`: from z 6 lowest 9.0 (was 13.4), 2.6 off the middle (was 24); 600 ways home and 60 minutes wild as before.
- Open: two orange pools of light on the snow by the station platform show without their lamps from high up (133, 4 and 133, -4).

# Fourth round (Dec 26): at the start of the flight the lens climbs over the wing halfway round; the two lines for the very first flight are said once only.

---
# Fifth round (Dec 26, key town)
`far.js`: the joined piece of Mocha's and Wendell's house counts as a house (138, in the opening 154) and not as a small thing (75): the yellow house was missing in the first 2.9 s of every start.
