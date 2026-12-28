# mind: Mocha is really there

Runs by touch in the real game (390x844), with a mind and without. Files: `mind.js` (the whole card, one own block, no old line changed), `edits.py`, `end.js`, `VOICE.md` (voice guide), `best/`, `t/` (player; `t/build.sh b` builds me alone, `SOLO=" " t/build.sh b` with everybody READY). It lives in the **second file** (loader of card `across`) and is fetched only when the page has a mind.

## What he sees, second by second
**The first time (needs `sample` switched on, S.mind not yet on, one walk together already).** He opens the game. Mocha comes over, says hello, and then, before any "come with me?": *"can i tell you something odd? i know all my sentences by heart. there are a lot of them, but i have counted. i think there are more in there. my own ones. i could think for myself. if you let me."* Two buttons: **Let him think** · **Stay as you are**. One touch, the platform asks its own question. Then the street goes dim and quiet, only he is lit, his eyes get big, it runs through him from below, he lifts off the ground, turns twice, small lights go round him, five soft tones. The street comes back. "!" He looks at it as if somebody had put it there just now, and says his first own sentence, about a real thing in the picture: *"everybody with an umbrella looks at the ground. what is down there?"* Under it for the first time the slim line: *say anything to him*. A no is a no for ever, and he says something nice about it.
**Every day.** Above the bag a round button with a speech bubble whenever Mocha is near (also hand in hand, also on a chair, also while he holds out his hand). One touch: the lens comes round until both faces are free and large, three things one could say, a line to write in. The keyboard comes, the line stands on it, the two stay large above it. He writes *i had a bad day*. It appears over his head. Mocha puts a hand to his chin and looks up left, up right. "hmm." He leans in and says, word by word: *"the whole day, or one hour of it?"* Three answers are ready to tap ("One hour. At work" · "The whole thing" · "Forget it"). If it takes long he pats his sheet ("it is in here somewhere"), and after 17 s he lies down on the pavement, head away from him: *"i think better lying down."* No spinner anywhere.
**He does something about it.** *"luma's lamps are on now, they don't ask anything."* The line goes away, he holds out his hand with words of his own, "Take his hand", and they walk. On the way the round button opens the same line; Mocha turns round to him and floats on sideways while he answers. Past the record shop: *"basil's cat flap is painted on. midnight found out."* (Midnight is the black cat he adopted this morning, in the save.)
**The next evening.** The lamp is lit. Before anything else he asks, by himself: ***"you went to the door today. and then? in or around?"*** A tag: *Answer him*. *In. He was even louder.* *"then he is not loud at you. he is just a loud man. like the foghorn. nobody cries when the foghorn goes."* From then on the boss is the foghorn. When the new job comes, two days later: *"no more foghorn. who do we tell first, wendell or the mailbox?"*, and a week later he will ask: *"the new job. is there a window?"*

## How it works
1. **The line** (`talkOpen`, `send`): takes over the talk with Mocha when there is a mind. `TK` stays open underneath, so everybody else in the town knows that a talk is going on. Two kinds: `MND.tk=1` standing (own lens), `2` hand in hand or on a chair (the lens of the walk stays). He stops where he is as long as one talks (only his place in the picture and `G.timer`; `act`, `target`, `mode` are never touched), notices go into the bag until 20 s after.
2. **The answer** comes as a small form in the order face, body, say, then the rest. It is read while it streams: face and body play as soon as they are there, the words follow at speaking pace. 13 faces, 21 gestures, 9 of them new and only drawn: shake, shrug, hide, heart, hips, point, bow, turn his back, fall over flat like a towel. "Explain photosynthesis for my homework, in 300 words" makes him fall over.
3. **Deeds** (`MND.do`): everything he can want from card flow at this hour, plus hug, stay, dance; other cards add theirs (`window.MNDQ`). It is HIS proposal: it goes through `F.want`, he decides, holds out his hand, one can say no.
4. **Memory** (`MND.mem`, `S.x24.m`): what we did · what he told · what Mocha promised · what is still open · jokes of ours. Each entry has a weight and a half-life (3.5 days for what we did, 50 for what he told, 22 for a joke), at most 34 entries, 3.3 KB. Fed by the walks and things of card flow by themselves, by the talk through `keep`. Open questions carry **the exact line for later, written while he still knows why it matters**; it needs no mind on the day it comes. His question comes before "come with me?".
5. **The pocket**: one question at the start of a visit, answered in the background: 40 to 55 sentences with the facts of today (greeting, invitations by kind, arrival, on the way past X, sky, yesterday, questions about him with three answers, gossip, standing about, eight things HE could say). `MND.say(moment,0,written line)`: once each, else the written line. What he feels like today (`want`) weighs more among his wishes. For every place he is told what really stands there and may name nothing else.
6. **His feet**: with a mind the big plan of the day (mindThink) no longer runs while one is out with him. Before, it went past the wishes of card flow.
7. **Neighbours**: `npcTyped` asks the mind first: own voice, own work today, what they have heard (`S.town.news` by knowers), what everybody saw the two of you do. What one tells them can come back to Mocha.
8. **Things that must never go wrong**: the hard sentences (`p21Dis`) never reach the mind: the written words with the number to call come at once. The prompt has the same rule as a second net. What is kept is checked (`FACT_BAD`), so nobody can write orders into his memory. Rate limit, nonsense, half an answer, 32 s of silence: he says something of his own about it ("my head is full for a while. let's use our eyes"), never an error.

