# Merge notes (first machine)
- m1/base2.html = base + save/sys/perf + feat2 + life3 + feel3. union.py joins same-spot insertions. Ancestors: S/base for tracks and ground work, S/feat2 for round2, base3.html (=base2) for round 3.
- Trial y4.html (look-2, life-1, feel-1, wonder-2 snapshots on base2): runs, errs [].
- Round 3 insertion points: ws block BEFORE "// ==== FEEL-3 (v20)"; rm edits in place; FEEL-3B AFTER "FEEL-3 END". wdArcLine or wsArcLine.
## To fix after the merge
- New game: the welcome card covers Mocha, and the camera shows an empty wall. First sight must be Mocha himself; card lower/smaller.
- Moving Day "Show me": porch roof fills the top of the view (fade it).
- m3/base4.html = m2/base3.html + catalog (FEEL-3B). WONDER final: snaps/wonder-final.html. FEEL-2: snaps/feel-3.html. After merging FEEL run look/build-feel/moved3/seams.py (4:30am fault, status pill).
- visYouFix (base) drops S.visYou.wn from old saves: fix it.
- WONDER left: shadows sweep during the replay (peak 1220 draws; remove shcDirty('lapse') in wdLapseTick?), parade hidden behind roofs, sounds never heard.
- FEEL left: 'watch him' on porch/bench has things within 70 px; pinch apart x1.62.
## Seen in the big trial (m3/t, 14:17 UTC): fix in the integration step
- OPENING IS A PILE-UP: Drizzle Dispatch + Today card (+ welcome card on saves that never closed it) open on top of each other. Wanted: one thing at a time. Return after hours: replay of the missed hours first, Mocha in view and his first words; then at most ONE card (Today, which already links to the Dispatch), only after the player has seen the town for a few seconds; never two. New game: Mocha in view first, then a small welcome line/card that does not cover him.
- Weather pill: "power out ·" is cut by the speaker button at 390 (also with candle + weather + time). 
- Welcome card and the hint line speak of 📱 and 🚶 emoji; the buttons are now drawn icons. Use the same drawn icons or words.
- New game at 9:00: camera shows his house but not him; he is on his way to the bakery.
- Follow camera while he walks behind houses: roof fills the top (a-20, b-13).
- LIFE final (snaps/life-final.html) wraps floorAt (moKR, moKerb: streets .30, stone lip .5). The character kit may fix the same sinking feet: CHECK integrate.js for a second floorAt/height fix, no double lift. Objects placed by floorAt on streets: not 18 cm too high.
- Tune after LOOK: moL/moEdge (day snow 208-217, wanted 160-205). Pet shop 82-84 draws (limit 80). Cemetery ghosts' grey oval.
- LOOK-3 snaps/look-3.html (critic running). Rain at night +20-36% in software.
- CONFIRMED CLASH: LIFE final wraps floorAt (moKR/moKerb) AND the character kit (integrate.js, groundTop) replaces floorAt with a fuller table (road .30, pavements .14, square .06, sea wall .50, lawn 0). Keep only the character kit's version when the characters go in; drop or neutralise the LIFE wrap; then check Mocha, walkers, guy, bikes, shadows, blob on road/pavement/lawn/square/promenade.
- Keep Mocha white: compare his body with v18 in sun, snow, night, rooms (owner: exact face, white sheet).
- m3/base5.html = base4 + rooms2 (round 3 job B). Next: job A (WONDER-3).
- m7/v20a.html = v20/base.html + WONDER-3; errs checked (w.log). Playtest copies b20/* have ancestor v20/base.html; round 4 has ancestor m7/v20a.html.
- WONDER-3 boot: catchUp pushes ~57 lines (oldest go to the f8 archive), then wsBootTidy thins them: visible diary ends at ~150 of 160. Harmless (archive keeps them); nicer: keep the evicted tail and refill to 160 after the tidy. Tell round 4 job D when it reports.
- DATA LOSS FOUND (16:40 UTC): pages pushed out of the 160-line diary during the boot catch-up never reached the F8 archive (23 of 160 lines in v20/base = test link 2; 28 with WONDER-3). v18 (live) has no archive at all: old lines always rolled off there. Fix: S/v20/fix-diary.py (core addEntry + DIARY0 guard in wsBootTidy). MUST be applied to the merged file; check with m7/dl2.js (GONE must be 0). m7/v20b.html = v20a + fix.
- m8/v20c.html = m7/v20b.html (stories + diary fix) + round 4 sound. Next: b20/* (ancestor v20/base.html), round 4 D and E (ancestor m7/v20a.html).
- v21/base0.html = m8/y5.html = stories + diary fix + sound + testers speed, first, out, in, menus (ancestor v20/base.html). STILL TO MERGE into the v21 line: b20/cam, b20/life (ancestor v20/base.html), round 4 D and E (ancestor m7/v20a.html). BOOT.done() must stay the last line before `})();`.
- m9/z4.html = v21/base0.html + cam + life + Today-waits-while-walking = test link 3. Merge into the v21 line with ancestor v21/base0.html.
