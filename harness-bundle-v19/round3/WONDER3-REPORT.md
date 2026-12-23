# Round 3, Job A: WONDER-3 "days that are really different" (track a)

## What was built and where
`/tmp/r3/a/index.html` = `before.html` + one block + two small edits. You can rebuild it with `python3 -I /tmp/r3/a/build.py`. Each edit must match exactly once.

The block is `// ==== WONDER-3 ====` ... `// ==== WONDER-3 END ====` (lines 17892-18230), placed directly before `// ==== FEEL-3 (v20)`. Its source is `/tmp/r3/a/ws-block.js`.
- Prefix `ws`. `wdArcLine()` was free and is exported under that name.
- Nothing is added after P19-END and no `wd` names are used.

**The two edits, both inside `localOutcome`:**
- The hobby line now reads `act.hobby?wsHobby(act,t):sysLine(...)`.
- The mood tail is now `const mood=wsMood(e,act,t);`.

Everything else hooks in by wrapping hoisted functions inside try/catch, always calling the previous version. Wrapped: addEntry, localOutcome, localChoose, sysLine, arrive, holCands, holLine, wSay, tChatStart, whyCard, consolidate, migrate, fresh, plus one `LIFE.on` handler.
- Timers: one `LIFE.every(wsTick,1000)`.
- No meshes, materials or textures were added. Nothing from input writes `G.act`, `G.target` or `G.mode`.

**New save fields** (short, capped, filled by `wsFix`):
- `S.said`: line hash to day, cap 250.
- `S.ws`: `bd`/`be` (best of the day), `th`/`ti` (thought), `n` (lines left out), `an`/`ah` (story timing and history, cap 12), `wl` (Wendell, cap 60), `cu` (news told, cap 30).
- `S.arc`: `{id,i,t,d,v}` or null.

### Item 1: he does not repeat himself
- **Fresh lines.** `wsFresh(list,t,{strict})` picks a line not used for 14 days, otherwise the oldest. Lines can carry tags (`wx`, `dark`, `mo`, `who`).
  - Every act's line list goes through it (via `sysLine`), and so do the hobby lines, sleep and bed lines, treasures, the radio line and the mood tails.
  - In strict mode, an act whose lines are all under 5 days old writes nothing and is only counted.
- **New lines.** 38 frequent acts (matched by place and what he is doing) got lines up to 5 to 7 each, including the ready lines from life-notes. There are also 16 sleep lines, 7 bed lines, 14 hobby lines and 7 treasure lines.
- **Diary filter.** `addEntry` checks each new line against the sentences of the last 7 days, read from his own diary, so nothing extra is stored:
  - a line that says nothing new is not written;
  - a repeated sentence is cut from a line that still says something new;
  - firsts, trips and news are never left out, only spared the repeated sentence.
- **Daily room.**
  - During catch-up he writes at most about 7 ordinary lines a day, spread over his waking hours.
  - While you watch, he can write up to 10 a day in all.
- **Best part of the day.** Chosen once a day at bedtime for the day's best moment, from 9 tails. "Best part of my day." is one of them.
- **Thoughts.** At most one a day. The "Day N, level N" line appears only when N divides by 10.
- **The boot catch-up runs before this block is read.** So afterwards `wsBootTidy` gives its lines the same care, and `wsMood`/`wsHobby` fall back safely before the block has loaded.

### Item 5: he stays a while
| Kind of stay | Length |
|---|---|
| sit, read, tea, window | 3 to 6 min |
| browse | 2 to 4 min |
| job | 4 to 6 min |
| making things | 2 to 4 min |
| quick stops | 30 to 60 s |

- Rides, the wheel, films, the ferry, shifts, hangouts, benches, the jukebox, the lighthouse climb and the needle lift keep their own timers.
- Needs and pay scale with the length (needs up to 3x, pay up to 5x), so the rate per minute stays the same.
- Every 25 to 45 s there is one small beat: `lifeBeat` if it exists, a word, an emote, a look at the rain, or a wave at whoever passes. Beats write nothing to the diary.
- **A stay still going when the page is hidden is finished as you leave, paid for the watched minutes only.** Before this fix, 4-to-6-minute jobs never finished inside a 4-minute visit and were dropped by the resume.

### Item 6: neighbours who talk about the town
- `tChatStart`: 60% of chats open with a real item from `S.town.news` that one of the two has heard, or that is widely known.
  - 12 openers and 5 "what's new?" asks.
  - Replies by kind: about 20 kinds, and 6 subjects for shop news.
  - Items that name one of the speakers are skipped. Both speakers count as having heard it afterwards.
