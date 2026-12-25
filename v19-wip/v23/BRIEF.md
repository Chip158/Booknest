# v23 BRIEF (the look-back round). Read this first, then the Laws in S/v22/BRIEF.md (all still in force)
S = /tmp/claude-0/s/506499491324/scratchpad

## Where we are
Version 22 is finished and is on the owner's test link since Dec 25, 03:26 Pacific. It has: a crowd on the streets, a tram, night glow and wet shine, a calm screen with a camera that looks ahead, skating on the lake, latte art, a fish ladder arcade, hand in hand with Mocha, a small door, puddles, Krampus as a resident, Christmas Eve and Christmas morning, and two rounds of repairs.
The owner (plays on his PHONE, portrait) said before he saw it: "I would say after you finish this, look back and try to make it 10 times even better." And earlier: "It could still be 10 times better. Or let's even say 100 times better than what it is right now. Keep going." He judges with his eyes first. He wants: cute characters, real-looking Seattle places, graphics and game "10 fold" better, features "I could even of thought of".

## Files
- `S/v23/base.html` = the whole town WITHOUT the new people (you change your own copy, or better: write an edit script). `S/v23/test` = the same game with the new people and the test door `window.__ev(code)`. `S/v23/pack` = exactly what is on his test link.
- `bash S/v23/mk.sh OUT edits.py` builds your version in 13 seconds. An edit script: `python3 -I edits.py IN OUT`, exact replacements that each fit exactly once, plus at most one own block directly before `BOOT.done();`. Copy the style of `S/v22/join/fix2/look2/edits.py`.
- Notes: `S/v22/join/LEAD-NOTES.md`, all reports of the two repair rounds with what is STILL WRONG: `S/v22/join/fix-reports.json`, `S/v22/join/fix2-reports.json`. The plan of last time with the list for this round: `S/v22/PLAN.md` sections 13 and 14. Read them, do not find the same things again.
- What the owner's own example pictures show (words only): `S/look/owner-pictures/notes.md`. PRIVATE: take the mood, never copy it into the game or anywhere else. (Its first line about taller people is out of date: since Dec 24 he wants them CUTE, and they are; do not change the build of the people.)

## Tools
`S/h/lib.js` (open({dir,hour,date,w,h,dsf,save})), six browsers at once for everybody; close yours. `S/v22/join/tools/`: `rt/rt.js` (a player in REAL TIME with real touches on the shipped page: start it on your own port, copy it into your folder first), `mb.js` (one place, four pictures), `melt.js`, `wallwalk.js`, `alpha.js`. `S/v22/plan-work/meas4.js DIR eve|morn|fall|spring|summer|rain|snow` (draws and triangles in eleven views, PIC=prefix saves pictures). `S/v22/join/fix2/perf/w/dl.js` lists every draw of a view. Other tools are named in S/v22/BRIEF.md.
4 processors for all of you: keep one command under 110 s or run it in the background, and split long ones. Look at pictures with the Read tool at phone size; judge looks at dsf 2 or 3. A claim without a picture you looked at does not count.

## Budgets now
Draws/thousand triangles on Dec 24 evening: Main Street west 146/229, east 119/168, market corner 91/151, square 151/272, gate 85/88. Never over 200 draws or 300k triangles in a walking view. Shader programs: 80 in winter, 77 else, limit 84 for ALL of v23 together: name every new one. Page 2.55 MB packed. The shop sign sheet is full.
