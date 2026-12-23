# Direction C, "Mocha's family", second version: how to build the town

One idea: everybody is Mocha's cousin, **sewn by the same hand**. Mocha's eyes, cheeks and small smile; one soft body on short but visible legs; face marks that are pieces of felt sewn on with stitches; hems with a running stitch; and one mended gingham patch on every person, like the one on Mocha's sheet. All pictures are the real models (one skinned mesh near, one far, the old joints). The version before this one is kept in `out/v1/`.

Pictures: `sheet.png` (all ten and Mocha), `faces.png` (all ten faces), `turn.png` (the guy and Odalie: front, three-quarter, side, back), `small.png` (70 px far version, 120 px near version), `now-next.png`, `moods.png`, `game.png` (inside the real game: street and high camera, day and evening).

## What makes it our own (keep these, all of them)
1. **2.35 to 2.45 heads tall** (first version: 2.0 to 2.1), legs a quarter to a third of the height under the chin, arms that reach the hem. The guy 2.84. Eggs (owl, hedgehog, gnome) 2.0. Weight on one leg (`P.w`, `sway` .02 to .045), head tilted.
2. **Every kind has its own head outline**, not only other ears (table below).
3. **Marks are felt pieces with stitches** (`mfFelt`), or a colour edge with a seam exactly on it (`mfEdge` + `mfEdgeSeam`). Never a painted, furry edge.
4. **The family mark**: stitched hem, and one gingham patch with whip stitches (`mfPatch`, `mfPatchOn`, `mfPatchLimb`). Mocha's blue `#a9c0e4` with lilac thread, or peach `#e8a58e` on green and dark clothes.
5. **Mouths differ.** The w-mouth only for Juniper and Rosalind (at most one person in eight in the whole town).

## Where it is
- `src/c1.js` face sheet, face patches, felt pieces, seams, patches, tufts, hair locks, arms, shoes, `mfBuild`, `mfP`, `mfDraw`. `src/c2.js` heads. `src/c3.js` garments, hats, things. `src/p-c.js` the ten and a stand-in Mocha for the pictures.
- Small changes in kit files: `k1.js` shader (light of a face, see below), `k7.js` (the triangle limit may try 8 times), `k9.js` (`wkLight` now also sets the faces' light).
- Tools: `node dump.js` after changing the drawn face or cloth sheets. `./all.sh name "" 470x560`, `./two.sh name id` (front, three-quarter, side, back, body and head), `./many.sh name ids "0,.5,3.14"` (heads large), `mk_*.py` the delivered pictures. Real game: `node integrate.js --out out/t --test`, then `node game.js 13 day` and `node game.js 20.5 night`, then `mk_game.py`.

## Body: `mfP(id, {H, heads, lf, bw, sw, al, seat, qn, qf}, (Y,B) => table)`
Y(0..1) = heights of the trunk (0 crotch, 1 neck); use it for hands, pockets and hems, then sizes can change later without breaking anything.
| | height of skull | heads | belly / shoulder half width | crotch at | eye half width | eye apart |
|---|---|---|---|---|---|---|
| guy | 2.02 | 2.84 | .245 / .29 | .52 | .0335 | .092 |
| wendell | 1.80 | 2.36 | .335 / .26 | .28 | .0365 | .100 |
| juniper | 1.72 | 2.46 | .275 / .22 | .26 | .039 | .122 |
| gus | 2.16 | 2.42 | .47 / .38 | .34 | .034 | .110 |
| rosalind | 1.64 | 2.40 | .245 / .20 | .31 | .0405 | .099 |
| mabel | 1.50 | 2.02 | .36 / .29 | .17 | .0415 | .099 |
| sol | 1.54 | 2.34 | .285 / .22 | .29 | .041 | .127 |
| willa | 1.66 | 2.46 | .245 / .20 | .31 | .0375 | .106 |
| odalie | 2.36 | own rule: head 1.7, neck base 1.37 | .305 / .20 | .60 | .037 | .099 |
| clem | 1.82 | 2.46 | .25 / .23 | .35 | .0465 | .102 |

Mocha beside them: 1.84 high. No bulge under a jacket: trousers `cr:.1` end the seat inside it, the legs come out by themselves.

## Head outlines (head units)
raccoon: broad low cheeks that run out in two tufts, small pointed chin, stripe up the forehead and down the nape. otter: a long flat loaf, two big muzzle puffs, whisker dots, tiny low ears. bear: jaw wider than the brow, big sewn muzzle, small eyes. rabbit: a pear, narrow above, cheek puffs, a curl between ears that stand 34 degrees out. owl: ball with two sewn discs, plumes that sweep outward (never pointed ears). frog: wide loaf, eyes on top. heron: small ball on a slim neck cut from the same clay (`mfNeckClay`, no seam), ink stripe from the eye to the nape, two plumes a side that hang back. woman / child: round. **grown man (`c_man`)**: longer face, flatter cheeks, a chin, eyes a little higher and 10 % smaller, thicker brows, light stubble, fringe over a quarter of the forehead. skull: big crown, narrow jaw.

## Face
- Eyes: navy oval `#22304a`, 1.4 times as high as wide, one white light up right in both, a small glow of the person's colour at the foot. Vary width .0335 to .0415 (skull .0465), distance and height from person to person.
- Mouth `w`: 0 small w, 1 Mocha's u, 2 stitched, 3 small line, 4 side smile (guy), 5 small open smile (Gus, Willa), 6 wide frog smile, 7 line under the nose (Wendell), 8 none. **Beaks have no drawn mouth**: `mfBeak` hangs its lower half on the jaw joint, it opens for laughing and talking (`jaw`, `jawA` in the person's table).
- Cheeks: a soft round glow without an edge, .03 to .042 wide. Never lay one across the edge of a felt piece.
- Anything that lies on a felt piece needs `up:.0065` (eyes, mouth). The paint under a piece must have the same colour, about 10 % smaller; the piece draws itself on the far version too with `far:8`.
- Glasses `mfSpecs`: side arms run along the head to 105 degrees (into the fluff) or 128 degrees (behind). Old people wear them low on the nose.
- RULE as before: under the eye the face must be lighter than about 40 % grey, or carry a pale piece of felt.

