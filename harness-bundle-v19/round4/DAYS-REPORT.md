# Job D: his days in the full game (WONDER-3 in base4)

All edits are inside `// ==== WONDER-3 ====` … `// ==== WONDER-3 END ====` (base4 lines 21718–22098). `diff before.html index.html` shows only hunks between those two lines. Nothing outside the block was changed.

## Tools (tests/)
- `sim.js`, `simlib.js`, `once.js`, `measure.py` are round 3's tools, re-pointed. `simlib` now also logs Mocha's own words. `once.js` accepts `-` for a fresh ghost.
- `dump.py` prints everything written and said, in time order. I used it for reading.
- `evesheet.py` builds the overheard-evening sheet. `diarysheet.py` is round 3's.
- `test-r4.js`: evenings, friend visits, stay pay when hidden or closed.
- `test-refill.js`: a save with 160 diary pages, opened a day later. It checks the diary length, the queue, the archive, duplicates in the archive, and whether every page of the save is still known (`f8.flush`, `f8.load`, `f8.pages`).
- `test-replay.js`: for each story beat in a save, the replay's plan over the 12 hours around it.
- `shot-replay.js`.
- `q2`–`q5.sh` are the queues I used: one browser at a time, each run in the background with a timeout.
- Builds:
  - `runs/b4` = base4.
  - `runs/gw` = base4 minus the WONDER-3 block, with the two localOutcome lines put back. This is the "ground-work build" for coins.
  - `runs/cN` are my snapshots. `runs/cNinteg` are TEST-ONLY copies with the integrator's two core lines (`tests/integ.py`).

## Numbers (each run is a freshly born ghost on the same calendar; single runs move a lot between ghosts)

**Three visits a day (8:15, 12:36, 18:30, 4 minutes each), 34 days from Nov 22 (Thanksgiving to Christmas)**

| | ground work (base4 without WONDER-3) | base4 | after: ghost 1 / 2 / 3 |
|---|---|---|---|
| diary lines a day | 30.9 | 12.9 | 13.1 / 13.6 / 13.6 |
| lines repeating a sentence of the last 7 days | 52.3% | 3.2% | 3.2% / 4.1% / 1.9% |
| Wendell's share of overheard lines | 70% | 41% | **31% / 29% / 28%** |
| coins earned | 1419 | 1457 | **1531 / 1644 / 1438** (+8% / +16% / +1% vs ground work) |
| second friend (160 points) | day 17 | day 16 | **day 19 / 18 / 19** |
| page errors / SYS.n | 0 | 0 | 0 |

**Once-a-day owner: a real page load at 19:00, 4 minutes, 21 days, fresh ghost from Nov 29**

| | base4 | after: ghost A / ghost B |
|---|---|---|
| Wendell's share of overheard lines | 68% (42 of 62) | **9% (4 of 45) / 38% (26 of 69)** |
| other voices | 5 others, mostly one line each | A: Mabel 12, Hank 10, Tabitha 5, Basil 5…; B: Rosalind 15, Hank 12, Mabel 7… |
| lines repeating (7 days) | 13.2% | 6.6% / 6.0% |
| second friend | none by day 21 (Juniper 154) | none (Mabel 144) / day 20 |

Builds in between: c1 70%, c5 52%, c6 61%, c7 52%. The last steps were the weekly deck, no back-to-back hangouts, and friends who talk.

**The old game's save (save-v18.json), three visits a day, 15 days from Dec 11:** base4 Wendell 49%, coins 867, repeats 4.3%, no second friend. After (c6): Wendell 23%, coins 1327, repeats 0.0%, no second friend. An earlier build of mine (c1) gave 28% and 1029 coins.

**Stay pay** (test-r4, a 4–6 minute job, page hidden 10 minutes after 1 minute):
- base4 pays the watched minute only. Its code takes L=clamp(60 s, 57.5, L), so k≈1, about 12–20 coins.
- After: the whole stay, paid once: 64–76 coins for 240–333 s. A second finish pays 0. pf is cleared.
- Page closed mid-stay: base4 pays nothing (the base resume drops the act after 8 minutes away). After: paid once at the next start (WS.pl=1, one job more).

**Diary pages on a month-old save opened 1.5 days later** (save60 at Dec 24 10:00; test-refill):

| | diary right after start | pages of the save known nowhere | archive pages | duplicates in the archive |
|---|---|---|---|---|
| base4 | 154 | **29** | 2 | 0 |
| base4 + the integrator's two core lines (test copy) | 160 | 0 | 35 | 0 |
| mine (index.html) | 160 | **0** | 36 | 0 (6 came back, 23 queued once) |
| mine + the integrator's two core lines (test copy) | 160 | 0 (one run 1: a page whose text a base routine merge rewrote) | 29–38 | 0 |

