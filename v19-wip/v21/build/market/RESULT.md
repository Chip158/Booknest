# RESULT job `market`: the market outside

File: `S/v21/build/market/index.html` (from `base2.html`). Pictures: `BA-market.png` (12 pictures, before above, after below: snow corner, fall street, fall fish, spring flowers, dusk street, rain corner) and `BA-market-all.png` (every card camera in all five weathers, before left, after right). Single pictures in `before/` and `after/`.

## What stands there now
- **Sign corner:** two green posts with red caps, cream panel FARMERS MARKET, the open steel frame turned 24 degrees, PUBLIC / MARKET and the clock with 40 bulbs. All letters, the clock numbers and MEET THE GROWERS are built from bent strips, not from a font: iPhones have no Impact, and they would have looked different there. The clock shows the real time (turned once a minute).
- **Arcade:** five bays, each readable in one phone picture with the whole sign: Hot Chowder (four stools you can sit on, steaming pot, menu), Gus's Fish (36 whole salmon in three rows, 10 crabs, oysters, clams, lemons, scale, cards), the roll-up door (crates, hand truck with a lost glove, a cat asleep on a bench), Pyramid Produce (six pyramids, twelve blocks of colour), Rainy Day Flowers (16 buckets, about 45 bunches). Behind them a soft painted look into the depth. Clay floor with 64 different name tiles. Canopy with bulbs, rafters, enamel lamps, globes.
- **Above and around:** stucco floor with red-brown sash windows, cornice with teeth, green roof sign, seasonal flower boxes (daffodils and tulips, geraniums, asters and small pumpkins, firs), a fir garland and a wreath on the clock in winter, worn brick street with two crossings, eight steps into the water, rails, timber blocks, bench, telescope, gulls, pigeons on the panel, some hours a heron on the lowest dry step.
- **Penny**, the bronze pig, with a rain hat. Button: "Rub Penny for luck" (gold shine, low bong), then "Drop a coin" which asks first and puts 1 coin into `S.town.fund`. Telescope works too.
- **Night:** letters wake one after the other with two flickers (seen), red on the brick and in the sky; stalls under striped cloth from 18:00 ("Back at 8. So are the fish."); lamps, counter and signs stay lit until 21:00, sign and clock all night. **Rain:** none under the roof, his hood comes down there, a row of drops falls off the edge.
- Mocha: four new things he does by himself (bows to Penny, reads tiles, waits out the rain under the sign, counts waves). Nothing touches his will.

## Numbers
| | Card | Measured |
|---|---|---|
| Market corner, winter 13:00 | 150 draws, 240 k | **111 / 237 k** (base 99 / 215 k) |
| Market corner, fall / rainy night | | 109 / 238 k, 105 / 169 k |
| Main Street looking west | 215 / 320 k | 120 / 186 k |
| Shader programs | none new | 83 winter, 76 fall, same as base |
| Halos / pools added | 16 / 10 | 13 / 7 (counted against base) |
| Start, processor time (5 pairs) | +50 ms | **+15 ms** (2 111 -> 2 126). Another 290 ms of painting and goods run afterwards in small steps, longest 49 ms here |
| Sign rows | 256 | 194 |
| Price cards | 8 | 8 |

## Not met, honestly
1. **Triangles of the job itself: about 71 k in winter, card says 45 k.** The view budget is met because the goods of a bay are one small mesh, throw no shadow and end at 45 units. The café view rose from 292 k to between 302 and 312 k (winter): the camera stands under our canopy there.
2. **Code: 84 KB, limit 60 KB** (about 6 KB of it comments).
3. Bulbs do not swing in the wind (they are baked), and nothing drips off the ice.
4. The close card cameras `fishbay` and `flowers` (z -2.4) still cut the stall signs at the edges. From the game's own camera every stall sign is whole.
5. The bricks lie in straight courses like the real street, not in arches.
6. The steps are low (the drop to the water is only .53): four are dry, the rest is under water. The card camera for the steps is half filled by Captain Barnaby.
7. Snow on the sign and the pig's hat is modelled for the whole winter, also when it does not snow.
8. Speed was counted here, not felt on a phone. Fonts like Marker Felt were not seen on this machine (menu and record board show a serif here).
9. The buttons for Penny and the telescope appear in the phone layout only; the desktop layout uses the old prompt, which does not know `V21.act` (kit).

## Checks
`check.sh` on this very file (`work/check.txt`): syntax clean, no `__ev`, smoke at 1, 9, 15, 21 without errors, three saves load with no key missing and nothing owned lost, phone tour without errors. Clock compared at 16:37. Real collisions (`walk.js`): fish, fruit, flowers, counter, pig and posts stop or turn him, the hall door, the passage and the steps are open. The real camera stays under the roof on foot; in the follow view roof and sign fade.

## For the merge and the other jobs
- Old lines changed: `market()`, the five awning boxes in `flBuild`, `marigoldLay` and the row `muertos:market`. Everything else is in the two blocks.
- **Trial merge with today's `gum` and `inside`: no conflicts, starts clean.** The arch, the gum behind the pig, Gus behind the ice and Reed in front of it fit.
- `gum`: when `V21.build.gumwall` exists, I leave out my stand-in passage, my upper floor over it (x -51 to -46.4) and one globe. The west wall at x -51 is yours and is plain brick towards the promenade: it could use an old painted advert.
- `inside`: places are in `V21.at.ice`, `throw`, `pig`, `arcade` (ten points). `V21.arrive.market` is set for `play`.
- `fronts`: the hours post stands half behind my crates at x -36.2; I moved the market's chalk board to the street side.
- `V21.mk` holds the parts; `src/inj.py` builds the file from `src/a1..a5.js`, `b.js`, `edits.py`.
