# grow: THE BOAT THAT DOES NOT NEED WATER (card 3, finished)

**Last release `live-015316` (01:57), in the joined build since d9.**
Working copy `w/`, what the others build with `live/` (a link that `rel.sh` turns only after a whole good build), old state in `before-finish/`.

## What he sees
**He is fetched.** As long as a step is due it is Mocha's first wish of the day. He comes running into the picture with a thing, stops before him, the lens goes over the shoulder, two short sentences, one button that says what one would say. Then a cut to the green; nobody walks.
1. a striped sock: "i found a sock" · "it was on top of something" · **On top of what?**
2. a rib of the boat on his head, as wide as the street: "this is a rib. it is not mine" · "i tried it on. i think i am a chair now" · **Whose is it?**
3. a tray with eight pots on his head and a brush: "i have eight colours" · "i have no thumb" · **I have a thumb**
4. thirteen folded sheets, only his tip looks out: "are you there? i can only see sheets" (the pile sinks, two eyes) · "forty people gave me their bed" · **I am here**
5. in the evening a crayon as long as he is: "everybody is on the lawn. it does not look at them" · "it has no eyes. i think that is why" · **Then it needs eyes**
Whoever does not press for 25 s (or walks about for 40 s) hears one dry sentence ("it can wait. it has waited four years"), he forgets the thing on his head for half a minute, and it comes back another day. A push of the thumb gives the street back at once, he comes after.

**Five steps, 55 to 65 s by an automatic thumb**, one sleep between two.
1. **Drawer and keel.** As before (not a word changed), but if he came with the sock the second one in the drawer is "the other one. still no feet". Wendell now looks over the keel between the two, all three faces big. At night two lanterns stand on the grass.
2. **Ribs and planks.** "i did not stop." Then four planks instead of six, the lens twice as near, no pile of wood before the feet. The wall answers at the second, at the third "Where is he?" "inside", at the fourth a shovel and the ferry.
3. **Paint, Gus, figure.** The lens is nearer and goes on by itself to the next bare part ("over there it is still a tree"). Gus leans. Then the Captain: goose, star or snail with one tap; Mocha comes down with it from above and turns it: "she is getting dizzy".
4. **Forty sheets and the name.** Gus from the front; then from up there, where Mocha is, the sheets come flying into the lens; then Wendell's brown one does not reach the pole and lands on Mocha: he looks left, he looks right, "it is brown in here." "It is a perfectly good colour."; then Krampus with all the rest. The name is written straight from the front, beside the board counts too.
5. **It opens its eyes.** As it was (the best scene of the card, only the button cannot be pressed twice any more), then the flight.

**On every day in between** something stands on the green that looks good from the street, in snow (white on keel, rail, beams, planks, sign), rain and spring, at night with a lantern, with a sign in Mocha's hand: THIS IS NOT A FENCE · THIS IS NOT A FENCE EITHER · BOAT. PLEASE DO NOT WATER · WET. ASK GUS · DRY NOW. ASK GUS · TONIGHT. BRING EYES · DO NOT WAKE. IT WORKS AT NIGHT. The drawer stays there with the duck in it: he guards the boat now, and sits on its deck when it flies.

**Every evening** it hangs over the green on its rope, glows, and turns its face to him. "Wave to it": it breathes in and he goes up. **One passenger at a time**: somebody waves with a lantern, comes up, wants to go home; over his own door he jumps, his own bed sheet is the parachute, the lens goes down with him, he puts his lantern down and waves, and it burns there until the next evening. Who has waved for 22 s without anybody coming throws something ("a scone. he is serious"). Over park, wood and water it turns softly back to the lights. Two evenings a week it makes its round over the roofs by itself.
It takes part: on the evenings of the broken lamp it burns low and comes back with each lamp; when the ball rolls it opens its eyes by day; it looks after the whale; in winter it wears a cap of snow.
**The day after** each step the street, the paper and Mocha have a word about it (`HAP.after`), and one sentence is still open (`HAP.next`).

## Nothing waits for ever
Every wait inside a step ends by itself: the first one after 6 to 18 s without a finger, from then on after three. Mocha throws a thing out himself, lifts alone, pushes the ribs, somebody knocks, he paints, takes the goose, writes "boat. it is one", draws two eyes and a mouth. The flight goes home after half a minute without a thumb.
**Who touches all the time but does the wrong thing** hung for ever at the rope, the lifting and other places (found by `door` in ten visits, not by me: I had only tried the right thumb and none). Now nearly every touch counts as the right one (any swipe pulls and throws, wherever he touches the nearest thing comes out of the drawer) and every wait has a fixed end. The small cross ends every scene; what was done to the half (ribs, paint, sheets) stays done.

