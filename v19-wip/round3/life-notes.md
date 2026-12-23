# LIFE notes: Mocha over 34 days (Nov 22 to Dec 25, 2026), v19/index.html, no AI

## How it was measured
All scripts are in this folder. `sim/index.html` = v19 plus one line (`window.__ev`, an eval inside the closure). `page*.js` install a movable clock.
- B run (B0..B8.json): the REAL frame loop (updateMocha, town, doors, nav...) with drawing off, LIFE.pause/resume between visits. 34 days, 3 visits a day (8:15, 12:36, 18:30), 4 minutes each = 102 visits. The most faithful run; numbers quoted are from here unless said.
- A run (A1..A3) and C run (C1..C3): same 34 days, faster chooser loop, 10 and 5 minute visits. Same patterns, stronger.
- D1/D2: an owner who opens the game once a day at 19:00 (D2 = real frame loop).
- an.py (acts), rep.py (diary repeats), w.py (weather, mood, needs, coins, spoken lines), dia.py (print the diary).
- nb.js, stuck.js, stuck3.js, v1.js, you.js = proofs of single bugs.

## Bugs proven
1. MARKET TRAP. Door 'shutter' (only the market): line 4868 opens it only when `doorCan(d,NPC0)` (= open to the public). Gus's lunch 12:00-12:45 (TBRK, 692) and closing at 18:00 shut it on whoever is inside. navStep (7736) then waits for `dr.ang>=1.05` for ever; travelWatch (6822) re-plans at 25 s and drops the act at 40 s, picks a new act, waits again. Proof stuck3.out: 18:01 to 18:11 twelve acts dropped at (-36,-11.6); at 23:52 still there "sleeping on his blanket nest". In B run it happened by itself on Dec 11, 14, 18 and 22: on each of those days BOTH the 12:36 and the 18:30 visit showed a frozen ghost (8 of 102 visits, 19 "oh well, next time"/"huh, can't get there right now" lines).
2. EMPTY lines:[] THROWS. pick([]) is undefined, fill(undefined) (550) throws inside localOutcome (6010). Two acts carry lines:[]: nestCands (2089, order the stove/bed/couch) and recBuyCand (13525, vinyl). Proof nb.out on the untouched v19: 400 coins, "ordering a little stove at Otis's desk", THREW, coins still 400, home unchanged. The B30 wrapper (1834) that calls wantShop runs after the throw, so the furniture is never bought by the act made for it. 5 of 30 nine-hour catch-ups with money in hand died completely.
   When catchUp dies on resume (8529) `isQuiet` stays true for the rest of the session (v1.out), and mailDeliver/save/renderTab/"you're back" are skipped. Boot resets it, resume does not.
3. SWALLOWED CODE. Line 2066 ends a comment with "...frees its want slotconst hurt=f[slot]||...;if(!hurt)continue;" so the "did it hurt today" gate is inside the comment. Every missing item gains +.3 every night, all six hit weight 1 by night 4 and the ladder has no order.
4. FURNITURE THAT NEVER ARRIVES. wantBuy (1777) only pushes to S.mine {w:'room'}; only nestShop (2081) calls nestAddTok. B8 save: 8 room pieces paid for (stl, wpc, rgb, rtb Clothed Bistro Table 60, dsk Pedestal Desk 95, rgc, fpq, wpp) and none in S.homeItems.home. Diary Dec 8 "Brought the Clothed Bistro Table home... Worth every one."; Dec 21 "Tea with Wendell on my moving box." Picture: shots/life-home-bare.png. Same for clothes: S.mine {w:'worn'} bnn, rbt, bkh, swt never enter S.owned, so he never wears them (but posts "me and my new rain boots").
5. BUYS FROM WENDELL'S LIVING ROOM. wantExpose for pid 'neighbor' (1767) passes pid as the shop: "Brought home the Round Shag Rug from Wendell's House." (coins paid to nobody). 2 in A, 2 in B, 10 in C.
6. BUYS THE SAME THING AGAIN. wantSee/wantAdd never check S.mine: Green Typewriter on Dec 2 and Dec 22 (B), five doubles in A, up to 4x in C.
7. BIKE WEIGHT. gearScore (911) adds I0('bikes')*.3 with interest up to 30 = +9, then squared. Everything else uses 1.6*tanh(i/5). 105 of 797 choices (13%), 36 after dark, 9 in drizzle/rain in the dark or rain, in December.

## Balance
- Interests: 12 of 34 tags at the cap 30 on day 34 (18 to 20 in A/C), 0 below zero. Cause: e gets +interest*.04 per tag (5992) and bumpInterest adds e*1.1-.15 with no fade. So e is nearly always 1, so 217 of 521 lines end in "Loved it." or "Best part of my day." and 3 of 521 say anything negative.
- Needs at every choice, median energy 94, snack 94, social 100, fun 100, curious 100. They only fall while you watch (6833), never in catchUp.
- Mood at every choice: giddy 663, cheerful 126, warm 6, cozy 2 of 797. Eleven moods exist and are drawn; seven never came up at a choice.
- Wendell: friend day 5, best friend day 24 (893 points). Next best: Juniper 65, Hank 48, everyone else under 30. TIERS friend = 160. "Be friends with every keeper" (8 keepers at 160) would take about 10 months.
- Home after 34 days: armchair, lamp, blanket, box, bulb, loveseat (Dec 19), stove (Dec 24). No bed.
- Coins: in 1,310 (43 odd jobs 821, 11 shifts 379, gifts 77, paintings 33), out 1,369, of which 1,063 went on 30 shop purchases and 138 on 5 trips.
- Council: townsfolk petitions with 1 signature pass 0 of 55, 2 signatures 17 of 30, 3 signatures 34 of 34 (3-year sweep). Signatures only ever grow for Mocha's own petitions (14300). Marigold, Dale, Birch and Pippin have no PALS entry, so half of all filers can never win.
- Pal talk: 15 pairs, 12 fixed scripts, always the same first lines in the same order (9500 area, tChatStart slice(0,n)). None mention S.town.news.
- Wendell's idle lines: 8 (6963) + 3 winter. 1,369 NPC lines in 408 minutes, 1,250+ his: "happy holidays!" 120, "stay warm out there" 108, "these tomatoes won't grow themselves" 49 (38 in December).
- "you're back! i did N things while you were gone": 102 of 102 visits.
- 41 hangs, 10 of them gardening (the hang has no season, 1191) and 5 "watered the tomatoes" (w2Water 1356, no season) in winter.

