# v22 BRIEF: read this first (everybody)
S = /tmp/claude-0/s/506499491324/scratchpad

## The game
"Mocha's Ghost Town": a cozy, autonomous virtual-pet life-sim. One three.js r128 page (about 5.9 MB, 30,000 lines). The owner plays on his PHONE (portrait 390x844). Mocha is a small white ghost who lives his own days in Rain City, a rainy Seattle-like town of animal neighbors. The owner's own character is a guy who can walk around, talk, shop, sit, fish, decorate a cabin.
Owner's words, today (Dec 24): "This is good. I think it could still be 10 times better. Or let's even say 100 times better than what it is right now. Keep going." and "one of the characters I would really like to have would be Krampus. Please put him in there." and "after you finish this, look back and try to make it 10 times even better."
Earlier: he wants CUTE characters, a market and gum wall that look like the real ones, graphics and game "10 fold" better, features "I could even of thought of".

## Files
- `S/v22/base.html` = newest whole town WITHOUT the new people (this is what you change, in your own copy). `S/m24/test/index.html` = the same game WITH the new people and with a test door `window.__ev(code)` (runs code inside the game closure). `S/m24/site` = the version on the owner's test link.
- New people come in LAST by a script: `cd S/b/char2 && node swapkit.js --base <your town.html> --out <folder> [--test]` (1 second). Look at pictures only after that. Never edit a file that already has the new people. The kit of the people: `S/b/char2/README.md`, `SPEC.md`. Do not touch `S/b/char2/src` unless your job says so (use EXTRA=<your folder> instead).
- Notes of everything before: `S/merge-notes.md` (tail), plan of the last round `S/wt-wip/v19-wip/v21/PLAN.md`, results in `S/wt-feat/harness-bundle-v19/v21/*RESULT.md`.
- Saves of a long-running game for tests: `S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json` (14 days old), `S/look/build-sys/out-base/B12.save.json`.

## Test tools (Playwright + software graphics, 4 CPUs shared by everybody)
- `S/h/lib.js` `open({dir,hour,date,w,h,dsf,save,touch})` : local Pacific time and date are pretended. At most 4 browsers at once for the whole machine (it queues by itself; set nothing). Close every browser you open. Keep one command under about 4 minutes; split long ones.
- Examples: `S/v22/scout/moments.js` (pictures at places), `S/v20/multi.js` (starts at hours), `S/v20/tour.js DIR OUT 390 844 14 SAVE` (real touches through all menus), `S/m18/sea.js` (seasons), `S/v21/trim/rv/meas2.js DIR fall|snow` (draws and triangles in eleven views), `S/m7/dl2.js DIR SAVE` (diary must print GONE 0), `S/v20/perf.js`, `S/v20/heap.js`.
- Software graphics is slow (a few pictures a second) and the game lowers its quality by itself then; judge looks at dsf 2, not speed. Triangles and draws are exact.
- LOOK at your pictures with the Read tool, at phone size. A claim without a picture you looked at does not count.

## Laws (from the owner and from bugs we had)
1. Mocha is AUTONOMOUS. Nothing from input or from new features may write G.act, G.target or G.mode. He is influenced only through weighted candidates / userBias (clamp 1.2) like the existing code does.
2. Mocha keeps his exact face, his white sheet and proportions. No patches on him, never faded out.
3. A save is never lost, reset or shrunk. New fields in S: small, optional, with a fix function on load; old saves and old versions must keep working (the old game drops unknown things? then keep them reachable: see how tamFix, p21, KEEP lists do it). The owner's real save must carry over.
4. ORIGINAL look only: never recreate a specific existing game, film, toy or brand (characters, art, look, names). Real places of Seattle and old folklore are fine. No photos, no logos.
5. Phone first: portrait 390x844, one thumb each side. No rotate buttons. His character is a guy; no girl-coded options.
6. Sounds subtle, only near, fading. Never a sound that repeats and annoys.
7. Town text is warm, short, a little funny, never mean, never salesy. No em-dashes in game text.
8. Budgets: shader programs 84 at most (now 81-82 in winter, 76-78 else): use the existing materials and kit (K, SGN, GLOWPTS, POOLS, ToonC). Draws and triangles per view: see S/wt-wip/v19-wip/v21/PLAN.md table "Allowed" (market corner 150/240k, main west 215/320k, main east 170/230k, square 200/300k). Start time: at most +40 ms per job; heavy things in late steps (V21 / LM.later / PREWARM style).
9. three.js r128: no removeFromParent(). The page is one async closure, sliced by `await BOOT.r();`; `BOOT.done();` stays the last line before `})();`. Wrap by function replacement (`const old=f;f=function(...)`) the way the later blocks do, in ONE own block placed directly before `BOOT.done();` as far as possible; every edit of an old shared line must be small and listed in your result. That is what makes the three-way merge work.
10. FL.err must stay undefined / 0, no console errors in all seasons, at night, in rain and snow, on new games and old saves.
11. Never touch other people's folders. Work only in your own folder. Never push, publish, or send anything anywhere. No personal details in files.
12. Do not edit the file somebody else is building on; stop only programs you started.

## Browser slots (changed 20:30 UTC)
Six browsers at once now, no longer four. A browser that stays open for later commands (daemon, repl, lab) blocks a slot and burns a processor even while you think: close it as soon as your next step is not a picture within about two minutes, and never hold two.
