# Job E: two new surprises (WX block)

File: `/tmp/r4/e/index.html` = base4 + ONE block `// ==== WX ==== … // ==== WX END ====` directly before `// ==== JOIN (v20)`.
`diff before.html index.html` shows only that block (261 added lines, 0 lines changed). Nothing else was edited.
Sources: `tests/wx-head.js`, `tests/wx-tracks.js`, `tests/wx-film.js`. `python3 -I tests/inject.py` rebuilds index.html from before.html.

## Integrator change (taller bodies will be rebuilt smaller and rounder)
No body size is hard-coded any more:
- Print size, stride and left/right spacing of boots, hooves and hands come from the walker at run time. `wxFig(obj)` reads the kit's `userData.top` (or the bounding box) and the kit's hip width (`u.wk.B.hip`). Live walkers are measured again about once a minute (`wxT.FS`). Walks rebuilt from plans measure the cast member's own model. Scale is height / 2.15 m, clamped to .35–1.5. Bird, paw and bike marks keep their own sizes. Mocha's hem line keeps his own width, because his body does not change.
- Film cut-outs are framed from the measured figure height (`u.top`, else the bounding box) and drawn at true scale (34 px per metre, feet on the ground line). Smaller bodies will simply show smaller next to Mocha. I did no fine-tuning around today's bodies.

## 1. The snow tells on everyone (`wxT`, `wxTrackFrame`, `wxBuild`, `wxJobs`, `wxLive`, `wxGridJob`)
- **When:** snowing now, or snow in the almanac within 30 h (`wxSpell`). Off on Battery saver (TIER 0 / SET.saver) and in rooms. When there is no fresh snow it costs nothing (one check every 10 s).
- **What:** Mocha leaves a soft continuous drag line from his hem. It is one mitred ribbon with no overlapping corners, and it becomes a bike line when he rides. Townsfolk leave boots, the goats, sheep and moose leave split hooves, crows, the heron, the goose and the owl leave three-toed feet. Wendell leaves raccoon hands on his 1 am snack round to the side yard (1 night in 3, from `planFor`). Jot leaves hop clusters at each mailbox on his round (MAILR). A crow leaves hops round your porch the morning after peanuts were out. The ghost friends leave only a ring where they hovered. Your guy leaves boots, or a bike line under the helmet.
- **Live and rebuilt:** walkers within 46 m of the view are sampled 8 times a second, so a live trail always ends at the walker and you can follow it. The hours before the page opened are rebuilt from the same sources the town runs on: Mocha's diary rows in order, then from his last place to where he is now; everybody's `tPlan`, through `tWhere` and `navRoute`; Wendell's `planFor`. This runs in slices of 3 ms or less, and only for the time since the snow last filled the marks in.
- **Fill and fade (shader):** marks fill in over about 18 snow-minutes, melt in rain (40 rain-minutes) and fade between 9 h and 18 h after they were made. Snow and rain minutes come from the almanac up to the page opening, then from the weather on screen.
- **On the real surface:** height = max(navFloor, a half-metre grid of the flat low faces of every snow-covered ground mesh) + 1 cm, with polygon offset. The grid is needed because the batched lawns sit at .035–.055 here and there, and prints at groundTop 0 vanished under them. It is built once at the first snow in slices (106 ms in total). Marks only show where the ground shader shows snow: the same noise and switches as PATCH 'g' (lawn 1, pavement .3, road and square 0), so bare brick stays bare.
- **Draw:** one Mesh with a ShaderMaterial (multiply blend, bend and fog like the ground, DoubleSide, no lights), 2400 quads at most, nearest first (passes at 20, 38 and 58 m). Buffers are allocated once. It is rebuilt when the view moves 9 m, or every 1.5 s if something new was laid (0.5 ms). It is prewarmed (`PREWARM 'wx:tracks'`) with a real quad.

