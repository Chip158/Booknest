# Job E progress
- 16:14 read briefs
- 16:25 read code: SNOWG/PATCH 'g' ground snow, groundTop/navFloor, BEND, PREWARM, TOWN plans (tPlan/tWhere), drawFilm/FILMS/TV/CB, WKIT (wkMake, you.pic on layer 7)
- 16:35 tracks block (tests/wx-tracks.js): one ShaderMaterial mesh, multiply blend, atlas, live sampler + rebuilt hours (diary, plans, Wendell, Jot, crow); injector tests/inject.py
- 16:45 fixed: back-face culling of prints (DoubleSide), putImageData ignoring transform (atlas), nearest-first build passes, synthetic window only where snow has not filled them
- 16:55 film block (tests/wx-film.js): reel from the week's diary, comic intertitles, WKIT cut-outs drawn on layer 6, Mocha = copy of his own body; drawFilm/startMovie/addLearned wraps, Saturday act, TVs on Sunday; works at the cinema (shots/f4-*)
- 17:40 height grid for the real snow surface (batched lawns sit at .035-.055), interiors-only indoor test, fill-in verified (shots/fill-sheet.png), Mocha's line (shots/mocha-sheet.png), Jot's trail (shots/follow-1.png), Sunday TV (shots/tv-2.png)
- 17:45 budget: +1 draw, +<=4.8k tris, +1 program (80->81), hook 0.02 ms/frame, rebuild 0.5 ms, grid 106 ms once in 3 ms slices; off on Battery saver
- 17:50 integrator change: print size/stride/spacing now from the walker's measured height and hip width (wxFig), film frames from measured figure height
- 18:40 smoke 1/9/15/21 errs [], 3 saves load, tour 390 clean, sheets in shots/sheet-*.png, REPORT.md written
