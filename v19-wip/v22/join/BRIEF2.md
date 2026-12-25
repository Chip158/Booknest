# ROUND 2 BRIEF (read S/v22/BRIEF.md for the game, its laws and tools, then J/BRIEF.md, then this page)
S = /tmp/claude-0/s/506499491324/scratchpad, J = S/v22/join

## Where we are (08:20 UTC, Dec 25 = 00:20 Pacific, Christmas night)
Seven areas played the joined town and repaired about 110 faults. All repairs are joined and it starts clean on nine dates (76 to 81 programs, limit 84), diary GONE 0. The owner gets this version on his phone when he wakes up on CHRISTMAS MORNING (about 6 to 9 Pacific). It must be lovely and it must not break. You are the last people who play it before him.
- START FILE for this round: `J/town2.html` (all repairs of round 1 are inside). Built: `J/c1/test` (has `window.__ev(code)`), `J/c1/site` (one file), `J/c1/pack` (AS SHIPPED: small index.html + town-<hash>.js + three.min.js).
- What round 1 repaired, could not repair and did not prove: `J/fix-reports.json` (keys evemorn cam looks ui speed save play; read still_wrong, not_proven, for_others of ALL that touch your area: they are your first work list). Sources of their repairs: `J/fix/<key>/` (read, never change).
- Pictures of eleven views in four seasons: `J/pic/c1-morn.jpg c1-eve.jpg c1-fall.jpg c1-spring.jpg`. Look at them first with the eyes of the owner.
- My own notes: `J/LEAD-NOTES.md`.

## How you work
- ONE area each. Play like a person with real touches (a person's order, a person's mistakes), then repair. Prefer REAL TIME on `pack` or `site` for at least part of your playing: round 1 played nearly everything on a hand-driven clock.
- Your repairs = one file `J/fix2/<key>/edits.py` (+ block.js beside it if you like), used as `python3 -I edits.py IN OUT` on `J/town2.html`: exact replacements that each fit exactly once, small and sharp, plus at most one own block directly before `BOOT.done();` in the form `// ==== V22 FIX2 <KEY> ==== (()=>{...})(); // ==== V22 FIX2 <KEY> END ====`.
- Build: `TOWN=$J/town2.html PACK=1 bash $J/mk.sh $J/fix2/<key>/t $J/fix2/<key>/edits.py` (13 s). Before handing over, build once with every `J/fix2/*/edits.py` that exists then, in the order: perf, lens, look2, morn2, first, words, break; start Dec 25 8:00, Dec 25 9:00 new game, Dec 24 21:00, Oct 20 11:00: no error.
- A repair counts only when you saw the fault before and saw it gone after (picture or number of your own). Not sure it is better? Leave it out. No big rebuilds tonight: nothing that could spoil Christmas morning.
- Laws again: Mocha chooses for himself (never write G.act, G.target, G.mode, G.timer from input or from your code); his face, sheet, size stay; sounds quiet, near only, fading; nothing lost from a save; no em dash in game text; no photos, logos or known figures; no rotate buttons; his character is a guy; phone first (390 x 844), thumbs not blocked.
- Machine: 4 processors for all, 6 browser slots, one browser per person at a time. Commands under 4 minutes. A timeout may only be load: repeat alone. Stop only programs you started, by number. Keep your folder under 150 MB (delete your own old builds and raw pictures as you go).
- Hand over by 10:45 UTC at the latest (`date -u`). Half repairs stay out. Report honestly, also what you did NOT look at.
- No outward actions, no pushing, nothing published.
