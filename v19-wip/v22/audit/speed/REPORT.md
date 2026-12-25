# SPEED, START, SIZE, BATTERY: audit and working sample

Measured at 390x844 with the 14-day save and a new game; day and night; Dec, Oct, Apr, Jul; processor slowed 4x and 6x (Chrome's own brake). Graphics chip pretended fast, so numbers are the work of the phone's processor. **No real phone was measured.** Other programs shared the machine, so trust pairs, not single numbers.

## What holds the game back, worst first

1. **The wait at the start.** Touchable after 21 s (4x) and 38 s (6x). All the while the same purple opening picture.
2. **The start waits for things nobody sees**: `pfBoot` bakes all 106 places, and `BOOT.show` waits up to 6 s more for every shop front and the market, even when the game opens in Mocha's living room.
3. **The script blocks the page**: 1.0 to 1.1 s (4x) or 1.6 to 1.8 s (6x) in one piece before the first line runs.
4. **Shadows draw the whole town again**, up to 30 times a second, because one person moves: about 30 % of draws, 30 to 45 % of triangles.
5. **Unseen things are asked every picture**: matrices, `pfSame`, bones, `innerWidth`, `getBoundingClientRect`.
6. **Stops while walking**: `pfBake` 50 to 300 ms after a season change or a wreath; `ksTop` (counter height) 38 to 111 ms when he comes near a shop; the 2048x1024 sign sheet sent a dozen times.
7. **Automatic quality blames the wrong part.** On a slow processor `fsAdapt` took sharpness from 1.5 to 1.0 within 12 s ("low") and gained nothing.
8. **Never more than 30 pictures a second**: `GOV.smoothOK` is practically never true.
9. On a really slow phone it stays slow: 6x gives 12 pictures a second before and 13 after. See "Still open".

## The sample (runs)

- `town-speed.html` = base.html with my work, without the new people.
- `w5/` = with the new people, ready to open. `w8/` = **the joined town `eve/x4.html` plus speed**. (`w0`, `w7` = the same two without my work; other `w` folders are leftovers.)
- `mk.py <folder>` builds it (`BASE=<town.html>` for another town): 35 small edits, each must fit exactly once or it stops. It joins base, x4 and x5 without conflict. Blocks before `BOOT.done()`: `speed.js`, `fst.js`, `last.js`. `post.py` = one edit for the people kit (`wkFill`). `pack.js IN OUT ext` = size.
- Every part has a switch: `SPD.off.<name>=1`.

| # | Win | Where |
|---|---|---|
| 1 | Only what is within 55 units is baked before the first picture; the rest follows in 4 ms steps. Shaders are handed over early, nobody waits | `fst.js`, `compG(kick)`, `BOOT.show` |
| 2 | Script in its own file `town.js`, comments and spaces out. Proven: same 2,472,432 tokens, same line breaks | `pack.js` |
| 3 | **The opening picture is the last view he saw** (40 to 60 KB, own small store, never in the save) | `last.js`, `last-head.html` |
| 4 | Two shadow pictures: the still town is kept, only movers are drawn again | `SH`, `spdShadow` |
| 5 | Places out of the picture are neither walked nor asked; bones only when drawn | `spdLook`, `spdUMW` |
| 6 | Baking again in 3 ms slices | `pfBakeG`, `pfStep` |
| 7 | Painted sky worked out on the second core (0.2 s, 0.8 s at 4x). Tested: falls back if workers are forbidden | `SPW` |
| 8 | Counter heights ahead of time, sign sheet at most once per 1.5 s, page asked 4 times a second | `ksTop`, `SGN`, `polRect` |
| 9 | 60 pictures while he steers, if the phone holds it; back to 30 for a minute when 1 in 6 is late, after three times for the day | `S60` |
| 10 | Slow processor recognised: sharpness stays, small motions go to half rate, 5 people in full detail instead of 8 | `SLW` |

### Measured

| | before | after |
|---|---|---|
| Touchable, 4x (two starts each) | 20.9 / 20.7 s | 16.0 / 14.4 s |
| Touchable, 6x | 37.9 / 38.5 s | 24.7 / 24.0 s |
| New game, 4x | 20.6 s | 15.4 s |
| Joined town x4, 4x, busy machine | 33.5 / 30.5 s | 18.7 / 14.6 s |
| Code starts, 4x / 6x | 1.6 / 2.6 s | 0.4 / 0.6 s |
| Size (raw / gzip) | 6.15 / 2.40 MB | 5.50 / 2.10 MB |
| Draws, triangles (26 winter day views) | 155 / 207k | 112 / 140k |
| Same, 24 July views | 146 / 197k | 98 / 120k |
| Work per picture while walking, quiet machine | 10.5 ms at 30/s | 6.6 ms at 44/s |
| Same, final build, busy machine | 10.1 ms | 8.1 ms |
| Same, joined town | 12.8 ms | 10.3 ms |
| Joined town: pictures over 12.5 ms (of about 1,030) | 567 | 246 |
| 30 more walkers on Main Street, per picture | 14.4 ms | 11.4 ms |
| Real thumb, 4x / 6x, pictures a second (*) | 17.0 / 11.9 | 19.1 / 13.2 |
| Script memory after 20 min | 105.6 MB | 76.7 MB |
| Watching Mocha / put away (share of one core) | 16.8 / 2.2 % | 11.4 / 2.1 % |

(*) My test walker got stuck at corners in these runs; read them as "standing in a street".

At night shadows are off, so win 4 gives nothing there (165 to 163 draws).

**Same picture?** 178 random cameras (138 base town, 40 joined town; four seasons, Christmas Eve), old way and new way drawn at the same moment: **all 178 pictures equal in every point** (`same-pairs.png`, `joined-pairs.png`). In 11 cases the hidden shadow map differed without changing the picture: last-digit rounding, or something slow and far whose shadow follows within 2.5 s. This test found four real faults in my first version (folded trees, tucked lamps, the wheel's cabins, the new crowd); all repaired (one small naming change came after most of these runs).

**Health:** no console errors, `PF.err` empty; menus, café in and out, selfie, away and back; programs 78 (Oct), 82 (Dec), **83 in the joined town on Dec 24 (limit 84)**. Diary: GONE 0 on B12 and save14.

**Memory over 20 minutes:** script memory rises about 11 MB in 8 minutes, then nearly flat. Shapes on the chip still creep up (1,205 to 1,363 between minute 8 and 20, before; 1,122 to 1,231 after): not explained.

**What it costs:** the second shadow picture needs about 25 MB of graphics memory. Textures are about 123 MB plus 36 MB for the picture; I did not shrink them.

## What to build

1. **Take this patch, last before the people kit. S.** Then run `same2.js` again on the joined result.
2. **Publish `town.js` as its own file next to `three.min.js`. S.** For a single-file copy leave out `ext`.
3. **A "how is your phone doing" line in settings. S.** Start time, pictures a second, who is slow (`__mocha.speed()` has all of it). One screenshot from the owner is worth more than all my numbers.
4. **Decide about 60 pictures. S.** Smoother walking, but the chip draws twice as often: warmer phone, less battery. My advice: on, with the switch in settings and off in battery saver (as it is now). Let the owner feel both.
5. **Build half the town after the first picture. L.** At 4x, 10.7 of the 14.4 s are now pure building. Far shops, market and landmarks as `BOOT.calm` jobs, sorted by distance. Could bring the start under 10 s. Risk: code that expects every place to exist.
6. **Far people in one draw. M.** Use the crowd kit of "alive" for everybody beyond about 14 units. Only this makes a full street cheap on a slow phone.
7. **Find the creeping shapes. S.**

**Rule for all builders:** a new body that moves by itself and throws a shadow must be added to `SPDMV.N` in `speed.js` (now `lmcabs`, `pxsh`, `tram`); townspeople in `CHARLOD` need nothing. Otherwise its shadow follows only every 2.5 s.

## Still open

- 6x slow: about 60 ms a picture, most of it in `renderer.render`. Only fewer draws help (6).
- Nothing measured on iPhone: early shader hand-over needs `KHR_parallel_shader_compile`; without it the old start runs (slower, but safe).
- If the host forbids workers, one console line appears.

## What NOT to do

- No renaming minifier: fault notes lose their line numbers, and equality cannot be proven.
- No smaller shadow map, no lower sharpness, no less smoothing of edges as a "win": he sees it.
- Do not empty canvases after sending them: they are needed when the phone takes the graphics away.
- No more shader programs: one is left on Christmas Eve.
