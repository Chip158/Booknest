# v21 `streets3`: the round trees (follow-up to streets2)

`index.html` is built by `tests/build.sh` from `base2.html` + `src/`. With the untouched sources it gave `before.html` byte for byte. `tests/join.sh` also merges into /tmp/v21/mall/index.html: 0 conflicts. `before.html` is the merge ancestor.

## What changed
Only the maple block in STREETS A (`ST.crownG`, `ST.crownC`, `ST.maple`; `ST.cloudG` is gone) and the call of `V21.st.maple` in the owned maple line (it now gets `trunkC` and `TB`).
- **Shape:** one crown of five overlapping lobes. Each lobe is two leaf skirts with 7 pointed leaves, a cap and a closed underside. Five drawings, turned per tree.
- **Soft light:** normals come from the lobe and the whole crown, not from the faces.
- **Wood:** three boughs run from inside the trunk into the lobes; a thick middle one closes the trunk's top.
- **Colour per vertex:** inside to outside, bright tips, coloured shade (never grey) under each skirt.
  - Spring: blossom pink, palest trees blush. About one tree in five (31 of 135) is in fresh green leaf instead. This mix is my choice; for pink only, change `r()<.22` to `(r(),false)` in `ST.maple`.
  - Summer: full green. Fall: gold inside and on top, orange to red outside. Winter: untouched code.
- **390 triangles a tree** (308 crown, 26 boughs, 56 trunk; `tests/count.js`). Before it was really 416 or 480, not 390.
- Same material and batches: no new program, draw or material. Wind, falling leaves, litter and the string lights use untouched code; leaves fall in the pictures.

## Checks
- node --check ok; no `__ev`; `BOOT.done();` still last.
- Trees 285 = 285, gone [], new [], in winter and in spring.
- Smoke 1, 9, 15, 21: errs []. Joined town 13:00: errs []. tour.js 390x844: errs [].
- Saves: no missing keys, 0 owned things lost. `f8q 2>0` (save60) and `mbox 1>0` (save-v18) show up as in streets2, whose RESULT.md records both for its before.html too; I did not rerun before.html here.
- Programs in the joined town: 76 to 78 fall, spring and summer (76 to 78 before), 81 winter (81 before). 83 at the end of the winter tour.

## Budget (meas.js, 13:00, joined town, draws/triangles, two runs each)
| view | fall before | fall after | spring before | spring after |
|---|---|---|---|---|
| Main west | 121/302k, 126/300k | 127/302k, 125/302k | 115/255k, 117/255k | 116/255k, 119/255k |
| Main east | 117/246k, 117/246k | 119/245k, 117/245k | 108/200k | 108/199k |
| Fog Street | 110/243k, 116/243k | 112/243k, 115/243k | 106/215k, 104/215k | 106/215k, 104/215k |
| Lantern Square | 96/202k, 156/318k | 88/192k, 88/201k | 82/155k | 81/154k, 146/260k |
| Cedar Lake | 85/196k | 85/193k | 71/180k | 71/177k |

Draws differ by a few between runs of the same build (walkers). The two Lantern Square runs near 150 draws, one per build, are outliers of that view, not of the trees.

## Pictures
`shots/final-BA-trees.png` (joined town, before above, after below, same cameras): spring 13:00 square, cemetery side, under a crown, lookout; summer lake side, Maple Row; fall square arch, under a crown, square; spring dusk at the lake; fall night in rain; winter square. In the winter pair the camera stands a little differently (it had not settled in the before picture). `shots/proof-closeups.png`: spring above, fall below, enlarged. `shots/after/`: single pictures; the first of each run (`A-u-lake`, `A-d-arch`) was taken before the camera settled.

## Still weak
- Right under a crown the leaves are large flat points; the undersides show as facets in shade.
- The palest blossom trees go nearly white on top in full spring sun.
- From some sides a small gap between lobes shows a bough.
- Seen edge-on, a leaf tip can look like a thin sliver.
- Main Street itself has few of these trees in view; they show mostly at the square, lake, cemetery and Maple Row.