## 2. Mocha in the pictures (`wxF`, `wxfReel`, `wxfFilm`, `wxfPrep`, `wxfDraw`)
- **The reel:** `wxfReel` is cut from the diary of the week (Sunday to Saturday 19:00). It has one scene per day at most, choosing big days, the day you came by and a mix of places. Each scene gets a comic intertitle by place and tag ("OUR HERO MEETS A SANDWICH.", "OUR HERO VERSUS THE HILL.", "OUR HERO HAS A VISITOR!"). Under the picture is the diary's own line in the third person (`tkPara`, plus verb agreement: "he thinks", "he has"). The picture is a black cut-out town, the prop of that place (train, soup pot, boat, books, bike, fern, record, needle…), the co-star and a small white ghost who floats in, hops and floats on. Snow falls if that hour was snowy, and a moon and lit windows show at night. Then The End.
- **Bodies:** co-stars are WKIT bodies (`WKIT.wkMake`, your guy from `WKIT.you.table()`). Mocha is a copy of his own `body` group: his face, sheet, cheeks and whatever hat he wears (his Santa hat in December). Each is drawn once by the game's renderer with the game's own lights on layer 6, like `wkYou.pic` does on layer 7, and kept as a grey cut-out. This compiled 0 programs (checked by diffing program cache keys). It takes about 20 ms per figure, one per second, only on Saturday afternoon and Sunday. Their skinned geometry is freed afterwards.
- **Where and when:** the cinema on Saturday from 19:30. Any film he starts there is the reel (`startMovie` wrap). From 20:00 to 22:00 it also plays by itself while the cinema room is open to the view, and the marquee shows its title. Wendell's late-show TV (`TV.film`) and your cabin TV (`CB.film`) play it all Sunday. They go back to their old film after that.
- **His part:** one more weighted act, 'watching the Saturday picture' (ACTS / I5.acts, hw 1.6), on the same footing as his other acts. Nothing writes G.act, G.target or G.mode. In the scene about you, the ghost in the seats says "🍿" once per showing. That is the "hiding behind his popcorn" beat, done as a bubble, not a pose. `addLearned` skips the reel, so it never enters the learned facts. The diary line reads, for example: Watched "THE GHOST OF MAPLE ROW" (2026) at Rain City Cinema. My favorite part: tea with a raccoon. again. I learned that I look taller on the big screen.
- Nothing announces either surprise: no toast, no card, no hint.

## Numbers (phone tier 390x844, software renderer; draws = GFX.calls incl. shadow passes)
| view, Jan 3 2027 9:00, save14 | before draws / tris | after draws / tris |
|---|---|---|
| street | 156 / 267k | 100 / 163k (shadow pass not redrawn that frame) |
| lawn | 110 / 204k | 117 / 209k |
| square | 208 / 381k | 209 / 386k |
| far (40 m) | 261 / 416k | 146 / 227k |

Draw counts move by tens between runs (shadow clock, who is around). The WX block itself adds exactly 1 draw and at most 4,800 triangles.
- Programs: 80 before → 80–81 after. The diff of cache keys shows exactly one new program (ShaderMaterial wxTracks), compiled in PREWARM. The film adds 0. Switching to Battery saver compiles up to 105 programs in both before and after; that is a base issue, not this job.
- Frame hook: 0.019 ms per frame on average (84 frames measured). Rebuild: 0.5 ms. Rebuilt hours: about 6,200 prints over 2 h of a busy morning. Allocation per frame: none in the hook. Rebuilds and plan jobs allocate only when they run.

## Tests (tests/)
- `run.js` is a step runner through `__ev`; `shots.js` holds the camera helpers (test only); `check.sh` runs `node --check` on every inline script (OK).
- Smoke at 1, 9, 15 and 21: all `errs []`.
- `multi.js`: save14, save60 and save-v18 load with mainShown true and errs []. Diary, keys and coins match the base runs (final2.out: base multi). xp differs only by the random catch-up.
- `tour.js` at 390x844 on the test copy: see final2.out.
- `fill.js`: the guy walks a loop in falling snow, then the snow clock moves 0, 6, 12 and 24 min (test-only acceleration) → `shots/fill-sheet.png`.
- `s3.js`: following Jot on his round, his three-toed trail runs to his feet → `shots/follow-1.png`.
- `s4.js`: Mocha's drag line behind him → `shots/mocha-sheet.png`.
- `tv.js`: Sunday, Wendell's TV shows "TEA WITH A RACCOON. AGAIN." → `shots/tv-2.png`.
- `f1.js`: reel frames off-screen → `shots/f1-sheet.png`.
- `cin.js` and `f4.js`: the cinema plays the reel → `shots/f4-screen2.png`, `shots/f4-screen3.png`.
- `bud.js`: budget numbers and the Battery saver switch-off (tracks on 0, mesh hidden).
- Before|after sheets: `shots/sheet-*.png`.

