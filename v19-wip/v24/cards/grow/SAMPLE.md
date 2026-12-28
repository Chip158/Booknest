# grow: THE BOAT THAT DOES NOT NEED WATER
Mocha has a drawing in his drawer: a boat, and above it a very big sheet with a face. "i float because of the sheet. so: a bigger sheet." It is built on Corner Green (lot L9, between Wendell and the cemetery, seen from his own door), in eight visits. At the end he draws two eyes and a mouth on the biggest sheet of the town with his own finger, and it opens its eyes. From then on it wakes every evening and carries him, Mocha and whoever waves over the roofs.

Everybody in town thinks Mocha has forgotten that boats need water. That is the joke for seven visits and the turn on the eighth.

All eight steps run by touch, not only the two that were asked for.

## What he sees, second by second

**1 The drawer (90 s).** Mocha sits in the snow behind a whole drawer: "i brought the drawer. the drawing is at the very bottom. i did not want to look alone." He pulls things out with the thumb and throws them over his shoulder (a striped sock: "i have no feet. long story"; the good spoon; a smaller drawer: "we do not open that one"; a duck that was supposed to guard it). At the bottom a folded paper, "FOR LATER". He opens it: crayon, a boat, WATER crossed out, two figures. "that one is me." "that one is somebody. i did not know who yet." Tea was spilled over the hull: he says what it looked like (long, round, proud) and the crayon draws it. Then the two lift the keel (hold the thumb), let go, thump. Wendell over the fence: "That is a boat." "yes." "The water is down there." "yes." "Hm."

**2 The ribs (40 s).** Nine ribs hang at the stern like a shut accordion. He swipes down, walks backwards with the rope, they run along the keel, clack clack clack, Mocha rides on the first one: "faster". They stop. He does not. He sits in the snow up to his eyes: "i did not stop".

**3 Knock with Dale (60 s).** Dale the beaver knocks a rhythm, he taps it back, a plank is on. Six planks, six rhythms. No right or wrong: who is off gets "Jazz." At the fourth plank Wendell's wall knocks back. At the fifth Mocha is gone: he is inside, only his eyes look out of the last gap ("it is very good in here. like a cupboard that knows where it is going"). At the sixth a shovel somewhere and the ferry answer too.

**4 The paint (60 to 90 s).** Eight pots, his thumb. He really paints the hull, stripe by stripe, over and over, any pattern; the picture follows the thumb; Mocha dabs where he is not. Then Gus: "THAT IS A BOAT." and leans on it. "gus. it is wet." In the hull stays the shape of a bear, for good. On Gus's back stays the colour, in the town too, for three days. Nobody tells him.

**5 Who stands in front (40 s).** Captain Barnaby: a ship without a figure does not know which way is forward. A goose, a star or a snail; he screws it on with a turning thumb. "she is getting dizzy."

**6 Forty sheets (60 s).** They come with the washing over the arm, he throws it up, the pole catches it. Each of the forty neighbours has one sheet with an own pattern and an own sentence (a tap on the cloth, any day: whose is this?). Wendell: "It is brown. It is a perfectly good colour." Krampus: "NOT A PRESENT. TAKE IT."

**7 The name (30 s)** written with the finger on the board. Wendell: "What does it say?" "its name." "...Yes. It looks like one."

**8 The face (2 min, after sunset).** Seven neighbours in a half circle. "Citizens. This is a boat." "On a lawn." Mocha takes the pole away, the forty sheets fill with air. Up there, before a white wall of cloth, he draws eyes, then a mouth. Mocha knows where the cheeks go: boop, boop. Then everybody waits. "hm." "It is a sheet." And it blinks. It looks left, right, at him. Gus: "IT LOOKED AT ME." It breathes in: "hoo". A hiccup, the boat jumps a hand high. Wendell takes the rope: "Somebody should tie this dow". And up it goes, with him on it, the tea still in the other hand. "Oh." "Hm." "I would like it noted that I did not agree to this."
Then the thumb steers. Wendell swings on the rope as one steers ("Stop that." "...Again."), and through tree tops ("Tree." "That was also a tree." "You are doing this on purpose."). Down again: "I am going home. ... What time does it leave tomorrow?"

