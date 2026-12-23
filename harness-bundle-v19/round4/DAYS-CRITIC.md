# Critic pass: Job D, WONDER-3 in the full game (round 4)

A second reader went through the builder's work as a player and as a writer. I measured it again, fixed what was wrong in place, and re-ran the checks on the final build.

**Scope**
- All edits are inside `// ==== WONDER-3 ====` … `// ==== WONDER-3 END ====`.
- `diff before.html index.html` shows hunks only between base4 lines 21732 and 22097, all inside the block (final block: lines 21718–22212).
- `builder-final.html` is untouched.
- The frozen final build is copied to `runs/k/final-frozen.html`.

**Where things are**
- My tools:
  - `tests/crit-sim.js`: sim.js plus a coin ledger, where every coin increase is logged with its stack.
  - `tests/coins.py`
  - `tests/crit-once.js`: once.js plus whose evening it was, `WS.pl`, and the friends.
  - `tests/eve.py`
  - `tests/crit-pay.js`: five stay-pay cases.
  - `tests/crit-refill.js`: the refill test, with details on any missing page.
  - `tests/crit-acct.js`: a month on save60, then the account copy's size.
  - `tests/probe-*.js`
  - the queues `tests/crit-q*.sh`
- My runs: `runs/k/`.
- The ground-work build was rebuilt as `runs/k/gw`: base4 without the block, with round 3's two `localOutcome` lines put back.

## Numbers (final build unless marked)

Each run is one freshly born ghost on the same calendar, so single runs move a lot from ghost to ghost.

**Once-a-day owner** (real page load at 19:00, 4 minutes, 21 days, fresh ghost from Nov 29)

| | base4 | builder final (A / B) | critic: o8 / o9 / o10 |
|---|---|---|---|
| Wendell's share of overheard lines | 68% (42 of 62) | 9% / 38% | **40% (35/87) / 46% (56/122) / 43% (42/98)**; all three together 43% |
| most frequent voice | Wendell | Mabel (A) / Wendell (B) | **Wendell in all three** (next: Rowan 22, Basil 29, Hank 27) |
| Wendell evenings where he came by while you watched | | 0 hangouts at 19:00 in run A | 4 of 5 / 6 of 6 / 4 of 6 |
| friends heard on their evenings | | | Rowan, Basil, Hank, Dot, Mabel, Rosalind (3 to 4 friends a run, one evening each a week) |
| quiet evenings (2 lines or fewer) | | | 6 of 7 / 4 of 6 / 5 of 5 |
| second friend (160) | none | none / day 20 | none in o8, o9, o10 (top 114 / 150 / 123); day 15 / 17 / 16 in o2, o3, o6 (the same evenings at other weights) |

- Runs o8 and o9 are on the build one step before the final. That step changed the pay divisor and the order of building pages, and nothing in the evenings.
- o10 is on the final build.

**Three visits a day** (8:15, 12:36, 18:30; 4 min each), fresh ghost, 34 days from Nov 22

| | ground work (two ghosts) | base4 | builder (c6, 3 ghosts) | critic final (f34) |
|---|---|---|---|---|
| diary lines a day | 30.9 | 12.9 | 13.1–13.6 | 12.9 |
| lines repeating a sentence of the last 7 days | 52% / 60% | 3.2% | 1.9–4.1% | **1.1%** (0.0% exact) |
| Wendell's share | 70% / 71% | 41% | 28–31% | 25% |
| coins earned | 1419 / 1847 | 1457 | 1438–1644 | **1568** (+10% / −15%; −4% against their mean) |
| second friend | day 17 / 13 | day 16 | 18–19 | day 18 |
| page errors | 0 | 0 | 0 | 0 |

Before the pay fix (H5), the same run on my build earned 1885.

**The old game's save** (save-v18, three visits a day, 15 days from Dec 11)

