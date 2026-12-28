# Card happen: something is always happening

**Files.** `src/1-hap.js` engine and stage words · `src/5-small.js` ten small things · `src/7-when.js` when, the day after, the mind -> `happen.js` (into the page). `src/2-ball.js`, `3-wash.js`, `4-whale.js` -> `far/big.js` (second file, tool of card across, fetched when the opening is over). `src/mk.sh` puts them together, `edits.py` = one own block before `BOOT.done()`, **no old line changed**. `all.js` = everything in one piece for a running page.
**Look at it by hand:** in a test build `__ev("HAP.play('whale')")` (`ball wash whale up step hat fruit roof ducks kite glass tower sleep`). `HAP.au.on=0` stops the clock of the card. Players: `t/` (ports 9821, 9822).

## What he sees (a natural visit on his own street)
- **3 to 8 s after the opening** a small thing. Two carry a window across Maple Row with the greatest care ("careful." "CAREFUL."), somebody or Mocha goes straight THROUGH it. "is there no glass in it?" "there was this morning."
- **20 to 32 s** the big one of this visit. Until then Mocha holds out no hand. Then a small one every 75 to 105 s.

### 1. THE SNOWBALL: laugh, run, decide (winter, Main Street and Maple Row, 35 to 55 s)
"uh oh." The lens swings round him and looks up the street behind his back. A ball, a child behind it: "STOP! you have no NOSE yet!" The whole street runs past him, arms up ("i left the soup on!"). Mocha floats into the middle: "it looks friendly." It takes him, a bench, a street sign, a bin, a mailbox, a fir and up to eleven people. He comes round once per turn, and three times the whole picture is his: "hi." "hi again." The third time he is dizzy and says nothing.
**The thumb runs, the lens flies before him and looks back.** Five endings:
- he steps aside (Main Street): it thunders past, the lens runs with it, over the rail, into the bay. Everybody sits on it like on an island. "he can swim. look at him. nobody told him."
- he leads it into the narrow lane between the phones and the pets (somebody waves: "in HERE! it's too fat for this street!"): PLOP, stuck, everybody comes out like corks
- he leads it to the rail himself
- on Maple Row it brakes, one step before seven ducks. Nothing. "peep." "it stopped for the DUCKS."
- it catches him: he is on it, too. "oh good. you too." From then on the large picture belongs to him and to Mocha in turns.
Then the child comes with a carrot as long as a finger: "...we need a BIGGER carrot." **Three touches: an eye, one more eye, and a nose** (two umbrellas, a traffic cone; a row of loaves comes by itself). If he only looks they do it alone. "tomorrow: the BODY."
**The days after** the head swims in the bay, or stands in the lane or in his street, smaller every day. "my umbrella is one of his eyes. i don't want it back."

### 2. THE WASH: laugh out loud (any street, all year, not in rain, 65 s)
Eight bed sheets on a line across the road (the tram waits politely until everybody can see again). "wind." "MY SHEETS!" They fly, each lands on somebody. Large picture: the first one, blind, "BOO. sorry. boo.", walks into the next one. "sorry." "sorry." Mocha: "so MANY of us." "nobody has eyes. wait." Large picture: one dot. Two dots. "oh. HELLO." He leads the line: "one two three four five six seven. ...eight?" "we were SEVEN." All look at the last one. It looks back.
One touch **Look under it**: there is nobody in it. It bows and goes home over the roofs. "that was nobody. i know him." Or he walks on: "leave him. he is new.", and it may dance one more round. Everybody else comes out. Mocha looks left, looks right, he is the only one again. "you were very good. for beginners."
**The day after** three sheets hang at the side of the road. One has eyes when he comes near, and follows him with them.