## Light (tested in the real game)
A face carries a little light of its own, as Mocha does: by day all of it, in the evening 40 %, while eyes, cheeks and mouth keep more, so cheeks stay pink. `wkLight(night, inside)` does this by itself; the game already calls it.

## Clothes
As before: at most three layers, rolled rims, big buttons, one garment and one thing that carry the person. New: aprons are ONE piece from the chest to below the belly (`mfApron`); `st:'#colour'` puts the running stitch on skirts, trousers, tops and coats; `mfCoat` has `pipe` (piping), `bs` (button size); shoes have a stitched sole; `beanie {tall,lean,patch}`; `kerchief` with folds and a knot; `band` = a cloth headband with knot and ends. Both hands on one thing (Wendell's mug, a book) is the cutest stance of all: use it often.

## Heads for the others
fox, red panda, badger, cat, beagle, chipmunk: raccoon clay with their own cheeks, ears and felt marks. beavers, seal, opossum: otter clay. goats, sheep, moose: bear clay, longer pale muzzle, horns and antlers as fat felt. goose, crow, other birds: owl or heron with `mfBeak`. lop rabbit: rabbit. alligator: frog clay with a long low muzzle. bat, moth, octopus, hedgehog, gnome, pumpkin, mummy cat: the plain round head with one strong thing on top. The little ghosts are Mocha's shape already.

## Triangles (near / far), one draw each
guy 6935/866, wendell 6959/865, juniper 6930/878, gus 6950/893, rosalind 6975/770, mabel 6885/777, sol 6920/866, willa 6909/889, odalie 6903/889, clem 6952/852. Head 1300 to 1500, face 340, felt pieces and tufts 400 to 1400, hair 1900. What nobody sees is cut away (`mfCull`: scalp under hair and hats, back of the jacket under the pack).

## Checked, and what is open
- Real game: ten people in the street by day and in the evening, no errors. Near versions only; not yet on a phone, in fog, indoors, or walking about in the town.
- **All 40 must change in one go.** The new face sheet replaces the old one, so a person who still has the old head gets a wrong, creepy face (seen in the test).
- **The guy's wardrobe is not re-cut.** In the game he still gets his clothes from the old code (`wkYou.tab = guyLook` in p-guy.js); for `game.png` he was built straight from the new table. Rain jacket, mac, duffle, jumpers, blazer, five hair styles and the beard must be made with the new parts first.
- Walk, seat, wave, moods: looked at, all fine. By the numbers of `posecheck.js`: feet hang .07 to .18 above the floor on a chair (short legs, looks right); when Rosalind and Willa look at something closely the soles sink .036 (limit .035).
- `farcheck.js`: outline fine for all; the mean colour of the far version differs by 3.3 to 3.7 % for Juniper, Sol and Odalie (limit 3).
- Counters, seats, beds, umbrellas and hand-overs were set for taller people with longer arms (as noted in the first version).
- At full screen a few outlines still show corners (the guy's hair, his sleeves). The limit of 7,000 decides that; 600 more for him alone would cure it.