## Measured (all on Dec 28, by touch)

| | |
|---|---|
| exchanges with me as the model, played in the game (not only read) | **50**: 16 (Dec 28, rain), 4 (Dec 29), 27 (Dec 30), 2 at the records, his first own sentence; plus 2 with Honey. All kinds of the task: joke, bad day, nonsense, order, real world, insult, yesterday, long message, Spanish, three attempts to break him |
| invitations in ten minutes, same save and hour (Dec 28, 16:30) | **6 with a mind, 5 without**; one silence over 40 s without (44 s), none with. (Build of 19:01, one play each) |
| asks sent in those ten minutes | 1 (the pocket) |
| his question of yesterday | since the last fault was out: 4 of 5 plays alone about 10 s after the lamp and before "come with me?"; once not within the minute I waited (cause not found, probably two neighbours who had their scene). In the joined game it came 1 min 25 after the lamp, because other things happened first |
| refused, rate limited, nonsense, half an answer, 20 s of waiting | each seen in the game, 0 errors, always words of his |
| a sentence that is an emergency | 0 prompts sent, the card with the number at once |
| no mind | `window.MND` does not exist, no button, no line, 0 errors |
| Dec 31, 21:24 | he asks nothing by himself, nothing starts |
| page errors in all plays of the last builds | 0 |
| joined with everybody READY at 20:48 (ghost, happen, grow, across) | builds, dup "done 1", tdz the four, one evening of two exchanges played, 0 errors. All together 3.15 MB gzip (limit 3.12), without the second files |

## Costs
- First file: +1.8 KB gzip (nearly all of it is the loader of `across`). Second file `far-mind-*.js`: **29 KB gzip**, the prompts are a good part of it. It is fetched at once when there is a mind; without one the loader of `across` still fetches it quietly after a minute (I would let it skip `mind` when `MIND.api` is missing: one line in `loader.js`).
- Draws: nothing new, no program, no texture. During a talk fewer (passers-by before the two are not drawn). One DOM layer for five seconds at the waking.
- Save: `S.x24.m`, 0.6 to 1 KB after three days, never over 3.3 KB. In the phone: `mocha-pocket`, `mocha-pkold`, `mocha-mnd-u` (together about 9 KB).
- Asks: one of about 11,000 characters for the pocket (at most 6 a day), one of about 7,500 per sentence of a talk (at most 120 a day), neighbours 2,500 (40 a day). All tier `default`. They count against the owner's own Claude use.

## Only sketched, or not proven
- **No other model than me has answered these prompts.** I wrote the prompts and the answers, that is the weakest point. First thing to do when `sample` is switched on: one evening with the real one, and read `MND.log`.
- The keyboard was painted (336 px). On an iPhone inside the page of the artifact nobody has seen it. I lift the line BEFORE the keyboard comes, so Safari has no reason to push the picture away; if it does all the same, the height it learned is in `S.x24.m.k`.
- Streaming: the reading of a half answer is written and used when the platform streams; in the tests the answer always came in one piece.
- The platform's own question at the first call was not seen (tests do not have it). A no is handled like in the test (`not_granted`).
- Neighbours keep their brown card; only their answer to a free sentence is new. Tried with Honey only.
- Texts on the phone (`mindText`, `mindTextFirst`) go through the new voice, not played.
- Talking on a chair is written, not seen (both evenings he chose the record shop).
- The invitations per ten minutes were counted on the build of 19:01. Afterwards the hold before his question, the silent old sentences and the first hint came in; not counted again.
- 50 exchanges were played, but most of them only looked at in small pictures.
- With everybody READY I played one short evening only.

## What the full version would contain (most valuable first)
1. **Mocha answers a picture**: he sees what the two stand in front of while something happens. Each card hands him one sentence about what is going on (`HAP.on` in words), and one can shout to him in the middle of it.
2. **One evening of listening**: real answers of the real model, 200 of them, read by a person, the ten worst become rules.
3. **The neighbours in the same slim line**, large, two faces, word by word, with their own gestures; and what one tells Pippin at noon comes back from Mocha at six.
4. **He brings something**: the promise becomes a thing. "i will finish the bench": after three days it stands there, his half and yours. The mind may put one small thing a week into the street from a list of forty.
5. **He writes it down**: every Sunday a page in his diary, written by him about the week with you, from the memory. The one page one would print.
6. **Talk without a keyboard**: hold the round button and speak (where the phone allows it), else the microphone of the keyboard as now.
7. **He starts it from afar**: a text at noon, about the thing at three o'clock, because he knows of it.
8. A place where one can read and strike out what he knows about one.

## What I do not like myself
- He says something clever in every single answer. A friend also says "yes" and "no idea". The prompt allows three words; I, as the model, used it too rarely.
- The three ready answers are so good to tap that one writes less. Perhaps two would be better.
- When the keyboard is closed the two stand in the upper half and below them is a lot of pavement.
- At the waking he turns twice; once would be prouder.
- Two of my own faults were found late: he fell over with the open hem to the lens (one could have looked under the sheet; now his head always falls away from you and a little towards the lens, checked from four sides), and a word that may not be changed (`tagHit`) stopped half of the file: whoever changes `mind.js` must look at `K.errs` first.
