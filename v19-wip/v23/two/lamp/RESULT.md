# Card lamp, second round
Files as before (`edits.py`, `fog.js/html`, `field.js`, `lamp.js`, `open.js`, `rest.js`, `first.js`, `DIM.md`), tests in `t/` (new: `eve.js` one evening, `rt/` real time with real touches).

**New in this round**
1. **Every lighting ends in one picture of the two of them.** After the water: a soft cut, the burning lamp, he and Mocha side by side under it, the lit street behind. Mocha speaks in that picture. After 2.6 s the lens glides into the hand of the player and both stay in the picture. A push of the stick ends it at once, a tap too. (`__LMP.HM`, class `lmphm`)
2. **Mocha is white beside the glass.** A little light of his own while the match and the lamp burn, given back after every picture.
3. **No umbrella during the match**; afterwards both stand under his.
4. **Nobody walks through.** Neighbours and passers-by between the lens and the two of them are not drawn during the scene and for 25 s after it (6 s once he walks).
5. **Short on day ten.** 8.6 s and the last picture (was 10.6 s without one), with a soft cut to the water, so the light over there is seen every evening. The long flight only on evenings 1, 2, 3, 7, 14, 21, 30.
6. **The lit letters over the shops** (WATERFRONT, PUBLIC MARKET) go dark and come back where the front of the light is, not all at once. Windows with a hearth and the lamp a closed shop leaves on go dark too.
7. **Warmer light on the snow in his street** (six more spots in the painted light, no draw).
8. **Fog:** the lights over the water are three times as bright as before in fog.
9. First picture of the opening: I tried to start the far rule at .84, but it took the clock tower away for a second. Taken out again; card `speed` keeps the rule open during the opening.
10. Dec 31: no lamp button while the sign of card `year` is up and in the last 46 s.
11. Tags are hidden only within 10 units of the dark lamp (was 16), and not at all during `pause`.
12. **New game: the card "What should we paint on your mailbox?" lay over the lamp and over Mocha's first words, 8 s after the first picture.** Tests never saw it (it hides from `navigator.webdriver`); a real phone always would. It waits now: until the lamp burns or the first walk is over and he is back at his door, or four minutes. (`first.js`, wrap of `fsMay`)
13. A dark afternoon of rain is an evening only 20 minutes before sunset (was 48): the first lamp of a new game was offered in daylight.
14. Mocha waits a step to the side of the lamp, so he is not hidden behind the player's head when the opening is over.

**Tests, joined game (cards year and lamp final; speed and look of the second round, the others as they stood at 20:36 UTC):** Dec 28 18:00, Dec 31 23:58 (whole midnight), Jan 6 12:00 rain, Apr 20 17:30, Jul 20 14:00 new game, B12 save Dec 28 18:30: 0 console errors, `FL.err` 0, `__LMP.err` empty, 78 to 81 programs. `dup.js`: done 1. `tdz.js`: the same four lines.
**First picture of the opening:** 193 to 284 draws, 213 to 322k triangles, the sun's own picture counted; the lens alone (stepped, Dec 28 18:36 and Jan 6 noon) 199/269 and 188/264.

**Looked at:** evening 1 in rain (long way), 4 in clear weather, 5 in fog, 5 on its side (844 x 390), a new game in rain by real touch from the fogged window to the last picture (evening 1), a new game by day up to "Take his hand", with two neighbours put before their faces on purpose (drawn without the new rule, not drawn with it).

**Still wrong / not proven**
- The walk hand in hand, the gum wall, the book before Krampus and the three boxes of the first ten minutes were NOT replayed in this round: in my real time run the tap on "Take his hand" fell beside the moving tag on this slow machine (about one picture a second).
- Battery saver and a power cut in the opening: not looked at.
- In rain, away from the lamp's light, his sheet is lavender rather than white (as everywhere in the game at night).
- `rest.js` still has its waiting room for cards. Card `flow` does that now; it can go when flow is READY (900 letters).
- The name offered on the mailbox card is a real first name from the old file, not from my card; the lead knows about it.
- No phone, no Safari, no ear.