### 3. THE WHALE: hold the breath (outdoors everywhere, evening first, a great day, 60 to 100 s)
A long low note. Fog comes up the street. "...do you hear that?" "LOOK UP." Out of the fog, over the street, over him: a whale as long as four houses, grooves along her belly, small warm lights where others have barnacles; under her shadow the lamps of the town go out and come back behind her. "she thinks the fog is the sea."
One touch **Hold up your hand**: she comes down until one eye, as tall as he is, stands before the two of them. "don't blink first." She looks at him, at Mocha, blinks. Cut: what she sees. "hi." Then nobody weighs anything. "my FEET." "now you know how i walk."
**The thumb leads.** Up is always where the lens looks; if a cafe table is in his way a breath of wind takes him back into the middle of the street. She swims above him wherever he goes. At the rail she goes down into the bay and her tail stands over the water for a long moment. If he does not lead her she finds it alone; if he does not wave she looks for a long time and goes. When Mocha sleeps (22:10, tested) a neighbour stands beside him and says the words.
**The day after** one of her lights sits on the rail, or where she looked at him, and breathes.

### Ten small things (10 to 25 s)
`up` everybody looks up, there is nothing ("i have a stiff neck.") · `step` eight seconds the whole street dances one step ("we never speak of this.") · `hat` (**Pick it up**: "it likes you more.") · `fruit` fifteen oranges, he picks them up by walking over them ("please walk ON them.") · `roof` "lovely weath": a heap with two blinking eyes (**Dust him off**) · `ducks` six change mothers and follow HIM · `kite` an umbrella with plans ("i am FINE." "i can see the ferry." "again.") · `glass` · `tower` eight parcels with legs; too near and it falls ("...they were labelled fragile." "it is socks.") · `sleep` after nine: somebody in a nightcap (**Turn him round**: "...thank you, mother."; stand in his way: "good night, wardrobe.")
As long as his thumb rests the lens makes room for both; the first push gives him the street back.

