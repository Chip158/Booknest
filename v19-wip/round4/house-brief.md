# v20: playtest and fix round (one full game)

S = /tmp/claude-0/s/506499491324/scratchpad. The whole game is now ONE file: `S/v20/base.html` (4.4 MB). It holds: the v18 game, 14 rebuilt features, ground work (saves, Mocha's life, speed), rooms (two passes), paper map and book, catalog pictures, graphics (LOOK-1..4), Mocha (LIFE), camera, movement and calm screen (FEEL), surprises (WONDER), the new cast (WKIT kit: 39 townsfolk + the owner's guy) and a small JOIN block (one card at a time at the start). It starts without errors, on new and old saves, at all hours. The owner is trying this very build on his phone right now.

**Your job:** play your area of the WHOLE game hard, look at the pictures at full size, find what is wrong, ugly, confusing or slow, and FIX it. You are the tester and the fixer. The pieces were built by different people who never saw each other's work together: look for seams first (two systems doing the same thing, old numbers against new ones, covered things, wrong heights, clashing colours).

## How to work
- Your own copy: `S/b20/<KEY>/index.html` (copy of base.html; put `three.min.js` from S/v20 beside it). NEVER edit S/v20/base.html or anybody else's copy.
- Seven people work at the same time on seven copies, which are merged afterwards line by line (three-way). So: small, local edits; do not reformat, move or rename; do not touch lines outside your area unless the fault is really there; new code goes in ONE block `// ==== V20 <KEY> ==== ... // ==== V20 <KEY> END ====` placed right before `// ==== JOIN (v20)`. The character kit (WKIT closure) may be edited in place, in short edits, only by the people whose area says so.
- Test copy with access to the inside: `S/v20/mk.sh <your index.html> <outdir>` adds `window.__ev(code)`. Never leave `__ev` in your index.html.
- Test tools: `S/h/lib.js` (`open({dir,hour,date,w,h,save,touch,dsf})`; at most 4 browsers on this machine: always `close()`, one at a time per person), `S/v20/multi.js` (starts at several hours and saves), `S/v20/tour.js` (real touches through everything), `S/v20/open.js` (first minute, no touches), `S/v20/pic.js`, `S/v20/perf.js`. Old suites, all usable: `S/look/build-save`, `build-sys`, `build-perf`, `build-feel` (+ `rev/`), `build-life`, `build-look` (M.js, ms.sh), `build-wonder`; people without a browser: `S/b/char/README.md` (ras.js, posecheck.js). Their RESULT.md or PROGRESS.md say how to use them. Point them at your copy.
- Saves to test with: new game; `S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json` (two weeks); `S/look/build-sys/out-base/B12.save.json` (a month, made by the old game); `S/look/build-sys/atk/out-a/B12.save.json` (a month, new game). `S/v20/v18.html` is the live game, for before/after.
- This machine draws in software: 5 to 15 frames a second is normal here. Judge speed by counts (draws, triangles, programs, allocations, ms of script), not by frame rate.
- Every script gets a timeout. Keep commands short. No polling loops longer than 10 minutes. Do not start anything outside your folder `S/b20/<KEY>/` and S/look/... test folders. Do not kill processes you did not start.

## House rules (from the owner; never break)
Phone first (390x844), then 844x390, then desktop. No camera rotate buttons. His character is a guy; no girl-coded options for him. Taller, grown-up proportions for everybody are DECIDED; Mocha keeps his exact face, white sheet and small round proportions. Mocha is autonomous: player input only nudges through `userBias`; never write `G.act`, `G.target`, `G.mode` from input, camera, drawing or story code. Sounds subtle, near-only, fading. The three.js loader lines and the split `#err` texts stay as they are. Never lose or reset a save; new save fields are short, capped and filled by a fix function. No new network calls. Warm "Drizzle & Ember" storybook look, original, never a copy of another game. The dry fall-day look is approved. Targets 44 px, text 12.5 px, safe areas, reduced motion. No personal details in files. Nothing is published or sent anywhere by you.

## Budget on the PHONE tier
Outdoors: about 380 draws a frame including shadows, 330k triangles. Rooms: 80 draws. Shader programs: 84 at most (now 78 to 80), none compiled during play. No new lights. No per-frame allocation. Timers through LIFE.every or GOV.every. New materials into PREWARM with a real geometry.

## Known seams and leftovers (from the merge)
- Ground heights: LOOK lowered the streets to .155; WKIT's groundTop has ROADTOP .158, pavement .14, promenade .12, square .058, sea wall .5, lawn 0; LIFE's own kerb code is switched off; Mocha's soft shadow follows navFloor + .018. Old code may still hold offsets for the old .30 street or the old flat .12.
- Foliage, signs and cabin logs within 1.5 to 3.1 units of the lens dissolve in walk view (patch 'p', `userData.port`). Other things right at the lens (fence rails, porch pieces, corner stones of shops) do not.
- Context button "Hearth Jar 0/600 · drop 10" slides under the joystick at 390.
- The café is very red-orange at dusk; its floor did not get the calmer oak.
- Paper map: names overlap where the town got player or petition places (Rain Shelter / Moss Nook / Lighthouse, Bakery / Square) on a month-old save; Escape does not close the map.
- During the blackout the ferry waiting hut keeps its lights. During the replay shadows still sweep (peak about 1,220 draws).
- Dale and Birch wait on the same spot at 13:00 in snow; Hollis stands partly in his market stall; council chairs stand on a dais and feet hang; Film Night: Mocha sits inside the seat; a cut-open shop leaves its corner stones in front of people; the pet shop is slightly over 80 draws.
- Moving Day "Show me": the porch roof fills the top of the view.
- The old character code (chibiParts, faceAtlas, youParts, lod1Geo, castParts ...) is still in the file though nobody uses it.
- Postcards: "save" cannot download inside the app; the press-and-hold hint is there for that.

## Report (S/b20/<KEY>/RESULT.md and your answer)
What you tested and how; what you found, worst first; what you fixed (function names, before and after numbers or pictures); what is still wrong, honestly; what you saw outside your area. Final file must pass: `node --check` of the script, smoke at 1, 9, 15, 21 with errs [], the three saves load with nothing lost, `tour.js` at 390x844 without errors.