- **Fixed scripts.** 2 to 3 more short exchanges for every pal kind, picked by the day. I did not rotate the line order, because that breaks the dialogue.
- **Wendell:**
  - 10 lines per season and 10 per weather (clear, cloudy, rain, fog, snow), plus 16 lines about yesterday's hangout, 11 hosting lines, 10 time-aware greetings and 10 hangout fillers.
  - At least 40 s apart, with a random 40 to 70 s pause; none twice in 6 hours.
  - Idle lines are said only when someone is near enough to hear: Mocha or the walker within 20, or the camera within 30.
  - No tomatoes in winter. The spare-key note's "For the tomatoes" becomes "For the roses" from November to February.

### Item 4: the winter acts that were missing
- Ground work had four. I added **sledding on Lookout Hill** (snow in the last 36 h, daytime) and **warming hands at the market brazier** (open hours, December to February). That makes six, with 5 lines each.

### Item 8: eight small stories
- The eight in `WSARC`:
  - the One Red Mitten (winter only)
  - the Pigeon Who Takes The Ferry
  - Hank's Terrible Shelf
  - A Letter For The Last Tenant
  - The Crow Who Leaves Buttons
  - The Soup That Went Around
  - The Song Nobody Can Name
  - The Window Seat
- Each has 3 to 5 beats `{p,s,doing,when,gap,lines(3),say,npc}` and an "ending without you" line.
- One story at a time. A new one comes 1 to 3 days after the last, and none repeats within 60 days.
- **A beat is one more candidate in his own chooser.**
  - Its weight is hw 14 to 17, plus 5 per day it has waited.
  - **This is much higher than the plan's 4 to 6:** at 4 to 6 it won only about 10% of choices, because today's scores are bigger. It now wins about 15 to 30% when on offer.
- A beat not reached in 2 days ends the story by itself, with its ending line. A story never started passes without a line.
- Stories also move in catch-up, through `localChoose`. For the boot catch-up there is a post-pass, `wsArcCatch`: in each 40-minute step when a beat is on offer it has a 30% chance.
- `wdArcLine()` returns e.g. "still wondering about the red mitten". The why card shows it as "Because he's still wondering about the red mitten."

## How it was measured
- **34-day runner:** `tests/sim.js` with `tests/simlib.js`.
  - Test copy = the page plus `window.__ev` (never shipped). Faked Pacific clock that can move.
  - The REAL frame loop with drawing off. Virtual timers and rAF.
  - `LIFE.pause/resume` between visits, i.e. the game's own resume catch-up.
  - Nov 22 to Dec 25: 3 visits a day (8:15, 12:36, 18:30) of 4 minutes = 102 visits.
- **Numbers:** `tests/measure.py`.
- **Once-a-day owner:** `tests/once.js`. A real page reload at 19:00 (the boot catch-up), then 4 minutes, for 14 days, starting from the same base-born mid-December save (`runs/base34/day21.save.json`).
- **Catch-up only:** `sim.js ... 40 2026-11-22 0`, i.e. 120 resumes with no visit time.
- **Each run is a different freshly born ghost,** so single numbers move between runs.
- I changed one thing at a time and re-ran 8 days (`runs/a8`) before each full run.
- **Repeat metric:** a line counts as repeating if any sentence of 12+ letters appeared in the 7 days before. This is stricter than the old figure (29 to 37% then; 58% on base by this metric).

## Accept lines (WONDER-3), measured
Before = `runs/base34` (before.html). After = `runs/final34` (this index.html), same calendar.

