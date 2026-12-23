# FEEL-3 critic pass

File: /tmp/r2/feel/index.html, built by build.py from before.html + src/fm1..fm7.js (flow kept; every change is in src/ and inside the FEEL-3 block). Builder's file: builder-final.html. Backups before each change round: backup-critic-1.html (before Moving Day), -2 (before decorate/map), -3 (before settings/letters/book).

I played with real taps at 390x844, 844x390 (touch) and 1280x760 (mouse), on the two-week save, on day one, and on a two-week save edited to have 3 unknown secrets and 2 player-made places.

## What I found (worst first)

1. **"Show me" in Moving Day was broken in real play, not only ugly.**
   - The walker was sent to local (-4.5,7.6), but the straight line from the steps runs through the step post (COL), so he stuck at (-1.6,7.8). That is right in front of boxes 1 and 2.
   - The camera held for only 9 s and then gave the view back to the follow camera. From the steps that camera has box 3 off screen (x 478 of 390). In one real-tap run the rays read [0,2,-1].
   - The view chooser's own rays said "clear" while the walker's head covered box 1. Its stand-in for him was too thin (r .5, h 1.95), and it only tested a near-mesh list.
   - The walk-screen chips ("leave peanuts", "watch Mocha", "decorate", the ghost edge marker) sat on top of the boxes and their arrows.
2. **Decorate's "⟲ put it all back" pushed "✓ done" off the screen.** The tool row was 400 px of content in 374 px. The "tap again: undo every change in this room?" text pushed both the photo button and done away.
3. **The map changed size when you tapped a place.** The card was taller than the hint, so the map shrank 60 px, was redrawn, and every label jumped.
   - "His ho…" was cut on the 390 chip row.
   - The ghost pin sat on top of the red "Mocha" house label ("Mo●ha"). The house and the ghost both read as "Mocha".
   - The Trains building covered "Main Street".
   - The selection ring covered the selected place's own name.
4. **Player-made objects showed as buildings.** A birdhouse in his yard ("Sparrow Motel", kind `object`) was drawn as a full building with a label on top of Mocha's house. Unknown places and made places had never been tried on a long save.
5. **Settings looked unfinished.**
   - The sound sliders were purple with about 16 px handles, the only off-palette thing in the book.
   - The labels were "Master / Ambience / Effects".
   - Mocha's save was out of order: reset cabin, home screen, diagnostics, restore, then last saved.
   - "reset my cabin" and "restore a day" were lower case.
6. **Book polish.**
   - Old headings were lower case ("personality", "his goal") next to the new Title-case ones.
   - The "Letters" chip was the only capitalised sub-tab.
   - An opened letter was plain text.
   - There was no space after the "Still blank pages" line.
7. **Biggest text size:** the map card squeezed its title to one word per line ("Drizzle / & / Bean / Café").
8. **Report accuracy.**
   - The builder's out-suite.txt had a FAIL on the budget draw line (town views moving ±170) that the REPORT listed as PASS. The test was later rewritten; it now passes on the real criterion (block adds 0 meshes, surfaces 125→125).
   - The "paper Moving Day card" shots in the builder's sheets were stale (taken before that CSS).

## What I fixed (all in src/, rebuilt)

- **Moving Day (fm6, fm7, fm2)**
  - The walk now has two legs: first to local (-4.5,8.4), round the post, then to (-4.5,7.6). He now really arrives at (-4.5,7.6).
  - The view chooser scores where the boxes land on screen (`fmZone`): inside the calm middle, away from the top pills, the right buttons and the joystick, and spread wide enough to tap. It also scores your head in frame and not giant.
  - The live re-aim happens when you have actually stopped, which is detected per frame without allocation.
  - The re-aim checks the best 8 candidates with rays against the whole scene (`fmMdTrue`, the same test as `boxRays`), so "clear" means what the player sees.
  - The stand-in for you is fatter (r .7, h 2.4), for the taller redesigned characters.
  - The view holds until you walk 1.4 away, or 25 s.
  - While it holds, `html.fmShow` fades #cabChip, #decoBtn, #modeBtn and #edge.
  - The arrows write their style only when the pixel changes, so there is no string per frame.
  - The 4-of-5-rays rule is kept and tested.
- **Decorate (fm2, fm6):** the button is a two-line 12.5 px "⟲ put it all back", and asks "tap again: undo all?". The full aria label is kept. The row now fits (374/374).
- **Map (fm5, fm2)**
  - The card keeps a fixed 112 px in portrait, so the map never resizes on a tap.
  - The chip text is tightened, so "His house" fits.
  - His house is labelled "Mocha's", so it can't be confused with the ghost pin.
  - Street names are drawn last, at the first free spot along the street.
  - A pin standing on a building or its name sits on that building's roof.
  - A name under only a pin's tip, and the selected place's name, are drawn again on top.
  - Player-made *objects* are left off the map. Made places stay on it.
  - At bigger and biggest text, the card wraps "Take me there" onto its own row.
