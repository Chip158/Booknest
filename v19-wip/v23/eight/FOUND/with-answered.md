# with, eighth round (Dec 26): what became of the points and the findings
Everything lies in `V/two/flow` (new `eight.js`, `nine.js`, `ten.js`; lines in flow, evening, more, five, six, edits). `hands` is unchanged. SEEN = looked at in pictures or measured in the running game after the change. CODE = changed, not seen at that spot. OPEN = not done. All in headless Chromium with software graphics: no phone, no ear.

## The brief
1. **He stays behind in a room: SEEN, cured.** Cause proven in j9 at the first try (`V/eight/with/t/r4b.txt`): behind the armchair of the bookshop there is a corner from which the walker's floor plan knows no way to the door, and Mocha had led him in there himself. 15 of 24 rooms have such corners. Now Mocha lifts him over the table. Test over all 24 rooms, corners first (`rooms.txt`, tables `o_rooms_*.txt`):

| build | places | the hand led him out | left behind | let go | no hand to take | longest way out |
|---|---|---|---|---|---|---|
| j9 | 455 | 392 | 38 | 5 | 20 | 21 s |
| 18:06 UTC, all 24 rooms | 481 | 473 | 2 | 0 | 6 | 20 s |
| 17:57 UTC, the eight worst rooms, 26 places each | 208 | 208 | 0 | 0 | 0 | 12 s |
| 18:33 UTC, all 24 rooms, with the coming back | 481 | 473 | 0 | 2 | 6 | 23 s |
| 19:03 UTC, all 24 rooms | 481 | 474 | 0 | 1 | 6 | 18 s |
| **19:33 UTC, the last build, all 24 rooms** | 481 | 477 | 0 | 0 | 4 | 22 s |

   Two mistakes of my own on the way, found by this test: on the way to his hand he could walk out of the door and round the house while the lens stayed inside (flow of 17:06 to 17:42), and with a long way round the shelves he was let go after six steps. And when a hand is lost all the same, Mocha comes back into the room: SEEN, beside him after one second in the record shop and the bookshop ("i turned round, and i was holding a hand of air. so, again"). If the keeper's break has begun in between he can not get in (Needle & Thread at 15:00): OPEN, rare. The four "no hand": measured, the test itself had left Mocha 15 to 30 steps away, there was no hand to take.
   **Found by the last run of this test, a second cause of "he is left behind"** (Needle & Thread, the same place in three runs, never when tried alone): once a second the game looks whether he stands free, and if not puts him back to where he was a second before (`youUnstick`). The frame of a door counts as "not free". Who starts one second away from a door is caught in the frame every time: out, in, out, in, about ten changes in four seconds, until the hand is lost (`o_trace.txt`). It can happen at every door. Proven by moving that second in steps of 0.15: before, two of seven moments flap in this shop (`o_phA.txt`), now none of 21 in three rooms (`o_phB.txt`).
   "Every place he leads to": 19 ideas from two starts each, hand in hand, 38 of 38 arrive together (`o_places1.txt`). Last build, 18 ideas, asked nine seconds after arriving (`o_places4.txt`): 34 of 36 within four steps. The two others: the cinema, where he stands 4.8 steps from the sofa until he sits down; and once the square, 9 steps apart. Four more tries there: 1.2 to 2.1 steps every time; in two of them Mocha's hour of the lamp began just there and he moved off, which may be the reason, not proven.
2. **The closed door: SEEN.** A week, every three minutes, every idea that leads into a house: none leads to a door that shuts before they are there or within ten minutes after (before: every keeper's break had 18 such minutes a day). Forced on the way (arcade, 13:44:33): 13:45:06 "closed. i go through doors, but not without you", 13:45:11 the next idea, the hand still held.
3. **The two answers at the lower edge: SEEN** at 390x844 and 360x640. At 844x390 in the lower left corner: SEEN.
4. **"Take his hand" in rooms: SEEN**, one place, whole, as long as he asks.
5. **Record shop: SEEN.** Mocha's face covered in 11 of 44 seconds before, in 0 now. The same measure in the bookshop, cafe, arcade, lamp shop: 0 to 1 (town's near lens).
6. **Ten plays in a row, Dec 27 to 31, noon and evening, one save and memory: SEEN.** 520 different sentences, no sentence twice; what came twice: "Sam!!", "*squish*", "ahh" and the answer "okay! this way". Longest silence 89 s, usually under 45. 0 errors. In j9 four plays had 29 repeats.
7. "my hat" without a hat: SEEN, measured where the sentences are chosen: without a hat all four tried rest, with one they may come. "we fixed up the inside" on the first visit: SEEN, she says "look, new curtains and a long shelf. it is new". "and now?" under the green letter: CODE. Fountain rim, stall, frosted twigs on Main Street: CODE (the lens of the walk avoids crowns); not seen again in the plays of this round, not tried at the exact spots.

