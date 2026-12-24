# LIGHT AND PICTURE: audit and working sample

Played at 390x844 (4x MSAA on, pixel ratio 1.5, as on a real dpr 3 phone): Dec 22 and 24, Oct 20, Jul 20; 7:50 am to 10 pm; clear, rain, fog, snow; 14-day save; walks with real touches. All pictures: `shots/`.

## What holds the picture back, worst first

1. **At night no light falls on anything.** `updateSky` + `pxLight` lift all greys evenly; lamps only paint flat discs on the ground (`POOLS`). Walls, trees, people and Mocha never react to a lamp. Christmas Eve, Main Street, lower half: brightness 80 / 144 / 160 (5 % / middle / 95 %). That is the "flat purple-grey" (sample: 52 / 141 / 162, but blue beside gold).
2. **The phone never gets a glow.** Bloom exists only in HIGH and ULTRA (`pqF`), and phones are never promoted (`pqDecideA`, `T.caps.phone`).
3. **The heart of town has no lamps.** `LAMPS.pts`: nothing on Main Street between x -10.6 and x 60, nothing at Cedar Lake, nothing on the promenade.
4. **Golden hour is only in the sky.** The sun never goes below 23 degrees (`sun.position.set(... 20+Math.max(.15,sin)*60 ...)`) and stands 27 degrees off the painted sun: no long shadows, no raking light.
5. **Rain and fog by day are brown paper**, with the lamps off. In a town called Rain City.
6. **Winter dress is a few roof lines.** Main Street on Dec 24 has nothing overhead, bare lamp posts, dark firs.
7. **Soft picture.** Drawn at 1.5 pixels a point, stretched to 3, while the frame rate is capped at 30 (`TIER.fps`): the graphics chip has room to spare.
8. Not my field, but it costs half of every picture: the lower half is empty paving behind a big head.

## The sample (runs; look first)

`town-light.html` = base.html plus three blocks: `lumA.js` (before the POL3 comment), `lumB.js`, `lumC.js` (directly before `BOOT.done()`). No old line edited. `test/index.html` = the same with the new people, ready to open; `build.py <name>` makes it again.

| Pictures | Shows |
|---|---|
| `shots/pair-xmas.png`, `pair-rain.png`, `pair-dusk.png`, `pair-mist.png` | the same eight views, before above, after below |
| `shots/play/before.png`, `after.png`, `rainwalk.png`, `newgame.png` | walks with real touches, interface on |
| (rain, dusk and mist pairs were made one small tuning step before the final file) | |
| `shots/strip.png` | Main Street from 3:24 pm to 7:30 pm on Dec 24, before and after |
| `shots/extra.png` | Needle in lights, square, long lamp shadow, alley, promenade in July, café room |
| `shots/crisp/sheet.png` | sharpness: 1.5 / 1.5 + sharpener / 2.0 / 2.0 + sharpener |

**A. The light picture (the big one).** One 512 x 512 top view of the town (x -68 to 132, z -114 to 86) holds how much light falls on each spot: lamps cut off at building corners (44 rays each), lit windows as widening patches, strings, signs. One patch (`PATCH` id `T`) lets every toon material read it one step in front of its own surface, so the side facing a lamp is bright. A soft ceiling keeps colours from burning out. Mocha and the walker's lantern are two moving lights: he now lights his own front door. The night itself goes deep blue (`LUM.sky`).

**B. Glow for phones.** Seven tiny passes (a quarter down to a thirty-second). Only real lights pass the threshold, not lit walls.

**C. Wet shine.** The wet-street patch `v` and the water patch `q` read last frame's glow picture upside down: neon, arches and bulbs lie in the street as long streaks.

**D. Long light.** Sun down to about 10 degrees, in line with the east-west streets; warm haze towards it. Rain and fog become slate blue, and lamps, strings and windows come on by themselves (`luxNow`, `lampTick`).

