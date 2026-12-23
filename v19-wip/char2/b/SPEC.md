# Direction B, "Storybook", second round: how it is built, and how to build the other 29

Drawn for a picture book, then turned round. Pear bodies, big round heads, plain soft coats, one flat dark eye with a small moon of colour at its foot and a white light up right, exactly on the side of Mocha's. And one idea that belongs only to this town: **everybody wears one mended place, cut from the same blue gingham as Mocha's own patch and sewn on with his lilac thread.** With the big hand stitches on hems and pockets it makes eleven different beings one family, and nobody else's.

Pictures: `sheet.png` all ten and Mocha · `faces.png` all ten faces, Mocha, and Odalie straight from the front · `turn.png` the guy and Odalie from four sides · `small.png` 120 px, 70 px, the far version, the running game by day and at night, and all faces 70 px high beside Mocha · `game.png` the ten in the running game, its own street, camera and light, day and night · `now-next.png` today against this. Everything except `game.png` is drawn by the picture maker without a browser (`out/asm/ras.js`) from the real models at their real budget; only ground shadow and names are added. In `game.png` the wide day picture uses the test scripts' pinned day light; the other three are lit by the game itself. The first round is kept in `old1/`.

## Files (all in `src/`)
- `s1.js`: painted cloth tiles, the drawn face sheet, seven body builds, mitten hand, and the makers `sEye sEar sBtn sNose sLock` (hair, round tip) `sPuff` (soft lobe) `sRuff` (cheek fur in round scallops) `sRnd` (round end for anything that grows), the knitted cap.
- `s2.js`: ten heads, `sOn` (a point on the face, laid the way the eye is laid), own mouths of skull and frog.
- `p-9.js`: the ten look tables and what only they own; `patch9(M,w,h,bone)` the gingham patch, `bow9` a fat bow, garment `s9hem {y,c}` a row of hand stitches along the hem of the garment before it. Mocha for the pictures.
- Changes in the kit: `k1` shader (light rule below), `k2` (an eye never climbs the muzzle; the skin ducks under the whole tall eye; nap fades near the nose; cheeks and brows keep a little light), `k3` / `w1` (stitches 1.6 times wider and longer), `k4` (coats `lit .22`, skirt `st`), `h2` (frog domes), `w1` overalls `rom:1` (one bubble piece), sash `up`.
- Joints, poses, verbs, saves: untouched. All looks of FOLKB still build without an error; 62 edits of `integrate.js` still fit, no page errors in the game.
- Look: `./look.sh name '[{"id":"gus"}]'`, `./faces.sh name gus,sol [turn]`, `./moods.sh name gus`; all pictures: `./all.sh bodies|faces|small|turn`; in the game: `node integrate.js --out out/game --test --mocha`, `node game.js 13 day 8 0`, `node game.js 20 night 8 0`, `python3 game.py`. After changing a drawn sheet: `node out/asm/dump.js`.

## Numbers
| who | build | height h | `headH` | heads tall | near / far |
|---|---|---|---|---|---|
| guy | sguy | 2.04 | .745 | 2.7 | 6931 / 886 |
| Wendell | spear | 1.88 | .75 | 2.5 | 6891 / 824 |
| Juniper | ssm | 1.82 | .74 | 2.5 | 6946 / 854 |
| Gus | sbig | 2.26 | .88 | 2.6 | 6945 / 897 |
| Rosalind | ssm | 1.80 (ears 2.42) | .75 | 2.4 | 6724 / 743 |
| Mabel | segg | 1.68 | .79 | 2.1 | 6761 / 702 |
| Sol | sfrog | 1.62 | .62 (very wide) | 2.6 | 6941 / 858 |
| Willa | ssm | 1.80 (hat 2.35) | .75 | 2.4 | 6861 / 887 |
| Clem | ssm, girth .94 | 1.84 | .75 | 2.5 | 6945 / 874 |
| Odalie | swade | 2.20 | .72 | 3.1 | 6801 / 844 |

One mesh, one draw each. `cap:7000` in every table. Set `headH`, not the build: the body then shrinks by itself so the height stays.