**Story beats in the replay of the missed hours** (test-replay, 8 beats of a 28-day save, the 12 hours around each): base4 5 of 8, after 5 to 6 of 8.

**Budgets:**
- Shader programs at 15:00 PHONE: base4 79, after 80. The reading is taken at a different moment of the opening; this job adds no mesh, material or texture.
- Draws +0. No new timers (it rides on the one `LIFE.every(wsTick,1000)`). Nothing per frame.
- Save: new fields S.ws.fd, fv (≤8) and pf (≤4 entries, dropped after 2 days). S.ws is 125–462 bytes on the three saves.


## What I changed (function names)

### 1. Who comes by in the evening (once-a-day owner, Wendell share)
- **`wsEve(t)`: a weekly deck of evenings.** Two are Wendell's, three are for his other friends, and two are quiet. The order is seeded per week, so the catch-up, the live picker and a reload agree. No three evenings in a row inside a week go without him. Over 120 days: 34 Wendell evenings, 52 friend evenings, 34 quiet ones.
- **Wendell is still the one who comes most.** The friend evenings are shared by turns between the friends who can be found, so each friend gets fewer evenings than he does.
- **`hangCands` wrapper:** on a friend or quiet evening (16:30–22:00) there is no Wendell hangout candidate. Traditions (`a.tr`) and an invite already on its way (`a.inv`) still happen. There is also no second hangout within 3 h of the last one. Rain-watching, then a floor picnic, then tea gave 16 of his lines in one 4-minute visit.
- **`wInvTick` wrapper:** no evening invite on an evening that is not his.
- **`wsFriendCands` / `wsFrAct` / `wsFriendAt`: an evening with a friend.**
  - The friend is one of his top 4 bonds (15 points or more) and is not Wendell.
  - He goes where the friend's own plan puts them at that hour (`blockAt(tPlan(id,at))`, so TSP spots map to places), never to a home or a closed shop.
  - Friends rotate (S.ws.fv). The visit is offered 17:30–21:30, with its peak at 18:30–20:30 (hw 12, +5 at the peak).
  - Arrival: a greeting from the friend. Beats: the friend talks on 60% of them (`WSFT`).
  - Outcome: one of 8 diary lines with name and pronouns filled in. The line is always written, like a story beat (`WS.ex`). Bond +6±6 (`wsFrOut`).
- **Wendell's own lines:**
  - On an evening that is not his, his idle lines come at most every 150 s.
  - After his goodbye he is quiet for 3 min (`WS.wq`).
  - His filler lines come every 100 s, was 60 s.
  - A holiday greeting is heard at most once in 3 hours, whoever says it (the `holLine` wrapper). Juniper, Wendell and the shops all said "happy holidays! ❄️" and "stay warm out there 🧣".
  - Wendell's own holiday line: once in 2 days.
  - More variants for the knock, goodnight, the soup and "the kettle will keep" (`WSWSC`).

### 2. Stay pay when the page is hidden or closed
- **Hidden 8 min or more** (the LIFE handler `ws`): he is now paid for the **whole stay** (`s.L`), not just the watched minutes. The stay is stamped at its end, and `hiddenAt` moves to the end of the stay, clamped so the base resume still runs its catch-up. The catch-up starts where the stay ends, so those minutes are not lived twice.
- **Paid once only:** WS.st is cleared, the base resume clears G.act, and test-r4 shows that a second `finishAct` pays nothing.
- **Page closed during a stay:** on hide, `S.ws.pf=[act key, start, length(, friend id)]` is written. At the next start, `wsPaidLate()` pays it once, unless the base `nowResume` picked the same act up again (away under 8 min).
  - pf is cleared on every finish and dropped after 2 days.
  - A friend visit is rebuilt from pf[3].
  - `wsFix` caps pf.
- test-r4 shows the measured stays (below).

### 3. Diary pages after a long absence (integrator items)
- **`wsRefill()`**, after the boot tidy: the pages the boot catch-up pushed past 160 come back, newest first, up to 160. They come from the save as it was before this start (localStorage KEY) or from `S.f8q`. The rest go to the archive queue through `f8Queue`. f8Queue and the archive both skip pages they already have, so nothing is archived twice. Pages that come back are taken out of `S.f8q`.
- **`wsBootTidy`** uses the integrator's guard exactly: `!(typeof DIARY0!=='undefined'&&DIARY0.has(e))&&` in the `mine` filter, and in the new kept-line pass. The `const DIARY0=new Set(S.diary)` line before the boot `catchUp()` is outside my block, so **I did not add it**. My code is safe without it (typeof). In the test-only copies (`runs/*integ`, made by `tests/integ.py`) I added both of the integrator's lines.

