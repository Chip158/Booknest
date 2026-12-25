# RESULT, card `sound` (section 13 A and C)

Files: `edits.py`, `yr.js` (the word YR), `sound.js` (A), `evenings.js` (C), `listen/` (page for the owner). Tools in `w/`.

## A. What one hears
- **Quieter and with pauses.** `X.up` 3 dB. Every layer (people, rain, waves, frogs, wind) comes, stays 7 to 50 s and goes again. People count only within 24 units. The wind is a gust now and then, nothing between.
- **Rain 11 dB softer** than today, with single drops, softer than in the sample.
- **Ticks in the tune found and cured.** When many notes sounded, the oldest one jumped back to full loudness for a moment; and noises started with one loud sample. Main Street 21 ticks in 37 s, now 0. Café in the rain 305, now 0.
- **Steps** were 25 dB under everything on a phone. Now just audible: stone, wood, snow, wet, grass.
- **Plane:** `air` connects the engine straight to the loudspeaker, past volume, mute and limiter. My block takes it back into the mix, 10 dB under the tune, and gives it the part a phone can play. In the plane one hears wind, not people.
- **Fireworks, countdown, horns** (`year`) lie below 300 Hz and were silent on a phone. They get a soft upper half when first used (`HALF`), about as loud as the bells.
- Snow rolling, reel, lamp chord: measured, 10 to 25 dB under the tune, unchanged.

Phone speaker, LUFS, whole / surroundings:

| | before | now |
|---|---|---|
| Main Street, 1 pm | -29.6 / -59.4 | -28.7 / -41.5 |
| Rain, Main Street | -21.9 / -24.9 | -29.1 / -36.3 |
| Café, rain outside | -26.8 / -33.2 | -26.0 / -46.3 |
| Square, drizzle | -27.2 / -30.9 | -32.3 / -39.0 |
| Waterfront, July | -35.3 / -39.2 | -30.8 / -37.6 |

## C. The evenings
- Hours: trivia 7:30 to 9:30, story 6:30 to 8, art walk 6 to 9:30, open mic 6:30 to 8:30. Board, calendar, Today card, crowd, hosts, story in the library, quiz, microphone and Mocha's list all follow.
- Shops stay open for it: café Tue and Wed until 10, library Wed 9, studio Thu 10, records Sun 9 (`p.hours` answers for the day).
- `YR.tonight()` from 3 pm: Mon Reed on the pier (he and Barnaby stay late), Tue quiz, Wed story and then a late cup (the book club meets there), Thu art walk, Fri film, Sat plane or arcade in bad weather, Sun open mic. Null on Dec 24, 25, 31, Jan 1, Oct 31, Jul 4.
- Map: tonight's place glows, everything else is smaller, the card says "Tonight: Open Mic" with "Take me there", and he arrives looking at it.
- Today card: one line for tonight, always. The two old lines are gone, no shifts at stack, shelf or wrap.
- Hosts give up walks and visits on their evening. Whoever is still far away comes round the nearest corner.
- **Found in the joined game:** the new street tree of `look` at (-38.8, 7.8) stands on Rosalind's place at the quiz; she never came. Hosts and guests now look for the nearest free ground with a clear view (`YR.moved`).
- Mocha: these evenings weigh more in his own list (`YR.w`), once a night. His choice as before.

## Tests
- Joined game with every card (rooms and air final, the others from `start`): nine starts, Dec 28, Dec 31 23:58, Jan 6 rain, Jan 12, Oct 20, Apr 20, Jul 20 new game, B12 save, Dec 30 new game: 0 errors, 77 to 81 programs.
- The week by the clock (Jan 4 to 17): every evening tonight, shop, host, people right; seven arrivals by touch on "Take me there" looked at (`w/pic/go.jpg`).
- By real touch from the fogged window: bag, map, Open Mic, "Sing something", he sings. The quiz question itself did not come up in my runs (test machine too slow); the code of it is untouched.
- No draw, triangle, program or save field added. Page +17 KB raw over the start files.

## Still wrong, not done
- **Nobody has heard any of it.** Numbers and pictures only, no phone, no Safari.
- Mocha comes by himself in 3 to 12 % of his decisions, less in rain, and nearly never when he has promised a visit. The lamp must bring him.
- The real Monty stands at the cinema while his double reads in the library (as before).
- Good night (`corner`) not measured: second wave.
- Krampus's card and the Today card open over the evening just as he arrives (`lamp` 6, `join` 6).
- By my mistake `v22/join/tools/rt/sheet.py` was empty for about a minute (14:53). Restored, checksum equal to two other copies.

## For the joiner
Old lines changed, all small: five sound lines, `mPerc` and `audPart` (gain 0 first), the TOWN_EVENTS lines, hours in `E={ trivia: ...`, story times, the host rule in `tPlan`, two posters, `could use a hand at`, three spots in `fmGround`. By the map out of a hug: the hug ends (`fmTele`). Runtime names used: `OTR.F`, `PX.*`, `V22DAY`, `FM`. `year` may wrap `YR.tonight` for Dec 31 and Jan 1. If `year` makes its own boom louder for phones, delete `yrboom` from `HALF`.