## Numbers
- **By an automatic thumb:** step 1 61 s, 2 63 s, 3 65 s, 4 55 s, 5 59 s until it flies, then the flight as long as he likes (one passenger 20 to 25 s).
- **First file** +1.0 KB (one line of the save and the five moved things on the green). **Second file 69 KB gzip, 64 KB brotli (172,504 bytes raw): 11 KB over the 58 of the plan** (the fetching, one mesh, parachute, lanterns, sign are new; local names are already short).
- **Draws, same lens with and without it, everything finished:** April by day right before it 75/70, gate 65/61, Maple Row 120/116, square 96/92, Main Street 99/94: 3 to 7 %. January at night with it on its rope 57/52, 67/62, 97/92, 99/94, 99/96: 3 to 8 %, right before it 10 %. (Before: 15 to 23 %.) How: hull, ribs, deck, figure, name, trestles, sign and snow are one mesh with one picture, the ropes lie in the cloth, one simple body throws the shadow.
- **Programs** 78 (April) to 82. A flight: 239 draws.
- **Script:** cloth 0.5 ms (median), 2.3 average, one spike of 29 on this machine under full load; the rest of a flight 0.04. Building it after the start: pieces of 19 ms at most; the one mesh in six pieces of 38 ms at most while he plays; in one go (about 60 to 110 ms) only in the dark cut at the end of a scene. Battery saver or lowest picture: every second time. Behind the lens: every twelfth.
- **Save:** `S.x24.g` 211 bytes when all is done. Nothing is written before the first step.

## Played (stepped clock, real touches, 390 x 844)
- **Without any help from the script** (nothing marked, nothing wished, the other big ones only looked at): Dec 29 18:36 he came after 105 s, step 1. Dec 30 12:18 first the snowball fight, then after the pause he came at 416 s, step 2. Jan 1 13:12 at 411 s, step 3. Jan 2 12:24 the giant snowball had the turn, he did not come in 640 s (as the order says). Jan 3 18:18 at 258 s, step 4. Jan 4 18:18 at 275 s, step 5: the eyes, the first flight, the landing. **One save, seven days, five steps, 0 page errors.** (The fight and the second sheet were offered and not touched, so they came again every day.)
- Before that, one save through six days with help (the fight marked as played on each day, `HAP.wish('boat')` on Jan 2 and 3): all five steps, first flight on Jan 3 18:18, on Jan 4 19:06 his face over the roof from his own gate. 0 page errors.
- A young game (two days old, mind on): as long as he stays in the cabin nothing big comes, that is the rule of the calendar. So I let the thumb walk him out of the door on Dec 29 18:12: first the snowball fight, then he came by himself at 404 s with the sock, step 1 played through (61 s), 0 page errors.

## Table of checks
| what | result |
|---|---|
| every step without touching anything | ends by itself: step 1 90 s, 2 84 s, 3 68 s, 4 80 s; step 5 not timed without a finger |
| only swipes up and sideways | step 1 102 s, 2 106 s, 3 102 s, 4 134 s, 5 reaches the flight after 160 s |
| only taps in random places | step 1 87 s, 2 101 s, 3 125 s, 4 126 s; 5 flies and is over after 220 s (one tap had hit "Take it home") |
| the closing cross in all eight scenes | save unchanged, nothing left standing, no other page opens beneath |
| old saves (i 0 to 8), broken values, two phones by the union rule | never backwards; only the function was called, not two real phones |
| Dec 31 20:36 | nothing of mine, `YR` alone |
| landscape 844 x 390 | the fetching and all eight scenes looked at once |
| battery saver | one picture, no error; not timed |
| programs | 78 to 82 |
| April, evening flight | whole, with Luma brought home by her own yellow sheet; 0 page errors |
| the evening after a flight | the lantern burns at that door, the round over the roofs goes and is seen from the street |

## Not proven
- A real phone, real time, a real thumb. Every run had a stepped clock and an automatic thumb.
- Sound: nobody has listened to it.
- With a real mind behind Mocha: the runs with the mind on had no answers from outside.
- Script times are from a machine under heavy load; they are an indication, not a measurement of the phone.
- The first quarter of an hour of the joined build by a person who does not know what comes.
- Who never touches the snowball fight sees it first on every day (order of the calendar, told to `door`); whether that is nice nobody has judged.
- A completely empty new game from the very first picture (my "new game" save is two days old).

## What I do not like
- The second file is 11 KB over the plan. I found nothing in it that I would give away for that.
- While the sheets fall and right after the landing the lens shows for a second mostly cloth.
- In the first sentence of the fetching his guy covers half of Mocha on some corners of the street.

- Who scribbles over the big face has that face for good. There is no "once more".
- With a wrong thumb two steps are over a hundred seconds long.

## Left out
The eight steps (five now): the figure is one tap and no longer a step of its own, four planks instead of six, the button "Those are eyes" can not be pressed twice. `SAMPLE.md` is still the old sample with eight steps: history.

## Best pictures (`best/`)
1 he comes and fetches him · 2 ribs, planks, paint, goose · 3 forty sheets · 4 between the days (snow, spring, rain, night) · 5 it opens its eyes · 6 brought home by bed sheet · 7 the next evening from his own gate
