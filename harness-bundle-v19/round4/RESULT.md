# v19 round 4 (second machine): result

Base: ghost-town-v19-wip @ 8046766, v19-wip/round4/base4.html. Each job: one builder on its own copy of base4, then a fresh critic.

| Job | File | Where the edits are | Report / critic |
|---|---|---|---|
| D: his days in the full game | days.html | only inside `// ==== WONDER-3 ====` … END; uses the integrator's `DIARY0` guard (typeof-safe), core addEntry untouched; no new save fields | DAYS-REPORT.md, DAYS-CRITIC.md |
| E: snow tracks + Mocha in the pictures | surprises.html | one block `// ==== WX ====` … END directly before `// ==== JOIN (v20)`, prefix wx (sources tests/surprises/wx-*.js) | SURPRISES-REPORT.md, SURPRISES-CRITIC.md |
| F: sound check | sound.html | sound code only, about 16 small places | SOUND-REPORT.md, SOUND-CRITIC.md |

Tests: tests/<job>/. Sheets: sheets/<job>/final-*.png (sound: level plots).

## Trial merge
merge3 of base4 + D + E + F: 0 conflicts. Smoke at 1, 9, 15 and 21 on the merged file: `errs []`. Not committed.

## Job D numbers (critic final)
- Once-a-day owner at 19:00, Wendell's share: 68% before, 40 / 46 / 43% on three ghosts after (43% overall). He is the most frequent voice in all three runs.
- Fresh ghost, 34 days: 1.1% repeats, 1568 coins (ground work 1419–1847), second friend on day 18.
- v18 save coins: −7% / +8% against ground work. The +53% seen earlier came from finishing stays while the page was hidden; stay pay is now L/78 and never pays minutes the catch-up also lived.
- Replay picks 8 of 9 story beats (6 before).
- Diary refill with the integrator's two lines: 0 pages lost, 0 duplicates in 4 runs.
- Account copy after 30 days on save60: 194 KB.

## Open items
- D: one Wendell run out of three is 46% (limit 45). The knob is the .55 habit chance in the localChoose wrapper.
- D: for the once-a-day owner, the second friend came by day 20 in 3 of 6 runs.
- D: some long runs were on the build one step before the final one.
- D: requests outside the block are in DAYS-REPORT.md and DAYS-CRITIC.md (localGoal repeat, muse with two interests, two framed photos in one evening, dream text, record gift, replay camera wdFit, keepers' greetings, mkbuild night stamps, "a week ago today" bubble, cabin knock line).
- E: Lantern Square shows few marks in the phone view. Mocha's Santa hat shows in pre-Christmas film scenes. The captions don't read on Wendell's TV at phone distance. The Dec 31 year reel and the tap-a-trail line are not built. Mocha may look big next to the smaller rebuilt cast.
- E, outside the block: switching to Battery saver during play compiles about 25 programs (the same in base4).
- F: needs a human ear on a phone. The voices are still the loudest close sound (next step: Voices default 45 → 40). The power-down thump is too low for phone speakers. The new townsfolk steps (SFXN.stepN=0 turns them off) haven't been heard by anyone.
- None of the jobs has been checked on a real phone.

Privacy: one film sheet made from save60 showed the owner's first name, so it is left out. The name was also removed from the committed markdown and tests. As before, the base game file itself contains the owner's default name.

Nothing was published; branch ghost-town was not touched.
