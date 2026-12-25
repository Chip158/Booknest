# THE STRANGER WITH TASTE (key "stranger")
A = /tmp/claude-0/s/506499491324/scratchpad/v23/audit/stranger · diary by the minute: `A/DIARY.txt`

## Verdict
The town is one of the prettiest cozy places I know. Its best minutes are those where **somebody does something with me**: the hand on the first walk, Krampus and his list, the knock on Christmas. Between them the game wants nothing from me, and **every return begins with its weakest picture**: an empty brown room, nine things to press, a ghost who leaves.

## The curve (0 to 10)
New game: 0:24 card **4** · 0:35 hand in hand **10** · 4:30 gum alley **9** · 5:00 gum with his face in the lens **2** · 6:20 Krampus's BOO behind the open diary **1** · 7 to 12 Krampus and my page **9** · 15:00 Decorate, "Nothing here yet" **2** · from 16:00 pretty and empty **5**. **The wow ends between minute 12 and 16.**
Return, Dec 25 to 27: **9** (fire, knock, long parcel). Return, Jan 10 and Apr 15: **3 to 4**.
I would tell a friend about the umbrella walk and Krampus. What I would do every day: today, nothing. That is the hole.

## What holds it back, worst first
1. **The second time you open it.** `pics/1-open-evening.jpg`, upper row. Brown room, 9 controls, he is gone after 20 s, then "Today": 5 blocks over the street.
2. **No evening act.** The map shows 27 places of equal size; none says "tonight" (`rt/p/n1_sheet23.jpg`). Sat, Sun, Mon, Wed evening have no event at all (`TOWN_EVENTS`: open mic ends 17:00).
3. **The most beautiful view is never shown.** From above the roofs the town takes your breath away (`rt/p/j10_sheet29.jpg`). No walker sees it.
4. **Two first impressions are broken.** `GUM.open` puts the lens behind Mocha (`pics/5-gum.jpg`). `KR.goMeet` does not close the book: the whole first meeting plays behind it (`rt/p/n1_sheet10.jpg`).
5. **Cards stand on my body.** `krOffer` stays in the middle over him while I walk, more than a minute, every day until he has met Krampus (`j10_sheet28.jpg`).
6. **My cabin is a promise without a first step.** Decorate is a dark doll's house with an empty tray.
7. **He and the neighbours turn beige at night**, as if behind milk glass; the houses do not (`d26_sheet5.jpg`).
8. **The best night is hidden.** The power cut in which Mocha glows and walks people home (`wdOut`) comes every 21 days between 19:10 and 20:20. I never met it.

## Built sample 1: THE FIRST LAMP (`A/lamp/`, playable `A/s2/test`)
The loading picture always said "lighting the lamps…". Now he does it.
- **Opening** (`arrive0`, 6.6 s, every time, every hour): the whole town from above, "RAIN CITY / Sunday evening", then down to Maple Row, walking, no HUD, no card. `pics/1` lower row, `pics/4`.
- **One lamp is dark**: (44, 63.6), between his cabin and Mocha's gate. Mocha waits under it (own weighted act, `lmpw`). "you're here! i didn't touch it". One button: *Light the first lamp*.
- **One breath**: the whole town goes dark, only Mocha glows. The lamp catches, the light runs through windows, strings and neon to the water while the camera flies after it (22 s, a tap hurries it). Engine: the power cut's (`wdPk`, `wdDim`, `wdEmRun`).
- **The reason to come back:** over the water, "where nobody lives", *somebody lights one back*. One more every evening he comes. Evening 7: "It is starting to look like something." 14: "Mocha says it is a hat." 21: "It opened an eye." After 30 it is a small ghost of lights, waving (`pics/2-lamp-evening-22.jpg`; April: `pics/6-lamp-april.jpg`). They never go out, no streak, a missed evening costs nothing. Save: `S.lmp=[n,day]`.
- Then "same time tomorrow?", and he asks "come with me?" (seen: he led me home to cold snacks; it must be tonight's place).

**This I would do every day.** First evening in rain: `pics/3`.

## Built sample 2: THE FIRST TEN MINUTES (`A/first/`)
- New game by day: no card. Town from above, he floats out of his door, "hi! i'm mocha. i just moved in, across from you", hand, umbrella. First press is *Take his hand* (`pics/4`).
- Gum: the view slides to a free piece of wall; after your first piece he presses a white heart beside it: "now it says we were here" (`pics/5`).
- `KR.goMeet` closes the book. Krampus and "Today" wait until the lamp scene is over.
- The empty cabin has three boxes from Wendell (chair, lamp, rug), so Decorate opens with something to place (`rt/p/by_sheet3.jpg`).

## Cost, measured
0 new programs (80 and 81), +1 draw (far lights), packed page +20 KB raw, no old line changed. Postcard 95/132k to 188/198k. **The flight breaks the walking limit for about 5 s: up to 284/278k (Jan 10) and 340/401k (Jan 5, garlands)**, then 112 to 145. Biggest part: 157 unnamed `world` pieces, Mocha's roof 35 to 47 (`rt/q_probe.txt`). Hiding rooms did not help (tried); joining those pieces should. Everything is lit again after it (halo sum 151.3 before, 152.1 after). Start time: not measured.

## What the first ten minutes should be
0:00 town from above. 0:07 he comes out and takes your hand. 0:30 to 4:30 the walk as it is now. 5:00 two pieces of gum, yours and his. 6:00 free, with one wish: he says where he will be when it gets dark. Krampus on the **second** day. At dusk, or at once if it is dark: the lamp.

## What a normal evening should be (10 to 15 minutes)
Postcard, lamp, hand, **one** thing the two of you do tonight, home, his light in the window across.

## Build
| | Size |
|---|---|
| 1. First lamp finished: far pieces joined, neighbours stop and look up during the breath, light on the water, four seasons, 60 lines for 60 evenings | M |
| 2. The answer: on evening 30 a boat comes over with somebody and a lamp. Who, stays open until then | L |
| 3. Opening for every return, remembers the last place by day; watch view without text field and four buttons until you touch | M |
| 4. "Tonight": each of the seven evenings one act of 60 s with him, the only thing that glows on the map | L |
| 5. Gum, book, cards beside him instead of on him | S |
| 6. Three things in the empty cabin, first one placed by you with Mocha in it | S |
| 7. Night colour of people | S |
| 8. The power cut on the third evening of every new save, then every 14 days | S |

## Do NOT
No streaks, no count on the screen, no "come back" message. No new places. No coins for the lamp. Do not shorten the hand walk. Do not explain the far lights.

## Not seen, not tested
**I did not reach the asked play time.** New game 21 minutes by touch plus its evening with the clock moved on; Jan 10 6, Apr 15 3, Dec 26 2, Christmas evening 2, Dec 27 3. 2 to 8 pictures a second; long ways after minute 18 jumped by script. No sound heard, no real phone, no landscape, no speed. Not visited (and nothing led me there): lake, latte, BOB, tram, small door, shops. Sample 1: seen on Dec 26, 27, Jan 4, 5, 10, Apr 15, no errors; not on Dec 24, 31, in fog, summer, during a power cut, or evening 30. Known flaws: at the end he sometimes stands exactly before Mocha; the postcard replaces the view of players who like to begin by watching (switch). Krampus was held back by script in most films. The book fix was read, not replayed.
