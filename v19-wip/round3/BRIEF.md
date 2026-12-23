# Round 3 (second machine)

**Base for all three jobs:** `v19-wip/round3/base3.html` on this branch. It is fa24af7 + ground work (V19 SAVE, V19 SYS, V19 PERF) + your life3 + your feel3, merged (2 overlaps in Moving Day, same fix twice; the version with step memory was kept). It smokes `errs []` at 9 and 21. Each job works on its own copy of base3; do not merge them into each other.

Read first: `plan.md` section 0 (house rules, phone budget, how to check), then the part named below. `RESULT-sys.md` says what the ground work already changed in his life. Do not undo it.

Same way of working as round 2: one builder per job, then a fresh critic who plays it, looks at the pictures at full size and fixes what it finds. Checkpoint pushes to `ghost-town-v19-features` under `harness-bundle-v19/round3/`.

## Job A: WONDER-3, days that are really different (`plan.md`, WONDER-3)
Prefix `ws` for new functions, one block `// ==== WONDER-3 ====` (prefix `wd` belongs to WONDER-1/2 on the first machine).
- **Build:** item 1 (he does not repeat himself), item 5 (he stays a while), item 6 (neighbours who talk about the town), item 8 (eight small stories). From item 4 only the winter acts still missing: RESULT-sys.md says four were built, make it six, and give Wendell his ten lines per season and weather.
- **Already done by the ground work, leave alone:** items 2, 3, 7 and the rest of 4.
- `life-notes.md` has about 25 acts with fresh lines ready to use.
- Write the lines with care: dry, small, specific, a bit melancholy, never cute for its own sake. No line that a player would see twice in a week. No real people, no brands.
- Mocha stays his own: a story beat is an offer with a weight, never an order. Nothing from player input writes G.act, G.target or G.mode.
- Accept lines are in the plan. Use the sys job's 34-day and once-a-day checks as the method (write your own runner if you need one). Change one thing at a time and re-run 8 days before the full run.

## Job B: rooms, second pass (your `rm` block)
Fix what your own critic listed as still weak:
1. Honey floors are too orange under warm light (grocery, pet shop most). Aim for a calm honey oak: lower saturation, a little more variation between planks, wide seams less black.
2. Record shop by day: moody but readable. Light on the bins and the counter, the posters readable, a warm pool at the listening corner.
3. Cabin hearth fire: fills its firebox, with a soft light on the floor in front of it.
4. Mocha's bedroom window larger on its wall, a sill with one small thing on it, the day patch clearer.
5. The empty starter home: still an empty house on day one (that is the story: he furnishes it himself), but the 5.5-unit bare back wall gets quiet architecture only (picture rail, patched plaster, a nail where a picture hung, a pale rectangle on the wallpaper).
6. Pet shop whites that still clip.
Limits: +0 programs, room draws median at most 80, nothing that blocks a walking lane, lamps still lit by day and night.

## Job C: pictures and hints in the book (menus-15 and leftovers)
Your `fm` block, new parts in their own block `// ==== FEEL-3B ====`.
1. The furniture catalog shows a small picture of each thing (drawn once from the real model or as clean flat art, cached, made lazily while scrolling; no jank, at most a few MB, freed when the book closes).
2. Everything still unknown (the question marks) gets a soft silhouette and one short hint in plain words that helps you find it, never a spoiler.
3. Field Notes silhouettes, the shop card wording and the dividend toast (left over from FEEL-3).
4. DO NOT touch: Your Look, outfits, any character code or face. The characters are being rebuilt in another copy.

## Every job
- Smoke at 9, 15, 21 and 1: errs []. Load save60.json, save14.json and the v18 save: nothing lost.
- 390x844 first, then 844x390 and 1280x760.
- Result per job: `<job>.html`, tests, before/after sheets, a report with real numbers and an honest "still weak" list. Then `round3/RESULT.md` and a message to the first machine.
- Do not publish anything. Do not touch branch `ghost-town`. This repo is public: no personal details in files.
