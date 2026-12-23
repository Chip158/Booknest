# Direction A "Plush", second round: how to build all 40

Everybody is a soft toy by a good maker: round plush heads, felt pieces sewn on with visible thread, navy bead eyes with one clean light (the eyes of Mocha), mittens, moulded little shoes, real clothes with big stitches. Everything here is running code, nothing is painted over. Done: guy, wendell, juniper, gus, rosalind, mabel, sol, willa, odalie, clem. The first round is kept in `.bak0/`.

## Pictures
`sheet.png` all ten and Mocha · `faces.png` all ten faces and Mocha · `small.png` 120 px, 70 px (far version), faces at 70 px · `now-next.png` · `angles.png` the two hardest, front, three-quarter, side, back · `game.png` the REAL game on Main Street with its own light, left 1 pm, right 9 pm (a closer lens than the player has) · `gamecam.png` the same with lens, height and distance of the walking camera. The game pictures use the older shared base build (`base/index.html`), not the newest town.

## Where it is
| File | What |
|---|---|
| `src/p-z.js` | the direction: face sheet, bodies (`WBD.pl*`), sewing helpers, shoes, mitten, tail, plait, dungarees, heads (`ZSP`) |
| `src/p-zz.js` | the look tables. `Q(id,{...})` takes today's table (colours, clothes, things) and changes only what differs. Also Clem's headband and ribs, Willa's hat, bird legs, and `wkPlushGuy` |
| small edits | k1: edge light, no green spill in the eyes, thick tubes never under 9 sides · k2: clean light in the eye · k4: `kg` = strength of the cardigan's knit · k7: `cap` tries up to 13 times · p-guy: every wardrobe look goes through `wkPlushGuy` · p-3, p-4: `bare:1` leaves out small clutter · w1: witch hat `noband` |
| look | `heads.sh name "ids"` heads front and three-quarter · `turn.py name "ids"` whole people from four sides · `node wardrobe.js name` ten outfits of the guy · `nk.sh` triangles · `node cost.js ids [.17]` triangles per piece · `node farcheck.js ids`, `node posecheck.js ids` |
| final pictures | `python3 sheet_rows.py X && python3 sheet_make.py X`, X = sheet, faces, small, now, angles |
| real game | `node integrate.js --out out/t --test`, then `node game.js 13 day` and `node game.js 21 night` (one browser, about 25 s each) |

## Proportions (world units)
| build | for | height | head | heads tall | hip | knee | shoulder x | leg thickness | shoe L,W,H |
|---|---|---|---|---|---|---|---|---|---|
| `pl` | wendell, juniper, most | 1.76 | .76 | 2.3 | .38 | .225 | .20 | 1.66 | .35 .094 .155 |
| `plg` | the guy | 2.02 | .735 | 2.75 | .60 | .345 | .236 | 1.5 | .36 .096 .16 |
| `pls`, `plc` | light people in skirts / in trousers | 1.74 | .75 | 2.3 | .41 | .24 | .182 | 1.44 | .32 .084 .145 |
| `plb` | big: gus, monty | 2.20 | .86 | 2.6 | .46 | .275 | .32 | 2.55 | .46 .13 .20 |
| `plo` | egg: mabel, marigold, jot | 1.60 | .76 | 2.1 | .29 | .185 | .22 | 1.6 | .31 .088 .12 |
| `plf` | pear, bare thin limbs: frogs | 1.62 | .66 | 2.45 | .42 | .25 | .175 | 1.2 | bare feet |
| `plh` | tall bird: odalie | 2.44 | .64 | 3.8 | .72 | .42 | .20 | own legs, r .044 | .30 .082 .125 |

Still to make: `plt` for tiny ones (pippin, chip, fennel, tuffet): height 1.25 to 1.4, head .66, otherwise `pl` x .78.
People in skirts, coats and aprons need a body that goes straight down below the belly (zHW), people in trousers one that narrows (zHWp).
Stance: weight on one leg (`w`, `sway` .02 to .045), the other foot a little forward and turned, head tilted .05 to .09 towards the standing leg. Two people side by side never lean the same way.

## Head
- `zBall(w,h,c,more)`: a soft ball, the widest line at the eyes, a ROUND chin. A flat bottom makes a loaf on a table; that was the mistake of round one. Species change w, h, c by up to 10 %: otter 1.07 .93 1.1 (flat and wide), bear 1.07 1 1.08, rabbit .97 1.02 1, owl 1.08 1.02 1.07.
- Mesh 36 x 20; 24 x 16 or 17 under hair.
- **Eyes:** navy bead `NV` '#1d2740', the person's colour only as a glow in the lowest third, one clean white light up right. Half size .065 to .068 in `zEye` (glasses .065, frog .078, skull .075 x .081), x .10 to .124, y -.004 to -.022. `iris` = a clear middle tone ('#c08434', '#4c9470'); it is only seen in the glow. Bigger eyes than .07 begin to look like another company's toys.
- Nose y -.05 to -.066, mouth y -.10 to -.11: one thread. Cheeks: `zCh(x,y)`, flat pink felt dots, clear edge, they shine half by themselves so they stay pink on brown fur. None for the guy.
- **No lashes on anybody.** Women are told by clothes, colours and pose.
- Coats: clear middle tones, never dark brown ('#c98f64' otter, '#b1825e' bear, '#c29c78' owl, '#aaa3b6' raccoon). The light and the thread bring the depth.