## Still weak (honest)
- In the phone square view (sheet-snow-390x844, third row) hardly any marks show: the square's patchy-brick cover and the low camera angle swallow them. The street and lawn views show them clearly but quietly.
- At the default follow distance the prints are small, lavender dotted lines. They are readable and quiet, but on a busy morning the square has many crossing trails. Several crowded walks read as texture more than as single stories.
- Following a trail works for live walkers. Rebuilt trails (plans) end at the place a person went to; they do not change while you look.
- Rebuilt walks use a fixed 2.4 m/s for time stamps. The diary gives an act's time, not when he left.
- The tap-a-trail Field Notes line, Tamarack's own wanderings, and the 12-scene year reel on Dec 31 are not built.
- Popcorn is a bubble, not a pose (f1Pose was not touched, to keep Mocha's own pose code untouched).
- If Mocha wears a big hat, his cut-out is as tall as the co-star. That is true to scale in the game today; with the smaller rebuild it will look different.
- The cut-outs are drawn when the reel first needs them. In the first second or two the film shows plain silhouettes of the right size.

## Seen outside my area
- The base square view at 9:00 on a snow morning is about 380k triangles, already over the 330k phone budget.
- Switching to Battery saver during play compiles about 25 programs (80 → 105).
- The today card / JOIN card reappears after being closed by script within ~20 s of boot.
- Lantern Square's arch sign fills the lens in walk view from some angles.

## Critic pass (fresh critic, see CRITIC.md for details)
Fixed inside the WX block (sources tests/wx-*.js, builder's originals in tests/crit/orig-wx-*.js):
- Film text true to his week: new kinds in `wxfKind` (call when nobody was home, blackout, parcel, Christmas, wish, dream, learn, friend, trip). Skill levels are no longer "green thumb". A varied scene choice. New `wxfCap`: whole sentences, two wrapped lines, capitalised, no "(level 2)" or emoji, never cut inside a quote.
- Film look: lighter people with a dark cut-out edge (co-stars read on the phone screen). Mocha's copy drops his hand props. Pictures wait on their intertitle until their cut-outs exist (no stand-ins). He passes behind his co-star.
- Popcorn: the act's doing now matches his popcorn hold. In the scene about you, `moHold('corn')` lifts the bucket to his eyes for 4.6 s. The 🍿 bubble is gone.
- Tracks: a blue-grey dent instead of lavender. Fresh walks deeper than old ones. Per-walker side offset on shared routes. Birds print only landings and take-offs. No marks on bare paving: strict cover on patchy ground, and a cover class per grid cell (`WXG.k`, `wxGK`). No marks on fountains, ramps, kerb overhangs, or under perched or flying birds.
- Late owner change: figure height = `u.top × scale` (it was unscaled: the kids got grown-up prints). Verified with bodies scaled to 0.7 (prints, spacing, film size).
- House rules: ticks on `GOV.every` (no b41Frame wraps). Per-frame allocations removed from the film draw. The rebuild of earlier hours continues while the view is in a room.
Final checks: node --check OK. Smoke 1/9/15/21 errs []. Three saves load (save14 and save60 identical to base). tour 390 ALL errs []. Programs 80→81. +1 draw. Battery saver off. Non-snow day: nothing built.
Still weak: few marks in Lantern Square (routes run along the streets); the fill picture at dusk is subtle; Mocha's current hat shows in older scenes; captions too small on Wendell's TV; no 12-scene year reel and no tap-a-trail line.
Final sheets: shots/final-*.png.
