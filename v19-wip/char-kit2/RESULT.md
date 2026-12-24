# The new people, finished (team join, last part, Dec 24, 00:20 UTC)

**For the owner's phone:** `out/CAST-1.png`, `out/CAST-2.png` (twenty people each, with Mocha), `out/GUY.png` (front, side, back, close-up, eight outfits).
All together: `out/ALL.png`, `out/ALL-70.png` (day, 8 pm, far version), `out/ALL-sil.png`. In the running game: `out/game/pics/`. The round before: `out/before-last/`.

## How to run it
```
cd b/char2
node swapkit.js --base <newest game.html> --out <folder>          # the game that ships -> <folder>/index.html, three.min.js beside it
node swapkit.js --base <newest game.html> --out <folder> --test   # the same with the door for test scripts. Never ship that one
```
A second is enough. Give it the CLEAN file, not a test copy. It prints what it carried over and what it replaced, and writes nothing if anything is missing or was changed by two people. It may run again on its own result (tried: byte for byte the same).
Tried on Dec 24: v21/base2.html and base1.html, and on all ten builds of the town jobs in v21/build (fronts gum homes inside k1 k2 landmarks market play streets): all fit, no clash. Only base2 was played.
Finished here: `out/game/index.html` (clean, on v21/base2.html), `out/game/test/index.html` (test).

## What the merger must know
1. **Merge the town first, people last.** Nothing of the kit has to be merged by hand: do not copy the block `const WKIT=...` between files. Keep `swap/` beside swapkit.js.
2. All forty go in in ONE step (eyes and mouths are one shared sheet).
3. No new shader program (82 were counted at the start). One line of the kit's shader changed: a row of stitches no longer shines by itself and gets half as bright at night.
4. Outside the kit only part 3 of swapkit.js touches the game. New in this round:
   - `tkShot`: the talk camera stands over the walker's shoulder, 35 degrees round towards the other face; sideways only when that place is blocked. For Mocha it looks for his face, he himself is not changed.
   - `tkTurn` + one line in `b23Frame`: both heads turn about 20 degrees to the camera (kit: `st.tk`, `st.tkn`).
   - `talkOpen`: who stands nearer than 1.4 takes a step back first (`TK.bk`).
   - `seatPut` knows the knees that come forward (`w.kz`) and Odalie's place on a sofa (`L.sitF`).
   Whoever changes these four functions in the town jobs: run swapkit.js, it says so at once.
5. Changed files of the kit: k1 k2 k3 k9 h2 w1, s3 s4 s5, all s6 but join, p-9 and all p-d. `src.sha` is renewed. The copies in work/<team>/ and work/join/kit are old: always start from src/.

## The critic's 25
| | done |
|---|---|
| 1 | His guy: longer jaw and wider chin, eyes 10 % smaller, stronger brows, head 3 % smaller (asked: 5, smaller was not tried), shoulders 8 % wider. Reads as about 22 beside Willa |
| 2 | Talk camera, heads turn, step back. Good with both eyes to be seen: Wendell, Dale, Pearl, Gus, Odalie, Juniper, Willa, Mabel, Otis, Vesper and Mocha. Bad pictures came only where the test had put the walker into the fountain (Pearl, twice) or far off (Rosalind), and once Pearl stood in front of Tamarack. The other people were not tried |
| 3 | Mouths are wrapped round the snout (for everybody), 15 % narrower on the five; Vesper's fangs lie on the felt |
| 4 5 23 | Sitting: thighs and lap come up to .2 forward under a round belly, hands lie on the lap with bent elbows, soles are closed; Odalie sits higher and further forward |
| 6 | Waving hand .22 lower and .10 further out, his mouth is free |
| 7 | The neon was a light of its own in every row of stitches: gone, for everybody |
| 8 | Hair closes the nape in all seven haircuts and under hats |
| 9 | Hem stitches lie on the skirt as it is drawn (Bea, Honey, Willa, Dot) |
| 10 11 | Luma: cap and collar of wool, pink nose, smaller eyes. Jot: shorter, lighter beak, bluer head, brow above the ring |
| 12 | The three little ghosts are dimmed at night only, darker than Mocha, their colours stay |
| 13 14 22 | Glasses nearer and ending before the ear, off in bed, tail under the quilt; pale rims and a lighter mask; stripes of Wendell and Otis run down to the nape, Juniper's line is straight |
| 15 to 21 | Hank's ears, Odalie's neck and head, Dot (coral, five spots behind, a small tentacle over the forehead), Honey's muzzle, Marigold's glasses, Tamarack's light belly and dark legs, Pearl's and Kip's snouts |
| 24 25 | Tabitha's ribbon waves and sways, Basil's shirt is teal |

## Numbers
- Near 6,466 to 6,997 triangles, far 784 to 900, one mesh and one draw each. Outlines near/far at most .73 px apart at 70 px, colour at most 3.0 %. Table of all: SPEC.md.
- His wardrobe: 300 random outfits, 0 errors, near at most 6,950, far 869.
- posecheck: only "soles off the floor" on chairs (wanted).
- Running game: 0 page errors in everything tried: starts at 1 and 15 h, clean file, evening walk, about thirty talks opened (some closed at once because the person was not there, as in the untouched game), 15 seats (13 to be seen), bed, 19 counters, umbrellas, photo, postcard, polaroid, look page. Three old saves keep look and outfits exactly.
- Size: game 5.16 MB (base2 4.92).

## Still weak
- Chip's tail is a broad flat plume with hard edges at full screen.
- Clem with shut eyes: arcs inside empty rings. Wendell asleep a little the same, since he has pale rims now.
- Fine edges at full screen: hair tips, fringe and jaw of his guy show corners.
- Rowan is drawn the coarsest (density .24), his cheek puffs have corners close up.
- Third people can walk between camera and faces during a talk; the camera is chosen once, when the card opens. Mocha goes on walking while he talks and may turn away.
- In a talk his own face is seen from behind or in profile, that is the price for seeing the other one.
- Not repeated in this round: the five minute walk through all weathers beside the untouched game, fog, frame time on a real phone.
- For the owner, not a drawing matter: a chipmunk called Chip and a neighbour called Dale remind people of a known pair. Renaming one of them would settle it.
