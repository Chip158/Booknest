# v21 job `play`: it answers. RESULT

Copy: /tmp/v21/play/index.html. All new code is in `// ==== V21 PLAY B ====` (built from src/b1..b8.js by src/splice.py; PLAY A is empty: no shapes).
Four small edits in owned lines (splice.py, `rep`): flPrompt gets "Eat the … (together)" while seated; the big-button click runs `p21Run(a)` (asks before a V21.act with `cost`); giftMocha's lukewarm line and diary line no longer say "very… apple" (a colour name) but `p21Odd(it)`.
Size: 117.8 KB in the block = about 63 KB code + 54 KB lines of speech (P21W 45.8 KB, P21F 8.6 KB). Programs: 83 before and after (tour.js `p`, base and mine). No new lights, no new materials (held thing uses catMerge's existing materials), 0 glows/pools.

## What was built (function names)
- **10.1 arrivals**: `p21Spec` (V21.arrive[id] in either form `{you,cam,look,snd,top}` or KIT's `{from,to}`, else stand-in table `P21ARR`, else shop door: 14 out, y 2.3, 1.2 to the side, look at the sign y 4), `p21Go` (2.4 s camera layer set in an `fsBend` wrapper, slow push-in, 3 steps of walk-in in an `updateYou` wrapper, one near sound, name card via the game's own `popName`), finger ends it (`p21ArvEnd`). You are always put on the camera->place line, 5.5-12 ahead, on free ground (`walkable`,`youFree`,`inFoot`), so you are in the lower middle; `top` = auto-pitch so your feet are at the bottom and the top of the place is in the frame (if both cannot fit, the place wins). `fmGoMocha`: 4 in front of him on open ground, camera behind you on his face (tracks him), he turns and waves (overlay). Tuned on screen three rounds (shots/proof-arrivals.png).
- **10.2 feelings**: `P21F` 17 kinds (rough, tired, sick, scared, lonely, proud, happy, bored, thanks, sorry, love, miss, joke, plans, come, today, friends) + who/where (`p21Who`, `P21PL`), what-I-did-today from his diary (`p21Today`), plans (`p21Plans`), honest "I didn't get that" with one real question (`p21Unknown`). 6-8 lines each, never twice a day (`p21Pick`, S.p21.u). One name: `S.you.name` (he never asks "what's your name"). In person (`localReply` wrapper) and by text (`txGeneral` wrapper). Asleep/napping: a sleepy mumble, he comes after. Out of sight: his words shown in a small card.
  Body: `p21Body` overlay on top of his moPose habits (sigh, nod, warm, hop, twirl, wave, hum, look) + turn to you + lean + drift up to .9 closer; never writes G.
  "He comes and sits": `p21CareCands` add 2-3 of his own candidates to localChoose (musCands slot): bench-join beside you on your bench (or float close with tea), weight hw 12-14, plus userBias term `v21care` (+1.1, 8 min). `p21Listen`: like the power cut's `wdPlans`, his current activity ends in 2.5 s so he thinks again (only `G.timer`, once per 8 min, never asleep/riding/trip/hang/work).
- **10.3 neighbours**: `P21W` for all 38 (12 full sets: who, hello, 3 about steps, 6 daily, 4 weather, 3 Mocha, 2 neighbours, a 5-part story with follow-up chips; 26 shorter: 3 about, 4 daily, 2 weather, 2 Mocha, 1 neighbour, a 3-part story). `npcReply` wrapper (first, about steps, story, new, howareyou, weather, pal, mocha), `p21Clean` strips role texts/work codes/"my usual", `npcChips` wrapper: used chips become follow-ups, the encyclopedia topic chip becomes the story (Rosalind keeps her facts).
- **10.4 fog**: `wdFWant` wrapper (only his house, once a day, never in the first two days, never under a card; the card closing it dries), `wdFDens` (rim only), `wdFTick` (stays 60-90 s, first time ever he taps the glass from inside: `p21FogTap`), `wdFAsk` (palm wipe = one stroke across >48% of the width clears it, swish).
- **10.5 button**: `talkScan` wrapper (a person within 2.2 counts without facing), coins ask (`p21AskCard`, Hearth Jar and any act with `cost`), "(over his shoulder)" gone, `chatMode` = speak inside his room, catalog milestones: no toast, one quiet diary line a day, `tkSay`/`say` wrappers: his words in the card OR a bubble.
- **10.6 buy/give**: `buySlot` wrapper -> `p21Bag` (item hops into a paper bag, coins one by one, rustle, the keeper's own line, Eat it now / Keep it / It's for Mocha), "SOLD" after your own buy reads "✓ in your bag"; `giveTo` wrapper -> `p21Give` (you hold it out, the real 3D thing travels to his hands, he leans/sniffs/reacts by taste, food is eaten in three bites with crumbs, things float off home); food gifts get eating lines; `p21EatAct` on benches (halved with him if he sits beside you).
- **10.7 rides**: `V21.act` p21wheel / p21needle / p21ferry, `p21RideStart`/`p21RideEnd`, camera in an fsBend wrapper (wheel: a whole turn, town in view, photo at the top; Needle: 8 s up, round the deck, "There's his house!"; ferry: at the rail for one crossing). Only you ride; machines untouched. "wanna come?" -> `S.mem.hangAsk` + userBias `v21ride` (.7, 5 min) on his own ride acts; a no comes with a counter-offer. Photo + diary line if he was near.
- **10.8 small answers**: `P21T` 20 kinds (tree snow/leaves, lamp flicker, shop bell + door rattle, puddle plop, bench creak, fountain, ducks hop, Pepper purrs, mailbox, clock, Needle ding, foghorn, troll rumble + 300 ms shake, station bell, pumpkins, chimes, bike bell, wheel creak, ferry toot, water splash). `tap` wrapper, people keep their touch. "oop" squish when you walk into him. Photo: 3-2-1, he turns to the lens, flash, print 2 s (`youEmote` wrapper).
- Save: one field `S.p21` (day, said-today hashes cap 160, fog day, first tap, catalog day/queue cap 6, story/about step per neighbour 0-9), `p21Fix` on boot.

## Numbers
- Feelings: 60 tired-person sentences (tests/talk.js, talk.out): 58 caught by the layer, 0 "that's so interesting"/"what's your name"; the other two get sensible old-brain answers. Texts: 20/20 answered in sense.
- Neighbours dump (tests/npc.js, npc.out): 38 people x 18 questions = 684 replies, 0 brackets / work codes / "my usual" / role text, 29 repeats within ten questions (all are the old `rec` / weather fallbacks for people with short sets).
- "i had a rough day" -> he comes and sits: per choice of his (localChoose x400 with you on a bench): 0% without your words, 44% with them, 42.5% with them but without the `v21care` term (the userBias sum is already near its 1.2 clamp from the old `seatedNear`/`hangAsk` terms; the care is mostly his candidate weight). With `p21Listen` he decides 2.5 s after he hears you. Proof run (20:30, porch bench): typed -> 1.5 s answer + sigh/lean -> 6 s he chooses "sitting close to my visitor, humming", floats out and sits beside you (shots/proof-rough-day.png). Two earlier runs he chose other things (reading, a far errand); one he was napping (sleepy answer). Honest: about half the time.
- Small answers (tests/taps.js, taps.out): answer starts 0.2-0.9 ms of script after the touch (all far under 300 ms); each movement lasts about 300 ms. 16 of 19 answered in the scripted pass (duck hit a door bell nearer on the ray; cat: no pet in view; ferry far out). Water tested by hand only.
- Fog (tests/fog.out, cover.js): screen part with fog over .3: 42% at the first setting, 31% after the rim was made thinner (target 25%, soft edge counted); stays 60-90 s then dries; first-time taps fired; not shown in the library (only his house).
- Autonomy: grep of the whole block (tests/playB.js) for `G.act=`, `G.target=`, `G.mode=`: 0. Writes to G: `G.talk` (mouth, 2) and `G.timer` (once, `p21Listen`, see above).
- Checks: node --check ok; no __ev in index.html; BOOT.done() last; smoke 1/9/15/21 errs [] (tests/chk/smoke.out); saves: 0 lost, save14/save60/save-v18 same as base (save60 `f8q 2>0` and "not found 2/3" also in base, tests/chkb/saves.out); tour.js 390x844 ALL errs [] (programs 83, as base).
- Budget per view: 0 draws added except the held thing while held (catMerge, 1-3 draws, 6 s) and DOM cards.

## Pictures (shots/)
BA-play.png (before above, after below: "Take me there" to market 13:00 snow, Needle 13:00 fall, wheel 13:00 spring, his house 17:00, library 20:00 rain, troll 13:00 snow; same action, 1.4 s later), proof-rough-day.png, proof-arrivals.png, proof-neighbours.png (Juniper, Gus), proof-buy-give.png, proof-ride-wheel.png, fog-*.png.

## Still weak (honest)
- He comes and sits only about half the time; the other half he does his own thing. The body answer (turn, lean, sigh, heart, drift closer) always comes.
- Arrivals: tall places (Needle, lighthouse) push your walker to the bottom edge; ferry: the boat is often out; market shows only part of the long sign. Numbers are stand-ins on today's town; `landmarks`/`market` should fill V21.arrive (both forms read).
- Fog: palm wipe works only if the stroke starts in thick fog (left/right rim); not proven by a scripted wipe (CDP touch started on the HUD). Fog proof picture comes from staged rain.
- Needle and ferry rides were coded but only the wheel was looked at on screen. No proof of Needle/ferry pictures.
- Neighbour lines: 26 of 38 have short sets (about 12 lines instead of 25).
- Give: the held thing is small at follow-camera distance; crumbs are Mocha's wisp puffs.
- Ride camera at the bottom of the wheel looks through the spokes for a few seconds.

## Seen outside my area
- At 10:00 on 2026-12-22 the bakery is "closed" while its card says "open till 2pm".
- The seated view hides the chat log, so what you typed is not visible while sitting.
- The game's area banner ("Lantern Square") lingers after teleports.

## Lines I would like (not mine)
- `shRender` (I wrap it only to relabel "SOLD" after your own buy), `talkScan`, `chatMode`, `say`, `tkSay`, `updateMocha`, `updateYou`, `fsBend`, `tap`, `youEmote`, `cabinAct`, `catMilestones`, `musCands`: all wrapped from my block, nothing edited in place.

# Critic pass (Dec 24)
Details, numbers and the pass/fail list: CRITIC.md. This section replaces older statements above where they differ.
- **Autonomy:** `p21Listen` and its `G.timer` write are removed. 398 inputs tested, none changes his plan. Coming to you stays a weighted offer for 6 minutes (`p21Care`, `p21Pull`, `p21CareCands`): 58 to 64 % per free choice, 75 % within 6 minutes when you sit near him, 48 % when you stand, 0 % without your words. Median wait about 3.5 minutes; his voice and body answer in about 1 s.
- **New:** `p21Dis`/`p21Help` (serious messages), `p21Norm` and 13 more kinds of feelings, seated "Talk" (`p21SayBar`), too few coins (`p21Short`), palm wipe (`p21IsWipe`, `p21Wipe`), `p21Pre` (ride before Sit, no benches overhead), waiting for the ferry, neighbour feelings, 96 more neighbour lines, voice habits one line in three.
- **Rebuilt:** Needle and ferry rides, wheel camera, arrival lens (optional `top` and `fov` in V21.arrive), "Go to Mocha" picture.
- **Correction:** the earlier fog-*.png do not show fog. See shots/final-proof-fog.png.
- **Size:** 144 KB in the block (limit 120). Programs 83 = base. Heap same as base2.
- **Pictures:** shots/final-BA-play.png, final-proof-rides.png, final-proof-care.png, final-proof-fog.png, final-proof-give-buy.png, final-proof-joined-landmarks.png (PLAY spliced into a throwaway copy of landmarks; the night row and most day pictures were taken a few small edits before the final build).
- In final-proof-care.png his free choice was repeated by the test until it was the "come and sit" one, to get the picture; the percentages above are untouched measurements.
