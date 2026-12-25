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