| Accept line | Before | After | |
|---|---|---|---|
| Diary lines repeating a sentence of the last 7 days, under 10% | 58.0% (692 of 1194) | **7.8%** (37 of 472); exact repeats 1.9% | PASS |
| "Best part of my day." at most once a day | up to 7 a day, 77 total | **at most 1 a day**, 3 total (9 rotating best tails) | PASS |
| 14 or fewer lines a day on average | 35.1 | **13.9** | PASS (just) |
| Once-a-day owner, same save: lines a day / repeating | 27.4 / 47.2% | **13.1 / 8.6%** | PASS |
| No interest at the cap on day 34; at least 2 below zero; top three change at least twice | 0 / 3 / 5 | 0 / 2 / 8 | PASS (ground work) |
| No mood over 40%; at least 6 moods a week | top warm 24%; 10 a week | top cheerful 25%; 9 to 11 a week | PASS |
| Median needs between 45 and 85; none under 15 | energy 75, snack 52, social 88, fun 86, curious 76; min 18 | 76 / 47 / 85 / **86** / 76; min 18 | fun 86 is 1 over, on base as well (item 3, not touched) |
| December bike rides under 4% of choices; 0 in rain after dark | 0.2%, 0 | 0.2%, 0 | PASS |
| December tomato lines: 0 | 1 | **0** | PASS ("tomato soup" for supper is not counted) |
| Live stays of 2 min or more for sit, read and tea | median 58 s, 0% at 120 s or more | planned: **52 stays, median 263 s, min 181 s, 100%**; finished inside a visit: 8, median 199 s | PASS |
| Coins over 34 days within 25% of base | earned 1661 | **1674** (+0.8%) | PASS |
| Wendell under 45% of overheard lines | 65% (953 of 1456) | **30%** (142 of 466) | PASS |
| Wendell, once-a-day owner | 92% (158 of 172) | 74% (45 of 61) | FAIL here: the evening visit is mostly at home next to him |
| At least one chat in three mentions real news | 0 of 52 | **23 of 39** (59%) | PASS |
| A second friend by day 20 | day 17 | day 19 (other runs 13, 13, 16) | PASS |
| At least 8 stories started and finished in 40 days | 0 | catch-up only 40 days (`runs/c40`): **8 started, 8 finished, 0 lapsed**. Full run: 8 started and 7 finished in 34 days (6 ended, 1 without him), the 8th still open on Dec 25 | PASS |
| Every beat's place open at its hour | | all 33 beats: windows checked every 15 min on all 7 weekdays, ≥85% open; a beat is only offered while `isOpen` | PASS |
| Stories resolved by catch-up alone | | c40 above; once-a-day run finished seat, soup and mitten through boot catch-ups | PASS |
| An old save loads with hobbies, dreams and bonds intact | | save60, save14, v18: no errors, hobbies and dreams equal, no bond lower, every older diary page kept (`tests/test-saves.js`) | PASS |
| Save +8 KB at most after 60 days | | WONDER-3 fields 1.6 to 1.8 KB after 34 days; caps bound them at about 5.5 KB. save60 loads to 110 bytes | PASS |
| No draws | | no meshes or materials added; programs 67 = 67 at 15:00 PHONE | PASS |

Errors: 0 page errors and 0 thrown in every run. `SYS.n` stays 0. Smoke at 9, 15, 21 and 1 on 390x844: `errs []`. 844x390 and 1280x760: 0 errors.

Unit checks (`tests/test-ws.js`): 20 PASS.
- Fresh lines and the strict skip; sentence thinning.
- Stay kinds.
- Wendell: no repeats, gaps of 40 s or more (closest 45 s), no tomatoes in winter.
- News chats at 60%.
- All beat windows open.
- Lapse and unstarted endings; beat take share 15%.
- `wdArcLine`; `wsFix` caps.

## Budgets
- Draws +0, programs +0 (67 = 67), textures +0, new lights 0.
- Draw counts differ between two pages only by what is on screen (179 vs 118 calls in two different moments).
- Save: +1.8 KB after 34 days, at most about 5.5 KB by the caps.
- Per frame: nothing new. The 1-second tick only compares numbers.

## Shots (`/tmp/r3/a/shots/`)
- `diary-week-before-after.png`: Dec 7 to 13 side by side, repeated sentences in red.
  - Before: 241 lines, 141 repeating. After: 95 lines, 5 repeating.
  - HTML source: `diary-week.html`.
- `samples-chats-wendell-story.png`:
  - overheard chats before and after (4 different chats vs 28; 0 vs 23 with news);
  - everything Wendell said on one day (32 lines, mostly "happy holidays!" and "stay warm out there", vs 6);
  - two stories as they happened (the crow, 5 beats; the soup, 5 beats).
- `after-wendell.png`: Wendell in his yard with a weather line ("on a clear day you can hear the ferry horn…").
- `after-beat.png`: a story beat happening, at Puget Pantry, status "looking at Hank's new shelf".
- `after-why.png`: the why card with "Because he's still wondering about the red mitten."
- `smoke9/15/21/1.png`, `land-844x390.png`, `desk-1280x760.png`: no layout change; this job adds no interface.
- I did not get a good in-game picture of a news chat bubble: the pals stand off camera in the forced chat. The sample sheet shows the real chats from the logs instead.

