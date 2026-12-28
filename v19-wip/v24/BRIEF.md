# v24: SOMETHING IS ALWAYS HAPPENING (brief of the lead, Dec 28, 18:20 UTC)

S = /tmp/claude-0/s/506499491324/scratchpad · V = S/v23 (finished, read only) · N = S/v24 (here we work)
The owner plays on his phone (390x844), a few minutes at a time, morning and evening. His word on the live version, today: **"Okay, I would say this is fine, but I think it could be even better. I think more can happen. I think we can look at ways to make this 100 times better than it is right now."**
"Fine" is the worst mark this game ever got. It is beautiful, warm, careful, and too quiet. We spent eight rounds on polish. This round is not polish.

## What was wrong with us
1. **Mocha's real mind was never on.** The page can ask Claude (`claude.use('sample')`, words `MIND`, `ask`, `mindThink`, `mindChat`, `mindText`, `tkAI`). The test link never had that switched on, no test of ours ever ran with it, and everything built since December (walks by the hand, invitations, cinema, diary page, January story) speaks only written lines. The lead will switch it on. So from now on **every test runs twice: with a mind (`mind:1`) and without**.
2. **We forbade everything that is loud.** v23 said: no new places, not more often, not stronger, no evening games, few things at once. Those bans are lifted (below).
3. In three minutes nothing big happens that he did not start himself. He walks, somebody says a nice sentence, he presses a button. He never laughs out loud, never runs, never says "wait, what is THAT?"

## The goal, measurable
- In EVERY visit of three minutes, at any hour from 7 to 23, **something begins that he did not ask for**, seen from across the street (people run, look up, point, shout), he can be in it with one touch or just by being there, it has a turn nobody expects, he can change how it ends, and tomorrow something of it is still there.
- In the first **20 seconds** after the opening something moves that makes him want to go there.
- At least **one moment a day makes one laugh out loud or hold the breath.** Not smile: laugh.
- His thumb alone is fun for ten seconds, anywhere outdoors, without any button.
- He can say ANYTHING to Mocha, in the street, and Mocha really answers, remembers it next week, and does something about it.
- Between two happenings there is still air. Calm is what makes it cozy; empty is what makes it boring. A happening is an invitation, never a must; walking away is always allowed and never punished.

## Lifted bans: new places, events every visit, games in the street, running, chaos, crowds, slapstick, weather that does things, a second file that loads later.
## Bans that stay (the owner's own words or law of the house)
- Mocha keeps his exact face, white sheet and proportions: no patch, no hem, never see-through, nothing on his sheet for longer than a joke (snow on his head yes, colour no). Nobody ever sees what is under it.
- **Mocha is autonomous.** Nothing from the player's input writes `G.act`, `G.target` or `G.mode`. What the player says or does leans him (`userBias`, limit 1.2, `ubMention`, `holCands`/wishes of card flow) and he decides. In scenes he plays along because he wants to.
- His character is a guy; calm, boyish. No girl-coded options. No camera rotate buttons. Standard thumb stick.
- Sounds quiet, near only, fading. A happening may be heard a little further, never sharp, never for long.
- No save is ever lost or reset. New things in the save: few bytes, always optional (`S.x24`, one object for the whole round; each card its own key in it).
- Nothing copied from an existing game, film, toy or brand. No photos, no logos. No em-dashes and no "--" in game text. Mocha speaks in small letters, dry, warm, short.
- No name, city, save or picture of the owner in any file. The repo is public. Saves for tests are invented ("Sam").
- No streaks, no scores that shame, no timers that punish, no daily chores.
- **New Year's Eve (Dec 31, 21:00 to Jan 1, 2:00) belongs to `YR`.** No happening, game or new thing starts then. The January story of Emil (card corner, `e-shore.js`, Jan 9 to 29) keeps its evenings; do not tell it, do not use him.
- Nothing is sent, published or committed by anybody but the lead. Stop only processes you started, by the pid you noted. Never a signal to a pid you worked out.