**From then on, by day** it sleeps on its trestles, breathes, snores very softly when one stands near, eyes shut ("Boop it": it looks). A tap on any patch says whose sheet it is.
**When the lamps are lit** it wakes and goes up on its rope over the green and hangs there glowing like a lantern as big as a house, and it turns its face to him wherever he is. Who stands still in front of it looks up: the lens lifts a little until the face is in the picture, and comes down with the first step (`best/08`, first picture: that is the picture I would show first). Once an evening it goes round over the roofs by itself: the first time it comes near the lens turns to it once, and over the ridge of the plant shop looks an enormous friendly face. It hoots.
**"Wave to it"**: it stops above him, breathes in, and he flies up, out of the middle of the street, legs kicking, Mocha turning somersaults beside him ("i did not even have to float"). Then the thumb pushes the boat as it pushes him in the street. Its face looks at him while he steers; who lets go for five seconds comes near, sees the two of them on deck, and it bends its head down before the lens: "hoo?". Down there neighbours swing lanterns (other three each time). Over them it breathes in, they come up through the air: "i brought scones! i dropped the scones!" · Captain Barnaby: "Forty years on the water. Never once OVER it." · everybody cheers for everybody. When it is full, the long way home.

**The town takes his colours.** From the night after the painting one lamp post more every night wears a ring and a little flag in the colours he painted with, first round the green, then down Maple Row, Main Street, the square, week after week until all of them have one. Nobody has done it. On the newest one hangs a tag, "A new flag": "It was not here last night. Nobody did it. Everybody has been asked." · "One more. Wendell stood at his window until ten. He saw nothing. His thumb is not dry yet." It is counted from the day of the painting and costs no byte.

**The first evening** (nothing built yet): the drawer in the snow, the drawing, the keel (90 s), and there is something standing on the green that was not there before; by the next evening ribs and planks. With `GRW.set(8)` the whole flight at once.

**Before it begins** a drawer stands in the snow on the green with a sock hanging out. Is Mocha not there: a note, "Do not look without me. It is at the bottom. -M". One step in the morning, one in the evening: four to eight days until it flies.

## How it works
One block, nine files in this order: `1-ship` (save, hull from a formula, planks, paint, board), `2-ghost` (forty patterns, cloth, face), `3-stage` (scenes as generators, lens, guests, slips of paper, touch, all hooks), `4-steps` (1, 3, 4), `5-open` (8, the rope), `6-fly`, `7-more` (2, 5, 6, 7), `8-town` (tags, rest, tap on a sheet, wish of Mocha, switches), `9-round` (evening round, being lifted, words for `MND`).
- The hull is one formula with three sets of numbers; planks = how much of it is drawn. Paint = 64 x 12 cells, each a dab of brush; what he sees is what is saved.
- The cloth is 2 x 931 points moved by hand every picture; the face is a second skin before it. Eyes are told apart from what he drew (one, two or three), so whatever he draws as eyes really shuts, opens, looks and sleeps. A closed loop gets white in it, what lies in the loop is the pupil. When it hoots any mouth is round for a moment.
- Neighbours in the scenes are their real looks made a second time (`WKIT.wkMake`); the real one is not drawn as long.
- Nothing writes `G.act`, `G.target`, `G.mode`. Mocha is only drawn elsewhere, as in the seaplane. On a day when a piece is due he wishes to go there (`musCands`).
- `S.x24.g`: with the example paint, name and face 330 bytes, my tests 250 to 450; the limits in the code allow about 2 KB if somebody paints every cell another colour. Fix on load and union of two phones.
- There is a small x in every scene; who leaves finds everything as it stood before, and the step waits.
- `HAP.on` is asked and set (in words), the evening round asks `HAP.may('big')`, `MND.mem` gets one sentence for each step, `MNDQ` two proposals. All guarded.
- New Year's Eve from 20:00 to Jan 1, 2:00: no step, no round, no hovering.

**Switches for tests (console):** `GRW.fast=1` (no waiting for tomorrow), `GRW.set(n)` = the state after step n with an example paint, name and face (5 = after step 5, 8 = finished), `GRW.play(n)` = play step n+1, `GRW.fly()`, `GRW.round()`.

## Words I offer
`GRW.on` (a scene or flight of mine is running), `GRW.F.on`, `GRW.RD` (x, y, z of the round), `GRW.SC` with a small stage others may use: `guest(id)`, `cam(from,to,opening,seconds)`, `talk(who,text)`. Say so and I put them on `GRW`.

## What is only sketched
- "What he gives, repairs, plants or says leaves small marks": built are the flags on the lamp posts, the shape of a bear in the hull and the colour on Gus's back in the town for three days (looked at in the scene, NOT looked at on the real Gus in the street). What he gives, repairs, plants and says is a list below.
- The passengers are not brought home, they get off at the green with him.
- Mocha's words about the boat in his talks come only through his memory and the diary; no talk was played with a real mind.
- The sounds exist in code (tock, creak, hoo, hiccup, hum, snore), nobody has heard them.
- `GRW.set(n)` shows any state, but the paint, the name and the face in it are my example.