- **Settings (fm4, fm2)**
  - Warm teal sliders with a 30 px handle on a 44 px tall input, and a fill.
  - "All sound / Music / Town sounds / Sound effects / Voices" (display only; keys untouched).
  - Mocha's save now runs: Last saved, Restore a day, Reset my cabin, home screen, Diagnostics, Start fresh (last). Rows are moved, never rebuilt. #resetBtn, #b28fr and #freshBtn are untouched.
- **Book (fm2, fm3)**
  - Every book h4 gets a capital first letter (CSS only; the text stays the same).
  - The chip reads "letters".
  - Envelopes have a stamp. An opened letter shows its flap up and sits on lined paper in italic Georgia.
  - The fold line has room below it.
- **Tests**
  - test-small now makes a REAL change (puts a lamp in the empty great room) and requires an exact restore. It also requires the tool row to fit.
  - test-moving now also checks, 5 s after "show me": the view still holds, the chips have stepped aside, and all boxes are inside the clear zone.
  - shots.js gives builder-final the same views as index.
  - New: tests/run-final-shots.sh and tests/sheet3.py.

## Measured (final file)

- **Full suite** (tests/run-suite.sh → tests/out-suite.txt): every line PASS except one flaky "restore a day" at 1280. A rerun passed (tests/out-tabs1280-critic.txt, 30/30), and it also works by hand at 1280.
  - Contrast: 0 elements below 4.5:1 on day one and on the two-week save.
  - Map: 6 sizes and saves; 0 overlaps, 0 cut, lands ≤ 4 units from doors.
  - Words, tabs, small and saves all pass.
- **Moving Day**, automation flag off: paint → step 2 → customize → done → step 3.
  - Show me, 390x844: all boxes ≥ 4/5 rays after 2.5–2.7 s, and still [4,4,5] at 5 s. Boxes on screen at (109,531), (156,503), (267,438).
  - 844x390: [5,5,4] after 2.8 s, still clear at 5 s, boxes at (351,207) to (506,269).
  - 1280x760: [5,4,5] by 4.5 s.
  - Chip opacity during show me: 0.
  - Outputs: tests/out-moving-critic.txt and -844.txt.
- **Decorate real restore**, two-week save, real taps: "" → "ppl.0.18.1.0.2" → "" (exact). The first tap only asks.
- **Unknown and made places**, two-week save with discovered = hill and troll, plus a made treehouse and birdhouse:
  - Lighthouse, conservatory and gumwall show "?" and the card "Somewhere he hasn't found yet" with no button.
  - The made place "Branch Office" has a label and Take me there.
  - 0 overlaps, 0 cut.
- **Budgets**
  - 0 new programs: 70 → 70 after views and after book, map, Moving Day and Your Look.
  - 0 textures and 0 geometries added; surfaces at 125 → 125 draws.
  - Pin redraw: median 0.0 ms, max 0.1 ms (limit 4 ms). Ground is drawn once per open, ~1–2 ms.
  - S.you.pv: 68 bytes.
- **Saves:** save60 and save-v18 load with no errors and no keys lost.
  - save-v18's coins went 152 → 52 in this run, because his catch-up spent them; paintings 1 → 2. That is game play, not loss.
- **Smoke** 9, 15, 21 and 1 on the final build: `errs []` at every hour (tests/out-final-check.txt). Contrast on the final build: 1110 elements, 0 below 4.5:1.
- **test-moving on the final build:** 14/14 (tests/out-moving-final.txt).
  - One earlier run failed the arrow and tap lines because a timed question card (sheet `q5`) opened during the longer 5 s wait. The test now closes it, as shots.js does. In play, the arrows come back once that card is closed.

## Pictures

shots/final-<tag>-<view>.png, three columns: before | builder | after (critic). Same save, hour and spot.

- d1: map, me, md1.
- p14 (390): map, map-pick, me, me2, letters, set, set2, set3, md3, md-showme.
- l14 (844x390): map, map-pick, me, set, md3, md-showme.
- w14 (1280): map, map-pick, me.

## Still weak

- **Show me:** the porch roof fills the top third of every view that sees under the eave. In some runs (e.g. final-p14-md-showme) the walker is out of frame, or Wendell's visit stands at the door. The boxes are clear, but it is not a postcard.
  - A better fix would fade the porch roof while the boxes are shown. That is 3D look work outside this track.
  - At 844x390 a porch post half-hides box 3 (still 4/5 rays).
- **Map:** when Wendell stands at a building whose name sits above it (Books in landscape), his roof pin can cover that name. At biggest text the map still resizes when you tap.
- **Decorate in landscape:** the side tray is 236 px wide, so the tool row wraps to two lines and the tab row scrolls. This is the base layout.
- **Not done** (notes only, not in the spec list): shop card wording, the "Neighbor Dividend" toast, Field Notes silhouettes.
- **Left alone, as told:** Moving Day step memory (flags.mdS), and `#resetBtn` (248x34).