## How we work
- Live build = `N/j0/{test,pack}` (= town-e384e144ef, test link 22). `N/two` = our own copy of all v23 cards; V/two stays as it is.
- Your card = `N/cards/<key>/edits.py`: `python3 -I edits.py IN OUT`, exact replacements that each fit exactly once (look at `N/two/safe/edits.py`), your own block(s) as .js files put before `BOOT.done();// V20 speed: all is built, the clock may run`. Build: `bash N/with25.sh /dev/shm/<key>/a <key>=N/cards/<key>` (35 s). Only a card with a file READY goes into the joined build. Folder in /dev/shm for your builds and raw pictures (lost at a restart), everything that matters in N/cards/<key>.
- After each build `node N/player/dup.js OUT/test/index.html` must say "done 1", `tdz.js` only the four old lines (HH, KR, PU, V2D, "n 4").
- **Player**: `cp -r N/player N/cards/<key>/t`, there `IDLE=600 bash rune.sh PORT` (your ports: see your prompt), scripts by `curl --data-binary @x.js http://127.0.0.1:PORT/`. Look at `mt.js` (a play with a mind), `pl.js`+`go.sh` (free play), `ny5.js`+`goN.sh` (Dec 31). Words: K.open({dir,date,hour,save,ls,dsf,mind:1}), K.start, K.ready, K.adv(sec), K.shot, K.film(sec,every), K.sheet(cols,width), K.stick(dx,dy,sec), K.up, K.tap('label'), K.tapAt, K.drag, K.walk(x,z), K.live(min), K.ev('code in the game'), K.asks (every word that stood on the screen), K.cov, K.dump(name). Time stands still between calls. Saves lie beside it: b28 (Dec 28), b30, f31 (just after midnight), b01, n26 (new game), sb01+mk.js (any January day).
- **The mind in tests:** `mind:1` gives the page a `claude.use('sample')`. By itself it answers with simple valid JSON (`K.fake`). `K.mindFn=async(prompt,opts)=>'...'` = your own answers. `K.mindFn=K.bridge`: each prompt is written to `mind/N.q.txt`, and YOU write the answer to `mind/N.a.txt`, because you are the model: answer honestly as you would to that prompt, then see how it looks in the game. `K.mwait()` waits until all answers are there. Also test: no mind, refused (`{reject:{code:'not_granted'}}`), slow (20 s), nonsense, rate limited. In the real page the model tier is `default` for everything that is read (the platform says: never `quick` for conversation).
- Six browser slots for all of us, four processors: one browser per person, two for a short while. No test over ten minutes in one piece.
- Limits: shader programs 84 (now 77 to 81); no view gets dearer by more than 8 % draws; first load at most 3.12 MB packed (now 3.03). **New: things that are not needed in the first minute may live in a second file** that loads quietly afterwards or when he goes there. Whoever needs more than 15 KB packed puts it there (card `across` builds the loader, words below; until it exists build as if).
- Look at your own pictures, all of them, at full size at the decisive moments. Ask: would somebody who paid for a good phone game show this to a friend? If not: one more turn.

## Words the cards share
- `HAP` (card happen): `HAP.on` (something is running, name or ''), `HAP.may(why)` (may a new thing begin now? asks FLW, YR, HRT, KR, TK, HH, V2D, FSH and the others), `HAP.def({id,...})` to register a happening, `HAP.log` (what happened when, kept in `S.x24.h`). Whoever starts something in the street asks `HAP.may` and sets `HAP.on`.
- `MND` (card mind): `MND.on`, `MND.say(moment,facts,fallbackLine)` gives a line for this moment out of the pocket the mind has filled, or the written line; `MND.mem(text,weight)` puts something the two did together into Mocha's memory; `MND.do` = list of things Mocha can propose in a talk (`{id,label,when,wish}`), every card may add one.
- `PLY` (card play): `PLY.throw(from,to,what)`, `PLY.hit(target)`; `SHT` (card ghost): `SHT.on`; `ACR` (card across): `ACR.load(name)` promise, `ACR.at`.
- A card must run alone: every use of a word of another card is guarded (`window.HAP&&...`).