**Eye** `sEye(x,y,w)`: x .10-.13, y -.01 to -.02, w .074 (guy) .076 (bear) .080-.084 (most) .091 (heron) .096 (owl). Drawn 73 x 103 px in a 128 cell: one flat oval `#231c2e`, the person's colour only as a soft moon in the lowest third, no ring, no flat edge, no lid at rest (`eyeRest:'open'` for everybody). The light is a disc of its own, `g1 [.25,.37,.235,.265]`.
**Coats** `g .2-.55` on the new tile (soft blots, no strokes). Markings: write the mask with a GENTLE slope (`.5+(1-d)*.6` to `1.2`), never clamped steep: the shader finds the line between the points and it comes out clean; steep slopes give a torn edge.
**Light rule**: every coat, skin, ear, paw, tuft and beak has `lit:.22`, and the shader gives the face patches the same .22. Anything on a head without it turns into a dark spot at night. Hair .16.
**Blush** Mocha's pink, under the outer corner of the eye, `flat:0`. Guy: a third smaller than the others.
**Brows** inner end UP: `tilt -3` to `-10`. Positive tilt looks cross. A bird without a mouth needs brows most: they turned Odalie from stern to kind.
**Tips** everything that grows ends round (`sRnd`, pw 1.3 pointed to 3 blunt). Fewer, bigger: guy ten locks, Willa six, Wendell three scallops a side, Rosalind one.
**Stitches** strips .021 wide, thread two steps lighter than the cloth. **Patch** .10-.12 (Gus .16), one a person, low on the front, where no hand covers it; on knees use `knee:[[side,'#f2f5fc','plaid','#9fb9e2',.085,.1,'#8674b0']]`.
**Colours** about a fifth lighter than today's tables, never grey: Wendell lilac with a plum-grey mask, Gus honey brown.

## Rules for the other 29
1. One strong shape a person, readable in black at 70 px, sticking out of the body: tail to the side, ears, crest, hat, braid, bow.
2. Weight on one leg or knees in, head tilted .05-.12, one hand with something to do, head towards the viewer (`hd` y near 0). Things in the hand need `lv:'up'`.
3. Things beside a head this wide must stand further out: brush, cup and wave at x .5 or more.
4. Hair that hangs belongs to the head joint and hangs free of the shoulder (Willa's braid); inside a sleeve it disappears.
5. A new marking near an eye is a ring or oval laid with `sOn`, not paint (Clem's hollows).
6. Look from straight in front too. Patches that slant to the beak or nose read as angry brows: begin them behind the eye.
7. Heads to derive: fox, red panda, badger, cat, bat, hedgehog, possum, chipmunk from raccoon; beaver, seal from otter; beagle, moose, goat, sheep from bear (muzzle under .11); goose and crow from heron and owl; Reed = Sol; gnome = sman with beard; pumpkin, moth, octopus, ghost: own clay, the same eye.

## Clothes
Fit as they are: pants, skirt, gown, dress, shirt, top, jumper, cardigan, coat, jacket, hoodie, overalls (`rom:1` on round bodies), aprons, vest, sash, scarves, all shoes except high boots (use `s9boots`).
Need work: every hat that uses `w1Hat` (about nine; copy `s1cap s9scarf s9band s9witch`); collars vanish under the chin, so what must be seen goes below v2.2.
**The guy's wardrobe is the biggest single job**: in the game he is built from `p-guy.js` (closet), and that is still the old tall man. The guy in all pictures here is `FOLKB.guy`. His 25 pieces fit by levels, but hood, hats, seven haircuts and beards must be redone on `sman` (`sLock`, `wkHair` are ready).

## Hard, and open
- Odalie's far eye hides behind the beak from about 35 degrees on; from three-quarters and the front she is at her best.
- Outlines of hair, hat brim and sleeves show corners at full screen. That is the 7,000 limit; a 9,000 version for the talk camera would remove them.
- Seats: on a chair of .3 the soles hang .05 to .13 above the floor (they swing).
- Near and far differ a little in mean colour for Sol (3.5 %) and Rosalind (3.1 %); the kit's limit is 3 %.
- Not measured: frame time with a full street. Triangles and draws are the same as today's.
- The other 29 still wear their old heads in this build; next to these ten they look like another game, so the change must ship in one piece.

## Work for all 40
About 12 new clays plus variants, 29 look tables to refit with one patch each, 9 hats, the guy's wardrobe. The parts are done; it can be split by family among several builders, since every person is one table in one file.
