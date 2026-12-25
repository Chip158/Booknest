# v23 audit "play": what his hands can do

**Two things built that can be played: SNOW PEOPLE and FISHING WITH A ROD.** `edits.py` (+ `src/1-snow.js`, `src/2-fish.js`) puts one own block before `BOOT.done();`, no old line changed. Playable: `t/test`, `t/pack`. First look: **`pics/BA-snow.png`**, **`pics/BA-fish.png`**.

## Everything he can do today, marked
Tried this round: three jobs, gum, wheel, Fish Ladder, old fishing. Rest: v22 reports, code.

| More than a minute of fun | Once, then done | A button with a text |
|---|---|---|
| skating, latte, Fish Ladder, gum wall (3 pieces a day), decorating, wardrobe | wheel, ferry, tram, train, salmon throw, photos, hand in hand, small door, open mic, story hour, quiz | **17 of 19 jobs**, old fishing, gathering, council, letters, records, art walk |

## What holds the game back, worst first
1. **The best toy in town lies under his feet and does nothing.** From December to February the whole town is white (`rt/p/s_sheet3.jpg`). You can only walk over it.
2. **17 of 19 neighbours still open a brown screen** when you ask for work (`pics/b1-jobs.png`): emoji apples, 50 second clock, stars, text cut off at both edges. Clock and grades break our own laws.
3. **Nothing he makes is there tomorrow, except inside his cabin.** That is the missing reason to open the game again.
4. **Fishing was a ring to tap** (`BA-fish`, first three): no fish to see, an emoji card, "it slipped away" if you miss 190 ms.
5. **The week is over when he sits down.** `TOWN_EVENTS` has 14 hours a week. At 20:45 only film night runs, on Monday nothing.
6. Small but ugly: "The lump of coal in your pocket has gone warm" stood in the middle of the picture for over two minutes while I walked (`rt/p/s_sheet6.jpg`).

## Which candidates carry an evening, and day 10?
| Candidate | Verdict |
|---|---|
| **Snowman** | Yes. No two are alike, it stays, the town answers |
| **Rod** | Yes, all year. You see who swims there and choose |
| Jobs with real hands | Yes, but three builds. Next, not first |
| Seven evenings | No, as seven games. Yes, as seven reasons to use the four good toys |
| Small door 7 to 12 | A story, not an activity |

## Sample 1: SNOW PEOPLE (`window.__SNW`)
- A ball Mocha began lies by the lake (94.2, 41.2) and at (-27, 75.5). Walk into it: it rolls, grows, picks up grass, leaves a furrow. No button. Or stand still on snow: "Roll a snowball".
- Push a smaller one against a bigger one: hup, it sits on top. **Mocha comes, rolls the head himself and puts it on.** About a minute of pushing in all.
- The face: coal, carrot, arms, scarf and five odd things that change daily (Gus's herring, a donut with one bite, a colander). Drag them anywhere. **A thumb on the snow itself draws**: the smile in the pictures is drawn.
- "He's done": the town names him ("This is Kevin. he is waiting for somebody. nobody knows who"), a print goes into the album.
- **Tomorrow:** a small snow ghost stands beside him; then a robin; then somebody left him a cocoa. And after his first one, **every night one neighbour builds one too**: Gus (herring nose), Juniper, Basil, one with horns by the caboose, Mabel, Wendell, Chip (`pics/n2-town.png`). His five newest stay, smaller every day, gone after 12.

## Sample 2: THE ROD (`window.__FSH`)
- Fish shadows of the right shape and size. Pull back, let go; a ring shows where it lands. It goes under: hold. When he runs, let go; lean against him.
- **Nobody loses a fish for being slow.** Bot test, 45 fish: 0 lost. Chinook on the hook: never thinks 10.6 s, lets him run 7.6 s, also leans 4.9 s.
- Then the lens turns round: he holds up the real fish at its real size, Mocha beside him. "Back he goes", "Keep", "Gus, 25".
- **Old Button**, a sturgeon of ten feet, on some evenings: comes up, looks at you, gives the lure back.
- He looks for open water by himself (tried at seven piers). Only Gus stops buying after ten.

## Cost (this machine)
| | Before | After |
|---|---|---|
| Programs in winter | 80 | 79 to 81, no new material |
| Main Street west | 144 / 206k | 148 / 204k |
| Square | 135 / 252k | 138 / 262k |
| Market corner | 95 / 169k | 95 / 179k |
| Lake, own snowman + trail | 147 / 162k | 152 / 167k |
| Fishing | 53 / 77k | 60 / 80k |
| Holding the fish up, town behind | none | 129 / 236k |

Start +2 ms. Page +75 KB raw, +29 KB packed. One snow person: 1 draw, 2 to 4.5k triangles. Save: `S.you.snw` (5 x about 150 letters), `snw1`, `snb`, `fbest`. The look for open water takes 6 to 65 ms, once.

## What the week looks like
Four toys (snow or season, rod, cup, ladder), each evening one reason, everything open until 22:00:
- **Mon** quiet: Reed says Old Button was seen. · **Tue** quiz from Mocha's own diary. · **Wed** story hour, then three cups for whoever is cold. · **Thu** paint with the finger; it hangs in the studio (`hit()` and `groove()` exist). · **Fri** the film runs. · **Sat** market: work one stall with real hands. · **Sun** open mic.
- Every morning: what happened to Kevin, and whose snowman is new?

## What to build
1. **Finish both samples** (M). Snow: tree branches in front of the lens while pushing, Mocha's back while he brings the head. Fish: strings of lights cross the picture at (-62, -12).
2. **`TOWN_EVENTS` hours to 19:00 to 22:00, one reason a day** through `V22DAY` (S).
3. **The other three jobs in their rooms** (L), same rule as the face: things lie there, the thumb puts them. Gus: wrap a fish. Books: find the gap. Gifts: fold, tie. Then delete `mgStack`, `mgShelf`, `mgWrap`, the clock and the stars.
4. **The same hands in every season** (M first, S each): `open/thing/hit/pin/groove` for pumpkins (October), a scarecrow (spring), sand (July).
5. **Reed's board at the pier** (S): your longest of each kind as a chalk outline (`S.you.fbest`).
6. **Lake Cedar in summer** (S): `fishEdge` for the lake.

## What NOT to do
- No seven mini games. No score for a snowman, no "perfect cast", no bar on the screen.
- Not more than about ten snow people.
- Do not let Mocha be steered: his part is where he floats. `G.act`, `G.mode`, `G.target` are never written. **To decide:** he brings the head in under 9 s, but he stands beside you as long as you work on the face, longer than the 8 seconds of the old rule.

## Honest: not seen, not tested
- No real phone. Most play was with real touches on a clock stepped by hand; one short real-time run did face, name, print, save and reload. There he stepped over the ball at 3 pictures a second; repaired, not repeated in real time.
- The very last build changed one style line (his name card over the fishing hint) and was only checked for syntax.
- Sounds never heard. Landscape, saver, two devices, reload with `fbest`: not tried.
- Old Button and the chinook were put in the water by script. His free appearance (1 in 2 to 3 after two fish) was not seen.
- Quiz, story hour, open mic: not met this time.
