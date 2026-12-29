# The far rule (card air), for card lamp
`far.js` here is the real piece (first part of the block of air). It stands before your block in the page, so `__FAR` exists when your code runs.

- `__FAR.on=1` while a scene of yours looks from above 7 units, `__FAR.on=0` at its end. Nothing else to do: from the next picture on the far things are left out (strings 50, baked pieces 70, awnings, signs, people, garlands 60, small things 38 or 60, houses and trees 138, high things 230; distance = lens to the edge of the thing).
- `__FAR.k` = all distances times k. For a very tight picture you may set `__FAR.k=.85` during your scene; put it back to 1. On a phone on its side .8 comes on top by itself.
- `__FAR.free()` once after your scene (after `on=0`): what is farther than 110 units and was not drawn for 20 s gives its chip memory back, 8 shapes per picture.
- The brake: when a picture is still over `__FAR.max=[232,290]` (draws, thousand triangles) the far edge of houses and trees comes in by itself, step by step (`__FAR.cut` 1 down to .74, never nearer: a house that loses its walls and keeps its windows looks broken), and goes out again when there is room. It takes about 30k triangles off a full view, it cannot save a picture that is far over.
- The numbers that count are those of the lens alone: `GFX.calls` / `GFX.tris` have the sun's own picture in them whenever it was drawn anew in that frame. `__FAR.now` = [draws, thousand triangles], the smallest of the last six pictures.
- `__FAR.n` counts what was left out (tests), `__FAR.L` holds the distances.
- Measured in the joined game, Dec 31 20:00, over the square (x -27, y 27.6, z 47): 203 draws / 299k without, 171 / 248k with it.
- To test before air is READY: `with23.sh OUT air=S/v23/build/air lamp=yours` takes my folder as it stands; or paste `far.js` before your block. `OTR.F.pass()` comes a little later with the same name as in the plan (returns false when it cannot).

## Second round
- `__FAR.c2` (1 down to .6): when houses are already as near as they may come and the view is still too full, the small things (strings, props, people, garlands) come in too.
- Rides on the wheel and up the Needle switch the rule on by themselves (`P21R.on` and the lens higher than 7), and off again. On the wheel, Jan 5 15:50: 366 draws / 465k without, 211 / 308k with it; the two pictures look the same (`pics2/wheel-*.jpg`).