## Diary as a reader
Good: the trips, Tamarack, the workshop, the shifts ("Someone ordered 'something sad but danceable.' I made a lavender latte. They danced."), Christmas morning, the first-time entries. These are lovely. They are 1 line in 8.
Bad: the rest is a log. 32 lines a day (B) to 52 (A). 37% (B) to 54% (A) of lines are a sentence he already used in the last 7 days. 40 of the 74 base acts have exactly ONE line and 19 have two (551-629). The capped list (160) holds 3 to 4 days, so on Dec 25 the first snow, his first shift and Thanksgiving are already gone from the diary tab.
Same day, 8:16 to 8:26 on Christmas morning (A): gardening, bike ride, jukebox, fish market, moss nook, fog poem, Ferris wheel, latte art. Ten minutes.

## Ready lines (paste into ACTS lines; {w} style slots not needed)
park bike: "Took {bike} the long way round the lake. Frost on the bridge rail. I wrote hi in it." / "Rang my bell at a goose. The goose rang back, sort of." / "Rode one-handed for four seconds. Nobody saw. I'm telling you so somebody knows."
promenade bike: "Raced the 4:10 ferry along the rail. It had a head start. That's my position." / "Stopped {bike} halfway to let a very small dog finish crossing. He took his time." / "Wind at my back all the way down. Wind at my front all the way home. Fair is fair."
jukebox: "Put a coin in and pressed the button with the worn-off label. It was a waltz. Two strangers waited for the bus in three-four time." / "Someone had already paid for the next song. I sat down and let it be a present."
barista chat: "Juniper is trying to name a drink after the fog. So far: 'The Fog.' We're brainstorming." / "Learned that the good mugs are on the second shelf and I am allowed to know that now."
garden (Nov to Feb): "Tucked straw around Wendell's sleeping garden like a blanket. He tucked one bit twice." / "Nothing to pick in December. We sharpened the trowel, oiled the gate and called it gardening." / "Sorted seed packets with Wendell. He reads each one out loud like a letter."
gum wall: "Counted eleven new colours in the alley. One of them is a mistake." / "A kid asked if I was gum. I said not that I know of."
fish market: "Gus let me hold the ice scoop. It's just a scoop. I felt very official." / "The salmon went wide today. A woman in a red hat caught it without looking up from her phone."
armchair at Mabel's: "The cat took the good half of the chair. I got the half with the draft and a better view of the poetry." / "Read the last page first by accident. Now I'm reading to find out how they got there."
wheel: "Stopped at the very top for a minute. Someone far down was hanging laundry in the rain. Optimist." / "Shared a gondola with a pigeon. He got off at the top."
troll: "Told him my plans. He didn't laugh. He's the only one who's heard all of them." / "Somebody left him a scarf. It's far too small. It suits him."
nap hobby: "New personal best: forty minutes, one dream, zero sheets on the floor." 
people-watching: "A man practised a speech at the crosswalk. He got the light and lost his nerve. I hope he tries again."
negatives he may really mean (e<.05): "The claw machine and I are taking some time apart." / "Went to see the wheel. Too windy. My sheet had opinions." / "I don't think I'm a gum wall ghost any more. I used to be. People change."
thoughts (replace the 3 fixed ones): "I thought today would be about the library. It was about a glove I found outside it." / "Nobody said my name today and it was still a good day. That's new." / "I keep saving the window seat for someone. I don't know who yet."

## The five changes that would make watching him most rewarding (in order)
A. One evening page instead of a log (finding life-6). B. Small stories that run across a day or three (life-13). C. Longer stays with little beats (life-12). D. Real ups and downs: needs, taste, mood (life-7, life-8). E. A home that visibly fills up with exactly what he bought (life-3, life-4).

## Fixes already tried in a copy (simfix/index.html) and working (you1.out = before, you2.out = after)
- Before: at 18:01 inside the market, the OWNER'S OWN CHARACTER is trapped too: two tap-to-walks of 40 s each end at (-36,-11.6), inside the door. Mocha: dropped, still inside.
- Line 4868, replace `shut?(doorCan(d,NPC0)?OPEN_A:0)` with
  `shut?(doorCan(d,NPC0)||now-d.req<1200||AG.you&&!AG.you.gone&&placeAt(YOU.x,YOU.z)===d.pid&&Math.hypot(YOU.x-d.wx,YOU.z-d.wz)<3?OPEN_A:0)`
  After: the owner walks out, Mocha is home in 24 s, 0 stuck events.
- Line 6010, replace `act.lines||[...]` with `act.lines&&act.lines.length?act.lines:[...]`. After: 400 coins became 260, the token stv.0.-1.-1.0.0 is in his house, the diary says "The little stove came in a big kraft box with twine."
  (The generic fallback line "Spent some time at ..." should be skipped for acts with nb or fx recbuy, because the purchase writes its own line.)