### 4. Stories, replay, order
- **A story beat** is never the day's "best part" (wsMood1 returns before it marks a best). It now scores +1.4 in `b29Score`, through a wrapper that checks the beat-line prefixes, so the replay, the Dispatch and the chapters count it as one of the day's moments.
- **In the boot catch-up**, a beat goes only where his day has a gap (`wsBusyAt`). It never lands on top of a shift, or within 6 h before a trip.
- **Building pages** written while he is asleep in a catch-up (a thrift-shop run at 01:00, work at 04:22) move to his morning. This happens in the live catch-up, and in the boot tidy for the boot catch-up.
- **"I want to build something: X"** now goes before the first supply trip for X. Before, it was stamped 00:00, after the trip.

### 5. Reading two weeks (what was flat, wrong or repeated)
- **Two tails in a row** ("Good call, me. The rest of the day was just around it."): the best-part tail replaces a WSPOS tail.
  - There is no best-part tail on Goal, Asked, Learned, Weather, Rest or Story pages. A goal page was getting "The rest of the day was just around it." because it shares a timestamp with the act.
  - Fewer mood tails overall: positive 22%, was 30%; negative 28%, was 50%.
- **Dream sentence order:** WONDER-2's `wdDRest` takes "Dreamed about …." out and puts tonight's dream at the end. My two sleep lines that began with it came out as "It all made sense at the time. Dreamed that…". The dream sentence is now last in every sleep line.
- **Kept lines that repeated word for word now vary.** This also applies in the boot tidy, since the boot catch-up runs before the block.
  - "Did it! I wanted to … ✨" (6 variants).
  - "New goal (I picked it myself):" (5 variants).
  - The same goal again within 3 days says so ("Still on it: …", "… again! ✨ Second helpings.").
  - Discovery "It was just out past the edge…" and "Putting it on my map." (6 and 4 variants).
  - Workshop "I made a thing that wasn't there before…" (6 variants) and "Resourceful ghost." (4 variants).
- **Thinning** never leaves a stub. "Tried to make salmon chowder in my kitchen." was all that remained of a line; a line under 48 characters after cuts is now left out.
- **His musings** (`muse` wrapper): none comes back within 90 minutes. In 34 days, "Waffles and me, ready to roll 🚲" came 40 times, "my phone is so cute 📱" 31 times, and "goal: …" 28 times. "reading… i really like music" (two different interests) now names one interest.

## How it was tested
All runs used one browser at a time, in background queues with timeouts (`tests/q2.sh` to `q7.sh`). Measures: `tests/measure.py`. Outputs: `tests/out/` and `runs/` (the logs, diary.jsonl and visits.jsonl of every run; page copies and saves removed).
- **Runs:**
  - Three fresh ghosts over 34 days, three visits a day (`c6f1`–`c6f3`).
  - A once-a-day owner at 19:00 for 21 days. This is a real reload each day, so the boot catch-up runs (`c8o21`, `c8o21b`, plus all the builds in between).
  - The old game's save, 15 days, three a day (`c6v18`).
  - The same on base4 (`b4f1`, `b4o21`, `b4v18`) and on the ground-work build (`gwf1`).
  - After the final small edits (musings, friend talk), an 8-day run (`c9s8`): 0 errors, repeats 0.8%.
- **Reading:** I read the whole diary and every overheard line for Dec 7–20 of b4f1 and c6f1, and the 21 evenings of each once-a-day run (`tests/dump.py`).
- **Unit checks:** `test-r4` on the final build: 9 PASS. They cover:
  - the evenings;
  - no Wendell hangout on others' evenings;
  - friend visit on offer, turns, lines filled;
  - a friend visit written even on a full day, with the bond growing;
  - hidden stay paid once in full;
  - closed stay recorded and paid once.