## Not done, or not sure
- **Wendell for the once-a-day owner is still 74%.** In that evening visit Mocha is mostly next door, often during Wendell's knock-and-visit scene, whose lines I left alone.
- **Only eight stories.** After all eight are told, the 60-day rule pauses them for about 3 weeks. The plan's further stories (LATER list) would fill that.
- **The boot catch-up runs before the block exists.**
  - Its lines get the post-pass (rewritten and thinned) but not fresh-line picking.
  - Its story beats come from a 30% post-pass, not from his chooser.
  - Getting it into the real path would need an inline part before `catchUp`, which the placement rule did not allow.
- **The daily room rule leaves some acts without a line:** about 7 ordinary lines a day in catch-up. They are counted in `S.ws.n`.
- **The beat weight is not the plan's 4 to 6** (see Item 8 for why).
- The lighthouse and Space Needle acts keep their old 40 to 75 s, because of their climb and lift. Tradition visits ("…with Juniper (our little tradition)") now count as sit stays.
- Median "fun" need 86 is one over the 85 bound, as on base. That belongs to item 3 (ground work).
- Lines/day 13.9 is close to the 14 limit. Early days run higher (15 to 17 in the first 8 days, with many firsts). Day 1 has the first-day flood.
- Not checked on a real phone.

## Files
- **Block and build:** `/tmp/r3/a/ws-block.js`, `/tmp/r3/a/build.py`.
- **Tests:** `/tmp/r3/a/tests/`: `simlib.js`, `sim.js`, `once.js`, `probe.js`, `measure.py`, `test-ws.js`, `test-saves.js`, `shots.js`, `diarysheet.py`, `samplesheet.py`, `htmlshot.js`.
- **Runs:** `/tmp/r3/a/runs/`: `base34`, `final34`, `a34`, `c40`, `onceA`, `onceB`, `a8`.
- **Log and backups:** `PROGRESS.md`, `backup-v1.html`, `backup-v2.html`, `backup-final.html` (= index.html).

## Critic pass

A fresh critic read the diary and the chats, played the build, and fixed what it found inside `ws-block.js`. Details, severities and the full Accept table are in `CRITIC.md`.

**Fixed:**
- A line that was left out let other code write onto an older page. Example: Wendell's cookie tail landed on a "Looked up stars" line; the painting-gift shift and the "first" marker could hit the wrong page too. A left-out line now leaves a stand-in that is removed at once.
- "[object Object]" pages, from tagged lines copied by the sys couch swap.
- Orphan sentences: "They played it right away.", "Inside: a velvet throw blanket…", "Woke up with the feeling still on me…", "…Island! Almost.".
- The radio is now one line a day.
- Base mood tails no longer repeat within 4 days, and none go on thoughts, sleep or story lines.
- Wendell's visit lines (phone, door, goodbye) now vary from night to night.
- Story wording that contradicted itself, and the why-card phrase while he carries the soup.
- Endings without him are no longer stamped at night, and stories rest on Dec 24 and 25.
- News replies that did not fit; wrong-season Wendell lines; a false "glove" thought; level-up and write-home lines that repeated word for word.
- `sim.js`: visit length `0` used to mean 4 minutes, so the builder's "catch-up only" `c40` was not catch-up only. I re-ran it properly (`runs/cc40`): 8 of 8 stories resolved by catch-up alone.

**Numbers on the final build:**

| Check | Result |
|---|---|
| Two fresh 34-day ghosts (`critic34a`, `critic34b`): lines a day | 13.4 / 12.9 |
| Repeating a sentence of the last 7 days | 2.4% / 3.9% |
| Wendell share of NPC lines | 36% / 37% |
| Once-a-day owner: Wendell | 67% (was 74%); still over 45% (a two-person evening scene) |
| Once-a-day owner: lines a day / repeating | 12.6 / 7.1% |
| Fresh ghosts: coins | -21% / -27% vs base |
| Fresh ghosts: second friend | day 22 / day 24 |
| Same start save, builder build vs critic build: coins | 1287 → 1410 |
| Same start save: second friend | day 12 → day 11 |
| `test-ws` | 21 PASS |
| `test-critic` (new) | 14 PASS |
| `test-saves` | 18 PASS |
| Smoke at 9, 15, 21 and 1 | `errs []` |
| Programs | 67 = 67 |

The fresh-ghost coin and friend numbers are spread between ghosts, not a regression: from the same save they hold or improve.

**Shots:** `shots/final-*.png`.
