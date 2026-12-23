# v19 round 3 — result

Base: ghost-town-v19-wip @ 2597ab4 (v19-wip/round3/base3.html). Each job was built on its own copy of base3 by a builder, then checked and fixed by a fresh critic.

| Job | File | Block | Report / critic |
|---|---|---|---|
| A: WONDER-3 (diary repeats, longer stays, news chats, Wendell's lines, 8 stories, winter acts) | wonder3.html, src/wonder3-ws.js | `// ==== WONDER-3 ====` … END, directly before `// ==== FEEL-3 (v20)`, prefix ws; plus 2 lines in localOutcome (wsHobby/wsMood); exports wdArcLine | WONDER3-REPORT.md, WONDER3-CRITIC.md |
| B: rooms second pass | rooms2.html | inside the existing LIFE-3 rm block and RS recipe block, marked "round 3" / "critic pass" | ROOMS2-REPORT.md, ROOMS2-CRITIC.md |
| C: catalog pictures, hints, Field Notes, wording | catalog.html, src/catalog-fmb.js | `// ==== FEEL-3B ====` … END, directly after `// ==== FEEL-3 END ====`, prefix fmb | CATALOG-REPORT.md, CATALOG-CRITIC.md |

Tests are in tests/<job>/ and sheets (before | after, final-*.png) in sheets/<job>/.

## Trial merge
merge3 of base3 + A + B + C: 0 conflicts. The merged file runs with smoke at 9, 15, 21 and 1 ending `errs []` (not committed). All jobs keep shader programs at 67.

## Open items (details in each CRITIC.md)
- A: Wendell's share is still 67% (limit 45%) for an owner who opens the game once a day at 19:00. That is his evening visit scene.
- A: in two fresh 34-day runs, the second friend arrives on day 22 / 24 (target day 20), and coins come out -21% / -27% against base (limit 25%). From the same start save the critic build earns more than the builder build. The critic reads this as variation between ghosts, but it is worth a look when merging: friend points and coins are ground work that WONDER-3 did not change.
- A: the fun-need median is about 83–86, the same as base (ground work). Boot catch-up runs before the block loads, so its diary lines are thinned afterwards, not chosen fresh.
- A: a base goal sometimes completes twice ("Did it! … find a little treasure"). That is pre-existing.
- B: Wendell's porch glow belongs to another job. The generic bare-wall probe still reads 5.5 for the starter home because it samples in front of the wallpaper; measured at the wallpaper the run is 2.25.
- B: the fire's flat cones show up close on desktop, and the records walls look a little milky by day on desktop.
- C: the map's "?" circles are left as they are (only Mocha discovers those places). The three unknown records look alike. Field Notes shapes depend on the device's emoji font. The WebGL1 read-back path is untested.
- None of the three jobs has been measured on a real phone.

Nothing was published; branch ghost-town was not touched. Test saves contain no personal details.
