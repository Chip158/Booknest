# LAST3: critique (what I found, what I changed, what stays)

Verdict: a strong job. Town Hall is worth the photo, the cemetery is kind, the square finally has its lanterns. It had two shapes nobody ever saw, one name that was hidden from most of the square, and three views too heavy. All fixed in place (`src/a.js`, `src/b.js`; the old-line edits in `build.py` are unchanged).

## Found and fixed
1. **TOWN HALL hidden by lanterns.** By a sight-line count over 2 610 walking cameras a lantern stood on the name in 65 %. The wire straight across the front is gone, the east wire hangs tighter: 19 %, mostly from cameras outside the south wire; no single lantern more than 3.4 %. The others hang closer together.
2. **The clock had no frame.** Its ring was built inside out and never drawn. It is there now, in brass. Jot's nest had the same fault.
3. **The captain's crow did not exist** (`MKA` is not visible from this block, the check failed silently). It sits on the obelisk now.
4. **The cemetery maple looked like straw umbrellas.** Now the streets job's leafy crown, see the addendum.
5. **Triangles.** From inside the square the far north and the troll's end of town were drawn behind the shops. A `V21.hide` box leaves them out: 83 to 105 still things. Checked by comparing pictures from 490 cameras at 844x390 in winter, fall and spring: at most 6 of 329 000 pixels differ. One look-up costs 5 to 11 ms the first time in the square, 1 to 3 ms after. Moving things and player-built places are never hidden.
6. **Power cut:** lanterns and windows went dark, but the names, door light, globes and gate lamps stayed on. They have their own light slot (`square:door`) and go out and come back. The cemetery lanterns stay lit on purpose (the game treats them as candles).
7. **Every lantern has its own soft halo** in its colour, growing with its wire (before: four halos for all).
8. **Epitaphs.** "finally on time" and "I. M. LATE: sorry, traffic" were the same cheap joke about death; Big Ed's was a joke about being caught; the Knitter's "them" pointed at nothing. Now: Old Mr. Pindle "wound the clock every morning", Postie Fern "every letter got there", Big Ed, Salmon "swam all the way home", The Knitter "the mittens are still warm". The other eleven stay; all are kind, and no real people.
9. **Reading a stone:** names were shouted in capitals, the bench said "SIT DOWN.: we have time", and quick readers got the previous stone's text. All repaired.
10. **The bench stone says SIT DOWN, so you can sit** (one seat more, 86). It moved 1.45 to the side, because a lamp post stood in front of its words.
11. **Balcony over your head:** from a steep camera it covered you on the porch. It fades then, and only then.
12. **The spot of the removed street lamp** had no light on the ground: one pool added under the gate.
13. **Calm motion:** the flag hangs still.

## Triangles (thousand, 13:00, lowest of three)
| view | winter: builder > now | fall: builder > now |
|---|---|---|
| square from the south | 327 > **283** (270 to 283 in four runs) | 307 > **270** (265 to 280) |
| square from the west | 181 > 181 | 344 > **291** (286 to 302 while it was being tuned) |
| square from the north | 217 > 217 | 188 > 188 |
| square from the east | 202 > 202 | 172 > 172 |
| budget row `square` (before.html > now) | 372 > **290** | 198 > **190** |

South and west swing by about 15 k with the people who happen to walk there.

**What is left belongs to others.** Ours in the whole square: Town Hall 7.7 k + square 4.6 k = 12.3 k. South view, winter: market, gum wall and theatre cells 49 k (market 16.7, gum wall 17.1, theatre 8.7, the rest phones, thrift shop and others); people 9 to 35 k; shop goods on the south side 9 k (nursery 6.1); awnings 7.9 k; Wendell 7.5 k; street lamps 5.8 k; holiday strings 420 bulbs = 10.5 k (the bulb shape is ours, 25 triangles). Fall: the October dressing adds up to 26 k (15.7 + 10.6) in the two cells of the square.

## Tested, and fine
- **Oct 24 ring** (19:12), **Saturday market** (Oct 17), **Art Walk** (Nov 5, 18:00), **winter market** (Dec 22), **council night**: one look each from three cameras, no errors, nothing of ours in their way.
- **Dusk**, light lowered in 25 steps with real frames: the wires light one after another from lux .47 to .30, the first before the street lamps (.40). Lamps spread from the square outward.
- **Power cut**: dark within 3 s, all 28 lamps, lanterns and windows back afterwards.
- **Lamp index**: 28 lamps, 28 halos, 28 pools, each halo on its own lamp.
- **Petitions**: a petition can be filed; shops built on lots L7 and L8 (the nearest to the square) stand and are not hidden; a thing Mocha made, put on the square, draws.
- **Landscape 844x390**, **reduced motion**: fine.
- **Bulbs, street names, house number 13**: Main Street, café, Fog Street, Mocha's gate, market, day and night: no black corners, bulbs read as bulbs. I tried a 15-triangle bulb and took it back: it looked like a paper diamond from close by.
- **Entering Town Hall:** Mocha 10 of 10. The player, by tapping, 8 of 8 from free ground; two more starts of mine were inside the bench and the cart, one of those stayed stuck there. Direct calls 12 of 12. The builder's one failure: I could reproduce the same result by asking for a room while a fade is already running. That call is ignored, and the fade that was running takes you in a second later. Likely cause, not proven for that run. Not a fault a player can meet.
- **Epitaph button** 148 x 48 px, message 13.5 px, on 390x844 and 844x390; it covers only the foot of the stone.

## Left as it is
- `civicB`, `cemeteryB`, `plazaB`: the builder table in `buildPlace` still names all three, and `civicB` is wrapped once more. They stay.
- **For the owner of the dressing (`terrace:bakery`):** the snack cart (-38.1, 34.3) and the crate (-37, 31) stand right before Town Hall's door. They hide it in every photo and leave only a way round. About (-37, 38.5) would do.
- For the kit: everything with light slot `'night'` ignores the power cut, in the whole town.
- Town Hall's side windows are flat behind their frames.
- Letters on the stones can be read from about 5 units; further off only the button's message helps.

## Addendum: merged with town3 (streets3)
- **Maple:** `V21.st.cloudG` is gone in town3 and would have broken the late builder outside winter. The maple now uses `crownG` + `crownC`, 1.55 times as wide and 1.35 times as high as a street tree, on its own thick boughs: fresh green in spring (it stands among the pink ones), green in summer, orange in fall, bare in winter. Without `crownG` it simply stays bare; tested on `before.html`, no error.
- **Other jobs' functions:** I compared every name LAST3 uses with town3. Only `cloudG` was gone.
- **Pigeons:** round grey birds with a green neck (the quay's bird, 225 triangles each) instead of seven bricks. The small bird that visits a bench uses the same shape. Same mesh, no extra draw, no new program.
- **Flag:** its back was a second mesh that did not wave with the front. One mesh now.
- **Tested in the merged town** (0 conflicts): Oct 20, Apr 20, Jul 20, Dec 22 at 13:00, plus 1, 9, 15, 21: errs [], `LM.err` 0, `V21R.err` 0. The console holds only the known `SGN full` notes of `streets` and browser speed hints. Saves: nothing owned lost; tour clean; programs 81 in winter, 76 to 77 else. Square south 287 k winter / 273 k fall, west 185 / 286 k. The hide box checked again in October and July: at most 6 pixels differ.
- Final pictures are from the merged town, plus `final-proof-maple.png` (fall, winter, spring, summer) and `final-proof-pigeon.png`. Script: `tests/critic/four2.js`.
