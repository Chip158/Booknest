# p-2.js: Hank, Dale, Birch, Chip, Rowan, Otis, Pippin, Kip, Monty, Wren
State: complete. Line-up: out/lineup-2.png (front, faces, side, back, silhouettes, 70 px). More: out/p2/lu/beavers.png, trio2.png, quad3.png (big), out/p2/m1.png (eight moods each), p1.png and v1.png (sitting, walking, waving, reading, six verbs), out/p2/game/ (in their shops, 13:00 and 18:30).
Working files: out/p2/head.js + body.js -> `cat head.js body.js > p-2.js; bash out/p2/put.sh` (checks, copies to src). When out/p2 is gone, edit src/p-2.js directly.
Pictures without a browser, with cloth and light: `node out/p2/r.js NAME cols w h '[{"id":"hank","w":1.4,"ry":0,"pose":"seat","act":"stir","ex":{"eye":"happy","mouth":"laugh"},"lod":1,"sil":1}]'` -> out/p2/NAME.png; `bash out/p2/v.sh NAME id..` = four sides; `node out/p2/nan.js` = counts, heights, broken numbers; `CNT=hank node out/p2/r.js` = triangles per garment (FARC=1 far). In the game: `node out/p2/gt.js 13 g_ hank,otis` = walking camera and talk camera in their shop (needs out/p2/game: `node integrate.js --out out/p2/game --test`). Line-up again: `bash out/p2/lu.sh; python3 out/p2/lu.py`.
## How it is made
- Own garments (WG.p2...): p2apron (bib or waist apron that lies on what is worn; stripes run down, straps cross behind or go round the neck, tie in front or behind), p2tools (tool belt), p2tied (shirt round the hips), p2arms (coat of the arms darker than the head: badger). p2under / p2tee / p2shirt / p2jersey / p2bodice / p2gown / p2shorts / p2legs / p2scarf = the wardrobe piece near, a light drawing from afar. They are in WG, so other looks can use them.
- `get x(){return WHI?a:b}` in a table = near and far want something different; asked while the mesh is drawn.
- WSP.beaverhat = the beaver without ears (they are under the helmet, 280 triangles saved). WTL.p2near = a tail that is only drawn near.
- Things in the hand are `hold`. A thing held with BOTH hands belongs to the left joint, because the town's verbs move the left arm: then it is put away.
- `L.step` = the keeper stands on a wooden box at his counter (Pippin .30, Chip .24): counters are 1.2 high. Box on an own joint with `step:1`.
- `qn` / `qf` = density near / far of one look. `F:{brows:{calm:'stern'}}` = resting brows (Otis, Kip).
- WHAT.p2hard / p2cyc / p2cap = the hats of the wardrobe near, one seven-sided lathe from afar.
- On benches in the square at 19:00, in a row on the street at 21:00 (near and 70 px): looked at, all faces readable (out/p2/game/n_*.png, s_*.png).
## Cards changed because the picture asked for it
- Birch is a she in the game: she has lashes; no bib (nobody sees it under the vest), shorts of the same denim; the checked shirt is knotted over the vest hem.
- Hank's eyeshade sits higher, so his white brows show. Sleeve garters over rolled sleeves.
- Dale holds the level in both hands in front of the belt; no laces.
- Chip: no wristbands and no token cord (hidden under cuffs and phones); he holds the token up. Height 1.64.
- Pippin: 1.62, a peel instead of the rolling pin (it is his silhouette).
- Kip: calm eyes and level brows, otherwise he looked like a girl; no blush.
- Monty: scarf in teal and cream. Mustard and wine together looked like a famous school scarf.
- Wren: she knits (swatch on two needles, thread to the ball in her pocket); needles in the wool have two colours.
- Whites of Otis, Kip, Pippin, Monty and Wren are a step darker than on the cards: the rooms are bright and they came close to burning out.
## Left / ideas
- far versions over 900: Kip 952, Wren 947, Birch 933, Pippin 908, Rowan 907 (all others below).
- Kip's hands on hip and tube are hooves; the "foot on a pedal" is only one foot in front.
- Never measured on a phone. Doors, train seat and bike with these people not looked at.
- At 13:00 right after the start Dale and Birch wait on the same spot in front of the Fogwell and stand inside each other until they walk to work (town schedule, not the look).
