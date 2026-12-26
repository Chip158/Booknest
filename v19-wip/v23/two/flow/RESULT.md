# RESULT, layer `flow` (second round): one voice at a time, and an evening that goes somewhere

Files: `edits.py` (applied after all cards), `flow.js` (the gate), `evening.js` (what Mocha wants to do with you), `today.js` (the paper of the day), `DIARY.txt` (evenings played by touch), `t/` (tools: `d.js` + `vt.js` player with the clock in the hand, `chain.sh` evenings one after the other with the same save).

## 1. The gate (`FLW`)
Everything that asks goes through three questions: are his hands full (`FLW.full()`), who asks right now (`FLW.who()`), what is the story of the evening doing (`FLW.story()`: lamp, wish, on the way, the first two and a half minutes there). `FLW.may('hand'|'card'|'today')` gives the answer; between two asks lie 40 to 90 s of rest.
- **Order:** lamp, then Mocha's hand, then the place itself; Krampus and the coal come after the first place has had its time, only when he has stood still for 3 s; the paper of the day comes last.
- **Small news** (Gazette, packages, "Mocha bought...", friendships, evening announcements, letters from Mocha, "while you were away") go into the bag: number on the bag, inside a row "Today" and the list "Lately". What answers his own finger still comes at once.
- **The paper of the day:** at most three lines, no blocks. By day it comes after the first minute when he stands; in the evening it lies in the bag, because Mocha tells it (only when Mocha is already on a trip when you come it opens itself in the evening too; does he leave during your visit, it stays in the bag). Any touch closes it.
- While somebody asks, no other tag hangs in the picture; while Mocha holds out his hand only "Take his hand".
- "Go see Mocha" once in four minutes instead of each time he stops; the red "!" over neighbours every 25 s instead of every 5 s and never during a story; a tag that found no room no longer blinks between big and small.
- Mocha says nothing twice within ten minutes; his diary lines ("getting better at baking bread, level 4") once in five minutes at most and never during a story.
- **Found on the way:** the card "What should we paint on your mailbox?" opened over the very first lamp of a new game and covered its button. No test had ever seen it, it hides from robots (`navigator.webdriver`). Now it waits until he stands in his own cabin.
- Shifts with brown screens: gone from the chalk boards and from the welcome letter too. Who asks at the counter gets one.