- **test-saves:** 18 PASS. Saves save60, save14 and v18 load with no errors; hobbies and dreams are intact; no bond is lower; every older page is kept; WS fields are 125–462 bytes.
- **test-refill:** on the final build, and on the test-only copy with the integrator's two lines.
- **test-replay** on a 28-day save.
- **Smokes:** at 1, 9, 15 and 21 h, all `errs []`.
- **Tour:** `tour.js` at 390x844, `ALL errs []`. Its "info" step needs `__ev`, which is not in index.html, as it should be.
- **Syntax:** `node --check` of the script is OK.
- **diff:** `diff before.html index.html` shows only hunks between base4 lines 21732 and 22097, all inside the block.
- **Shots** (`shots/`, all looked at full size):
  - `diary-week.png`: Dec 7–13, before | after, repeats in red.
  - `evenings-once-A.png` / `evenings-once-B.png`: the once-a-day owner's 21 evenings, before | after, every line overheard and what he was doing.
  - `replay-beat-before-after.png`: the replay of 22:00–12:00 landing on the 08:16 café story beat, phone size. The frames are in `shots/frames/`.
  - `smoke*.png`.

## Still weak (honest)
- **Once-a-day Wendell share swings a lot from ghost to ghost: 9% and 38% on the final build** (base4 68%; my builds in between 52–70%).
  - The deck makes 2 of every 7 evenings his, and he still calls, knocks and does traditions. But whether a hangout starts in the four minutes after 19:00 is luck.
  - In run A no hangout fell at 19:00 at all, so Mabel (7 evenings heard) and Hank (5) were heard more often than he was (4). "Wendell stays the most frequent" holds by design (2 evenings a week, against 3 shared by turns between 2–4 friends) and held in run B, but not in run A's numbers.
  - If you want him heard more for this owner, the knob is the deck in `wsEve` (`['w','w','f','f','f','q','q']`). With three W evenings I measured 52%.
- **One hangout heard in full is still 6–10 of his lines in 4 minutes.** Those are the scripted beats; cutting them would orphan Mocha's replies.
- **Second friend by day 20:**
  - three a day: days 19, 18 and 19 (base4 16, ground work 17);
  - once a day: day 20 in run B, none in run A (Mabel at 144 of 160), as in base4 (none).
  - Friend visits add +6±6 a time, but the friend points are ground work.
- **Coins:**
  - fresh ghosts +1% to +16% against the ground-work build (+8% average), within 25%;
  - the v18 save earned 1327 against base4's 867 (c1: 1029). That is one ghost each and I could not pin the difference on stay pay (odd-job pay summed from the diary was 317 against 369), so treat it as unexplained.
  - Paying the whole stay when hidden adds money that was simply lost before.
