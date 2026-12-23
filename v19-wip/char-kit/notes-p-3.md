# p-3.js: Sol, Reed, Mabel, Marigold, Jot, Odalie, Captain Barnaby, Willa, Morel
Working copy: out/p3/p-3.js, `bash out/p3/put.sh` checks it and moves it into src. Edit src/p-3.js directly once out/p3 is gone.
Pictures without a browser (cloth, light and face as in the viewer): `node out/p3/ras.js [WxH] name person:sol,reed` ; sets person, face, moods, poses, verbs, far; or a list of cells `COLS=4 node out/p3/ras.js 480x480 name '[{"id":"sol","w":0.9,"at":[0,0.75,0],"ry":0.4}]'`. `bash out/p3/grid.sh name ids` = front, three quarter, side, back. `node out/p3/tune.js` = triangles for several densities.
In the game: `node integrate.js --out out/p3/game --test`, then rows.js / g.js with --dir out/p3/game.
## Who wears what (all things are built in p-3.js, each function has one line saying what it is)
- Sol: striped top, splashed dungarees rolled at the knee, bare feet, beret behind the eyes. Brush in the LEFT hand (the verbs of the town move that arm, so the palette stays), palette in the right, brushes in the bib, paint on the cheek.
- Reed: waxed vest with pockets and a fleece patch with flies, red union shirt, waders turned down at the knee, straw hat, creel, rod with reel, line and float (kept while walking), a stem in the mouth.
- Mabel: long cable coat-cardigan with rib shawl collar, lace collar, checked skirt, felt slippers, round glasses on a cord, red poetry book with five slips, lamp brooch.
- Marigold: twinset, pleated skirt, belt with five rubber stamps, sleeve protectors, glasses on a chain round the long neck, marigold, forms in one wing, a stamp in the other. Hips roll when she walks (P.roll 1.5).
- Jot: short postal jacket with cream piping and cuffs, shirt and rust tie, grey shorts with stripe, cap, satchel with bottle caps on the strap, a letter.
- Odalie: frock coat cut away in front, plum sash with seal, jabot with a pearl, pen, folded minutes, bare ochre legs, laced shoes. One wing behind the back.
- Barnaby: pea coat, cable roll-neck, sea boots, tired cream cap, big moustache (p3Tache), rope at the hip, whistle, spyglass; tells a story with one flipper up.
- Willa: fern cord pinafore over a plum blouse, striped tights, laced boots, bent hat; seed packets, little can, twine, trowel in both hands.
- Morel: moss coat with leather edges, patched breeches, turned shoes, honeycomb cap, long beard; pack basket with chanterelles, hazel staff (kept while walking), brush knife, acorn button.
## Things to know
- Jot and Marigold turn their heads a little to the side at rest, so beak and bill are seen in the outline. Barnaby, Reed and Jot use the people's eyes without the lash corner (F:{human:1}); Jot's shut eyes are drawn in cream (cells h1Lt).
- Mabel stands on a low stool behind her counter (L.step .2, own joint 26); nobody sees it elsewhere.
- L.lapK (k9): presses a flared skirt or coat flat when its owner sits (Willa .42, Odalie .5). L.beardN, L.hairN: clumps of beard and hair (fewer triangles).
- Far version: jumpers under a jacket are left out (farOff) and replaced by a small front (p3Front); Reed gets own far sleeves; letter and minutes stay (holdFar), so the colour does not jump.
- Changed cards: Mabel has a cable coat-cardigan with buttons in grey sage (Willa and Morel are green too) and a checked skirt; no pencil in the ear tuft (it was lost between the feathers). Odalie's coat is a warm charcoal, so she is not a third navy person beside Barnaby and Jot. Jot has no whistle in view (the strap covers it). Sol holds a palette as well. Barnaby holds the spyglass in front instead of the hands behind his back. No tail on Mabel and Odalie (it came through the coat).
## Checked
Viewer and node pictures: idle, two steps, side step, run, seat, floor, wave, read, inspect, hop, all 8 verbs, 12 faces. Real game: line-up with pinned light, counters of studio, bookstore, nursery (13:00 and 17:36 by lamplight), cafe chairs, town hall, pier with umbrella in rain, promenade, square, woods, talk camera with the tallest and the shortest. No page errors.
## Left
- Far triangles: Reed 935, Jot 918, Barnaby 918, Willa 930, Morel 1,037 (limit 900).
- Willa: with shut or happy eyes one lash tip stays above the eye (own patch of the head file).
- Morel's staff goes about 2 cm into the ground in a stride. Not tested: train seat, bed, a phone.