**E. Lights over the streets.** Strings on slim posts: Main x -27, 3, 12.5, 22, 31.5, 41, 50.5; Fog Street x 19, 30, 46; Maple Row x 31, 49; Needle Way z -24; promenade x -59.6; 12 lanterns at the lake. In the market weeks (`b41Market`): garlands, stars, flakes, wound lamp posts, lit firs, and the Needle as the tallest tree in town.

### Measured

| | before | after |
|---|---|---|
| Main west, Dec 24 (draws / triangles) | 145 / 163k | 151 / 175k |
| Square | 94 / 152k | 96 / 152k |
| Market corner | 104 / 153k | 111 / 165k |
| Mocha's gate | 165 / 196k | 198 / 229k (allowed 190 / 225k; he and his open door were in the after picture) |
| Café | 91 / 117k | 98 / 131k |
| Programs, winter / fall | 81 / not counted | 82 / 78 |

- Warm against cool, lower half (spread of red minus blue, mean of the eight views): Christmas 62 to 77, dusk 84 to 108, mist 75 to 83, **rain 70 to 71: there the gain is in walls, trees and sky, not in the street.**
- Seven glow passes: about 120,000 points together, a sixth of one full picture. Memory about 2.3 MB.
- Redrawing the light picture: 1.5 to 16 ms on this busy machine, only when a light changes.
- Building B, C and E at the start: 71 to 82 ms here under load. **Too much for the +40 ms rule: move to late steps.**
- `FL.err` undefined, no console errors in any run.
- **Not measured: a real phone.** Software graphics cannot time this.

## What to build

1. **Light picture + night colours (A). L.** Finish: lamps with a switch-on wave (already follows `POOLS.k`), power cut, redraw in slices, calmer square (its many small lights still wash the walls yellow).
2. **Glow on phones (B). S.** Off in Battery saver; first thing `fsAdapt` should drop.
3. **Wet shine (C). S.** Needs A and B. Keep the limiter, or the reflection feeds the glow and runs away (it did in my first try).
4. **Lights over the streets, winter dress (E). M.** Late steps, posts added to collision, people's paths checked. The streets job should own the posts. Seasonal colours for October and summer.
5. **Long light, rain and fog (D). M.** The approved autumn look changes: show the owner first.
6. **Sharper phone picture. S.** `tierPR(1)` to 2.0 for dpr 3 phones plus the sharpener. 1.8 times the points and about 50 instead of 28 MB for the target; `fsAdapt` already steps down when slow. Test on the owner's phone.
7. **Lamp shadows. S, in the sample.** The contact spots (`blobTick`) stretch away from the nearest lamp; no extra draw. See `shots/extra.png`, third picture.
8. Next: windows that go dark one by one towards midnight, seen on the snow; the ferry and the wheel as moving lights; sunbeams through fog (only a hint in the sample).

## What NOT to do

- No real point lights: each one makes every shader new and costs on every pixel.
- No second drawing of the town for mirrors, no depth tricks on phones.
- No more halo sprites or ground discs to fake light; `POOLS` stays for rooms only.
- Do not brighten the whole night when a corner is too dark: hang a lamp there. Keep the middle brightness of the lower half above about 45.
- Never let Mocha take the full lamp colour (now 42 %): he stays the whitest thing in the street.
- Nothing hanging low over the walker's path: the stars in the sample reach down to 3.6 units, where the camera can meet them. Hang them higher or let them open like the signs (`userData.port`).
- Rooms keep their own light; only a little glow there.

## Weak spots of the sample

- Edges of patches: three string anchors in shader text (`post`, `v`, `q`). If another job edits those lines, `LUM.err` says so and the old look stays.
- HIGH and ULTRA keep their own bloom, so the wet shine and rays do not run there yet.
- Outside winter the park and the foot of the Needle are still the darkest places (floodlight and lanterns only half do it).
- Bulbs right in front of the lens look like cut stones; they need rounder near versions.
- Seen on a new game at 4:37 pm: his own cabin greets him with a cold fireplace, an empty brown floor and a black void above. A lit fire on the first visit would be the cheapest good light in the game (S).
