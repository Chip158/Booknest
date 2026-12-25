# Card `lamp`: the town from above, and the first lamp

**The film, by real touch** (joined game, Dec 28 17:10, snow, save14, 1x): `pics/3-film-by-touch.jpg`. **His face:** `pics/1-his-face.jpg`. **The answer:** `pics/2-over-the-water.jpg`. Seasons: `pics/5-opening-seasons.jpg`, new game: `pics/4-new-game-july.jpg`. (In the film the post stays dark: that was the start file of `corner`; since then I hold it back, see `pics/6-match-lamp-answer-end.jpg`.)

## What it is now
1. **Opening.** Always plays (Mocha away, he was indoors, by day, new game). Gives way only to Christmas morning, Krampus, a power cut. Lamp dark: ends beside it. Day or lit: in front of Mocha's gate, looking down the street. Back within 10 minutes: 2.5 s. Any touch ends it at once, the stick already walks (tested with a real thumb), the lens glides after it in .4 s. The fog stays until what stands in the picture is built (clock tower, roofs, garlands of the season; at most 2.6 + 1.6 s), and the picture is drawn three times behind it.
2. **On a real phone the old "hours you missed" replay would have run into the opening** (tests never see it: `navigator.webdriver`). Now it plays only when he comes back to an open page.
3. **The match.** Own lens in his garden. Mocha floats up beside the lamp and holds his breath, he strikes a match, lifts it, the flame jumps into the glass, he laughs. No new light: Mocha's own stands in for the flame.
4. **The run is readable.** The town is really dark before the front (before, most lamps followed a slow clock and stayed half lit). 23 s on evenings 1, 2, 3, 7, 10, 14, 18, 21, 22, 26, 29, 30, else 10.6 s. Tap = faster, push the stick = over at once.
5. **The light over the water** with a broken streak that follows the round sea. On evening 30 the arm waves.
6. **`__LMP.dim(f)`**: see `DIM.md`.
7. Mocha's first choice behind the fog is the lamp, so he floats out of his gate while the lens comes down.
8. After the light he invites to `YR.tonight()` (line and place), else as before.
9. New game: he comes over and offers his hand. Krampus not on the first day.
10. Cards at the right edge, only after 3 s of standing still, after 8 s a small round sign. First minute: notices wait in line, tags near the lamp too.
11. Power cut: third evening of a new save, then every 14 days, 19:10 to 21:30, never Oct 31, Dec 24, 25, 31, Jan 1, never while `S.hc.i` is 1 to 7. For save14 now: Jan 6, Jan 24, Feb 11, Feb 25, Mar 14.
12. Settings: "When I open the game" (`SET.open`).

## For `corner`
`__LMP.pre`, `.pause`, `.add()`, `.src=[x,y,z]`, `.lab` as in the plan. New: **`__LMP.off=1` keeps the post dark** (also while everything else burns). Without `off`, `add()` counts the evening and the lamp would burn. Until your own condition stands, I hold `hrGo(1)` back while `S.lmp[0]<5` (at run time, harmless later).

## Old lines changed (`edits.py`)
`GUM.tex=(()=>{`, `<i id="bootB">`, `renderer.compile(postScene,postCam)`. Everything else is wrapped: `wdPk wdEmGet wdEmRun wdDim lampK placeCam fsRender updateYou moPose svUnion localChoose holCands arrive f6Busy toast p21AskCard wdOut wdOutCand wdOutAt tierRow tierWire fmSetKind BOOT.show`.

## Numbers (joined game, software graphics, busy machine)
Highest single picture of opening and run, draws / thousand triangles, the sun's own picture counted too. Final build: Jan 6 222/312 · B12 Dec 28 18:30 276/305 · Oct 20 223/296 · Jul 20 209/237. Shortly before it: Dec 31 23:58 236/305 · Jan 12 19:00 213/269 · Nov 10 19:00 205/311 · Apr 20 221/251. Match 149 to 192 / 208 to 270, water 30/60.
**Over the limit:** 5 to 12k triangles, only the very first picture (and second 7 of the run before the last change); B12 26 draws, first picture.
Programs 81 (0 new). +1 draw at night (the shore), +1 for the match stick. 4 points of light. Halos 197.5 before, 197.3 after `dim(null)`, 197.5 after a run; lamps, windows, neon equal. Page +20 KB gzip. First picture, two pairs (without / with lamp): 20.2 / 11.2 and 21.6 / 20.5 s: the machine is noisier than the card. Diary GONE 0. `svUnion` keeps the higher count and later day.

## Errors
0 console errors, `FL.err` 0, `__LMP.err` empty on all nine dates above (the final build itself: the whole short evening by touch, Dec 29, rain). With all READY cards at 17:50: Dec 31 23:58, Jan 12, Jul 20, 0 errors.

## Traps
- `__LMP.ot` is the clock of the opening. `BDY.hush` is wrapped: his body plays while `__LMP.on`.
- Save14 has not had its Christmas: until `S.xm.o` has the bit `woke`, Christmas morning takes the opening (as wanted).

## Not proven, weak
- No phone, no Safari, no sound heard. Speed of the first 2 s after the fog not measured (load), so "no picture over 120 ms" is open.
- Fog weather, landscape, battery saver, a power cut in the opening: not looked at.
- `DIARY.txt` was not replayed for ten minutes. Gum, book before Krampus, boxes: old code, only started, not touched again.
- The invitation to `YR.tonight()` was heard once with the old words only; the walk there not seen.
- `pre`, `pause`, `add`, `src`, `off` are built, nobody has used them.