## The full version (most valuable first)
1. **Brought home.** Passengers get off where they live: over their roof they float down with an open coat; the window lights up. Next evening they put a light out for him.
2. **It is weather for the town.** It carries the sheets, so it feels them: in rain it is heavy and hangs low, in snow it wears a cap that slides onto somebody, in storm it hides behind the library, on hot evenings it is thin and high.
3. **It does something every weekday**, for everybody: Monday the washing dries on its ropes, Wednesday Basil plays from the boat and the whole street hears it from above, Friday cinema on its belly, Saturday the market is lifted over the snow, Sunday it only sleeps and one may sleep too.
4. **Small marks of his own all over the town** (one line in the save each, at most sixty): what he says to Mocha about a place becomes a pencil line there; what he gives a neighbour stands in their window; a repaired thing has a patch in his boat's colour; what he plants grows by the calendar; his footprint in fresh cement on Maple Row.
5. **The boat grows on**: a new thing on deck for each thirty evenings, brought by whoever rides most (Wendell's chair, in the end his whole tea table), the forty sheets can be exchanged (Krampus wants his back in December, brings another).
6. **It gets letters.** Who sees it from the ferry writes to it. It answers with what it draws in the snow with the lantern on its rope.
7. A second face: once a year, on the evening of its birthday, he may draw one line more. Nothing is ever wiped away.
8. Three endings of the first evening depending on what he drew (one eye: it is shy; a big mouth: it sings; closed eyes: it sleeps through everything and flies all the same).
9. Photo button in the air, a picture of him, Mocha and the big one for the album after the first flight.

## Costs
- **Page +53.8 KB packed (gzip) alone.** Belongs into the second file (card `across`); only two pieces must be in the first one: the four moved things on the green and, from step 1 on, a small stand-in. The biggest parts: scenes 20, cloth and patterns 9, stage 8, flight 7.
- **Draws at dusk, finished, same place with and without the boat (20:47, last build):** right before it 75 / 61, Maple Row 112 / 106, gate 98 / 85, square 105 / 99, Main Street looking south 95 / 87. **That is 6, 6 and 9 percent in the streets, but 15 percent at the gate and 23 percent right before it: over the 8 percent of the brief in three of five places.** Most of it is the hull, the cloth and the face also in the shadow picture. Next saving: hull, trestles and figure as one mesh, a simple shadow body. Flags: one draw more for the whole town, not in these numbers. Triangles +6 to +26 k. The cloth costs 0.15 to 0.45 ms a picture on this machine.
- **Programs: 81 to 82, once 83 in the opening** (limit 84; which one it was I have not found). Summer and spring 78.
- In flight 82 calls, 136 k triangles over the square.
- Textures: 1024x320, 1024x512, 512x488, 512x128. A blink sends the face (512x488) again, at most 20 times a second and only while it changes.
- Guests: up to seven people made for the opening, about 30 ms each on this machine, one per picture.
- Other text: `edits.py` changes five old lines (chess table, two bushes, the sign of the lot).

## What I do not like myself
- The empty cloth on its pole (state after step 6 and 7) is funny from the front and strange from behind.
- In the first seconds of a flight the boat turns slowly; who pushes hard one way sees the stern for a moment.
- With Wendell on the rope the lens is a compromise between his feet and its face.
- The bear is on both sides of the hull (one picture for both).
- Nearer than about ten steps the face is out of the picture in spite of the look up; from the other side of the road it is right. While he looks up his legs are out of the picture.
- The sheets scene (6) stands in one lens for 40 seconds. It wants two more.
- Knocking: whoever is far off the beat hears "Jazz." and it goes on. Kind, but a musician will want more.
- Too many words of Mocha in the drawer scene for my taste, but "him" says not one more and not one less.

## Looked at (stepped clock, real touches, 390 x 844 unless said)
Steps 1, 2, 3, 4, 6 and 8 with flight and landing by touch from the tag or the switch to the end; step 5 and 7 in an earlier build (since then only the lens and the fallen cloth changed). The last build of 20:51 was played once more from the tag "Everybody is here" to the landing, and the evening from five places. Every scene left in the middle with the x (0 errors, nothing left standing). Evening round, "Wave to it", flight with three neighbours. Winter, April (paint scene under cherry trees), July (flight), Dec 31 21:24 (nothing of mine starts), rain. Lying glass: flight, drawer. Mocha's real mind switched on (`mind:1`): one run, the round and a flight. Saved, closed, opened the next day at noon and in the evening. Joined with `across` and `ghost`: dup and tdz clean, NOT played.

## Not proven
Never on a phone, never in real time, no sound heard, battery saver and lowest graphics not looked at, the round hull and the proud hull only looked at finished and never played, no play over several real days in one save (each step was started with the switch), the talk of a real mind about all this not heard, two phones only through the union rule and never tried, a completely new game only seen without the boat in the picture, Gus's painted back in the street, the flags at night.
