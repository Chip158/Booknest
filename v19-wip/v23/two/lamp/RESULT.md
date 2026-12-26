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

---
# Card lamp, THIRD round (Dec 25, 21:20 to 23:40 UTC): repairs only
1. **Mocha is white at night, everywhere, from one place** (`white.js`, new; the shade of his sheet in `edits.py`). After dark the colour of the light round him turns into brightness; the last colour step of the picture (`post.gkG`: Main Street and the water yellow, his own street blue) is reckoned out, so he is the same ghost at every place. By day nothing changes. In rooms only the colour, hardly any lift. The old extra light at the lamp (`sheet()`) is gone. In fog one no longer sees the fence through him (.16 -> .04).
2. **The match has a new picture:** the post stands between the two and covers nobody, both faces free (`A`, lens 7.5 instead of 5.9 away). From evening eight on he no longer stands inside the mailbox, and the lens goes straight up instead of along the wall of the cabin.
3. **The first picture after the opening:** lamp left, he in the middle, Mocha right (`WAY.lamp`, his place at the lamp).
4. **`turn_`**: while the lamp waits (and on the seven evenings) the lens goes slowly round him until lamp and Mocha's face are both free, when no thumb is on the glass. The button stands only when the lamp is in the picture, or after three still seconds right beside it.
5. **Nobody walks through the ritual any more:** passers-by are one drawing, `visible=false` did nothing. They are taken out with `puSink` in `b41Frame` (with their dogs), during it and for 25 s after it.
6. **The first three evenings he comes and gets him** (`fetch_`, acts `lmpf`, `lmpw`): lamp dark, he is somewhere else, 22 s later Mocha wants to come to him, says "found you", holds out his hand: "there is a lamp in front of your cabin. it is ours. i can't reach it. come with me?". And the Today paper has it as first line.
7. **The fogged window:** his wipes are a mask of their own. The fog that creeps back no longer lies on itself (after ten seconds the very first picture was full of violet and turquoise stripes).
8. **The thumb's corner stays free:** no tag, no letter, no "Keep this picture" on the ring (`tagFree`), and no tag on one of the big buttons.
9. The paper of the hours he missed never opens into a scene (it did: his finger had just touched the lamp, so a whole page lay over the match). Small notices wait until 21 s after the ritual. Nobody chats into it.
10. Small: "New Year's Eve" over the town on Dec 31; `M.skip` reset; "they're up late" only after 20:36; "looking at the lamp you lit" after it burns; the folded card with the bell is hidden while a talk or a card is open; the button lies low on a phone on its side; the wedges of the fir rope at (49.2, 64.3); black flaps while he holds out his hand (what is nearer than two steps is not drawn); paper bags come when it is dark enough and none stands before a door.
**Old lines changed (edits.py):** two in the sheet's shade, `ghostMat.opacity` in fog, `pst` (foot of a folded post), two for the paper bags.

---
# FOURTH round (Dec 26, key nye)
- **While the lamp waits lamp, his head and Mocha's whole face stand side by side.** `wait_` looks for Mocha's place from where he stands (or from where the game puts him down): not behind the post, not in the middle of the pavement where the neighbours walk, his face clear of the head and of the edge. `rate` got a side step of the lens (`M.sx`, read in flow/edits.py) and margins. Mocha floats the last half step to the very place (he used to stop "near enough", which was behind the head).
- When he runs up for a hug first he stands close for a moment: then the lens needs about eight seconds until his face is free.
- White: the tone at night a touch less cream (`c` in white.js).

---
# Card lamp, FIFTH round (Dec 26, key nye)
- `white.js`: at the water and on Main Street, where the last step of the picture is yellow, his sheet is lifted more and the yellow is reckoned out more strongly (measured on the same picture: 217 204 188 before, about 222 214 209 now). In his own street, in rooms and by day as before.
- `open.js`: while the lens is still high Mocha arrives at his place beside the lamp, so the first picture of an evening no longer has him right behind your head.
- `lamp.js`: the lens that goes round him until both are free now knows the lamp post and the mailbox as things that stand in the way, and works in the first two and a half minutes of every visit, also by day. During the first hug of a visit it goes round the two at once (on Jan 1 his back stood before Mocha's face in the first picture of the year). In the last quarter of an hour of the year the lamp asks for no walk of its own.

---
# Card lamp, SIXTH round (Dec 26, key nye)
- `lamp.js` 163: `null>-900` is true. Since Dec 26, 04:28 his "come with me?" after the lamp and after the first hello was gone one picture after it came, every day of the year except Dec 31 (found and tried by eyes). Cured. The same slip in `year/1-fire.js` 45 too.
- `open.js`: while he has an idea for the two of you he does not go exploring alone (in a new game one time in four he did, six seconds after the first hello). The plain orange light between window and town (a quarter of a second, only in a new game, which begins behind his own door) is gone.
- `fog.html`: without a picture of last time the fogged window by day is pale morning light, no longer the violet evening. On a phone that has played before, the window shows the picture of last time as always.
- `open.js` `hat()`: in a new game he comes to the place beside the newcomer from which the lens sees his face. Before, he said "hi! i'm mocha" exactly behind the newcomer's head.

---
# Card lamp, SEVENTH round (Dec 26, key days)
Files before: `V/seven/days/before/lamp`; replacements `V/seven/days/fix3.py`, `fix5.py`, `fix8.py`.
- `open.js`: **by day he stands at his place when the lens arrives**, and says hello only then (he used to come running in from the edge, half cut off, or said "hi! i'm mocha" while the lens was still over the roofs). The same for the first hello of a new game.
- `first.js`: **what somebody new does not know, as sentences of his**, each once for ever, at least 75 s apart, never into a scene, a question or his invitation: "you can talk to me, you know. i answer every time. sometimes it is even the right answer" (after the first walk), "your bag just went plop. somebody has put something in. i did not look. i looked a little" (when the first news is in it; the bag swings twice), "there is a map in your bag. somebody has drawn us on it. you are the one with the feet" (far from home for the first time), "if you have to go, go. i do small things here, and later i tell you all of them. come back when it gets dark" (after ten minutes; in the evening "and tomorrow i tell you all of them"). The purple house and the log house, and the lamp that waits at dusk, he tells already (card flow); should the first of these not have come, there is a net. Only in the first 36 hours of a town. Kept in the phone (`mocha-1st`).
- `open.js`, last block: **the page was only put away, for more than 45 minutes** (the phone on the table, the game open): hand, wish, question are over and the town opens with the flight as on a fresh start, he comes to his gate and says hello. Before, both still walked in the same sentence of last night in the morning sun. No flight when the friend is in the middle of something with its own picture (presents, panel open, cinema, plane, trip).
- `lamp.js`: the film of the lamp counts seconds, no longer pictures (at five pictures a second it took more than a minute). In the long flight the sign WATERFRONT folds (`year/5-first.js`): its back stood as a turquoise board in the first light over the water.
- The very first evening of a new town he is always at the lamp when the lens comes down (one start in five he had drifted away first).

---
# Card lamp, EIGHTH round (Dec 26, key shore)
Two words more in `lamp.js`: `M.tx` (seconds of this evening instead of TL/TS) and `M.wx` (the words over the water, '' = none). Both are empty before January 9. Used by `corner/e-shore.js`.
