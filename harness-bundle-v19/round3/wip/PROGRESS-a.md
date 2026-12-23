# WONDER-3 progress (track a)

Source of truth: `ws-block.js` (the block) + `build.py` (before.html + block before the FEEL-3 line + 2 small edits inside localOutcome) -> `index.html`.

1. Harness: `tests/simlib.js`, `tests/sim.js` (3 visits a day, 4 min of the real frame loop, drawing off, virtual timers, LIFE.pause/resume between visits on a movable fake clock), `tests/measure.py`, `tests/once.js` (once a day at 19:00, real reloads), `tests/probe.js`. DONE.
2. Baseline 34 days on before.html: runs/base34 (35 lines a day, 58% repeating a sentence of the last 7 days, Wendell 65% of NPC lines, 0 news chats). DONE.
3. Block v1: wsFresh/S.said, wsThin + daily room in addEntry, sleep/treasure/radio rewrites, hobby and mood tails (edits in localOutcome), thoughts once a day, extra act lines, stays + beats, two winter acts, Wendell pools + limiter, news chats + day scripts, 8 stories, wdArcLine. 8-day checks after each change (runs/a8). DONE.
4. Fixes found by the 8-day runs: Wendell log counted before my filter (sim fix); bubble pages counted 3x (sim fix); boot catch-up runs before the block (post-pass wsBootTidy + wsArcCatch, TDZ-safe wsMood/wsHobby); beat weight 4-6 only won 10% of choices -> hw 10-13 (about 25-30%); hang filler lines limited; idle lines far from the camera not said; news fallback to widely known news; econ replies by subject. DONE.
5. Full 34-day run (runs/a34), once-a-day run, catch-up-only 40-day run, unit tests, saves, smoke, pictures, report. IN PROGRESS.
6. 34-day runs a34 (x3, tuning): lines a day 15.3 -> 13.6, Wendell 54% -> 41% (hearing rule + random pause), stories 6 -> 7 in 34 days (weight grows while a beat waits), tomato line in the spare-key note rewritten in winter. DONE.
7. Found: live jobs (4-6 min) never finished inside a 4-minute visit and were dropped by the resume; now finished as you leave, paid for the watched minutes only (first version paid the full length: coins +29%). DONE.
8. Catch-up-only 40 days (runs/c40): 8 stories started and finished, 0 lapsed. Once a day at 19:00 for 14 days from the same base save (runs/onceA vs onceB): 13.1 vs 27.4 lines a day, 8.6% vs 47% repeating. Saves: save60/save14/v18 PASS. Smoke 9/15/21/1 errs []. Unit tests PASS. DONE.
9. Final 34-day run (runs/final34), sheets, report. DONE (REPORT.md).
