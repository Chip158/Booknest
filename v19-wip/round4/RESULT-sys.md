# BUILD-SYS: Mocha's life bugs (life-1, 2, 3, 4, 7, 8, 9, 11, 15, 16, world-11)

File: b/sys/index.html = the untouched base + `block.js` (one block marked `/* ==== V19 SYS ==== */`, just above `const KEY='mocha-seattle-v1'`) + 22 small line edits. `python3 -I patch.py` rebuilds it from base; each edit must match exactly once, so it also shows a merger exactly what changed. MD5 in final.md5.

New save field (all optional, old saves get it on load): `S.sys` = quiet loves and lukewarm things, one-a-day marks, "things unpacked" mark. Petitions gain `sd`, a wardrobe piece bought in a shop gains `cc`.

## The table (inspectors' simulation, real frame loop, Nov 22 to Dec 25, 102 visits of 4 minutes)
"Before" is my own run on the base copy, not the older v19 numbers. Each run is a different, freshly born ghost, so single numbers move between runs.

| | before (base copy) | after |
|---|---|---|
| stuck visits | 4 of 102 (Nov 25, Dec 9, Dec 11), 29 acts dropped | 0 of 102, 0 dropped |
| thrown errors | 2 (vinyl browsing) | 0 |
| acts by hour, 7 to 23 | 34 119 39 29 34 129 30 24 19 19 35 114 18 20 18 16 0 | 12 138 38 22 19 124 16 32 31 28 27 106 21 20 20 20 2 |
| acts a day | 20.5 | 19.9 |
| share of his top 4 interests (of all interest points) | 22%; 13 interests stuck at the ceiling of 30 | 34%; ocean 12.2 and reading 12.1, everything else under 6; none at the ceiling (two other ghosts: 34% and 39%, with 3 and 4 clear favourites) |
| what he says about it | 224 "loved it", 8 "not for me" | 153 and 20 |
| moods at choices | giddy 90%, cheerful 8% (4 kinds) | cheerful 23%, warm 17%, proud 13%, sleepy 10%, cozy 9%, giddy 8%, nervous 4%, content 4%, restless 4%, wistful 3%, lonely under 1% |
| moods seen a week | 1 to 3 | 10 or 11 (6 in the short first week) |
| needs at choice, median (energy, snack, social, fun, curious) | 99 96 100 100 100 | 79 47 84 84 79 |
| the same, lowest tenth | 87 83 99 100 99 | 51 30 58 61 52 |
| how long a need under 32 lasts, awake (last ten days) | never happened | median 1.0 to 1.5 h, 9 in 10 over within 1.9 h |
| his own pieces at home on Dec 25 | 2; paid for as furniture 11, 1 of those in the house | 12; paid for as furniture 6, all 6 in the house |
| bed, stove, chair, couch | couch Nov 24, chair paid for but never seen, no bed, no stove | bed Nov 26, stove Dec 1, chair Dec 2, couch Dec 17 |
| clothes paid for / in his wardrobe | 3 / 0 | 1 / 1 (3 / 3 in another run) |
| bought twice / bought in a neighbour's living room | 3 / 3 | 0 / 0 |
| friends (160 points) on Dec 25 | Wendell 969, next best Juniper 73 | Wendell 537, Rosalind 424 (friend on day 13), Juniper 306, Mabel 209, next Rowan 152 |
| bike rides | 57, 26 of them dark or wet | 7, none dark or wet |
| weeding or watering in winter | 16 | 0 |

## Opened once a day at 19:00 (14 days, from the same mid-December save)
| | before | after |
|---|---|---|
| days with a morning (something before 11:00) | 2 of 14 | 14 of 14 |
| nights he slept, with a line about it | 2 | 14 |
| acts a day | 9.9 | 15.8 |
| thrown errors | 1 | 0 |
| needs at choice, median (energy, snack, social, fun, curious) | 94 96 100 100 100 | 61 45 76 84 65 |
| moods at choices | giddy 79%, cheerful 20% | cheerful 28%, warm 16%, proud 15%, then 8 more |

