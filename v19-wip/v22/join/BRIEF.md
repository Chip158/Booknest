# JOIN BRIEF (read S/v22/BRIEF.md first: game, laws, tools. This page says what is new)
S = /tmp/claude-0/s/506499491324/scratchpad, J = S/v22/join

## Where we are (05:25 UTC, Dec 25)
All eight cards of v22 are built and joined with the finished Krampus. No collisions. `J/town.html` = the joined town (6.8 MB, before speed patch and people). `J/b0/test` = the same with speed patch, new people and the test door `window.__ev(code)`; `J/b0/site` = as shipped; `J/b0/pack` = as shipped with the game code in its own `town.js`. Plan: `S/v22/PLAN.md` (sections 11 to 15). What each builder says he did, did NOT prove and knows as a fault: `J/cards.json` (read the entries that touch your area, all of them; "not_proven" and "known_faults" are your first work list).
Already run on b0 or its twin: 6 starts (Dec 24 21:18, Dec 25 8:00, Oct 20, Apr 20, Jul 20, new game Dec 25 9:00): 0 errors, 78 to 83 programs (limit 84). Pictures of eleven views: `S/v22/j1/pic/s-eve.jpg s-morn.jpg s-fall.jpg`.
Before this, every card was tested with START files of the others. You are the first who play the real whole.

## How you work
- You own ONE area. You TEST by playing (real touches where a person would touch) and you REPAIR what you find.
- Your repairs = one file `J/fix/<key>/edits.py` with the form of `S/v22/join/lead-fix22.py`: `python3 -I edits.py IN OUT`, exact text replacements on the joined town (each must fit exactly once, else it stops), plus at most one own block placed directly before `BOOT.done();`, wrapped `(()=>{...})()`, marked `// ==== V22 FIX <KEY> ====` ... `// ==== V22 FIX <KEY> END ====`. Do not touch J/town.html, mk.sh or other people's folders. Small, sharp edits: other people's edits.py run on the same town after or before yours, so never replace a longer piece of a line than needed, and say in your result which lines you touch.
- Build: `bash J/mk.sh J/fix/<key>/t [J/fix/<key>/edits.py]` (10 seconds) gives t/test, t/site (PACK=1 also t/pack). Speed patch and people are put in by it. Before you hand over, build once with every other `J/fix/*/edits.py` that exists at that moment and start it (Dec 24 evening, Dec 25 morning, Oct 20): no error.
- Never fix a symptom twice: if it belongs to another area (list below), write it in your result under for_others, with place, picture and cause.
- Deeper than you found it: a repair counts only when you saw the fault before and saw it gone after, in a picture or a number you made yourself.
- Machine: 4 processors for everybody, 6 browser slots. One browser at a time per person. Keep commands under 4 minutes. A test that times out on this machine is not yet a fault: run it again alone. No long idle browsers. Stop only programs you started, by their number.
- The clock: hand over by 08:15 UTC at the latest (`date -u`). If time gets short: finish the repair in your hands, prove it, report the rest honestly. A half repair stays out.
- No outward actions, no pushing, nothing published.

## Areas
evemorn (Christmas Eve tonight and Christmas morning, all scenes), cam (camera and views), looks (picture faults and light), ui (first ten minutes, tags, doors, menus, settings), speed (size, start, shadows, memory, soak), save (saves, dates, two devices, serious messages, texts), play (ice, latte, arcade, hand in hand, tram, small door).
Order in which the edits are joined: speed, cam, looks, evemorn, ui, save, play.
