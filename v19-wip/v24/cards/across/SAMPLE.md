# across: Maybe Island

**In one sentence:** the island in the fog that is further left every day is not an island. She is a giant, shy octopus with a garden of lost umbrellas on her head; he can play with her with his finger, and she carries the two of them home, in front of everybody.

Everything here runs: from the dock and back to the dock, by touch, in the real game. First visit about 220 s, later visits about 187 s. 0 page errors.

## What he sees, second by second (first visit)
| | |
|---|---|
| before | From every pier one sees three crooked firs on a round back, out in the fog. Every day they lie somewhere else. The thing breathes, nobody has noticed. A small boat (PERHAPS) lies at the ferry dock. **Mocha proposes it himself** ("gus says it is a rock. rocks do not breathe. come with me?") and leads him to the dock by the hand |
| 0:00 | Tag "Borrow the little boat". Both faces from the bow, behind them the town. "two seats. one lantern. no plan" |
| 0:08 | Once round the boat; open water with real waves, spray, a wake that glows at night. His thumb steers |
| 0:13 | A gust takes the red umbrella out of the boat. It tumbles ahead of them and is gone |
| 0:20 | By day the orca jumps beside them, at night somebody breathes |
| 0:27 | The fog comes. The motor coughs and dies. Silence. "hello?" |
| 0:38 | "you are very good at rowing." ... "you are not rowing." The boat moves. Umbrellas with lights in them come out of the fog |
| 0:53 | Land. A wood of planted umbrellas, a sign FOUND, seven single gloves in a row on a log, a warm pool. He walks where he likes; umbrellas that stand before the lens fold up politely, and whoever runs into one hears it: twelve umbrellas, twelve notes (in the rain they play by themselves). The red umbrella is already there, planted. Mocha finds a hollow in the moss: "this one is my size." "exactly my size." "i have never been here." |
| 1:09 | "Sit down beside him". Feet at the warm water. Three heartbeats, rings in the pool. The island sighs |
| 1:22 | **From the sea:** the hill rises. Two shut eyes under the grass. They open: gold, as big as a car. They look left, right, up at the two on her head. Eight arms come out of the water. "that is not an island." "...maybe" |
| 1:45 | One arm comes down to Mocha, very slowly, in a close picture. It touches the bobble of his hat. "hi" |
| 1:52 | Another one curls into a chair and lifts them before her face |
| 2:00 | **His finger.** On her: colour runs over her skin in rings from the place he touches, she shuts her eyes, smiles, purrs. In the air: the nearest arm follows it and draws in light, every height has a note (five-note scale, nothing can sound wrong), the other arms say it after him. On the water: splash. Leaves he her alone, one arm knocks on Mocha's far shoulder and looks away |
| 2:15 | **Then she draws something herself, huge, over the firs: Mocha.** Round head, waves at the hem, two eyes, the smile. "she has drawn that before" |
| 2:30 | "Take us home?" She holds them up in front and swims the crawl to the town, the little boat carried in another arm. He steers her. The ferry stops and hoots. Wheel, washing line, market come nearer |
| 2:55 | Seen from the dock: six neighbours run past the lens to the rail; through the green gate comes her face. Dot (the octopus of the phone shop): "AUNTIE!!" Hank: "it cannot park there" |
| 3:05 | She sets them down, puts the boat back and pats it. She strokes Mocha and hums three notes. Close: his face, her eye behind it. "she called me something." ... **"it was longer than mocha."** |
| 3:25 | She winks and goes down. The firs are the last thing one sees |
| 3:32 | Empty water. All their faces from the sea side. Then one arm comes up beside the dock, holding the red umbrella over itself, bends over and gives it to him. "she gives everything back. you only have to go and get it" |

**The mystery about Mocha** (never solved): the hollow that fits him, the drawing she can do by heart, the name that is longer than Mocha. On the second visit she draws him and you, from the third on him and **somebody else, taller, with shut eyes**: "who is the other one".

When she has finished her drawing the game's own print falls into the picture and into his album.

**What is there tomorrow:** a line on the Today card ("Hank has written a parking ticket for the island. Nobody knows where to stick it."), the box FOUND at the dock with one umbrella more after every visit (tag "Look into the box"), the island in another place, his diary entry, `MND.mem`. Later visits: the way is shorter, Mocha knocks three times, she opens at once.

## The loader (for all cards)
- `far.py` + `far-pack.js` + `loader.js`. **One line in your edits.py:** `sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'NAME',[H+'/a.js',H+'/b.js'],sys.argv[2])`. Works with `with25.sh` and `pack.js` as they are; the file `far-NAME-<hash>.js` appears in test, site and pack.
- You write as if you stood in the game: every word of the game can be read, called and **set** (`tap=function...` works). The packer finds each such word with acorn, makes it `_$.word`, and gives the game a table of getters and setters for exactly those words. No eval, no `with`, so no trouble with a strict page. A word nobody knows stops the build. The last statement of your file is `return{...}`.
- In the page: `ACR.load('NAME').then(m=>m.start())`, `ACR.ready`, `ACR.get`. Fetched quietly one minute after the start (not in battery saver), or at once when wanted; 3 tries in 6 s, then it rejects, the next call tries again. Hash in the name: an old page never gets a new file.
- Also a one-file edition works: put the text in `<script type="text/plain" id="far-NAME">`. (written, not tried)
- **For the lead:** when publishing, `far-across-*.js` has to be uploaded beside `town-*.js`.

## Pictures (best/)
1 over the water · 2 land and the warm pool · 3 that is not an island · 4 hi and a chair · 5 his finger · 6 she draws him · 6b the second and the third time · 8 everybody at the dock · 9 longer than mocha · 11 in July. In best/more/: 0 the shape out there, and the box · 7 home on an island · 9b his umbrella · 10 by day in winter. All from the running game, 390 x 844, by touch, except 6b (jumped to the second and third visit).

