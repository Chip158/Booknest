# Card "hands", second round: snow people and the rod

`edits.py`, `src/1-snow.js`, `src/2-fish.js`. Order as before (after look, rooms, body, air; before lamp). Top level: `SNW`, `FSH`.

## New in the snow
1. **The furrow is a groove, not a strap.** A picture of the ground round him (40 x 40 units, 320 points) remembers how deep and how high the snow is; it multiplies what is under it, so day, dusk, lamps and shadows go on in it. The deeper one counts where two cross: they melt. It breaks off on bricks. One draw, no new program.
2. **The picture of the face looks from the free side:** sun on his face, few bushes and trees before the lens, room for all three. What still stands in it (bushes, garden beds) turns to air (`flPeel`, id `lens:snw`). Passers-by between lens and snow person are not drawn for that moment. Lens a little further back: Mocha's whole face is in it.
3. **Night:** the light of his lantern stands in front of the work while the face is made (`LUM.U.tlM[1]`, borrowed in `b8Frame`, given back softly). Snow, scarf and faces are warm, the town behind stays blue.
4. **In the hand:** the ball grows in small pats (it gives, a puff, 7 ms of vibration), crunches in the rhythm of steps instead of nine times a second, rolls round bushes instead of through them. At full size he puffs and lets go: that says "now the next one". The second ball is never a pea on a melon (at least .58 of the first, it grows while it hops up).
5. The paper disc under every snow person is gone, he presses the snow himself. "Fix ... up" waits forty seconds after he is done and hangs at his foot, not over his face.
6. A tree that turns to air takes its white twigs, the foot of its trunk and the coloured holiday lights wound round it with it (slivers and lights hung in the air, a black ring stood in the snow). In all pictures, not only these.
7. "Roll a snowball" no longer on terraces that lie on a lawn, nor on the lookout (asks the lawn map of `look` and the height).
8. While Mocha is on a journey trees and posts before the lens fold away again (one word in the old `flPeels`).

9. The tag "One more, for on top" comes anywhere on the lawn once a big ball lies there (doors and passers-by kept it away), and also near the lamp that waits to be lit (`body.snwwk`, see the note to nye). It stays behind the lamp's own button.
10. The way of the ball is pressed only where he is near: nothing of it is painted at the start.

## Rod
- Passers-by keep out of the picture while he fishes: three units round him and before the lens (asked for by flow).
- He keeps the rod in both hands when the rain puts his hood up in the middle of it (his clothes are made anew, the pose was lost).
- No bubble of a passer-by over his face while he holds a fish up.
- **The old ring fishing is out of the page** (nothing could reach it any more): `fishOv`, `fishSafe`, `fishRing`, `fishDown`, `fishFrame`, its CSS, its camera.

## Old lines changed (all in edits.py, each fits once)
As before, plus: `live=!IN.on&&G.mode!=='trip'` in `flPeels`; the old fishing functions, their CSS, `I5KEEP` to `fishEnd` wrap; two hooks of `__mocha` (`fishBite`, `fishTap`) are gone.

## Tests (last files, joined with the finished first wave of the others)
By real touch on the stepped clock, whole snow person: yard 14:10 and at dusk Dec 29 16:36, lake park 11:12, lawn behind the Fogwell 15:00 in rain, shorter at 19:10 and 19:50. Rod by touch: ferry dock 15:12 (chinook, perch), end of Otter Row 20:18 (herring, lingcod), market steps in rain (quillback, perch), Otter Row at sunset (perch): seven fish. The bed test: four sides, he slides along, never on it. `dup.js` "done 1", `tdz.js` the same four lines.
Not proven: a phone, sound and vibration, real time with these files.

**Late fixes (21:00 UTC).** Needles and leaves that are ready only after a tree has already turned to air go with it at once (they hung there without the tree when he started beside one). The holiday lights of a tree are written down once per mesh and from a clean copy (`m.userData.yl0`): an entry that was there twice would have kept them away for good; measured with `two/winter/t/x1.js`: no light missing after folding and unfolding at seven places. A snowball glows a little at night (it was a dark stone beside the lit snow).

# Third round (Dec 25, 23:00 UTC)
1. **Mocha stays** beside the snow person until "He's done" and until the picture is taken; whoever comes near while the face is made joins (`look_`). Only after four minutes without a touch he may go.
2. **Snow by lantern light is warm white with blue shade** (it was clay). Also while the ball is rolled.
3. **He stands a step back**, his whole face is in the picture; on the other side than Mocha. The lens does not look through Mocha.
4. **"Roll it"**: he goes straight to the ball and has it in his hands, "Now walk, the ball goes with you". Never round the fence and out of the yard.
5. When the ball is as big as it gets it says so, and what comes next; the second one says when it is big enough.
6. "Roll a snowball" never under a roof.
7. The trees before the lens: the nearest first (the eight of the list left the fir right before the lens standing). When the lens jumps they are asked at once.
8. **Rod:** the umbrella is shut while he holds a rod or a ball, his hood goes up. **A new rod right beside Reed** on the wheel pier (-63.8, 18.15).
9. The dabs of grass on a ball are a hint, no bruises.
10. Out: `lkOwn`, `lkOf`, `foot`, `twigs`, `lkAdd` (now `tree.js` in card look).

# Fourth round (Dec 26, by town): the ball in his hands never opens for the lens; he cannot walk into a ball from the side; the hands of the fisherman and of the roller go away when he changed his clothes meanwhile (umbrella slantwise for ever after fishing in rain); the lens goes higher and to the free side when Mocha stands behind him while he fishes.

# Fifth round (Dec 26, key with)
The face of the snow person has a way out from the first second ("Later"); after seven seconds without a touch the carrot hops and Mocha says "the nose first?". His ball stays snow while he stands beside it (`SNW.gl`). The lens of the rod looks at the middle of him and Mocha (`FSH.qx`, `FSH.qz`, set by card flow). When Mocha has invited him the rod is lent (`lend()`).

Late: rod: the middle of the two is found across the picture, not along the look, and when he fishes alone he is no longer at the very edge (`2-fish.js`); the lens before the snow person never stands in a house (`flReach`, it was a wall of logs from the cabin yard: `1-snow.js`, `open`); "Roll a snowball" waits 75 s where the two came for something else; the rod is lent at Reed's place, too. Pictures: `five/with/t/p/sn2_sheet1.jpg`, `rod_sheet1.jpg`, `chk_sheet1.jpg`.

# Sixth round (Dec 26, key with): `2-fish.js`
"pull back and let go" stood there for more than a minute when nobody threw. After 17 s without a finger Mocha says how it goes, after 34 s his elbow throws it for you (four times at most, only when he is near).


## Second look, sixth round (Dec 26, 10:45 UTC). Old files: V/six/second/old, replacements: V/six/second/fix1.py to fix8.py
- `src/2-fish.js`: "HOLD ON!" came at every single fish (24 times in one play). Eight calls now, never the same twice running. In the code, not heard in a play.

## Second look (Dec 26, 15:15 UTC; V/seven/second/fix2.py)
- `src/2-fish.js` `rodL_`: on the walk away from the fishing place the rod that leans there lay across the whole picture, right before the lens (seen in two plays). A rod within 2.1 of the lens is not drawn until the lens is 2.7 away. Only the existing `take()`, no new shape.
