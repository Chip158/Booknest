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