## Files
`main.js` (in the page: boat, shape in the fog, tag, his wish, box, save) · `far/` a-base (lens, words, tags, sounds) b-sea (waves, fog, foam) c-boat d-isle e-octo (skin, eyes, arms) f-play (sea, island, pool) g-rise (she comes up, his finger, her drawing) h-home (ride, dock) z-run (begin, end, wraps).
Offered: `ACR.on`, `ACR.at` (true while he is out there), `window.HAP.on` is set, `MND.do` and `MND.mem` used when there. Nothing writes G.act, G.target, G.mode (his activity is held at 9 s left while he is away, as on the wheel).

## Numbers
| | |
|---|---|
| First load | +3.4 KB brotli, +5.2 KB gzip, +12.9 KB raw in town.js, measured with and without this card (loader, boat, shape, tag, his wish, box, save). Nothing of the second file is asked for in the first minute |
| Second file | `far-across-*.js` 91 KB raw, **38 KB gzip / 36 KB brotli** (limit was 250) |
| Draws there | sea 95 to 100 / 156k · island 107 (dusk with long shadows 173) / 77 to 104k · she rises 96 to 151 / 65 to 100k · his finger 102 / 66k · ride 101 to 151 / 81 to 111k · dock with neighbours 130 to 200 / 165 to 218k. Each with the sun's own picture |
| Programs | +2 while away (waves, wall of fog), one stays: winter 81 to 82, summer 78 to 79 |
| Own reckoning a picture | .06 ms sea, .12 island, .9 with her whole skin and eight arms (on this loaded machine) |
| Begin | 100 to 170 ms once, under the soft cut (430 ms the first time in one run on the loaded machine) |
| Back in town | three trips in a row on the last build: geometries 656 before, then 679, 604, 604; pictures 124, then 126, 126, 126; things in the scene 170, 170, 171 (the first count found six bone pictures left behind per trip, cured) |
| Save | `S.x24.ac={n,d,u}`, about 30 bytes, with fix and union of two phones |

## What is only sketched
- The way home is always to the ferry dock; the ferry itself is put aside for that time (it stands and hoots, or it is far out).
- The six at the dock are made for this and vanish with the last cut. They do not yet talk about it the next day (only the Today card and the box do).
- The box has four texts. The island has one place (pool and umbrellas).
- No sound was ever heard by me, only written (low ones carry an upper tone, so that a phone can play them).

## What the full version would contain (most valuable first)
1. **She keeps what the town loses.** Every visit one thing lies there that somebody in town misses that day (Hank's hat, the glove of Pearl, a letter that never came). He takes it back, that person is beside himself. Ten finds, each with a face.
2. **She comes to the town by herself**, once in two weeks: people run, the wheel stands in her arms, she returns the washing of Otter Row in the wrong order.
3. The drawings go on: ten in all, together they tell something about Mocha and the taller one. Never an answer.
4. Hours and weather: in rain one arm holds an umbrella over you; at dawn she sleeps and one tiptoes; in fog only the eyes; New Year's Day with eight sparklers; in summer Mocha slides down an arm into the water.
5. More for the thumb: throw a ball, she throws it back with whichever arm you did not expect; hide and seek behind umbrellas with a creature of twenty metres; a race against the ferry.
6. A second place under her: a dive in a glass bell, her garden at night.
7. Neighbours who ask to come along (Dot above all: "is she eating well?"), and the talk of the town next morning.
8. The mind: `MND.say` for the four moments (she opens her eyes, the chair, the drawing, the name), with these facts, so that no two visits have the same sentence.

## What I do not like myself
- From the start of the boat to her eyes it takes 95 seconds on the first visit. It is full of things, but he cannot make it shorter. Later visits: 70.
- In the boat Mocha is often seen from behind.
- Who says "Take us home?" at once takes the print of the camera with him over the first second of the ride.
- The print carries the name in the save; in a new game that is the game's own default name.
- The walk on the island is the weakest part: pretty, but little to do there except the pool.
- In front of her face the arms at the back look thin.
- His last sentence ("she gives everything back. you only have to go and get it") is nearly too much.

## Tried
The last build (20:36, joined with ghost; Mocha turns to him when he speaks on the island): Dec 28 17:00 in rain, 229 s. The one before it (20:05, else the same): Dec 28 18:24, Dec 29 11:12, Jul 20 14:00 new game, each 223 s. Builds before it: Dec 28 14:12, 16:20, 17:36 · Dec 29 10:18 (second visit) · Dec 29 11:12 with a mind (`mind:1`, 3 questions to it meanwhile, no error) · Dec 30 21:42 · Dec 31 17:12 (second visit) · Jul 20 14:00. Rain, snow on the ground, clear, cloudy. Whole way each time by touch from the dock, 0 page errors, `dup` done 1, `tdz` the same four.
Mocha's own invitation from the promenade, by the hand to the dock. Thumb: boat, island, ride. Phone turned in the middle. Jump home by the map in the middle (all gone, water and lens as before). Three trips in a row (memory). Gates: Dec 31 from 20:00 to Jan 1 2:00 closed, Jan 8 to 29 from 15:00 closed until Emil's story is told, open before and after.
Loader: file missing, and a wrong page (HTML) in its place: three tries, then a kind card, the tag stays, works as soon as the right file is there. Quiet fetch after a minute, wanted at once, no net at all after the quiet fetch: goes. Joined with card ghost (READY at 19:35): runs.

## Not proven
Never on a phone, never at real speed, no sound heard. Safari. The one-file edition. Fog and snowfall while out there. Together with mind, play, happen, grow.
