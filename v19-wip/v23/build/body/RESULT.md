# RESULT, card "body": nobody is a photograph

Files: `edits.py`, `src/`: `body.js` layer, `game.js` town, `hands.js` places, fire, calls, `say.js` answers. Tools `t/`, pictures `f/`. Films: `f/v4-fire.jpg`, `f/v4-cold.jpg`, `f/v4-talk.jpg`.

## What the sample did not do, and does now
1. **The town never reached the layer.** `BDY.ft` was undefined, so `BDY.feed` never ran in the game: no cold, no rain, no late hour, nobody saw him, no tram.
2. **The 36 passers-by were left out** (one shared mesh). Now they are alive like everybody.
3. **In rooms his guy was frozen**: a room has its own camera. Fixed.
4. **An eye could stay crooked** (found by reading, not seen) when a blink fell between two looks. It is checked now.
5. **Shut eyes in the crowd (old bug):** a picture that was not drawn (menu open) lost waiting face changes. Fixed.

## Points of the card
- **1 Join.** `BDY.quiet` = body classes in which he and whoever stands within 5 units keep still. Tested one by one: `krcine drcine hrcine yrcine fly snwc b35fishing plsing skon lteon`, plus the real lamp scene (4 x 5 s): still every time, no wave. Decision 8(b): it was the habit "stretch"; it is now hands in the small of the back.
- **2 Hands.** Fire, rail, shop window, back of a bench, post (44, 63.6), his hearth, the fire pit from the log. Palm misses .003 to .034 (limit .06). He does it after 4 s. One or two passers-by in sight are led to a window or the rail; somebody stops behind a bench where another sits, never behind him. All six builds reach the rail (`f/rail-crowd.png`, put there by hand).
- **New: the market fire.** There was no fire on the market, so I built one: iron basket, logs, melted snow, between chestnuts and hats, as long as the winter market stands (Dec 1 to Jan 6). Market's own shapes, flame and crackle of the hearths. Up to three warm themselves in the evening; people walk round it.
- **3 Answers.** `BDY.tag(text)`: thanks, no, joke, yes, kind, question. The guy does it, the neighbour takes it in (touched, laughs, thinks, nods). Heavy words, and 75 s after them: no gesture at all.
- **4 Together.** `BDY.all` (once in two minutes): tram bell, ferry, fog horn, Krampus, lamp, train, thrown fish, plane, bursts. Tram filmed, heads turn.
- **5 Night colour.** On the square at 19:00 his jacket keeps 60 % of its daytime saturation (.32 to .33 of .55, measured one step before the final numbers; those are a little bluer). The glow of his own lantern outdoors is .58 of before: beside the chestnut stall it had bleached half of him. Krampus and six neighbours keep theirs.

## Eyes
46 people near (40 with names, 6 of the crowd), five looks from the front, both ends in three quarter and profile, glasses too: `f/eye0-*.jpg`, `f/eye1-*.jpg`, large `f/eyeZ-0.jpg`. I looked at all of them: none is wrong. The first two sets were made before repair 4, the large one (8 people) after it.

## Numbers
- Cost: .45 to .93 ms a picture on Main Street at 17:30 with 15 to 20 people, loaded machine (limit 1.2). Slow phone: `LKX.down` sets `BDY.eco`, then people beyond 10 units keep the kit's pose.
- Draws / thousand triangles, Dec 28 18:00 snow, without and with the card: Main Street 91/168, 96/138; square 109/185, 111/185; Maple Row 155/197, 153/184. Programs 80 to 82.
- Hand in hand: hand to meeting point .076 on average with the layer, .12 without (same run).
- Page +26 KB raw, +11 KB zipped over the start files. Save: nothing.
- Joined game, errors 0 on Dec 28 13:00, Dec 31 23:58, Jan 6 rain, Jan 12 19:00, Oct 20, Apr 20 17:30, Jul 20 new game, and the old save B12 (`FL.err` 0, layer 0). The first four dates ran on the final code, the other four one or two small edits earlier (rail step, how soon a hand returns). Alone on the base: starts, 0 errors.

## For the joiner
- Old lines changed (four, all in patch `T`, all from 4.3): the two night mixes, `tl+=tlC[i]/...` (his lantern counts .26 on people), the comment line `(what is lit stays a little under...` (light on people half as coloured).
- Wrapped: `WKIT.wkPose wkPost`, `setFaceB18`, `w1Garland`, `mb3Frame`, `COL.hit`, `audShot`, `KR.pose`, `p21Care`, `tkPick`, `talkSubmit`, `PX.tick`, `PX.ARMS.talk`.
- In `try{}`: `YR.c`, `OTR.F`, `LKX.down`. A burst may give its place in `YR.p=[x,y,z]`.
- A scene of your own: `BDY.quiet.push('yourclass')`.

## Not done, not seen
- Children skip (6).
- **Never on a phone.** By touch, in real time but slow motion, I walked to the fire and talked to two stallholders: he warmed his hands at the fire as he should (`f/play3.jpg`), the talk works (`f/play1.jpg`).
- Skating: only the class test, my test did not get onto the ice. Bike, bed, postcard, Dec 24 singers, evening stages: not looked at.
- Ferry horn, fog horn, thrown fish, Krampus' roar, plane and bursts as calls: wired, not filmed. The bump: my film shows too little.
- New Year's midnight with 24 people and the layer: not watched.
- Not mine, seen while playing: the card "The lump of coal in your pocket has gone warm" lies over the talk card and stays there (`p21AskCard`).