## What each item does now
1. **Doors (life-1).** The market shutter now obeys the same "someone on the way out" rule as every other door. Mocha is out in 2 s, the owner in 1 s, and Gus reaches his lunch in 28 s instead of being held 90 s at his own shutter every noon. 24 buildings tested after closing with stick, tap, Mocha and a neighbour: none holds anyone. Safety net: dropped twice at the same spot, he is set outside that building; coming back after hours he is not left inside a closed shop. Functions: doorTick, travelWatch, sysStuck, sysOut.
2. **Outcomes (life-2).** Empty line lists get a real sentence (or none, when the purchase writes its own), acts without a place or tags are repaired, each catch-up step has its own net, and a catch-up that trips keeps its entries and never leaves the game quiet. 1,008 outcomes tried, 0 threw. Functions: localOutcome, sysLine, sysAct, catchUp.
3. **Things arrive (life-3).** One purchase, one piece at home: a kraft box while you watch, straight into a good spot while you are away. Small things sit on his desk or table, pictures hang on the wall, wallpaper and floors go up in his living room. Clothes join the wardrobe and get worn (five new small models: sweater, waist flannel, rain boots, backpack, mittens). Older saves: once at load up to 6 pieces are unpacked, then one a day. A furnished older house keeps every token and its living-room wallpaper; new pieces stand clear of the furniture and all walking lanes stay open. Also fixed on the way: "moved the sofa to face the window" handed out spots in the wrong order, so pieces could land inside each other (40 of 40 nights with an overlap, now 0 of 40). Functions: wantBuy, nestShop, arrangeHome, nestRoomDef, nestRearrange, nestVis, sysBack, sysHome, sysSurf, sysWear, accModel.
4. **Shopping sense (life-4).** The swallowed line is back, so the needs have an order: bed, then stove, then the rest. Nothing pretty over 15 coins before bed, stove and a couch; a trinket at most every 3 days; never the same thing twice (food excepted); what he likes at Wendell's he looks for in a shop. A page that was reloaded now runs the errands it missed (the shops did not exist yet during the boot catch-up). Functions: nestNight, nestCands, wantSee, wantAdd, wantShop, saveGoal, shopVisit, sysNeed, sysWantOk, sysErrand.
5. **Personality (life-7, life-8).** Four quiet loves and four lukewarm things per ghost (an old save keeps the loves he already shows), a soft ceiling of 14, 3% fade on days he does not touch something. Needs fall while you are away and bounce back. Moods lean a different way in each part of the day, pulled by weather, waking up, company, luck and what just happened; heavy moods last about an hour, then rest for three. Functions: bumpInterest, localOutcome, localChoose, scoreAct, consolidate, moodCalc, computeMood.
6. **Winter (life-9).** No weeding or watering from November to February (watering also not in March); a tucking-in-the-garden hangout, sweeping Wendell's step and four winter outings instead; bikes lose their appeal in the dark, wet or cold, with one brave day a week. Wendell's tomato line is replaced in winter. Functions: gearScore, scoreAct, wouldBike, w2Water, holCands, HANGOUTS.
7. **Mornings (life-11).** The last day starts at his real wake time, earlier days get a morning and an evening, and each night in between has sleep and a dream. Functions: catchUp v2, sysWake.
8. **Friends and petitions (life-15, life-16).** Jobs, shifts, questions, shopping, a daily hello and a chance chat with 14 townspeople all count; Wendell counts in full once a day, then a quarter. Points already earned never drop. Neighbours sign each other's petitions: every filer wins sometimes (Marigold 7 of 13, Dale 8 of 16, Birch 8 of 14, Pippin 3 of 12; all four were 0). After a win the others go quiet for five weeks, so lots stay free. Functions: b28Out, bondAdd, b38Catch, sysSign, sysMeet.
9. **Trees (world-11).** The 30 autumn-coloured trees (21 framing maples and 9 street maples the finding did not list) wear the season's own colours in spring and summer; fall is unchanged. Function: polTreeCols.

## Checks anyone can rerun (from look/build-sys, results of the last run in checks/, the same on the base copy in checks-before/)
Make the test copy first: `./mksim.sh ../../b/sys sim-final` (the page plus one eval hook). `./all.sh` runs everything below.
- `node doors.js sim-final`: 24 buildings after closing. Expect "SHUT IN: none".
- `node closing.js sim-final`: market at lunch and at closing. Expect mochaOut 2, ownerOut 1, gusLeavesForLunch about 28.
- `node things.js sim-final out-base/B12.save.json`: outcomes, purchases, broken catch-ups. Expect threw [], left quiet false, bought there 0, pieces standing in each other 0.
- `node oldhouse.js sim-final out-base/B12.save.json`: a furnished older house. Expect kept true, onFurniture [], onEachOther 0, unreachable lists equal.
- `node rearr.js sim-final out-base/B12.save.json`: 40 nights of moving furniture. Expect nightsWithOverlap 0.
- `node petit.js sim-final out-base/B12.save.json`: three years of petitions. Expect every filer above 0.
- `node moodtest.js sim-final out-base/B12.save.json`: 56 days of moods. Expect 8 to 11 kinds a week, longest low spell about 1 h.
- `node boot.js ../../b/sys out-base/B9.save.json 1 3 7`: real reloads after 1, 3 and 7 days. Expect a morning and "slept" on every full day.
- `node compat.js ../../b/sys <save.json>` (V1=1 for a first-generation save): nothing shorter, interests in the same order; the only "missing" names are day counters, as on the base copy.
- `node trees.js sim-final`: withAutumn 0 in July and April, 30 in October.
- `node reload.js ../../b/sys - 2026-11-22 10 out.json`: ten daily reloads from birth. Expect a bed by day 10.
- `./chain.sh sim-final out-x` then `python3 -I measure.py label out-x/B1 ... out-x/B12`: the 34-day table. `./once.sh sim-final out-x out-base/B6.save.json`: opened once a day.
- `node ../../h/smoke.js ../../b/sys 1|13|20 x.png`: errs [].

## Left, or worth knowing
- The "after" run is one save: days 1 to 24 ran before two last fixes (a piece placed after a table with something on it could land on that table; low needs now recover within the hour), days 25 to 34 on the finished file. A full 34-day run of two earlier versions gave the same picture.
- Interests in old saves are eased once from the 0 to 30 range into 0 to 14, in the same order. Hobbies stay.
- A purchase stays in the save but is not placed once his house holds 44 things; a picture waits if no wall is free (possible in a furnished older house).
- After closing, the owner can still walk into the cafe, studio or nursery behind the keeper who is leaving. That was so before; he can walk out again.
- Snack is his lowest need (median 47), so he goes looking for food. Turn it down with SYSR.snack if you want him less peckish.
- life-9 asked for more than I built: four winter outings instead of six, and three winter lines for Wendell instead of ten a season.
- The pace of townsfolk buildings is only tested as dice and votes (62% of petitions win, was 29%), not over a real year with the town fund.
- Not checked on a real phone.