## Findings of eyes.md and lead.md with [with]
- Asks from behind, white back before the lens ([1], three times): SEEN cured, still and walking.
- "i'll go ahead and warm it up", then nobody there ([1]): CODE. He waits there (three minutes), "you came!".
- Two or three invitations within three minutes ([1], [2]): SEEN in the log, "no" gives three minutes, the second ten.
- The talk with Mocha ([1]): SEEN. Near, both faces, "What are you thinking?", "What did we do?" (yesterday's things by name), "What would you like?" and then he holds out his hand.
- "Go to Mocha" and the garden fence ([1]): SEEN, he finds the way now; if he hangs at a fence for 1.6 s Mocha comes: CODE.
- Dec 31 at four, the word about midnight ([1], three times open): SEEN in three starts of three, whole, once, before the first invitation; Wendell's knock waits. (At 18:22 UTC, build after the one eyes looked at.)
- "What did we do?" told what he only wanted, and yesterday was today ([1]): cured, CONFIRMED by eyes; asked again he tells the next thing: CODE.
- New Year's Eve inside the closed arcade ([1], shore): my part: he never comes over to a place behind the wall one stands at: CODE. Shore cured the rest.
- Lamp button on two answers: SEEN no question while the lamp waits (code), the answers are elsewhere anyway.
- His hand is a loose egg: nearer to the sheet now (.82 instead of .93). SEEN, small.
- Alone in cinema, bookshop, record shop, library, cabin: SEEN "Sit down", "Read a page", "Put a record on"; in the cinema the film starts for him. At home after 20:24 "Say good night": SEEN. At the lamp when he sleeps: CODE.
- Third person beside the two (Krampus): CODE, he looks for a free side.
- Wheel: Mocha not in the picture after arriving: SEEN cured. Alone at the wheel for the rest of the evening: CODE (an idea he could not tell runs out after 24 s).
- Fire: covered 7 s before, 1 s now. Invitation at his cabin with a fir before the lens: SEEN eight places, none.
- Library without Monty: CODE (only when he is there).
- "evening. mind the step" in the morning, passers' words on a face, Pippin about her own shop, "once more" after nothing, "go on, look around" and "i'm waiting": CODE.
- While the hand is out nothing else begins (Wendell's soup): SEEN "later, wendell! i have a hand to hold".
- Dec 31 at home from 23:31: SEEN "Three small knocks at the door ...".
- People about midnight (Dec 31), about the train (Jan 6): CODE.
- **The gate of the wheel ([1], five minutes alone)**: cause found: the old goodbye belongs to the door of a place, the wheel has no inside, so the hand was let go twelve steps before the goal and the rest was his own walk; twelve steps counted as "not far". Now the hand stays until the goal: SEEN, wheel from two starts, 1.2 and 2.0 steps apart after nine seconds. And should the last steps fail, Mocha comes to where he stands: SEEN with his walk blocked on purpose, after 12 and 8 s ("you stopped here. so i stop here, too").
- The label of what one came for stays whole: SEEN for 24 s each at the wheel, the record shop and the shift, faces free. (My first try had a mistake that took every label away at the goal; found in the lab, never installed.)
- One warm cup at Juniper's, at the counter or on a chair: SEEN at the counter, with her sentence and a small card. No cup in his hands: OPEN. Record sleeve before his mouth: CODE. Message within 20 s after a scene, a page open and he asks behind it: CODE. "sam cut a heart ..." said to Sam: CODE.
- The guy cut in half at the waiting lamp (every evening): SEEN whole, four evenings. The red cap after Jan 6: SEEN, it rests.
- OPEN: a guest at the picnic in Mocha's house gets no plate; hand in hand one still hides the other for two or three seconds now and then; coming out of the cinema he stands right under the lens; Luma's "At six?"; the first picture after taking the hand.

## The end: joined build of everybody's READY files, 19:33 UTC (twelve cards, `town-5666f819b7.js`)
All of this in this one build, which is the state now in `V/two/flow`:
- `dup.js` "done 1", `tdz.js` the same four lines as before. 3.03 MB gzip (limit 3.08).
- Every room and every place: see the table and point 1.
- Five starts of BRIEF3: 0 errors each, 81, 81, 80, 78, 77 programs.
- Dec 31, 23:42 to 0:20 by touch: 0 errors, 243 pictures (looked at small, on sheets, to about 0:08; the rest is the street while he sleeps): his question, the rail, the silent minute, countdown, heart, umbrella, his own ghost in the sky, "walk me home?", tucked in.
- Dec 28 from 19:20 and Dec 29 from 13:06, twelve minutes each by touch: 0 errors, 134 sentences, none twice, longest silence 44 s. Together in every place; the pictures with him alone in the street are my player, who strolls off when nothing has called him for a while.
eyes had looked at the state of 18:43. After that came: the whole labels, the cup, and the door that no longer throws him back. Nobody but me has seen these three.
Not seen in this round: a phone, a real thumb, sound. The ten plays with one save (point 6) were made with the build of the afternoon, not repeated with the last one.
