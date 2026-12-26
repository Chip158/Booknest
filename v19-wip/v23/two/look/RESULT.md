# Card "look", second round

`edits.py` reads `veg frost light late winter grass shore fine down .js` and `lawn.png` beside it.

## New
1. **The winter fir is a new tree** (`lkFir`): every storey is a ring of boughs under round pillows of snow with a soft lip, under it a fine dark fringe of needles with frost at the tips (`lkFringe`, world measure, shown within 27 units). The green saw teeth are gone, near the lens as well. **Spring and summer firs have the same new shape without the snow** (no more sky holes between the storeys, needles on the boughs too); October and November keep the old fir. The combs `lkNeedle` are out of the page. The old snow cap `pxCapG` is out of the page.
2. **Winter bushes** are round (fourteen sides instead of nine) with an uneven hem of snow.
3. **Moonlight in the frost:** the frost has the leaf material once more with a breath of light of its own after dark (same program). A tree away from the lamps is silver now, not a black thorn.
4. **Twelve trees at most wear the fine frost in one picture** (one draw each), the rest have more white twigs in the snow batch than before. What is drawn follows softly, twig by twig, no steps. Nothing within three units of the lens.
5. **The willow on the lake island** hangs its frosted threads over the ice (it was a black antler).
6. **Drifts** are round at both ends and softer.
7. **`fine.js`:** whoever folds or unfolds a tree gets the full list of triangles back first; a list written while something was folded away is thrown away and written again. Proved with a jump of 150 units while a tree was folded: no triangle lost in five meshes.
8. **Lawn map** half as fine (3 KB instead of 7), read softly. `LKX.at(x,z)` = 1 open lawn, 0 not, null not read yet.

9. **The leaning trees at the lookout** have round crowns with snow on them and turn to air when the lens stands in one (`LM.mad`).

10. **Firs turn to air a little earlier** (lens within 3.35 of the trunk times its size, was 2.9; and up to 2.6 above 8 times its size): the point of a small fir stood as big grey blades right before the lens at the cafe yard. Tufts at fences and porches are frosted in winter instead of dark green (black blades by night).

`LKX.moon=0..1` sets the moonlight by hand, `LKX.frost`, `LKX.lights`, `LKX.give()` as before.

## Numbers (own measure on the stepped clock, Dec 22 13:00, draws / thousand triangles; before = first wave on the same tool)
west 143/204 (118 to 150/151 to 192), east 120/191 (123/178), corner 104/196 (104/187), square 132/223 (136/222), gate 83/94, alley 81/154, lookout 159/187 (165/170), Maple Row 184/222 (185/212). Programs 81 as before: frost shares the leaf material's program, the furrow the one of the light pools.
Christmas Eve 19:30 east stands at about 243/337 with the whole crowd on this tool, with the first wave as well (242 to 244/336 to 338): not from these two cards, but over the limit.
Battery saver: switched to LOW, no frost, leaves, needles, grass or tree lights are drawn; back on AUTO they return.

# Third round (Dec 25, 23:00 UTC)
1. **One mesh for every cell of 36 units** (`lkCells` in veg.js): wood, green, the snow on it and the shrubs. Before they were three shapes plus a fourth baked copy (`pf`), and the copy was the one that was drawn. **Every tree writes down its own triangles while it is built** (`Batcher.t`, `t.tri`), needles and leaves too (`LKV.build`).
2. **`tree.js`: a tree turns to air as a whole** (wood, boughs, snow, white twigs, needles, frost, glitter, holiday lights), in the same picture, without a search. Cause of the loose twigs: the old search took "what lies in a box round the trunk" and my cure of round two only looked at the shapes that were NOT drawn (the baked copy kept its twigs). A box of a house or of a talk leaves trees alone now; a tree in the way of a talk goes whole.
   Trees are asked in pictures with a lens of their own too (talk, hug, bench, outstretched hand). A bare tree beside the picture whose boughs reach in, and a fir over a third of the picture, go. The glass picture of a bare crown is gone altogether.
3. **Snow by night:** snow on trees, bushes and drifts has the same own glow and the same cure against yellow lamps as the ground (`sqE` in the leaf material, no new program). Drifts were flat grey stones, under a lamp mustard ("stepping stones").
4. Snow throws a shadow in winter (round spots of sun lay on the dark side of the firs).
5. The café terrace was a red and white weave on every snow day (its height lay exactly on the limit from which snow stays). Garland poles are dark to the top. The round stones before the porch are snowed in. The leaning trees at the lighthouse go whole (trunk and steps too). Blossoms of April are smaller and more (640 instead of 420 per crown).
6. Trees no longer need `pf` units; `LKX.full(mesh)` = the full list of a mesh that shows a short one.
Numbers (meas5, this machine, build of 22:38): Dec 22 13:00 west 127/193, east 109/191, corner 94/179, café 77/114, square 134/225, alley 81/161, lookout 126/181 (j3: 126/181, 110/189, 96/168, 83/122, 145/229, 84/146, 129/180). Dec 24 19:30 west 141/238, east 121/217, square 153/256. Programs 81.
Test over all trees: `V/two/winter/r3/alltrees.js`.
7. The feet of café chairs whose table had turned to air stood on the pavement as black stalks: small upright pieces just below the box of a `lens:th` go along (`tree.js`).
Still open: a snow drift right before the lens by day is a smooth pale shape without any detail; the leaning trees at the lighthouse are folded by two boxes, not by their own list (they are kit work of LM.madrona); October trees keep their big leaves (the owner approved them); the owner's phone was never seen: every mesh of trees sends its list of triangles to the chip again when a tree in it turns to air (as before, but once instead of three times).

---
# Fifth round (Dec 26, key town)
`shore.js`: willow of Cedar Lake with a little light of its own after dark, snow along the whole trunk. `edits.py`: twigs of bushes under snow are frost grey, not dark green.

---
# Sixth round (Dec 26, key town)
`light.js`: under a tree the spots of sun ran down Mocha's sheet as grey folds like satin (they are painted from above). He has an even light shade there, people only a breath of the spots. `edits.py`: the track of his hem in the snow comes out of nothing over a metre and runs out over a metre (it was a grey rectangle with a straight cut): `wxTail`, strength per corner (`aS`), and the shader of the tracks no longer throws weak corners of a ribbon out of the picture (a source line, no new program). Seen, same place and moment as j7.

## Seventh round (Dec 26, town)
- late.js: the nine firs of the little wood in the south-west ((-30, 96), built by LM.fir in the hill job) now stand on the list `trees` (with their own triangles, found storey by storey): the lens keeps off, what is in the way goes as a whole. Before: a bough as big as the picture with a blurred hole round him. `LKX.wood` says how many pieces each tree has.
- edits.py: one line, LM.fir's place and size are written down (`LM.firs`).
