# v21 `landmarks5`: RESULT

`index.html` (sha256 8aa04cd8...), merge ancestor `before.html` (= landmarks4's index.html). Merges into j5 with 0 conflicts. Build: `tests/mk.sh`; `tests/j.sh` also merges and adds the central youTick guard (`live.py`, test only). Do not run `tests/edit*.py` again.

## Changes (four, +164 bytes; blocks 88.7 KB, +14.1 of 17 against landmarks3)
1. Lobby seats (block B): made once and never taken out of `SEATS`, so stored seat numbers stay right. Registered as `'fogwell'`, so the Sit button works. They lie at x -9000 while floor 1 is not shown.
2. Fading lids (block B): `deck` looks in the late needle group, like hut and cars in the dock group.
3. Deck lid line `y0` 41.55 -> 43.5: only the roof fades, benches, posts and glass stay.
4. `V21.arrive.ferry`: person and camera moved, no fall branch in the picture. No tree moved.
The shared line in `youTick` is not touched.

## Correction to landmarks4's RESULT.md
"Sofa and two armchairs you can sit in" was wrong there: the Sit button never came. It does now. The freeze could be made by function calls only, not by taps.

## Checks (joined with j5 and the central guard)
| What | Result |
|---|---|
| Lobby walks, save60 and new game, 13 h and 19 h | 80 of 80 ok in each, console clean. The test called the game's own movers |
| Lobby taps | sofa and both armchairs: Sit, Stand up, leave at once; also with the own fix alone. A street bench picks the right seat |
| Roof bench | sitting by function (never offered), Stand up / lift / Go outside by tap; 4 rounds clean |
| Save on the sofa spot | player always starts at the gate; Mocha loads elsewhere; put there by hand both get out |
| Ferry trip | waits, boards, rides, returns, lands, idle; errs [] |
| Needle deck lid | fault confirmed (0 parts), now 2 parts, roof fades |
| Smoke 1, 9, 15, 21; tour | errs [] |
| 4 seasons | LM.err 0, no landmarks sign full, programs 77/81/77/77; 24 Dec: the known `removeFromParent` warning of FRO.wreath |
| Saves | no key missing, nothing owned lost. save60 `f8q 2>0` as live; `mbox 2>1` once in 5 runs (a due letter is delivered) |
| Cost, 22 Dec and 20 Oct 13 h | programs equal; triangles equal but the square in fall 177 -> 186 k (this view already jumped between runs); draws -2 to +5 |

## Pictures (`shots/`, before on top)
final-BA-ferry-pier, final-BA-ferry-arrival, final-BA-needle-deck.

## Outside my lines
- `fwSeatsOn` (B39): roof benches are registered with the place object, so Sit is never offered there.
- "Go outside" is not offered on the Fogwell's roof; one leaves by lift.
- `FRO.wreath` (fronts) still calls `removeFromParent`, not in r128.
