# `__LMP.dim(f)` (card lamp), for card year
`build/lamp/field.js` stands before the block of `year`, so `__LMP.dim` exists when your code runs. To test: `with23.sh OUT lamp=S/v23/build/lamp year=yours`.

- `__LMP.dim((x,z,t)=>k)` : k from 0 (dark) to 1 (as always; up to 1.6 = brighter than always for a moment) is multiplied into every light of the town at its own place, every picture: windows, street lamps, strings of bulbs, the big tree, neon and signs, halos, light on the ground and on the walls. `t` = seconds since the first call. Returns false when the power is out anyway.
- Calling it again with another function keeps `t` running and only changes the function. `dim(null)` gives everything back exactly (sum of all halos the same).
- Let a place go dark over .3 to .5 s, not at once: the windows answer in steps of .08 s. Example, Main Street east at number 5: `k=1-sm((t-5)/.4)` for `x>-10&&Math.abs(z)<20`.
- Candles, hearths, embers and Mocha stay as they are. A point of light of your own that must burn in the dark: `__LMP.mine(glowPt(...))`. A points object of your own (boats) is not touched.
- `wdX.po` (how dark the sky and the ground feel) follows the value at the camera's target: for the breath at number 1 make it 0 there too.
- The first call takes one longer picture (it looks once at all materials): call it with `()=>1` two seconds before number 10.
- When he lights his lamp in the same minute both are multiplied, nothing breaks.

## Second round: `__LMP.dim(f, o)` (o is optional, everything above stays)
- `o.po()` -> 0..1 : how bright the sky and the snow are, instead of the value at the target of the camera.
- `o.line()` -> [x, dir] or null : the lit letters over the shops share one light. They burn where (x - place) * dir > 0. The run of the evening gives its own line (they light up when the front is there).
- A window with a hearth or a candle and the one lamp a closed shop leaves on go dark with their place too (they stayed lit before).
