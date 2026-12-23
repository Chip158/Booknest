# WONDER-3 progress (track a)

Source of truth: `ws-block.js` (the block) + `build.py` (before.html + block before the FEEL-3 line + 2 small edits inside localOutcome) -> `index.html`.

1. Harness: `tests/simlib.js`, `tests/sim.js` (3 visits a day, 4 min of the real frame loop, drawing off, virtual timers, LIFE.pause/resume between visits on a movable fake clock), `tests/measure.py`, `tests/once.js` (once a day at 19:00, real reloads), `tests/probe.js`. DONE.
2. Baseline 34 days on before.html: runs/base34 (35 lines a day, 58% repeating a sentence of the last 7 days, Wendell 65% of NPC lines, 0 news chats). DONE.
3. Block v1: wsFresh/S.said, wsThin + daily room in addEntry, sleep/treasure/radio rewrites, hobby and mood tails (edits in localOutcome), thoughts once a day, extra act lines, stays + beats, two winter acts, Wendell pools + limiter, news chats + day scripts, 8 stories, wdArcLine. 8-day checks after each change (runs/a8). DONE.
4. Fixes found by the 8-day runs: Wendell log counted before my filter (sim fix); bubble pages counted 3x (sim fix); boot catch-up runs before the block (post-pass wsBootTidy + wsArcCatch, TDZ-safe wsMood/wsHobby); beat weight 4-6 only won 10% of choices -> hw 10-13 (about 25-30%); hang filler lines limited; idle lines far from the camera not said; news fallback to widely known news; econ replies by subject. DONE.
5. Full 34-day run (runs/a34), once-a-day run, catch-up-only 40-day run, unit tests, saves, smoke, pictures, report. IN PROGRESS.