## 2. The evening
- After the lamp (or by day, after he has come over to say hello) Mocha has **one wish**: the thing of tonight when it is on, else something small that is good right now (snow, a snow person's nose, ice, wheel, otters, plane, little market, café, arcade, bakery). It goes through `holCands` and `localChoose` like the wish of the lamp; `ubVeto` counts; nothing writes `G.act`, `G.target`, `G.mode`. `G.timer` is stretched in `arrive` for what he chose himself, and shortened when he has something to tell you or saw your lamp from far away.
- He asks only on the walk that really goes there (before, he could say "Reed is on the pier" and walk to the bicycle shop).
- **There** the lens turns once so that one sees him, Mocha and what they came for in one narrow picture; Mocha stays 200 s and says two or three things, the host says one. In rooms the lens stands between the two, and he walks along to Mocha. In the cinema: "Sit next to him", seen from the row behind.
- After five minutes the next wish, at most four in one visit; after 7:20 pm the last one is "walk me home?".
- Is he far away when the lamp burns: he comes over ("i saw the lamp go on, from all the way over there"). Has he lost you: he looks for you ("found you. you are very good at being somewhere").
- What they have had today is remembered in the phone (`localStorage 'mocha-flw'`, not in the save), so the second visit of a day brings something else. Wendell's soup does not fetch him away in the first seven minutes.

## 3. Faults found by playing the evenings to the end (all cured in these files)
- **Mocha froze (old fault, v22 hug).** He sees you within 13 units, something stands between you, no hug begins, but the rest of the hug ran on without a start time: he was put back to his place every frame and his watchdog was reset, until you moved. Same script, player stands still: b26 no step for more than 80 s; b27 he comes, "there you are", hand. Cure in `edits.py` (one early return).
- **He gave up for the evening.** He had three tries to find you, and each arrival while your hands were full (Krampus's book) counted as one. Now he waits beside you, and each wish has new tries.
- **He went alone and waited for nobody.** Picked a wish while you went out of the door, flew off, stood there four minutes. Now he comes and gets you.
- **His hand had no button beside the plane** (the plane's own tag stood before it).
- **A card left alone ended the evening.** Krampus's card folds into a small round picture after some seconds. It still counted as "hands full", so Mocha never came, asked or spoke again (z28, b27: 498 s). Now a folded card asks nobody; only one card at a time, also when folded.
- **He sat out his four minutes at a place you had left.** When he misses you he sets off now: hand within 30 s after the folded card (b29) instead of nothing in 135 s (b28).
- "i asked wendell about e. true story": sentences cut after an initial stay unsaid.
- On the evenings of the broken lamp he stays the lamp: no wish while `HRT.wait()` (asked for by corner).

## 4. Measured
| | before | now |
|---|---|---|
| he chooses his wish when he has one and is near you (200 direct draws of `localChoose`, b21) | 3 to 12 % | 93 % |
| hand on the dock beside the plane | no button (k09, b17) | there and taken (f09, b21) |
| paper when he is on a trip as you come | none | after about two minutes (b21) |
| player stands still, he comes to find you | frozen > 80 s (b26) | there in about 30 s (b27) |
| broken lamp, second evening, corner's files of 20:38 | not measured without the edit | 160 s at his post, not called away |
| both folders together, same base (b22) | gz 2,792,559 / br 2,340,637 | gz 2,800,440 / br 2,346,636 |

- `dup.js`: "done 1". `tdz.js`: the same four lines (HH, KR, PU, V2D), "n 4". Packer: same tokens. Five start dates, 0 errors, 77 to 81 programs. (b29, and b30 with all other cards READY)

## 5. Not good enough, or not proven
- **Size:** +7.9 KB gz (+6.0 KB br) for `flow` and `sound` together: over 4 KB for one card. The page with all cards READY (b30, 21:08) is gz 2,826,724 (br 2,367,142): 27 KB over the limit of 2.80 MB, most of it from other cards.
- Seventh evening of the broken lamp: not seen. In my start Mocha was on a trip (note to corner).
- On the small side dock the lens can stand inside a dark wall for a moment while he holds out his hand (f09, picture 26). The narrow way back from there was cured by air at 20:50; not walked again by me.
- An evening on which Mocha is away stays below 7 (6.4 and 6.3; with him 7.3 to 9). Goal not reached there.
- He leaves while one still dresses the snow person (y28).
- Passers-by sometimes stand before Mocha in the picture of the invitation.
- The evenings were played on builds b4 to b29, see the table in `DIARY.txt`; the changes after a run were tested with short scripts, not each with a whole evening. Nobody has heard or held it on a real phone. The feelings are the builder's.
- The missed hours and the card about the mailbox hide from robots (`navigator.webdriver`). Tests must set it to false, or they see another game than he does.

# Third round (Dec 25, 21:20 to 23:40 UTC, key eve)
New file `more.js` (block FLOW 3, joined after evening.js). Everything found by a stranger's four evenings on j3 (`V/three/FOUND/eve.md`), answers in `V/three/FOUND/eve-answered.md`.
- **He stays.** Holiday things (`a.hx`) no longer beat his wish (only `nye`, `nyp`, children at the door; on Dec 31 not even `nye` once his wish is midnight). While you talk with him, build, fish, pour or play within 16 units `G.timer` is kept at 5 or 9 (ten minutes at most). Law 1: only the timer, no act, target or mode.
- **New wishes:** `midnight` (Dec 31 from 22:24, to (-57, -2)), `fish` (Gus's rod by the wheel). In a new game by day he has a real wish with a hand and a button.
- **Buttons:** a touch on a button always means the button, also when the picture wanders; while somebody asks it does not wander. No tag, no "Keep this picture" on the ring of the thumb. What one can do stands before "Mocha". A tag may lie on the hem of his sheet, not on his face.
- **Gate:** open bag, map, sheets and the picture of the snow person count as full hands; question cards hide behind them. 22 s after the ritual no notice on the screen. The page "The Drizzle Dispatch" opens only from his diary (it lay over the first lamp on two of eight evenings).
- **The picture:** nobody who walks through stands before his face or yours (`lane`); the lens goes round when he comes up to you, and when one stands before the other.
- **Words:** `pickM` in front of the game's `pick`: what was said in the last nine days is not picked again (320 entries, `localStorage 'mocha-said'`); longer lists; hours for some sentences; an invitation stays four seconds.
- **Dec 30 and 31:** first line of the paper, the paper comes by itself, Mocha says it twice.
- **Map:** round sign "Plane".
Old lines changed (all in edits.py with the reason): `pick`, the first touch, the forced place of a tag, the growing again of a tag, the price tag in `popBub`, `dispatch`, the secret places on the way, `FMOUT`, the distance in `hhLook`.
Size: flow, air and sound together +5.0 KB (gzip) against j3.
Not good enough: evenings when Mocha is away still have only the lamp, the paper and a letter. A big tree can pass before the two for a moment on the walk (café corner).

Last hour (key eve, all in edits.py and more.js): no drift of one in five while he has a wish he has not told; he keeps the side he turned to while he holds out his hand (one saw his back); the lens of the invitation stands further back and a little to him; hides passers-by with an umbrella in a wider lane; Mocha is now in the list of figures that can cover him in the wandering picture (he never was), with limits that shrink when he stands close.
New Year's Eve (evening.js): OPEN() = Dec 31, 20:54 to 23:58:30, he has not asked yet and you are not at the rail: then the acts nyp and nye wait for his hello and his wish. When the two of you stand at the water the act nye becomes nyp (he does not leave for the Needle seconds before midnight). The wandering picture keeps Mocha beside him and inside the frame (edits.py, eyLane, eyWho).
Checked with build l23 (everybody's files of 23:50): dup "done 1", tdz the same four, five starts 0 errors.

---
# FOURTH round (Dec 26, key nye): new file `four.js`, and lines in evening.js, more.js, flow.js, edits.py
- **Invitation:** real rays (`F.hits`) choose the side from which nothing stands before one of the two: gates, bins, boughs, rails. Both must fit into the narrow picture. What is nearer to the lens than a good step before them is not drawn. His hand stays at his sheet (.93 instead of 1.16). The arch of Otter Row is gone when it is in the way, no glass.
- **A walk ends where the thing can be done:** arcade before the Fish Ladder, cafe at the window table ("Sit down with him"), Gus' rod, snow ("Roll it" also when another ball lies in his yard), wheel with its name in words. Paper boats are not offered before half past four. No new wish and no card while he writes on the boat.
- **The wheel: Mocha rides along.** Drawing only. He sits at the lower left, says three things, looks at him, and he is in the print. The diary says "we". Without him (he has gone on) it is the old ride.
- He who led by the hand stays about two minutes. On Dec 31 from 21:30 on: no other walk, no secret place (in a new town the gum alley lies 26 steps from the rail, he left at 23:48), no other idea at the water; and he does not leave him alone at the dark lamp.
- What the two did in the last five days waits (`localStorage 'mocha-flh'`), so evenings differ. "oop!" once in 75 seconds. No plane in drizzle.
- The wandering picture knows the posts before Mocha too (a black post stood over him for eight minutes) and does not leave him at its edge.

---
# FIFTH round (Dec 26, key with): new file `five.js` (block FLOW 5), and lines in evening.js, more.js, four.js, edits.py
**1. He takes part (`F.W5`).** Only his place and his bearing, never G.act, G.target, G.mode (as in the snow and in the hug: G.x, G.z after `updateMocha`). He keeps his timer as long as you are at it (ten minutes at most).
- Ice: he slides beside you with your sleeve in his hand, changes sides at the bank, slips once (75 s later perhaps again), gets up, says something; while you spin he stands aside; afterwards he comes ashore next to you.
- Rod: at the rail beside you, on the side away from the pail; the lens looks at the middle of the two (`FSH.qx`, `qz` in card hands); he looks at the water and at you. When he has invited, the rod is lent. The rail is not in the picture in which the fish is held up.
- Gum wall: after your first piece his hand comes in from the edge and sticks a small white heart beside it (you only look: after nine seconds he begins). Kept in `S.you.gumm` (at most ten, optional, fixed on load, merged in `svUnion`), drawn with yours, never counted with yours.
- Microphone: he stands beside you, claps now and then and for four seconds at the end. The walk ends near enough to the microphone to sing.
- Machine: he stands at the corner of it, small, looks up at the fish, jumps with it, covers his eyes when it falls. In the room he stands to the right of the machine, no table before him.
- Snow: he comes along beside the ball while you roll. "bye! i'll finish this first" is not said there any more.
- Cafe: "Sit down with him": he takes the free side of the table, both faces to be seen.
**2. What next (`F.nx`).** Eleven things have an end (wheel, snow, song, fish, game, cup, plane, gum, ice, quiz, boat; also a line read, a record, a coin, the otters, and standing somewhere for 65 s). 6 to 15 s later one sentence about it and a question with two answers, at most once in 170 s; in between a sentence only, and he chooses himself. What you tap: `X.go`, 3.4 s later he starts with his hand held out. No answer: one of the two he has named. Never over words, cards, a talk; not on Dec 31 from 21:24 on (that is the evening of card year). Its button of just now waits a minute. He turns the lens so that both faces are free (`F.two`, now with real rays, snow people and balls).
**More places:** gum wall, bookshop ("Read him a line"), records ("Put a record on", twelve soft tones), Luma's lamps, your own fire ("Light the fire"). What was done in the last two days does not come again as long as there is anything else. Three to five invitations for each place, picked by what he has said in the last nine days.
**3. Lens.** What stands between the lens and one of the two goes away whole: street lamps, posts of the light strings, masts, bins, sides of fences, the arch and the ropes of the wheel, the tall tree (`F.W5.N`, looked up before it is needed). Hand in hand the lens takes the side where he does not cover Mocha, never comes nearer than 4.4, turns quicker when one covers the other.
**4. Small:** one tag at the place, none on his words; no tag while he asks; his hello knows the weather; an invitation that is no longer true (snow in the rain) is dropped; a note at his gate when he is on a journey; "our lamp" blinks twice when he shows it from the wheel; he no longer sinks into the pier at the end of the ride.
**Late (03:00 to 03:20 UTC).** Standing still on the ice he comes round to your side as the lens sees it, both faces in the picture, and after nine seconds he says something about the lake (before: his back before you for as long as you stood). The place where he holds out his hand is free ground: he drifts a step or two out of a cafe table or away from a post (`nudge`). The pale ghost of a peeled tree or roof goes away too while the two are in the picture (`flPeelTick`: it was half glass on his sheet). The snow person belongs to the picture of the two (`N.sn`, `__hnd`): bird box, fence, spears go. In Story Hour the lens looks towards the one who reads. The hand you hold holds no cup. No card of anybody else between the end of a thing and his question. At the ice, the otters, the market no "Roll a snowball" for the first 75 s.
His slip on the ice is in the pictures now: `five/with/t/p/ice_*` (first run of 03:10, "oh! oh no", he lies on his side, "i meant to do that. it is called the tablecloth").
Not proven: a real phone. Open: a black cat may still stand before him at an invitation (no list knows it).

**Last (03:25 to 04:00 UTC).**
- `five.js`, S.trip: a journey begun while the game was closed is moved back in time, he comes home with the next train (3 to 5 minutes). Before, a whole evening could be without him (once in five evenings of mine). `evening.js` BUSY: no journey while you are near, an interview waits.
- `come`: he said "take his hand" from behind an armchair, a desk, a counter, and nobody could get to anybody (2 minutes, seen by eyes): he comes through it.
- Fishing: the middle of the two is measured from where the lens really stands (three of the twelve rods showed half a guy).
- `four.js` hits: never through the big tree on the square. `evening.js` inTarget: up to 2 steps towards him in a room. `more.js`: at the trivia nobody is drawn between the lens and the two as long as it lasts.
- Fire: sparks are spoken of when it burns; he lights it himself after 34 s; on foot the old fireside lens is off (`fpCamWant`).
- `evening.js` tick (`F.lo`, `F.lc`): you walk on and he stays, or he has gone to something of his own (30 steps away, or inside while you are outside): after 32 s he comes after you with the next idea, three times a visit at most (before: three to five minutes alone; in v1, 04:31, still three and a half, the first version counted only his places). Not on Dec 31, not when he is on a journey, at home for the night or asleep.
Evenings by touch on joined builds with everybody's READY, twelve minutes each, 0 errors: z1 (Dec 28 18:06, carried on from Dec 27: lamp, rod beside Reed, your fire, ice), z2 (Jan 2 15:06, snow: snow, arcade, wheel), z3 (new game, Dec 27 19:00: lamp, singing, bookshop), before that x1, x2, y1, y2, y3. Sheets `five/with/t/p/<name>_sheetN.jpg`. (`F.lo` came after them; v1 and u1, Dec 27 18:12, are with it.)
Last joined build (04:37, plain with24.sh, everybody READY): dup "done 1", tdz the same four, five starts 0 errors, programs 77 to 81, 2.90 MB (gzip) of 2.92.

---
# Second look (Dec 26, 05:50 UTC): `five.js`
Old file: `V/five/second/old/flow-five.js`; replacements: `V/five/second/fix1.py`, `fix3.py`, `fix5.py`.
1. "and now?" waits until 40 s after his last question (two questions with two answers came within 13 s).
2. Taking his hand drops an open "and now?" (he asked it four seconds after arriving at the rod, and the fishing was forgotten).
3. His words no longer jump down to his feet and back while the lens swings round for an invitation: only what lasts half a second moves them.

---
# SIXTH round (Dec 26, key with): new file `six.js` (block FLOW 6, last of the list in edits.py), and lines in flow.js, evening.js, more.js, four.js, five.js, edits.py
Old state: `V/build/j7-before`. Exact replacements in order: `V/six/with/fix/fix1.py` to the last one (lib.py: every line must fit exactly once). Proofs, players, logs: `V/six/with/t`, best pictures `V/six/with/best`.
**1. The silent Mocha, cause.** A wish that was OVER without ever having been SAID still counted as "he is about to ask" for ninety seconds (`F.story()`: `!wish.said`, nobody looked at `wish.done`). It happens when he comes over while your hands are full (the print of the snow person lies before you) and the place of his wish is where you stand already: he arrives, the wish is done, nothing was said. In those ninety seconds the open sentence after the snow person (`X.o`) was held back at every look and thrown away after 75 s; the print had emptied his three sentences for the place meanwhile; and the sentence for standing around asked for twelve quiet seconds, which nobody has who strolls a little. Provoked with the old build: `t/proof/silent-before.txt` (17:31:32 `ask`, wish [snow,0,1]; 17:32:51 the open sentence is thrown away; 82 s without a word). Cured: `flow.js` (story asks for done too), `evening.js` arrive (who is there has said it), `five.js` (time behind a print, a card, a talk does not count; 3 quiet seconds instead of 12), `F.did`: what the two have just done is not his next wish. Same script with the cure: first word after 5 s, `t/proof/silent-after.txt`.
**The net** (`six.js`, `net`): he stands within 8.5 steps, in the same room or both outside, and no word for 50 s (58 s when the picture wanders): something of him comes, and he looks at you while he says it: what he has to say once, a sentence of the place, a question (every third time), a snow person beside him, weather and hour, else one of ten. A scene or a card lets the clock run on half as fast. On the ice, at the rod, while a ball is rolled and at the gum wall he has words of his own. Not while card year has the last quarter of an hour (`YR.ny.w.on`).
**2. Work and errands.** `F.duty`: he goes to work only after eight minutes, when the two have had something together, once in 25 minutes, never on Jan 1 and never while it snows. Then he asks "come along?" and it is a walk hand in hand, he works 75 s, you stand beside him, afterwards he has the next idea; if you do not take the hand he says "two minutes at the library. then i come and find you", and does. As long as the two of you are together (`tog`: first four minutes, after the lamp, at a place, in a question, in the snow; in a new game before the first walk) nothing of his own begins: his wish comes first, else he stays. **{explore: ...}** had no `act` and went past every rule of evening.js: in a new game he said who he was and was gone after four seconds. The old farewells say how long and what then. Oct 31: from door to door with you ("trick or treat! you ring, i say it. come along?").
**3. Lens.** `F.over` (how much one covers the other), `F.al` (in the alley of gum only along the alley), rays from .3 for the picture of two (a piece of wall stood before Mocha), room behind the lens counts, what they came for stands in the picture (ball, fire, plane), he drifts to the side where he is seen when a post or you stand before him, never out of a fir. Rooms: he stands beside Mocha as the lens of the room sees it, never behind the armchair. The otters have their lens (`flwott`). From the wheel one sees more town and less sky. The picture is also put right when one of the two is cut by its edge, and whom they came for (Reed) counts. **Hand in hand:** seen from the side, side by side means one before the other: then one of them walks a step ahead (`HH.w6`, one line in edits.py in the follower of base), the lens knows the next corner before it comes. Same eight walks before and after that step: 77 of 616 looks with one before the other, then 67 of 680; the plays on the joined build 34 of 364, 28 of 376 and 10 of 148 (j7: 30 of 198).
**4. Small.** A tag lies on his sheet only when there is no other room (under his hem, beside him, over him first). The paper of the day folds itself after 26 s, the picture of the gum wall closes after 75 s without a touch. Sentences with rain, stars, darkness, Tamarack ask weather and hour (`F.off`). Six sentences for a place instead of three. July 4 has a wish of its own (`boom`), nobody goes home before the last rocket. The bakery: a paper bag. What he carries that day is put away while he does something with you. You walk on: after 13 s he comes after you (five times a visit).
**Told once** (`ONCE`, in the first quiet moment or as the first sentence of a walk): where he has been and what he brought, whose house is whose (new game), that there is a lamp when it gets dark (new game by day), Feb 14.
**From nye:** an early good night (`S.gn.e`) does not end the evening for the wish to be walked home.
Size: `flow` +8.9 KB, `hands` +0.2 KB (gzip of the sources); the page with everybody's READY 2.916 MB of 2.92.
Not good enough, not proven: V/six/FOUND/with-answered.md.


## Second look, sixth round (Dec 26, 10:45 UTC). Old files: V/six/second/old, replacements: V/six/second/fix1.py to fix8.py
- `six.js`: "when it gets dark there is a lamp ..." no longer after midnight (heard at 0:04 in both plays before, in neither after). Four more sentences for the rockets, and when a thing has no sentence left the ones for everywhere come. The long present nobody opens: a word every 40 s (one sees it only when he is in the picture).
- `five.js`: no card on paper while the two watch the rockets of July 4 (the horns card lay on Mocha at 21:49). Played again: it did not come.
