# Audit "mocha": Mocha and you, the heart
Alone he is lovely: face, moods, 14 things in his hands, reasons for every choice. **Between him and you almost nothing happens.** He is a pet behind glass. My samples try the other thing: a friend with a secret.

Pictures: `sheets/1-hand-in-hand.png`, `2-he-sees-you.png`, `3-small-door.png`, `4-the-rain-remembers.png`. Playable copy: `build/town.html` (test copy with people: `build/test/`).
Hour test: `logs/h14.txt` (m24/test, 14-day save, Dec 22, 14:00, 48 minutes; the player is put back beside him after every departure).

## What holds the game back, worst first
1. **He leaves without a word.** 15 trips in 48 minutes at his side: no "come with me", no goodbye, no look back. He floats at 8 units/s, your stroll is 5 (`updateMocha`, `flPace`), so you can never walk beside him. `mochaReply('up')` even says "wanna come?", but nothing in the game lets you say yes.
2. **There is no question.** Nowhere does anyone ask why he is here or who he was. The seven small stories (`WSARC`) are good, but they close after 4 or 5 steps and none is about him. Nothing to think about tomorrow.
3. **You cannot touch him or do things with him.** No hand, no hug, no shared umbrella, no snowman together (he builds his alone, `S.deco.sm`). Together there is a bench, a talk, a photo, a gift.
4. **He talks to himself.** Of 74 lines, 56 were thoughts. Of 18 spoken ones, 7 were hellos to somebody already standing there (`wsBeat`: "oh! hi 👋") and 8 were old diary pages read aloud.
5. **Broken sentences.** Two of those 8 pages stop in the middle ("...the edge of where I usually f ✨"), three more in my first two-minute walk. `f1Story` repairs the cut at 90 letters, `v2Threads` says the raw text (`say(q.x,5)`).
6. **His beanie covers his eyes** when the camera is low and in front (sheet 1, Christmas row, before my fix). That is his face, the most important thing in the game.
7. **After 14 days you are not in his life.** The 14-day save has no `S.bonds.you`; none of its 73 pages is about the player. (Perhaps nobody visited that test life. But beside him, only 3 of 29 new diary lines were about me.)
8. **He is never scared.** The whole startle animation exists, and its only trigger is typing "boo" in the chat (`G.startle=1.2`).

## What I built and saw running
Four blocks before `BOOT.done()`, 44 KB, wrappers only. No line of them writes G.act, G.target or G.mode (grep).

**A. Hand in hand** (`src/a-hand.js`). When he sets off and you are near, he stops, holds out a hand: "i'm off to the bookshop. come with me?" One tap on "Take his hand". Then your guy walks by himself at his side, to wherever HE wanted to go; the buttons fade; the camera shows both faces, then the way ahead. In rain or snow they share one red umbrella. He tells true things from his diary at the place where they happened (`hhHere`). At the door he says goodbye. Push the stick and you let go. If you decline he waves and goes. **This is the picture people will show.**
Checked: real touch on the button and stick; fall, winter, spring, summer; the 14-day save; a new game (16 minutes: 8 trips, 3 invitations, walks of 127 m and 94 m, one broken off after 14 m). Diary: "Walked to the cinema hand in hand with Sam. It rained on everyone but us."

**B. He sees you** (`src/d-hug.js`). After 15 minutes apart he stops, hops, "Sam!!", rushes over and hugs you, then goes back to his window.

**C. The small door at number 13** (`src/b-door.js`). In his living room is a door exactly his size, no handle. He asks to be measured on the board beside it ("i'm not floating". "...a bit"). You draw the line: Mocha 2026, Sam. Under the dust are four older lines in other hands: **1926, 1951, 1976, 2001. Three say Mocha, one says "on tiptoe!"** "that's my name." "but i only just moved in." Light comes on in the keyhole. Knock, knock.

**D. The rain remembers** (`src/c-puddle.js`). On a wet evening he stops: "that puddle is warm". In the water is the same street in another year, and a small ghost hand in hand with somebody whose face the umbrella hides. "no. that's me. but who is holding my hand?" ... "don't let go yet, okay?"

### Cost
| | draws | triangles | build |
|---|---|---|---|
| umbrella | 1 | 356 | 1.1 ms, at first use |
| door + board | 6 (only inside his house) | 911 | 2.3 ms, 2 s after start |
| puddle | 2 | 504 + glow | 7.5 ms, when made |

Programs 77 dry and 77 with umbrella; 80 at most (Christmas Eve). FL.err undefined and no game errors in every run. Whole-page start time was not measured. One frame looking back at the market from Main Street had 239 draws and 385k triangles (allowed there: 320k): that is the town itself, but this camera looks that way often.

### Honest limits
- For the films I started his trip, placed the player and set the weather by hand.
- By his own free choice he picks the measuring in only about 3 of 100 decisions while you are in his house. It needs a much stronger weight on one evening of the first week.
- Hands part at doors; walking on together inside rooms is not solved. If you get stuck he waits 7 s, then goes on.
- On tight turns the umbrella can cut into his hat; lamp posts can stand in front of a face.
- The pencil in your raised hand is not visible yet. The door stands where his desk will come: agree on a wall with the homes job.
- B and D move him a few units or hold him still (22 s at the puddle), and C holds `G.timer` while the scene runs. I count these as reflexes; the lead decides whether that fits law 1.

## The story: The Rain Remembers
A ghost's sheet keeps his memories, and about every 25 years it goes in the wash. That is why he is so white, why he knows nothing, why he loves rain: it all went into the rain. He has lived here four times, and each time one friend measured him: 1926 a woman with a lantern, 1951 a boy with a paper boat, 1976 Edith Marsh (already in the game: "she used to wave at the ferries from my window"), 2001 **Wendell**. Wendell knows. The armchair he carried over on the first evening was Mocha's own. His parents' letters ("welcome to your new home") get a second meaning.
You are the fifth friend, the one who writes everything down. The next wash is in 2051, so nothing threatens and nothing ends.
**Behind the door:** a linen cupboard. Four folded blankets, four boxes, one empty shelf marked with this year. It fills forever with your walks, photos and chapters. The door is not an ending, it is the place that grows.
Rhythm: at most one clue a week, only when he is with you, always a question more than an answer. Never explain it in a menu.

## Build list
1. **Hand in hand** L. Finish A: rooms and doors via `AG.you` navigation, cheaper camera angles, 60 more lines, crossings, stairs, ferry.
2. **He sees you** S. Finish B, plus fright (thunder, a train horn, a dropped tray) using the startle that already exists, and hiding behind you.
3. **The small door** L. C, then 12 clues over about 3 months, one save field (`S.dr`), Wendell's 2001 scene.
4. **The rain remembers** M. D with four years, three pictures each, one wet evening a week.
5. **Talk to me, not at me** S. Fix the cut in `v2Threads`; one hello per meeting; when you are near, half as many thoughts and twice as many questions; a goodbye when he leaves; raise the beanie (my numbers are in A).
6. **One thing to do together per season** M each. Now: roll a snowman (you push the big ball by walking, he brings the head, it stays for days). Spring: paper boats in the gutter. Summer: naming stars on the Lookout. Fall: hide and seek, he always giggles.
7. **He comes along with you** M. An own act "tagging along", chosen by him, never ordered.

## What NOT to do
- No friendship meter, no hearts to fill, no quest marker for the mystery.
- No "follow me" order. You may ask; he may say "one more page".
- No invitation twice within a few minutes, never while you type or decorate.
- No death story, no sad ending, no note hidden in a wall (a known ghost film does that).
- No long lines about feelings. The hand says it.