## How it works
`HAP.def({id,on,size 1|2|3,can,*run(h)})`; a play is a generator: `yield 2` · `yield ()=>x` · `yield [()=>x,9]`. `h.each(f)`, `h.at(s,f)`, `h.off`, `h.how` = how it ended, `h.keep` = where, for tomorrow.
Stage words: `who near hire cast free go say look lens cut orbit framed lensOff tag puff ring spot geo add snd shake front`, `p.hz.arm` (up flat fwd wave cheer push high), `p.hz.look`; `mo` / `yo` = Mocha's / his own body somewhere else, drawing only.
**When.** `HAP.may(why)` (reason in `HAP.why`) asks flow, lamp, rides, rooms, papers, other cards, New Year's Eve (nothing from 20:36 on Dec 31 to 2:06). **One big thing in a visit, whoever makes it** (ghost, play and grow ask the same door: `HAP.may('big')`), eight seconds of air before it, forty after it. A big one never again within three days, a small one the longest ago first; the whale never within nine days, for sure after thirteen, and in the evening if there is a choice. A new game: small after a minute, big after four. After 15 minutes with the phone away it is a new visit.
**Laws.** Nothing writes `G.act`, `G.target`, `G.mode`; at the end `G.x/z` = where he was seen last (as New Year's Eve does). On the ball his head always points up and his hem is pressed into the snow. Own bubbles (15.5 px, never outside the picture, never on one another), all others are silent while a big one runs. No shop door swallows him by accident in the middle of a big one; who pushes for two seconds goes in.
**The mind.** `HAP.askMind`, once a visit, tier default, kind `next`: gets the three plays, gives new shouts, new words for Mocha and one twist. Checked (length, signs, no dashes, small letters), else our words. Seen running with an answer I wrote to the real prompt: "it said it was full!", "whose idea was winter?", and everybody wore nightcaps (`hats`). Also built, not seen: `snow_up`, `hop`. Only named: `slow`, `lights`. At the end of each big one `MND.mem(...,3)`.

## Words I offer, words I need
Offer: all of `HAP`; `HAP.on` = words for what is going on (for the mind), `HAP.id` = its name, `HAP.NEWS`, `HAP.log`, `S.x24.h` / `.t`. Need: `ACR` (used), `MND.mem` (guarded).

## Costs
Page +21 KB packed (gzip), second file 29 KB packed (fetched when the opening is over; without a net the ten small things go on alone). Programs: 80 before, 80 to 81 while it runs. Draws / thousand triangles, all passes, 390x844: Main Street at noon before 219/260, during the snowball 84/78 to 244/265 · Main Street 19:12 before 247/420, during the whale 73/79 to 238/414 · small things 114/146 to 157/180 (before 203/230). So nothing gets dearer: the lens looks up, or the ball hides the street. Save: under 600 bytes (`S.x24.h` one short line for each play, `S.x24.t` three).

## What is only sketched
- The twists `slow` and `lights` are named in the prompt and do nothing yet. `snow_up`, `hop` are built, never seen.
- `HAP.may('big')` is only kept by cards that ask: I built the door, the others have to use it.
- The third dizzy turn uses only half shut eyes and a wobble; he has no dizzy face of his own.
- "Give him a face" is three touches; he cannot yet choose what the nose is made of.
- Nobody can be pulled off the ball while it rolls.
- `HAP.may('small')` has no list of quiet hours of its own; `sleep` is the only play that belongs to the night.

## What the full version would contain, most valuable first
1. **Nine more big ones, so that a month passes before one comes again** (three now means: a big one every third day in the same season). My list: the tuba that rolls down Main Street alone and is answered by the ferry · the lights go out in one half of the town and the two halves visit each other · the heron takes the hour hand and it stays ten past four until somebody climbs up · the Gazette prints that he has a birthday (he has not), and everybody comes · the big tree goes for a walk · Krampus is stuck in a door · forty cups on one tray · a second Mocha (it is Wendell under a tablecloth) · the tide goes out much too far and one can walk to the boats.
2. **Ball, wash and whale go on**: the body on the second day, the head on the third (he builds it with the child, it stands until March); the eighth sheet comes back on a foggy night, alone, and wants nothing; she comes back in summer with a small one.
3. **Twenty more small ones**, among them ten for indoors (the café, the record shop) and five for after nine.
4. For spring, summer, autumn: the ball is wool in October and a melon in July.
5. Neighbours with names in the leading parts (now: the anonymous crowd), each with one line of his own.
6. The mind writes a whole small play a week out of the stage words (who, where, three acts, an ending he can change), checked by the engine before it runs.
7. Photo of the moment, offered afterwards, with his face in it.

## What I do not like myself
- On the ball he himself stands as calmly as at the tram stop; he needs a pose of his own (arms out, mouth open).
- Between the splash and the first eye the picture in the bay is still for about four seconds.
- The people are the crowd: nice faces, no names. It would be twice as funny if it were Gus and Mabel.
- The wash in winter light is a little brown; in July it looks better.
- The belly of the whale is one large quiet surface; by day against a white sky she is weaker than at night.
- In `ball` and `whale` the lens is not in his hand for pieces of 2 to 10 s (the thumb still walks).
- Who takes no part and stands right before the lens is simply not drawn; at the edge of the picture one can see somebody vanish.

## Seen running on the final build (Dec 28, 20:36 to 20:45, page errors 0, `HAP.err` empty)
Paper, sheets, head and light on the day after (three traces written into a test save by hand) · the wash on Main Street while the tram waits outside · a natural visit of four minutes on Jan 9, 12:12: the hat after 3 s, the wash after 34 s, then quiet. On the build ten minutes older, with the same plays: the whale led all the way to the water with the thumb (Mocha was away on a trip, a neighbour took his part), the ball that catches him, all three touches. On older builds of the evening: three more endings of the ball (into the bay by itself, the lane, the ducks; the fifth, he himself leads it to the rail, was never reached in a test), whale alone / not led, both endings of the wash, all ten small things, map opened and mode changed in the middle of each big one.
Pictures: `best/1` to `8`.

## Not proven
The joined page of all six cards with this last version (before: 3.18 MB packed, over the 3.12 limit; mine alone 3.10). No phone, no Safari, no ear (sounds are written by the rules of the house, low and near, never heard). Frame time on a slow phone: the wash moves eight cloths of 441 points, the whale 2,800 points every picture. The nine-day calendar of the whale over real weeks (only read, not lived). `snow_up`, `hop`. Coming back after 15 minutes. A ball that begins while he stands in the narrow lane. Mocha called out of a room into a play (written as New Year's Eve does it; seen once, in the café).
