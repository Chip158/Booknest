# Audit "body": life in the bodies

The dolls are lovely and they walk well (planted soles, real knees). **The moment they stop, they are photographs.** I filmed it, then built the missing layer: it runs for everybody at once, in the real game, with no draw, no triangle, no new shader program.

Pictures (before over after): `pic/`. The clearest: `game-guy-in-the-rain.jpg`, `game-talk-honey.jpg` (running game), `idle.jpg`, `cold.jpg`, `chat.jpg`, `sit.jpg`, `habits.jpg` (kit drawn without a browser, same joints and faces).
Film tool without a browser, 1 s a picture: `ras2.js` + `scenes.js`. Playable: `b2/test`, `b2/pack`. Sample: `edits.py`, `src/body.js` (all people), `src/game.js` (what it knows of the town).

## What holds the game back, worst first
1. **Standing people are frozen.** Twelve pictures over twelve seconds of guy, Mabel, Gus, Basil, Clem are the same picture but for blinks. One solved pose for ever (`wkPlan`), breath .7 % of the height (under a point on the phone). Per person and minute both hands travel 1.5 units, the head turns inside 35 degrees on a sine.
2. **A talk is two wax figures and a text box.** `castTalk` flaps o/smile 6 times a second only while the letters run (about 1.5 s), then nothing. No hands (only the crowd's one `ARMS.talk` swing), no nod, no brow, nobody listens.
3. **Eyes never look.** The eye is one drawn cell; left/right exist and are used once, for the walker. The head turns, the eyes stare ahead. That is the doll feeling.
4. **No weight.** Start, stop and sitting down are a .26 s blend. He sinks on a bench like a lift. No lean into a start, no swing out of a stop.
5. **Nothing changes the body.** Rain, snow, 11 pm, after a run: same pose. Only Mocha has habits (`moPose`, 14 of them) and springs. He is the best animated thing here; leave him alone.
6. **Nobody shares a moment.** The tram passes, Krampus roars, he bumps into somebody: each looks on his own sine.
7. Small: what they hold blinks away in one picture when they walk off.

## What I built (one block before `BOOT.done();`, no old line changed)
It wraps `WKIT.wkPose`, `WKIT.wkPost`, `setFaceB18` and adds to the finished joints. Nothing in it writes who does what, G.act, G.target or G.mode. No save field. `BDY.on=0` gives the old bodies back.

**A. Alive while standing.** The drawn eye slides inside its patch (`eyes()`, by uv). Eyes go first, the head follows a tenth of a second later, the eyes return to the middle. They look at you, at Mocha, at each other, at the street. Weight goes from leg to leg every 4 to 8 s, feet stay planted by own IK. 18 habits (`HB`): rub hands and blow, shiver, stamp, palm out for rain, look up, yawn late, stretch, scratch, rock on heels, hum. Cold, wet and late pick them. Whoever holds something uses only the free hand (looked up in the mesh). He sees you: raised brows, sometimes a wave, once in two minutes at most.

**B. Talks with the whole body.** Syllables instead of flapping, beats with head and brows, nine hand gestures, a listener who nods and tilts. In your talks the neighbour speaks as long as his line is, looks at you, then out of the picture at the player. Your guy speaks what you tapped.

**C. Weight.** Springs from real speed: he leans into a start, tips back at a stop, hangs into a turn, arms and ears late. Sitting: bend forward, land, settle. After a long run he bends over and pants.

**D. The town reacts together.** `BDY.hey(x,y,z,s,r)`: heads turn one after the other. Used for the tram. `BDY.bump`: brushed people sway and look up.

### Numbers
| | before | after |
|---|---|---|
| hands, way per person and minute | 1.5 | 10.5 |
| head turns within | 35 deg | 85 deg |
| largest jump of a hand in one picture, standing | .07 | .11 |
| draws, triangles, programs | | adds no mesh, no material (80 in winter, 77 else) |
| page | | +29 KB, +12 KB zipped |
| time a person and picture | 8 us | 18 us alone on a processor; in the running game, with all eight of us at work, the layer took .04 to .06 ms a call. Far versions cost nothing |

FL.err undefined, layer errors 0 in every run (Dec 24 8 pm, Oct 20, Apr 20, Jan 10 new game, about a minute of town time each; talks, sitting, Krampus walking). All builds looked at: bear, heron, frog, hedgehog, moose, pumpkin, octopus, goat, bat, moth, ghost, Krampus, two of the crowd.
Hand in hand still meets: hand to meeting point .10 before, .11 after on average. The shipped page `b2/pack` ran a minute in real time, one touch, 0 errors.

## Build list
1. **Join the layer** S. `edits.py` as it is. Then one person tunes by eye on a real phone: `HB` amplitudes, how often (`al.hn` 3.5 to 11 s).
2. **Things to do together with the body** M. Hands reach real places: door handle, counter, fire, railing, shop window. `HND` takes any place; give benches, fires and windows one point each. Warming hands at the market fire is the winter picture.
3. **Moods from the diary** M. Slow and hanging, bouncing, shy: four numbers in `al.pers` (step, sway, lean, speed of habits) from the town's news. Then you see from afar how Clem's day was.
4. **Conversation needs an answer** S. When you tap a chip the guy says it with a gesture that fits (thanks, no, joke), the neighbour reacts: laugh, surprise, touched. `HB.laugh`, `HB.notice` exist; the chip needs a tag.
5. **Shared moments** S. Call `BDY.hey` for the ferry horn, Krampus, thrown fish, first snow, fireworks, Mocha's fright.
6. **Children skip** S. Now they walk like small grown-ups. A skip needs its own row in `wkStep`.
7. **Cloth and hair** L, last. Scarf, coat hem and hair do not swing. It needs joints in the kit (`xj`), so it is work on the people, not a layer.

## What NOT to do
- No longer legs, no new face sheet, no bought or recorded motion: this style wants few, clear poses.
- No habit every two seconds. Silence between them makes them read.
- No layer on Mocha. No emote icons for what a body can say; with this in, cut half of the "!" and hearts.
- No habits in the hand-in-hand walk, on the ice, in scenes (`BDY.hush`, `BDY.still` keep still there; add new scenes to it).

## Honest limits
- Never on a real phone. I guess 1 to 2 ms a picture in a full street. If that is too much: people beyond 9 units only every second picture (`safe`).
- Walking changed least; the big gain is standing, talking, sitting.
- Most films are from the kit's own renderer with starts and stops I wrote; in the game I filmed idle, talk, sitting, an otter with umbrella, Krampus walking.
- Heads turned far to each other show less face; I hold them at 58 % and let the eyes do the rest. In the street this can still show two profiles.
- With a book or mug in both hands people gesture with one or none; Mabel stays the quietest.
- Not looked at: skating, fishing, bike, bed, postcard, sweeping with a broom, the evenings' stages. Sleepers are left out by code.
- The tram glance and the bump were built but not caught on film.