| | ground work | base4 | builder build | critic final |
|---|---|---|---|---|
| coins | 840 / 897 | 955 (mine) / 867 (builder) | 1210 (mine) / 1327 / 1029 | **803 / 940** (−7% / +8% against ground work's mean of 868) |
| Wendell | 63% / 72% | 53% | 23–24% | 28% / 22% |
| repeats | 50% | | 0–2.1% | 0.5% / 0.5% |
| second friend | day 14 / none | none | none | day 13 / day 9 |

**Other measures**

| measure | result |
|---|---|
| stay pay, `crit-pay.js` | 5 PASS |
| `test-r4.js` | 9 PASS (one expectation changed to the new pay rate) |
| test-saves | 18 PASS |
| smokes at 1, 9, 15, 21 | `errs []` |
| tour 390x844 | `ALL errs []` (the info step needs `__ev`, as it should) |
| shader programs, PHONE 15:00 | base4 79, final 79 |
| `node --check` | OK |
| story beats in the replay's plan (a 30-day save, 9 beats) | base4 6, final **8** |
| account copy (`remoteState()`) after 30 days on save60 | **194,289 B** (< 262,144) |
| save fields after 30 days on save60 | S.ws 1,783 B; S.said 257 keys (capped to 250 at the next load); S.arc 4 B |


## Findings, worst first

### High (fixed)

**H1. On the once-a-day owner's Wendell evenings, the visit had nearly always happened before the owner arrived.** This explains the 9% / 38% swing.
- What I measured:
  - Builder's run A: 0 hangouts at 19:00 in 21 evenings.
  - My first run on the builder's deck (`o1`): 0 of 6 Wendell evenings had a hangout at 19:00, and most friend evenings were silent.
- Why it happened:
  - The boot catch-up lives 16:00–18:54 before the owner sees anything, and it spends the evening there. Wendell's note invites him at 16:00, and the hangout follows in the catch-up. The friend visit has `hw` 17 and is picked at its first offer, at 17:30.
  - At 19:00 the 3-hour "no second hangout" rule (`hangHrs<3`) then shut Wendell out, and `fd===today` shut the friend out.
  - When the visit was still on offer live, it competed with about 50 other candidates under squared weights. In a probe, a hangout with score 19.8 was picked 0 times in 60 (`tests/probe-eve2.js`).
- Fix, part 1: `wsHold(at)`. The catch-up that runs as you arrive in the evening (the 6 h before you came, same day) leaves tonight's Wendell hangout and friend visit for when you are there. Days you do not come are untouched. Traditions are untouched.
- Fix, part 2: a `localChoose` wrapper makes tonight's visit his habit, in the same pattern the base uses for traditions (95%) and shifts (78%).
  - It applies only when you are there (live), 18–21 h, and he is not asleep, on a trip, working a shift, or below 15 energy or snack.
  - At each choice he goes 55 times in 100 on Wendell's evening and 70 in 100 on a friend's.
  - It is never forced: `ubVeto` still applies, and `G.why` says "it's Wendell's evening".
- Fix, part 3: the 3-hour gap is now measured from the last hangout you watched (`WS.lh`, set in `arrive`), not the last one in the diary.

**H2. Wendell came on other people's evenings through his weekly traditions.**
- Example: "having tea with Wendell" at his house on a friend's or quiet evening gave 7 of his lines (o2 day 20, o4 day 8).
- Fix: `wsEve` now swaps one of his two deck evenings onto the weekday of any weekly evening tradition he has. His traditions are his evenings, and the deck still holds two a week.

**H3. A friend could take more than one evening a week, so Wendell was not reliably the most frequent voice.**
- Fix:
  - Each friend gets at most one evening per deck-week. A week with one reachable friend has one friend evening; the rest stay quiet.
  - The closest friend goes first.
  - A whole evening together now gives the friend `8+e*8` bond points, like Wendell's hangout gives `8+e*10`. It was `6±6`.
- The test-r4 case "every friend takes a turn" now lists only one friend because nothing is recorded between offers. The turns come from `fv` after real visits; o8 and o9 show 3–4 different friends.

**H4. Stay pay: one stay could be both paid and lived again by the catch-up.**
- Page closed mid-stay:
  - At the next start, `wsPaidLate` paid the whole stay, up to t0+L.
  - But the boot catch-up had already run from the moment the page went away, and its first act starts right then. Up to 5 minutes were lived twice, usually as a second paid act.
  - It also paid the full length when the page was reopened within 8 minutes, before the stay could have ended.
  - Now it pays up to the moment the page went away (`Date.now()-awayMs`), and never past now.
- Page hidden and shown again 8–14 minutes later:
  - `hiddenAt` was clamped to now−8 min so that the base catch-up still runs, but the whole stay was paid anyway. The catch-up then started inside the paid stay.
  - Now the stay is paid up to where the catch-up takes over. That is the stay's end, or 8 minutes before now.
- `tests/crit-pay.js` checks five cases, all PASS:
  - (a) hidden 3 min, then the stay finishes live: paid once, in full;
  - (b) hidden 10 min with 4 min of stay left: paid for 179 s, and the catch-up starts there;
  - (c) hide, show, hide 12 min: paid once;
  - (d) closed 1 min in and opened 3 h later: paid once at the start;
  - (e) closed and reopened 3 min later: the base resumed the act, and the late path paid nothing.


**H5. Stay pay was a third too high: it counted the minutes without the walk.**
- The stay scaled pay by `L/57.5`, the length of one act. In the ground-work build an act and its walk took 78 s: 3.08 arrivals per 4-minute visit.
- So a 5-minute job paid 1.36 times the old rate. In a 4-minute visit a job never finishes live, so every job the owner watches is paid at the hide (H4).
- In my 34-day run, coins were 1885, +33% against the builder's ground-work run (1419), with 984 coins in 12 hidden finishes.
- Pay is now `clamp(L/78, .6, 4)`; needs are unchanged.
- Result: 1568 coins, +10% / −15% against the two ground-work ghosts (1419 / 1847).
- The second ground-work ghost shows how wide the spread between ghosts is.

### Medium (fixed)

**M1. Where the v18 save's +53% came from** (coin ledger, `tests/coins.py`).
- Base4 and the builder's build earn the same per catch-up job. The difference is the finish of a stay when the page is hidden (`WS.fin`):
  - base4: 338 coins in 7 finishes, about 48 each;
  - builder: 463 coins in 5 finishes, about 93 each.
- A job stay is 240–360 s and is paid ×4.2–5. In a 4-minute visit a job never finishes live, so every job the owner watches is paid at the hide.
- This is the new pay path doing what it was built to do: the rate per minute is the live rate. The size of the jump is that base4 under-paid these stays.
- Compared with the ground-work build (which the builder did not measure for v18), see the table.
- It is not double pay. That case is H4.

**M2. "Find a place nobody told me about again! ✨ Second helpings." on the first completion, one minute after the goal was set.**
- `ag()` counted the line that set the goal. Now only an earlier completion (a ✨ line) makes it "again".

**M3. A quoted fact was cut in two.**
- Diary line: "He told me: "Seattle's King Street Station opened in 1906. Mark's Square in Venice.""
- Cause, part 1: the sentence splitter broke after "St.".
- Cause, part 2: the thinning cut the repeated middle of a quote.
- Fix:
  - `wsSplit` no longer breaks after St., Mt., Dr., Mr., Mrs., Ms., Jr., No., vs. or single capitals.
  - An `Asked` or `Learned` line that the thinning would change is left out whole. This applies live and in the boot tidy.

**M4. Building pages written while he was away on a trip, or asleep outside the quiet flag.**
- The v18 run had three "Scavenged scrap wood… at Second Story Thrift" or "Worked on…" pages at 04:23–04:26, one of them while he slept at the Hoh Rain Forest.
- The move to his morning only ran under `isQuiet`.
- Now:
  - it also runs for any page stamped in the past;
  - a page that falls inside a trip moves to 10–30 min after he gets back (`wsTripEnd`).

**M5. The same pals' script twice a day.**
- "you measured twice? | three times | and? | three different numbers" at 08:15 and again at 12:36, because the script was picked by the day.
- Now a second talk on the same day takes the next script.

**M6. News openers and closers clumped.**
- "i keep thinking about it." opened 4 of 7 news chats in a week.
- They are now dealt like cards (`wsDeal`), as is the friend's greeting.
- A friend's evening lines avoid the last 12 lines any friend said, so "you missed a funny thing this afternoon" no longer follows Mocha from Rowan to Dot.

**M7. A shrug after a warm line.**
- Example: "Visited the giant troll… He's a good listener. Honestly? Not my thing."
- A negative tail is now dropped when the line itself says it was nice (`wsNegFit`, in `wsRewrite`).

**M8. Wendell's evening was the same floor picnic with the same three lines.**
- In o2, three of his four evenings were the floor picnic: "best seat in the house is the floor / cut in triangles / a picnic with a roof".
- The habit pick asks `hangPick` for a hangout he has not done in 10 days (`S.wend.mem`), and falls back to any if there is none.

**M9. Stories and friend visits during the blackout.**
- A story beat could be picked while the power was out, which lit a dark café. Friend visits had the same problem.
- Both now wait while `wdO.on` (`wsDark`, typeof- and TDZ-safe).

**M10. `wsBusyAt` stopped at the first older page.**
- At boot, the doodle pages of past days sit unsorted on top of the diary, so the check ended early and a boot story beat could land on a shift.
- It no longer stops early.

### Checked, no change needed
- **Stay pay, other paths:**
  - hide→show <8 min: no pay at the show, full pay at the finish;
  - `svResume` returning true (reload or another device): nothing is saved, and the page reload pays once from `pf`;
  - the base `nowResume` picking the act up again: `wsPaidLate` pays nothing;
  - the second `finishAct`: pays nothing.
- **Story order:** I read every beat of `c6f1` with its neighbours (mitten, soup, crow, shelf, song, letter, pigeon). They are in order, one at a time, never at Christmas (`wsXmas`), and never on top of a trip in the boot catch-up.
- **Dreams and petitions:** "My dream came true" and "grand opening" are stamped at the same minute. That is base code (line 1801), listed below.
- **Saves:** I added no new saved field. `WS.lh`, `WS.dk`, `WS.pd` and `WS.ftU` live in memory only. `pf` is rounded and capped by `wsFix` as before.

## Diary refill and the integrator's lines (test-only copy `runs/k/integ`)

How it was tested:
- The copy has the integrator's two lines: `DIARY0` before the boot `catchUp()`, and the core `addEntry` that queues evicted pages into `S.f8q`. It also has the eval hook.
- The block uses the guard exactly as given, in typeof-safe form: `!(typeof DIARY0!=='undefined'&&DIARY0.has(e))&&`.
- In each run, `crit-refill.js` loads the save a day or more later, then calls `__mocha.f8.flush()`, `__mocha.f8.load()` and `__mocha.f8.pages()`.

| save, opened | diary at start | refilled / queued | archive | pages of the save missing | duplicates (archive / all pages) |
|---|---|---|---|---|---|
| save60, Dec 23 19:00 | 160 | 11 / 21 | 32 | **0** | 0 / 0 |
| save60, Dec 24 10:00 | 160 | 4 / 26 | 39 | **0** | 0 / 0 |
| save60, Dec 26 08:00 | 160 | 17 / 31 | 44 | **0** | 0 / 0 |
| save14, Dec 24 19:00 | 102 | (none needed) | 0 | **0** | 0 / 0 |
| save60, Dec 24 10:00, final build without the integrator's lines | 160 | 5 / 21 | 33 | **0** | 0 / 0 |

- **Refill never archives twice:**
  - `wsRefill` takes back only pages that are neither in the diary nor older than its oldest page.
  - It queues the rest through `f8Queue`, which skips pages it already has.
  - It removes the pages that came back from `S.f8q`.
- **The builder's one lost page did not come back in 5 runs.**
  - The only base path I found that removes a saved page during the boot catch-up is `consolidate()` (B29, run for every day from the last visit on). It merges same-tag lines with identical text on one day into the newest copy, as "(x2 today)".
  - That loses no words. A test keyed on the exact text and time, though, counts the merged-away copy as missing.
  - The builder's note ("a page whose text a base routine merge rewrote") fits this. It is base behaviour, not the archive's.


## What remains (honest)
- **Wendell's share for the once-a-day owner sits right at the line:** 40% / 46% / 43%, 43% across the three runs, with Wendell the first voice in all three.
  - A Wendell evening heard in full is still 6–9 of his scripted lines. Whether one or two of his six evenings land decides ±4 points.
  - The knob is the Wendell habit chance in the `localChoose` wrapper (`.55`). At `.6` with talkier friends one run gave 23% (friends louder than him); at `.6` with the old friend rate 47–54%.
- **Second friend by day 20 for the once-a-day owner:**
  - day 15, 16 and 17 in three runs; none in three others (top friend 114–150);
  - base4: none.
  - The friend points come mostly from jobs and shops (ground work). A friend evening adds 8–16 points, at most one a week per friend. I did not go further: anything more would buy the friend.
- **Second friend, three visits a day:** day 18 (base4 16, ground work 13–17).
- **Coins swing about 25% between ghosts even on the ground-work build** (1419 against 1847). One run each is a weak measure. On two runs each, the final build sits inside ±25% of ground work, fresh and on the v18 save.
- **A page closed in the middle of a stay** is paid only for the minutes up to the close (H4). The catch-up lives the rest, so nothing is lost, but the catch-up's rate is lower than a watched stay.
- **Friend evenings happen where the friend's own plan puts them,** usually their shop at closing. There is no special pose; they stand and talk.
- **Other evening routes:**
  - The deck now gives Wendell's weekly evening traditions their own evenings.
  - Mocha's own wish to visit Wendell (MIND, off without an API) is not limited by the deck.
- **Not re-run on the final build:** o8 and o9 (one step before) and the shot sheets from o8/o9. f34 is on the build with the pay fix but before the building-page order fix, which only reorders Workshop lines.

## Outside the block (for the integrator; not touched)
- `onThisDay` (around offset 292k): "a week ago today: bought a ticket from rowan … caught the 11:40am train to " is cut mid-sentence in Mocha's speech bubble.
- F18 doodles (`f18Make`, line 21660) put past days' pages on top of the diary without sorting.
- WV, the cabin visit (`wvSay`, around offset 3.2M): "*knock knock* it's Wendell! brought a covered dish" came 3 times in 15 days, always in the same words.
- Base news: "fixed up the inside: new shelves along the back wall" is said of a cinema too.
- Two gingerbread hearts on two nights running (Tamarack visitor).
- Log Bed: "Brought the Log Bed home… I saved for it" and "Finally bought a real bed!!" are two lines for one purchase.
- The builder's list stands: the `localGoal` repeat, the `muse` interests, the two framed photos, dream and grand opening at the same minute, the pie text, the record gift, the Christmas-morning shift, and the replay camera misses.

## Accept list (brief, Job D), line by line

| line | result |
|---|---|
| Wendell under 45% for the once-a-day owner | **borderline pass**: 40 / 46 / 43%, 43% across three ghosts (builder 9 / 38%, base4 68%) |
| who comes by in the evening varies: his real friends take turns | **pass**: 3–4 friends a run, at most one evening each a week |
| Wendell stays the most frequent | **pass**: first voice in all three runs (builder run A: no) |
| some evenings are quiet | **pass**: 2 of 7 each week; 15 of 18 quiet evenings had 2 lines or fewer |
| second friend by day 20 | **fail for the once-a-day owner in 3 of 6 runs** (pass in 3); pass with three visits a day (day 18); v18 save day 13 / day 9 |
| coins within 25% of the ground-work build | **pass**: fresh +10% / −15%; v18 −7% / +8% (two ground-work ghosts each) |
| he does not lose pay when the page is hidden; no double pay | **pass**: crit-pay 5/5, test-r4 9/9 |
| stories, blackout, replay, dreams, holidays, petitions do not get in each other's way | **pass**: stories and friend visits wait during the blackout; no stories Dec 24–25; boot beats only in gaps; diary order read through |
| the replay picks story beats | **pass**: 8 of 9 (base4 6 of 9) |
| read two full weeks, fix flat / wrong / repeated | **done**: M2–M8 and H2; repeats 1.1% (fresh), 0.5% (v18); fresh and v18 both read |
| edit only the ws block | **pass**: diff hunks only inside the block |
| saves: S.ws / S.said / S.arc capped and filled by a fix function; account copy < 256 KB on save60 after a month | **pass**: 194 KB; no new saved field |
| final checks | **pass**: node --check OK; smokes 1/9/15/21 `errs []`; three saves load with nothing lost (18 PASS); tour 390x844 `ALL errs []`; programs 79 → 79 |

## Sheets (looked at full size)
- `shots/final-diary-week.png`: Dec 7–13, before (base4) | after (final build), repeats in red.
- `shots/final-evenings-once.png`: the once-a-day owner's 21 evenings, base4 | critic ghost o8.
- `shots/final-evenings-once-B.png`: the builder's 9% run | critic ghost o9.
- `shots/final-replay-beat.png`: the replay landing on the 08:19 café beat of the mitten story, before | after, 390x844. Frames are in `shots/frames-final/`.
