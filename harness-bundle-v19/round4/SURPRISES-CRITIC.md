# Job E: critic pass (fresh eyes on the WX block)

File: `/tmp/r4/e/index.html` = base4 + the one WX block (`// ==== WX ====` … `// ==== WX END ====` right before `// ==== JOIN (v20)`).
`diff before.html index.html`: a single insert, `23934a23935,24224` (290 lines added, 0 changed). No `__ev`. `builder-final.html` is untouched.
Block sources: `tests/wx-head.js`, `tests/wx-tracks.js`, `tests/wx-film.js` (`python3 -I tests/inject.py` rebuilds index.html). The builder's sources are kept as `tests/crit/orig-wx-*.js`.
Critic scripts and their output: `tests/crit/` (look.js, synth.js, corn.js, reel2.js, scale.js, plot.js, probe*.js, fin.sh, final.sh, final/).

## What I checked and how
- I played the snow mornings (Jan 3 2027 9:00, save14) in follow and walk view at 390x844, 844x390 and 1280x760, before (base4) and after. I looked at every picture at full size and cropped where needed.
- I drew a top-down map of every rebuilt print (`plot.js` → `crit/plot.png`, `plot2.png`) to see what "a busy morning" really lays down.
- I ray-probed the ground under the trails (`probe*.js`) to find which surfaces are bare.
- I dumped the reel text for save14, save60 and save-v18 (Saturday Dec 26 20:30) and read every intertitle against the diary rows it came from (`crit/reel.out`, `reel2-*.raw`, `reel3-*.raw`). I rendered each reel off-screen as a sheet.
- I filmed the cinema and Wendell's TV on the phone. I filmed the popcorn beat in the seats (`corn.js`, with a test-only startAct).
- Late owner change: I scaled every walker to 0.7 and wrapped `WKIT.wkMake` to return 0.7-scaled bodies (`scale.js`). Then I checked print size, foot spacing and the film's figure size.
- Final checks: `node --check` (check.sh), smoke at 1/9/15/21, multi for the three saves (after and base), tour.js 390x844, bud.js (draws, tris, programs, hook cost, Battery saver), and a non-snow day (`nosnow.js`).

## Findings (worst first) and what I did

