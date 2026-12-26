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