- **Repeats for the once-a-day owner:** 6.0–6.6% on the final build (base4 13.2%). One run in between (c7) was 11.0%, mostly trip lines, which are never left out.
- **Replay:** 5 or 6 of 8 story beats appear (base4 5). The misses are camera-frame misses, outside my block. During the replay the frame I shot is half filled by a dark roof in the foreground (WONDER-2's `wdFit` choice, see `shots/frames/`).
- **Friend visits** happen where the friend's plan puts them, often their own shop at closing ("visiting Juniper at Drizzle & Bean Café", "visiting Hank at Puget Pantry"). The friend has no special pose or seat: they stand where their plan puts them and talk.
- **Mocha's own musings** are throttled per page session. A once-a-day owner who reloads hears each at most once a visit.
- **The 34-day fresh runs were made on build c6,** before the last small edits: no back-to-back hangouts, fewer tails, the build plan before its supply run, the musings, friend talk. The 8-day run, the unit tests, the refill test, the smokes and the tour were re-run on the final build. test-saves ran on c8, which differs from the final build only in the musing throttle. The two once-a-day runs are on c8 (everything except the last musing throttle).

## Seen outside my area (requests, with function and base4 line)
- **core `addEntry` (line 6220)** trims to 160 during the boot catch-up, before the F8 hook (line 21308) exists. On save60 opened a day later, base4 left 29 pages of the save known nowhere. The integrator is fixing this. With `runs/b4integ` (their two lines alone) and with mine, test-refill finds 0 lost and 0 duplicates.
- **`localGoal` (line 6728) / `completeGoal` (6725):** the same goal is picked again right after it is completed. "try two things I've never done" was completed 4 times in two weeks, and "get better at poetry" was set and completed twice in one evening. I only vary the words.
- **`muse` (line 7655):** `${pick(ti)[0]}… i really like ${pick(ti)[0]}` picks two different interests. The list is also short, so it repeats; I throttle it from the block.
- **`bondTierUp` (line 1544)** writes "Best friends. I put a framed photo of me and Wendell on my wall." and the B17 tier-5 scene (line 14061) writes Wendell's polaroid "for my wall" the same evening. That is two framed photos.
- **Dream fulfilment (line 1801)** is stamped at the same minute as the petition's grand opening, so the diary order of "My dream came true" and "had its grand opening today" depends on the sort. It should be at +1 min.
- **The dream plan text (line 1727)** says "learn a real pie at the bakery".
- **Record gift (line 17082):** "Someone gave me Bossa Bean." came on the same day as "Brought home the Bossa Bean from Rain City Records".
- **Christmas Day:** he works a café shift on Dec 25 morning (job picker). My stories rest on Dec 24 and 25.
- **Replay camera (`wdPlan`/`wdFit`, line ~22950):** story beats reach the replay 5 of 8 times in both base4 and mine. The 3 misses are places that do not fit the replay's one camera frame (Cedar Lake, the market, the bookstore late at night). It is not the score.
- **Keeper greetings (`k.hi`, KEEPERS line 631):** Juniper has few. "hi mocha! oat milk today?" came 3 times a week.
- **`mkbuild`:** building lines stamped at night in the catch-up. I move them in the diary; the root is the builder's timing.

## Critic pass (a second reader; details in CRITIC.md)
All edits are inside the WONDER-3 block. The final block runs from line 21718 to line 22217, and `diff before.html index.html` shows hunks only inside it.

**Fixed, worst first**
1. **The once-a-day owner's evening was spent before he arrived.**
   - The boot catch-up (16:00–18:54) used up Wendell's hangout and the friend visit. At 19:00 the 3-hour rule and `fd` then shut both out. Even when the visit was on offer live, it lost under squared weights (0 of 60 picks with a score of 19.8).
   - `wsHold`: the catch-up that runs as you arrive leaves tonight's visit for you.
   - A `localChoose` wrapper makes tonight's visit his habit, the way the base treats traditions: Wendell .55 per choice, a friend .7. It is never forced, and the why card says so.
   - The 3-hour gap now counts only hangouts you watched (`WS.lh`).
   - Result: Wendell's share is 40 / 46 / 43% on three ghosts (was 9 / 38%), and he is the first voice in all three.
2. **Leaks onto other people's evenings.**
   - Wendell's weekly evening traditions now take one of his two deck evenings (`wsEve`).
   - Each friend gets at most one evening a week, the closest first.
   - A friend evening gives 8–16 bond points, like a hangout.
   - Friends talk every 14–22 s (was 16–28).
   - The hangout he picks is one he has not done in 10 days: the floor picnic with the same three lines was 3 of his 4 evenings.
3. **Stay pay.**
   - Closed page: `wsPaidLate` paid the whole stay although the boot catch-up had already lived from the close. Now it pays up to the close, and never past now.
   - Hidden 8–14 minutes: the stay is paid up to where the catch-up starts.
   - Pay is scaled by `L/78`, an act and its walk, instead of `L/57.5`. Before, a 5-minute job paid 1.36 times the old rate and a fresh run earned +33%. Now: +10% / −15% against two ground-work ghosts, and v18 −7% / +8%.
   - The v18 +53% was the hidden-stay finish (about 93 coins each against base4's 48), not double pay.
4. **Writing.**
   - "again ✨ Second helpings" on a first completion.
   - A fact cut in two after "St.": `wsSplit`, and quotes are never half-thinned.
   - Building pages at 04:2x and during a trip now move to his morning or to after the trip.
   - A plan written after its supply run now moves before it.
   - The same pals' script twice a day.
   - Clumped news openers, now dealt like cards, as are friends' greetings and lines.
   - Shrug tails after warm lines.
5. **Other systems.**
   - Stories and friend visits wait during the blackout.
   - `wsBusyAt` no longer stops at the unsorted doodle pages.

**Tests (final build)**
- once-a-day o10: Wendell 43%;
- fresh 34 days: repeats 1.1%, coins 1568, second friend day 18;
- crit-pay 5/5 and test-r4 9/9 (its pay expectation is updated to /78);
- test-saves 18 PASS;
- refill with the integrator's lines: 0 pages lost, 0 duplicates in 4 runs; the builder's one lost page did not come back;
- account copy 194 KB after a month on save60;
- replay picks 8 of 9 story beats (base4 6);
- smokes `errs []`, tour `ALL errs []`, programs 79 → 79.

**Still weak**
- Wendell's share is borderline: one run of three was 46%.
- The second friend for the once-a-day owner came by day 20 in 3 of 6 runs.
- Coins vary ±25% between ghosts even on ground work.
- Tools: `tests/crit-*.js`, `tests/eve.py`, `tests/coins.py`; runs: `runs/k/`. Sheets: `shots/final-*.png`.