| # | Severity | Finding | Fix (all inside WX) |
|---|---|---|---|
| 1 | High | **Film text was often wrong about his week.** "A FRIEND COMES BY. HE PRETENDS HE WAS NOT WAITING." / "OUR HERO HAS A VISITOR!" were used for *"Went over to the owner's cabin. Knocked, nobody home."*. Skill levels (`Growing`, "Getting better at collecting fun facts") got "A GHOST WITH A GREEN THUMB." with a fern. "I think I want a job" got "A DAY OF HARD WORK (MOSTLY).". "I have a dream…" got "A DREAM COMES TRUE!". The blackout night, where he walked Juniper, Gus and Otis home, got "OUR HERO HAS A DAY." and a lit street lamp. | `wxfKind` now has kinds for call (`OUR HERO PAYS A CALL.` / `KNOCK KNOCK. NOBODY HOME.`, cabin prop, no co-star), dark (`THE NIGHT THE LIGHTS WENT OUT.` / `OUR HERO GLOWS IN THE DARK.`: no lit windows, no moon, no lamp, a soft glow round the ghost), mail and parcel (a new gift prop), Christmas, wish, dream (only when it "came true"), learn, pal and trip. "new hobby" and skill levels go to hobby. Reels now prefer a mix of kinds (`L1/L2`) and score "Getting better at…" rows low. |
| 2 | High | **Captions were broken.** `tkPara` keeps only the first sentence and clips it at 60 characters. That gave "Christmas morning.", "Checked his mailbox: a big box from Mom and Dad that says." (cut at a quote) and "Wendell and he are friends now." The first letter was deliberately lower-cased ("he thinks…", "christmas morning."). "(level 2)" and emoji came through, and the caption was cut with `slice(0,58)` in the middle of a word. | New `wxfCap` does its own first-to-third person ("I'd/I'll/mine/My" too) and verb agreement (more verbs; "read" removed because it is past tense). It takes whole sentences up to two lines and never cuts inside a quote. It ends with a word-boundary "…", strips brackets and emoji, and capitalises sentence starts. The caption is wrapped once by the real font width (`s.cl`) into ≤ 2 lines at 12.5 px. The scene's ground line moved up 10 px so feet stay above the band. |
| 3 | High | **Prints on bare paving.** On the tan, bare pavement or slab beside Lantern Square's arch, the dotted trails ran straight across bare paving (`cmp-lawn`, `cmp-walk`). There were two causes. (a) Pavement marks used the shader's 30 % floor cover. (b) Every grid cell above navFloor was assumed to be a lawn (ga 1), including the promenade slabs (gsnow .3) and the non-green batched faces (gsnow −1, which the ground shader leaves bare). | (a) Partial-cover ground now shows marks only where the snow noise really lies (`smoothstep(.26,.45,n)`). (b) The height grid also stores a cover class per cell (`WXG.k`, `wxGK`): 1 full, 2 patchy, 3 none (a batched face that fails the shader's own green test, read from the vertex colours). Class 3 is discarded in the shader (`vS.x<-.5`). After: no marks on bare paving (`final-snow-390x844`, `tests/crit/tmp-walk.png`). |
| 4 | Medium | **Floating prints.** The heron's trail climbed the fountain in steps of .1 m, up to 1.1 m (`diag.js`). Birds and crows also printed the ground under wherever they were, perched or flying. Prints straddling a kerb hung over the lawn. | `wxOut` now rejects floors above .62 (except on Lookout Hill, which holds snow) and any spot where navFloor changes by more than .1 within .25 m (fountains, ramps, statues, kerb edges: a short gap, as when you step up). Live sampling skips any walker more than .4 m above its floor. |
| 5 | Medium | **Lavender ink, and busy mornings read as texture.** Lavender (.6,.59,.79) looked like purple ink, not dents. The map showed every plan walk stacked exactly on the same pavement centre line, and long straight bird lines (20 m+) across roads. | Colour: a shadowed blue-grey dent (.52,.6,.75), a little deeper at night. Hierarchy: depth × (.5 + .5·e^(−age/3 h)), so the last few walks are crisp over quieter older marks (the 9–18 h fade is kept). Each townsperson keeps their own side of a shared route (±.36 m from a hash of their id), so two walks read as two. A bird prints only its landing and take-off (2.6 m at each end of a long leg): crows fly. |
| 6 | Medium | **Late owner change: body size not really from the model.** `wxFig` read `userData.top`, which is **unscaled**. The kids (fennel .74, tuffet .65, hush .70 scale) got grown-up prints, 1.14 instead of 0.84 m. A body rebuilt smaller by scale would have been wrong everywhere. | Height = `u.top × obj.scale.y` (prints, stride, spacing). The film frames by `u.top × scale` too. Verified with everything at 0.7: print scale 0.95→0.67, hip spacing .076→.053. The film's Rowan is drawn 49 px = height × 34 px/m (`scale.js`, `shots/final-reel-scaled-bodies.png`). Nothing is tuned to today's bodies. |
| 7 | Medium | **Film figures were hard to read.** People were mid-grey (.1+.5·l) on a mid-grey town: the rabbit co-star disappeared (`cinp-crop`). | People are tone-mapped lighter (.17+.78·l), and every cut-out gets a 1 px dark edge drawn from the source alpha. Co-stars now read at phone size on the cinema screen. |
| 8 | Medium | **Mocha's cut-out kept whatever he held** at the moment it was drawn: a book as a grey box over his body (`cinp-zoom.png`). | Body children named `mo:*` (hand props) are hidden in the copy. Face, sheet, cheeks and hat are untouched. |
| 9 | Medium | **Stand-in silhouettes for 1–2 s.** | A scene's picture now waits on its intertitle until its own cut-outs exist (`wxfReady`/`wxfNeed`), and those figures jump the queue. No stand-ins are shown. |
| 10 | Medium | **Popcorn was a 🍿 bubble** (a bubble announces itself). The Saturday act's doing text, "watching the Saturday picture", did not match `moP`, so he held **no popcorn** at his own film. | Doing is now "watching the Saturday movie" (it matches the corn hold). In the scene about you, his own corn hold (`moHold` wrapped, 'corn' only) lifts the bucket to his eyes for 4.6 s, eased in and out: eyes peek over the popcorn (`shots/final-popcorn.png`). No bubble. Nothing writes G.act/G.target/G.mode. |
| 11 | Low | **Timers.** The 10 s check, the 8 Hz sampler and the 1 Hz film tick used dt accumulators in a b41Frame wrap. | Both blocks now run on `GOV.every('wxTracks',8,…, near = rebuild pending)` and `GOV.every('wxFilm',8,…)`. The b41Frame wraps are gone. The rebuild of earlier hours also goes on while the view is in a room, so trails are there when you step out (drawing stays off indoors). |
| 12 | Low | **Allocation per frame in the film.** Per draw: `new Date()` at 8 Hz, `split` of intertitles, card arrays, the wrap of captions, a `seeded()` closure and an array per figure check. | Cached timezone maths, cached lines (`s.bl`, `s.cl`, `f.c0/c1`) and a module-level LCG (`wxfR`). The figure check allocates nothing. A `card` closure per draw is left (as in the base drawFilm). |
| 13 | Low | "My favorite part: tea with a raccoon. again." | Inner ". " becomes ", ": "tea with a raccoon, again". |
| 14 | Low | Player name matched as a substring ("Sam" in "Sample"). | Whole-word match (`nmR`). The intertitles never name anyone. Captions are his own diary words, so the player's name is always the real one. |
| 15 | Low | When he floats on, he went through the co-star's face. | While passing he is drawn behind the co-star. |

## Numbers (phone tier 390x844, software renderer)
- Programs: 80 base → **81** (one new: `wxTracks`, prewarmed). The film adds 0. Battery saver: on 0, mesh hidden. Switching to saver compiles to 105 in base too (base issue).
- Draws and tris (bud.js, Jan 3 9:00, save14). Base (builder's `bud-evb.out`): street 156/267k, lawn 110/204k, square 208/381k, far 261/416k. After: 153/272k, 117/209k, 138/246k, 263/421k. Shadow passes and who is near move these by tens between runs. The block itself adds 1 draw and ≤ 4,800 tris.
- Tick cost: 0.087 ms per call. On this 5–8 fps software machine, GOV gives it about 2 calls a second: ≈ 0.03 ms per frame. Rebuild 0.6 ms, height grid 66–123 ms once, in 3 ms slices.
- Cut-out draws: 4–19 ms each, one a second at most, ≤ 6 a week, only Saturday from noon and Sunday.
- Non-snow day (Dec 15): `on 0`, no mesh, no grid, no film, 80 programs, errs [].

## Final checks
- `node --check` of every inline script: OK.
- Smoke 1, 9, 15, 21: `errs []`. Smoke 1 and 9 were rerun on the final file (`crit/final/smoke2-*`).
- Saves at 9:00, after vs base: save14 xp 571 / coins 130 / diary 80 / keys 107, the same as base. save60 2357 / 27 / 160 / 108, the same. save-v18 keys 107, mainShown true. Its diary (134 vs 129) and xp differ by the random catch-up, as in the builder's runs. All `errs []`.
- tour.js 390x844: every step errs 0, `ALL errs []`.

## Accept list (from Job E, ideas 5 and 8, and the shared rules)

| Line | Result |
|---|---|
| Prints and trails in fresh snow: Mocha's drag line, boots, paws, bird feet, bike lines | **Pass.** Drag line and boots seen at 390 (`final-trail-390x844`). Paw and bike drawn by the same path (not filmed). |
| They fill in while it snows and fade over the day | **Pass (formula), weak picture.** The fill sheet at dusk is subtle (`final-fill-390x844`). The builder's daytime fill sheet is clearer. |
| You can follow one to somebody | **Pass for live walkers** (trail ends at the walker: builder `follow-1`, my laid trail and the guy's boots). Rebuilt trails end where a person went, not at them. |
| Right heights: street .155, pavement .14, lawn 0, square .058, lawns and roofs | **Pass.** navFloor or the grid + 1.2 cm, with polygon offset. No marks on roofs, fountains or kerb overhangs (new). |
| Never on bare brick or paving | **Pass after fix #3.** |
| One draw, no new light, ≤ 1 new program prewarmed, off on Battery saver | **Pass:** 1 draw, 81 programs, saver → off. |
| Mocha in the pictures: a reel from his real week, comic intertitles, third person, props, co-star, ghost | **Pass after fixes #1, #2, #7, #8.** |
| Saturday 20:00 cinema, Wendell's TV and the cabin TV all Sunday | **Pass:** cinema and Wendell's TV filmed. Cabin TV uses the same path (not filmed). |
| He hides behind his popcorn in the scene about you | **Pass after fix #10** (a real prop beat, not a bubble). |
| Uses the new bodies (WKIT); Mocha keeps his face, sheet and proportions | **Pass.** WKIT `wkMake` bodies. Mocha is a copy of his own body. |
| Sizes come from the model at run time (late change) | **Pass after fix #6** (verified with 0.7-scaled bodies). |
| Mocha autonomous: nothing writes G.act/G.target/G.mode | **Pass** (a weighted act only, unchanged). |
| Nothing announces itself | **Pass:** no toast, card or bubble (the 🍿 bubble is removed). |
| Timers via GOV.every/LIFE.every; no per-frame allocation | **Pass after #11 and #12.** One `card` closure per film draw is left, as in the base film drawer. |
| Saves untouched, no new save field | **Pass** (the block adds no save field). |
| Dec 31: the year in 12 scenes; tap a trail for a Field Notes line | **Not built** (builder's gap, out of scope for this pass). |

## What remains (honest)
- **Lantern Square in phone view still shows few marks.** The map shows that people's rebuilt walks follow the street corridors (navRoute) and end at their spot. Few cross the open square, and the fountain apron stays clean. Live walkers do leave marks there. A real fix needs "square crossings" invented from plans: not done.
- The fill-in and fade picture at dusk is subtle. I checked the formula, not a clear photograph.
- On this machine GOV runs the 8 Hz tracks tick at about 2 Hz, so a live trail can end about 0.5 s behind a walker. At phone frame rates it will be 8 Hz.
- Mocha's cut-out is drawn from how he looks now: his Santa hat shows in scenes from before Christmas.
- Mocha in the film is drawn true to scale (sheet 1.65 m, plus his hat). Once the cast are rebuilt smaller he will look big next to them. That is by design ("I look taller on the big screen") but worth the owner's eye.
- Cut-out drawing is 4–19 ms per figure (once each, Saturday or Sunday). It is not split further.
- On Wendell's TV the caption is too small to read at phone distance (the intertitles do read).
- Seams outside my area, seen again: Mocha sits inside the cinema seat; the square's arch blocks the view in some walk views; today/JOIN card again after scripted close.

## Pictures (all looked at full size)
`/tmp/r4/e/shots/final-snow-390x844.png`, `final-trail-390x844.png` (top right is the builder's Jot picture, `shots/follow-1.png`; bottom row: the guy walked over bare slab, so correctly no boots there), `final-fill-390x844.png`, `final-film-390x844.png`, `final-844x390.png`, `final-1280x760.png`, `final-popcorn.png`, `final-reel-save14.png`, `final-reel-save60.png`, `final-reel-save-v18.png`, `final-reel-scaled-bodies.png`.