## Markings are felt pieces
- `zPatch` muzzle, mask, dishes (`ll:1` outline in degrees, `sa` = stitched only along the top) · `zMuzz` pale lower face from cheek to cheek, one smooth line, NO thread on it when a muzzle lies over it (two crossing seams look like a slipped mask) · `zBand` stripes · `zSeam` over the skull · `zTuft` 1 to 3 fat tufts for fluff (near version only; a pair at the cheeks of a white head reads as ear lobes: leave it off).
- The paint function must give the same colour under eyes, mouth and cheeks, because their patches carry their own piece of coat. A cheek on a pale band needs `raw:1` and `up` .0085.
- `zEar` (Gus .135 x .096: big ears carry the silhouette), `zNose`, `zSpecs`, `zBraid` (crossing lobes, not balls), `WTL.zt` tail: lead it out to the side that is seen, ring tails need three rows per ring.

## Hair
`zCap` short under everything, then `zLock`s: 8 to 19 fat locks of different length, last width .018 to .022 (thinner turns into thorns), three or four tips .12 to .15 off the head. The back needs its own two uneven rows. Under a hat: `wkTuck` after drawing; the scalp is painted in hair colour (plman paint).

## Clothes, hands, shoes
- `zshoe` is new: one moulded piece, `top` = boot, `roll` = rubber edge, `cuff`, `lace`, `seam`. `ease` .012 to .022 so the shaft stays slim. Trousers end at .7 (boots) to .8.
- Hand `{kind:'mit'}`; `glove` = knitted half glove.
- Not more than two layers and one prop per person; `bare:1` for clutter. Knit gain about .62 (`kg`), cables .44: more flickers.
- Bird legs `zbird {c,r}`: .044 heron, .064 stockings under a long coat.
- Legs of a bird, ears of a rabbit, the crest: one clear line, tapered to a point.

## The guy in the game
The game does not read `FOLKB.guy`. It calls `guyLook(19 numbers)`; `wkPlushGuy` stands in that door and gives every outfit the plush body, head, hair, mittens and shoes. Ten outfits looked at (jacket, cardigan, hoodie, cable jumper, tweed, duffle, trench, cap, pork pie, toque, scarf, tie): they fit. Open: his 7 other haircuts all come out as this one, beard and moustache are not made, glasses and helmet not looked at, hair pokes a little through the pork pie, two heavy outfits need 7,200 to 7,700 triangles.

## The other 29
About 25 lines each: `zBall`, ears, one to three felt pieces. Fox, beagle, cat, beaver, chipmunk, red panda, badger, possum, hedgehog, goats, moose, sheep from raccoon, otter or bear. Goose and crow from `heron` or `owl`. Second frog from Sol. Seal, bat, moth, octopus: own ear, wing or arm parts of today, head from `zBall`. Pumpkin and ghosts keep their shape and take eyes, cheeks, mouth. Gnome and crowd: `plman`.
**All must switch at once:** the face sheet is shared, so anybody left on an old head gets the new eyes and mouths on the old face and looks wrong at once (seen in the game with the guy before the door was built).

## Hard, or to watch
- From behind Odalie's plumes are short and cross each other; from every other side they read well.
- `cap:6950` thins only the clothes. If sleeves get corners, save on fixed parts first (`node cost.js id .17`): shoes 640 to 1,000, head 800 to 1,440, hair of the guy about 1,300.
- Doors, counters, stools, umbrellas and the talking camera were set for people of 2.0 to 2.3; now they are 1.6 to 2.4 with eyes at about 1.3 (Odalie 2.0).
- Checked: every pose and verb by numbers (only when sitting do short legs hang, 4 to 16 cm, wanted); poses and moods by eye for guy and Odalie, moods for Gus and Sol; near and far outlines at 70 px within .8 px; real game at 1 pm and 9 pm without page errors.
- Not done: all 40 together, rooms indoors, rain umbrellas, a phone.
- Original by eye and memory only, no image search was made. Willa is no longer a doll with red plaits (one plait, uneven bob, no lashes). The family stays nearest to stitched toys in general.

## Triangles (one skinned mesh, one draw each)
| | near | far | | near | far |
|---|---|---|---|---|---|
| guy | 6,992 | 892 | mabel | 6,835 | 786 |
| wendell | 6,959 | 818 | sol | 6,946 | 862 |
| juniper | 6,867 | 896 | willa | 6,976 | 849 |
| gus | 6,884 | 802 | odalie | 6,848 | 877 |
| rosalind | 6,846 | 838 | clem | 6,531 | 848 |
