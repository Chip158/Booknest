# BUILD BRIEF: the people of Mocha's Ghost Town (39 townsfolk + the guy), Dec 23 2026

Read this file, then `look/char-b/notes.md` (the kit you build on, its traps). Everything you need to decide is decided here.
All paths are under ``.

## 0. The decision
**Base: B "Handmade", code and look.** Start from my patched copy of its source, NOT from char-b/src:
- source `look/char/mix/src/k1.js .. k8.js`, build with `node look/char/mix/integrate.js` (writes `look/char/mix/site/index.html`). `mix/mk.py` lists every change I made against char-b, in order; do not run it again once you edit src by hand.
- `integrate.js` adds `window.__ev` at the very end for the test scripts: take that line out of anything that ships.
- quick viewer (seconds): `node look/char/mix/shoot.js` (see `g.sh`). Real game line-up with pinned light: `node look/char/mix/rows.js mix` -> `mix/out/R-mix.png`. Triangles per piece: `node look/char/mix/cnt.js`.
- pictures: `look/char/owner-sheet.png` (what the owner sees), `look/char/row-mix.png` (the winning seven, new guy).

Why B: it is the only one where the answer to "more developed and detailed" is visible at first glance AND close up (wool, plaid, denim, brushed fur, stitches), one draw per person, look tables, people can be moved over one at a time, his skin / hair / jacket / trouser / shoe colours already recolour.

**Take from the others (exactly this, nothing else):**
| from | what | where it is | state |
|---|---|---|---|
| A | one shared shading for legs and seat, so no trouser panel | A `skWeld` -> mix `wkWeld` (k3) | DONE |
| A | a closed fist round a strap | mix `wkHand` option `fist`, per hand `hands:[left,right]` | DONE |
| A | body levels idea (0 crotch, 1 waist, 2 armpit, 3 neck base), so one garment fits a bear and a rabbit | A `body.js` | do it as defaults: every WG garment gets its heights from B joints when the look gives none |
| A | feet that meet the ground in every stance | A `skStance` | TODO |
| A | rounded waist and hips on Gus, tail carried to the side so it is seen from the front (Wendell, Juniper) | A looks | TODO |
| C | stance by inverse kinematics: weight on one leg, hand really on the hip / strap / cup | C `fkIK`, `fkStance` (fk4, fk8) | TODO, port into `wkPose` |
| C | when a verb (stir, wipe, paint) moves an arm, that arm lets go of the stance and its thing is put away; a cup stays level, a fish hangs | C `fkJoints` (the `mx/mz` test, `lv`) | TODO |
| C | laps: 4 cloth joints (lap left/right, drop left/right) so aprons and skirts fold at the knee | C `R.lap`, `R.drop` | TODO |
| C | calmer steps for longer legs (leg swing x .78, hips drop as feet part) | C `fkJoints` | TODO |
| C | faces: bigger open eyes, a lid fold, brows that move a lot, mouth shapes frown / yawn / worried | drawn into B's face sheet, NOT C's moving vertices | half done (people's eyes) |
| C | heads of Sol (eyes on top, long wide mouth, small nostrils) and the pointed upright ears of Wendell | C `FKH.frog`, `FKH.raccoon` | TODO, translate the clay numbers |
| C | wardrobe ideas: odd socks, bottle-cap pins, brass strap slides, tomatoes in the pocket, fish sewn as an outline | C pp1, pp2 | TODO |
Leave behind: A's spiky cheek fur and shapes without cloth, C's leaf-like fur locks and hard shade steps.

**Already fixed in the mix for the guy** (keep): smaller head, longer neck, softer jaw, one connected haircut with sunk roots, livelier eyes without a feminine lash wing, straight brows, finer thread and twill, round elbows, weight on one leg, fist on the strap, no trouser panel, face patches that sink into the skin at their rim.
**Still open on the guy:** (1) `happy`/`closed` eyes show two skin-coloured glint discs that nick the lid line: collapse the glint discs for those states; (2) 10,744 triangles, must come down (section 8); (3) shoes are smooth lumps: add a toe cap edge, a welt line and a heel step; (4) hair silhouette has straight facets on the left side.

## 1. Settled rules
1. Owner's words: "I like the taller more grown up proportions". Everybody except Mocha.
2. Mocha keeps face, size, outline, colours, movement. Only B's quiet craft: soft folds, painted fold shade, hem stitch, one blue-check patch, tiny darn. If his lower half looks pink or lilac by lamplight, halve the fold tint. Eyes, cheeks, mouth: do not touch.
3. The guy always reads as a guy: jaw, brows, neck, shoulders, straight hips, no lashes, no lip colour, no blush by default stronger than now. His outerwear never uses hues 38 to 68 (existing rule `jacketOK`).
4. Original designs only. No quoting of any existing character, film, game or brand, no logos.
5. Warm, handmade, layered, cosy: wool, wood, lamplight. Mended and worn beats new and shiny.

## 2. Proportions (world units, before `sc`)
Head = chin to top of skull without ears, hair, hat. Neck must be visible from the front on everybody except bear, badger, owl, seal, gnome.

| build | who | total (no ears/hat) | head | shoulder width | hip joint y | knee | waist | leg share |
|---|---|---|---|---|---|---|---|---|
| man | the guy | 2.12 | .60 (28 %) | .56 | .84 | .45 | 1.00 | 40 % |
| elder | Wendell, Barnaby (+15 % girth) | 2.05 | .64 | .48, sloping, chest .11 forward | .68 | .36 | .84 | 33 % |
| sleek | Juniper, Basil, Rowan, Tabitha, Pearl | 1.95 to 2.05 | .62 | .44 | .70 | .38 | .88 | 36 % |
| slim | Rosalind, Honey, Willa, Clem, Luma | 2.00 | .58 | .40 | .82 | .45 | 1.02 | 41 % |
| broad | Gus, Monty | 2.30 / 2.40 | .66 / .62 | .76 | .78 | .40 | .98 | 33 % |
| stout | Otis, Hank, Dale, Birch, Wren | 1.90 to 2.05 | .62 | .58 | .58 | .31 | .80 | 29 % |
| small | Chip, Pippin, Morel, Vesper | 1.55 to 1.70 | .56 | .38 | .50 | .27 | .68 | 30 % |
| lanky | Sol, Reed, Hollis | 1.95 to 2.15 | .56 | .38 | .74 | .41 | .92 | 38 % |
| wader | Odalie | 2.55 | .46 (long neck .42) | .40 | 1.10 | .58 | 1.32 | 43 % |
| pear | Marigold, Mabel | 1.85 / 1.80 | .52 / .66 | .42, hips .62 | .46 | .24 | .74 | 25 % |
| dog | Bea, Kip | 2.00 / 2.10 | .62 | .46 | .72 | .38 | .90 | 36 % |

Limits: total height at most 12 % over today; nothing over 2.75 including antlers, ears and hats (doors are 1.8 x 3.0); widest point at most 1.2 (Gus's elbows, Hollis's hat 1.0).
Arms: wrist at hip-joint height, fingertips mid-thigh. Hand length = 70 % of the face height for people, 85 % for paws.
Head sizes stay near .6 so faces still read at 70 px. Do not shrink animal heads below that.

## 3. Faces
- Eyes: animals w,h .050 -> .058 (+15 %), glasses then move to the EYE centre (today Wendell looks over his rims and half of each lens is empty: either centre them, or push them clearly down the nose; not in between). People .060 (done).
- Every person has an own iris colour (section 6) and an own resting state (`eyeRest`: open, kind, sleepy, calm, stern) and brow thickness. No two neighbours in the same street share an iris colour.
- Lashes only: Juniper, Rosalind, Honey, Willa, Pearl, Luma, Mabel, Bea, Vesper, Tabitha, Marigold (short). Brows on everybody who has fur or skin; birds get a feather brow painted in the coat.
- Mouth: a line that follows the muzzle; under a muzzle the seam from the nose. Beaks: the mouth IS the beak edge; laugh = lower beak piece rotates .25 rad (put it on the ear-left joint, birds have no ears).
- States that must exist and read at 70 px: open, happy, worried, sleepy, laughing, surprised, cross, closed, left, right, half, kind. Test each one.
- Face sheet 1024 stays the only face texture. Free strip y 896 to 1024, eight 128 px cells: stubble, short beard, moustache, crow's feet deep, pumpkin mouth, skull teeth, bandage weave, spare.
- Glasses never cover the pupil from the talk camera (.1 above eye height, 3 units away).

## 4. Heads: recipes
Format of kit B: clay = `[[centre x,y,z],[radii],{k softness,m mirrored,n carved}]`, x right, y up, z to the front, skull radius about .2, then `hs` 1.27 to 1.32. Existing and good: raccoon, otter, bear, rabbit, human. Frog: redo from C.
The numbers below are STARTING numbers I have not rendered. Expect two or three rounds per head: look at front, 3/4, side, back, and as a black silhouette.

**Group A, round cheeks (start from otter)**
- beaver: skull [0,.03,-.03],[.21,.19,.21]; cheeks [.11,-.07,.05],[.13,.105,.12]; muzzle block [.05,-.08,.18],[.075,.065,.07] m; nose [0,-.02,.05,.036] wide; two cream front teeth (rounded box .05 x .06, one line between); ears small round at lon 62 lat 42; coat darker on top.
- chipmunk: skull .20/.18/.2; big cheek pouches [.135,-.075,.06],[.11,.095,.1]; short muzzle; three dark and two cream stripes from the nose over the skull (mask by |x| bands, y > .02) and on down the back; ears round, upright, lon 40.
- red panda: otter skull; cheeks wide .13; cream muzzle, cream brow spots, cream cheek patch, russet tear stripe from eye to jaw; ears tall, pointed-round, cream inside with long tufts; tail ringed russet / cinnamon.
- badger: skull [0,.02,-.03],[.21,.17,.23]; long low muzzle [0,-.07,.19],[.075,.058,.15]; white head, two black stripes through the eyes from nose to nape; small white-tipped ears lon 66 lat 34; grey ruff low on the neck.
- possum: narrow pointed muzzle [0,-.075,.2],[.05,.042,.15]; white heart-shaped face, grey crown with a small peak; pink nose; thin dark round ears with a pink rim; pink bare tail that curls.
- hedgehog: face like otter but muzzle longer and pointed, cream; spines = NEW `wkSpines`: 4 shingled strips (like wkRuff) from the brow over the skull down to the shoulders, tips lighter; never single cones.

**Group B, dogs, foxes, cats**
- fox: skull .205/.185/.21; cheeks [.105,-.045,.04],[.115,.085,.115]; muzzle [0,-.07,.18],[.058,.048,.15]; cream lower cheek running to a point at the jaw; ears large triangles: path .2 long, widths .07,.078,.05,.012, rd .15, dark backs; cheek ruff one row, points down and back.
- beagle: skull .2; muzzle square [0,-.08,.18],[.08,.062,.12] with lips that hang .02 at the corner; dome brow; ears = long flat sweeps from lon 78 lat 28 hanging to the jaw, soft fold; tan patch over one eye and both ears, white blaze.
- cat (Tabitha, Pepper): skull wide .215/.18/.2; short muzzle, two round whisker pads [.032,-.075,.17],[.045,.036,.05] m; small nose; ears upright triangles lon 42, inner tufts; vertical pupils only when `calm`.

**Group C, hoofed**
- mountain goat: long face: skull .18/.18/.2, muzzle [0,-.09,.19],[.062,.06,.15], flat front; ears sideways leaf shapes, lon 88, droop .1; two short black back-curving horns (NEW `wkHorn(path,r0,r1,ridges)`); beard = one wkRuff strip under the chin.
- moose: muzzle very long and deep [0,-.11,.22],[.095,.085,.17], nose end wide and soft (overhang .02); ears leaf shaped, sideways; palmate antlers (NEW `wkAntler`: a flat palm with 5 rounded tines, span 1.05, top at 2.7), dewlap = small ruff strip.
- Jacob sheep: dark bare face with white blaze, muzzle [0,-.085,.17],[.062,.055,.1]; wool cap = clay lumps in one skin (8 lumps, k .03) with the `sherpa` cloth; four horns: two up, two curling round the ears; ears sideways.
- Tamarack (own builder `tamBuild`, W2): see his card.

**Group D, birds** (NEW `wkBeak(h,{at,len,w,h,hook,gape})`: upper and lower loft, colour with a darker tip; NEW `wkWingHand`: three broad feather fingers + thumb feather, same joint as a hand; NEW `wkBirdFoot`: 3 toes front, 1 back, or webbed)
- owl: head wide .235/.2/.2, almost no neck; two dish-shaped face discs (carve [.09,.0,.24],[.085,.085,.03]), cream rim painted as short feather strokes; small hooked beak between the eyes; ear tufts as two wkRuff points at lon 34 lat 58; eyes w .07.
- great blue heron: small long head .13/.12/.17; beak .34 long, straight, ochre above, paler below; black eye stripe ending in two long crest plumes back; S-shaped neck is a sweep with 5 rings (joint: chest to head, bend shared 50/50).
- goose: head .15/.145/.17, long neck .26, orange bill with a soft curve and a smile corner; cheek slightly full.
- crow: skull .175/.16/.19, beak .2 strong, slightly hooked, same black as the coat but glossy (s .7); shaggy throat ruff; blue-violet second colour in the coat by fresnel (use nap colour).

**Group E, frogs:** from C: eye domes on top [.13,.115,.03],[.088,.088,.085] m, wide flat muzzle, mouth line over 70 % of the head width, two nostrils, light throat; skin matte with two or three darker spots. Beret and straw hat sit BEHIND the eyes (today the beret cuts the brow).
**Group F, seal:** head round and low .22/.18/.22, no ears (small dents), two big whisker pads, long white whiskers, big dark eyes w .066, wet gloss s .35, grey spots; hands = short flippers with 4 lobes; feet in boots.
**Group G, people** (start from the guy): Willa: narrower jaw (.108), smaller nose, bigger eyes .064, freckles. Morel: head short and wide, round nose .05, bushy brows, beard as one combed mass (wkHair turned down from the cheeks). 
**Group H, made heads:** skull (Clem): human clay without nose and cheeks, brow ridge kept, eye sockets carved .05 with warm amber lights inside (iris disc on dark), drawn teeth cell, jaw a second clay on the ear joint. Pumpkin (Hollis): lathe with 10 ribs, stem, leaf; eyes and mouth are carved shapes: dark warm inside with a soft amber gradient, all states drawn in the same style. 
**Group I, wings and arms:** bat (Vesper): fox-like small muzzle, big ears lon 38 length .26 with ribs, folded wing membrane = a cape on the arm joints; moth (Luma): soft wool head, big calm eyes, two feather antennae (sweep with a comb of 9 short quads each side), four wings (2 grids per side, luna green, eye spots, tails) on the tail joints; octopus (Dot): mantle dome head .22/.26/.22 leaning back, no neck, two arms + six tentacles as sweeps from the hip under a skirt-like hem; suckers = second colour dots.
**Group J, sheets:** Ambrose, Fennel, Tuffet, Hush: `wkGhostGeo` (k8) at their size, fewer folds, no patch (the patch belongs to Mocha alone).

## 5. Garments, hats, things
Exists in WG: top, front, collar, cardigan, jacket, apron, bibs, trousers, skirt, kerchief, belt, stockings, vest. WHAT: beret, beanie, headscarf. WPR: cap, tomato, pencil, towel, keys, brushes, brush, book, mug, pack, sunflower, patch.
Rules: every edge has thickness (wkPanel / turned hem), every opening shows what is under it, every apron and strap has a back, shoes always have a sole and either laces, strap or pull tab, a cuff hides every arm end.

NEW garments (each once, then reused):
| name | parts | used by |
|---|---|---|
| waistcoat | gOpen without sleeves, 2 points at the front hem, 4 buttons, welt pockets, darker back with a small strap, option watch chain | Monty, Ambrose, Otis, Rowan, the guy (vest) |
| coat(len, lapel, belt) | gOpen to the thigh or knee on c.C weights, notch or shawl lapel, 2 flap pockets, back vent, storm flap option, toggles option | Barnaby, the guy's duffle, mac, field coat, blazer |
| dress / pinafore | skirt + front bib in one cloth, buttons down the front | Honey, Willa, Bea |
| smock | loose shell with gathered yoke, two big pockets | Luma, Mabel |
| shorts | trousers with `end:.42`, wide hem | the guy, Kip |
| hood | a ring collar when down, a lathe shell over the hair when up; joints: head | the guy, Clem |
| cape | half shell from the collar, 3 folds, lining colour, on chest + both upper-arm joints | Vesper, Willa, Hollis (short) |
| safety vest | waistcoat cut square with 2 pale bands | Dale, Birch |
| scarf | exists as kerchief: add 2 long hanging ends with fringe, knit | Monty, the guy, Kip |
| sash | gStrip shoulder to hip, medal | Odalie |
Hats: conductor/captain (one builder, band + peak + badge), newsboy, ball cap, straw (wide or boater), porkpie, hard hat, witch hat (bent tip, patched), top hat, nightcap, mushroom cap, cycling cap, green eyeshade. Every hat has a sweat band and a `hairline` rule: hair or ears above the band are hidden by lowering volume, never by cutting through.
Things: listed per person in section 6. Each is under 160 triangles except bags (400) and instruments (300).

## 6. Atlas, palette, materials
**Cloth sheet:** go from 4 x 4 to 5 x 5 cells (1024 / 5; repeat 184 px + 10 px gutter each side; change `.25` -> `.2`, `4.` -> `5.` and the scale constants in the k1 shader and `wkAtlas`). It stays ONE 1024 texture. Check denim and knit close up after the change; if they blur, keep 4 x 4 and give the four least detailed cells (dots, stitch, leather, hair) a 2 x 2 split instead.
Keep: felt, fur, knit, rib, denim, canvas, plaid, leather, cable, cord, tweed, breton, hair, splat, dots, stitch. Add: sherpa, floral, argyle, glen check, straw, feather, linen-bandage, fish scale/seal spots, wood.
Scale is in world units and equal for everybody: knit .30, denim .25, thread length .02, plaid check .10 to .14 per square.
**Palette rules**
1. Three big colours per person: coat (fur), main garment, second garment; plus one accent of at most 5 % of the area.
2. Value steps: fur against garment at least 20 L* apart, garment against garment at least 12. Dark people (Jot, Otis, Tabitha, Gus) get a light garment at the throat so the face stands free.
3. Saturation: garments at most 65 % (HSL), accents may reach 80 %. No pure white (use #f3e9d6), no pure black (use #2a2421). Orange over a whole body is not allowed (that is what made A's Gus loud).
4. Shade is warm (kit does it), never grey.
5. Main garment colours are owned, so nobody is confused at 70 px: see the cards.
6. By day the shared materials WKM and WKY must be exactly 1,1,1. In my line-up of the original B copy the guy once came out clearly darker than everyone else until I pinned WKY; find out why before shipping (his night lift runs through `YMAT`).

## 7. The cards
Format: build, height; age; clothes with colours; things; silhouette hook; eyes and resting face; stance.

### Keepers
1. **Juniper**, otter, cafe. sleek, 1.95; 30s, quick, warm. As in B: Breton in brick #b5563c on cream, rolled sleeves, forest apron #2f6a58 with tan thread and a felt cup, rolled jeans, clogs. Dotted headscarf #c65a38 knotted on top, pencil behind the ear, striped tea towel, order pad. Hook: hand on hip, long tail swung out to the side. Iris #7f9a3a, lashes, resting: open, half smile. Weight on the right leg, chin up.
2. **Basil**, fox, records. sleek, 2.05; late 20s, dry, musical. Rust fur #c96f38. Open bowling shirt navy #2f4f6f with cream piping over a grey marl tee, slim black cords, two-tone shoes, ONE belt with a guitar-string loop. Big over-ear headphones round the neck, a 7-inch sleeve under the arm, enamel pins. Hook: tall ears + bushy tail with a cream tip that curls up behind the shoulder. Iris #c79a3a, eyeRest calm, one brow higher. Leans back, thumb in belt.
3. **Mabel**, owl, bookstore. pear, 1.80; 60s, tender, sharp. Brown and cream feathers. Moss smock-cardigan #7a9a6a, cable knit, over a cream blouse with a lace collar, long tweed skirt, felt slippers. Round tortoise glasses, a poetry book with five paper slips, reading lamp brooch, pencil in the ear tuft. Hook: the round head with two tufts on a pear body. Iris #e0a53c, big; resting kind. Wings folded over the book.
4. **Rosalind**, rabbit, library. slim, 2.00 (2.55 with ears); 50s, precise, humorous. As in B: cream blouse, blue cable vest #58789c, plaid skirt plum/navy, ribbed stockings, brown lace-ups, red ribbon bow. Tortoise glasses on a cord, key ring, green book, date stamp in the belt. Hook: one upright and one folded ear. Fur a step warmer and less busy than in B (fg .4). Iris #6a86c8. Upright, book at the chest, one finger marking the page.
5. **Gus**, bear, market. broad, 2.30; 50s, loud, generous. As in B but with C's body: visible chest, belly and hips under the apron, apron .1 shorter and narrower so his sides show. Buffalo plaid shirt with rolled sleeves, oatmeal fishmonger apron #eee3cc with a sewn salmon, moss rubber boots #5d6b3f, blue rib beanie. Striped towel, red pencil, a silver salmon in the hand (scale cloth, 200 triangles) when he stands at the stall. Hook: shoulders wider than the door frame looks, boots. Iris #c08436, thick brows, open grin.
6. **Pearl**, possum, thrift. sleek, 1.95; 60s, glamorous on a budget. Grey and white fur, pink nose. Dusty rose swing jacket #c98aa0 with big mismatched buttons over a mustard polka blouse, black cigarette trousers, low heels, silk scarf. Cat-eye sunglasses pushed up on the head, tape measure round the neck, price-tag pin, three bangles. Hook: cocked hip, curled bare tail holding a coat hanger. Iris #8a5fa0, lashes, half-lidded.
7. **Sol**, frog, studio. lanky, 1.97; ageless, dreamy (they). C's head on B's clothes: navy Breton, ochre paint-splashed dungarees #c99a45 rolled at the knee, teal kerchief, red beret behind the eyes, bare feet. Brushes in the bib, one in the hand, thumb smudge on the cheek. Hook: long thin limbs, big flat feet, wide mouth. Iris #e0a324. Head tilted, brush arm out as if measuring.
8. **Chip**, chipmunk, arcade. small, 1.62; early 20s, wired. Purple satin bomber #6a4bb0 with rib cuffs and a star patch over a yellow tee, jeans with a token pouch, high-top sneakers in two colours, wristbands. Headset round the neck, a string of prize tickets from the pocket, token on a cord. Hook: big striped tail higher than his head, puffed cheeks. Iris #3f8f8a, eyes wide. Bouncing on the toes.
9. **Hank**, beaver, grocery. stout, 1.95; 50s, steady. Brown fur. Brick-and-cream striped grocer's apron #a8503c over a sage work shirt with sleeve garters, brown trousers, clogs. Green eyeshade, carpenter's pencil, pricing stamp, an apple in the apron pocket, bow tie. Hook: the flat scaly tail, the teeth, square silhouette. Iris #7a5a34, resting kind.
10. **Bea**, beagle, pets. dog, 1.90; 30s, cheerful. White and tan. Coral pinafore dress #e08a86 with paw-print felt patches over a white tee with cap sleeves, striped socks, canvas shoes. Treat pouch, three leashes over the shoulder, a small brush, whistle. Hook: long swinging ears, tail straight up. Iris #6b4423, lashes, open laugh. Slight forward lean, hands ready.
11. **Dot**, octopus, phones. slim top on six tentacles, 1.90; 40s, unflappable. Rose skin #e58aa0 with pale suckers. Navy technician's waistcoat #3f5f9a with loops for tools, white short-sleeved shirt, name badge. A headset, a screwdriver behind the mantle, two tentacles hold a phone and a cup, one coils a cable. Hook: the wavy hem of arms, the leaning dome. Iris #3a7f86, calm.
12. **Kip**, mountain goat, bikes. dog, 2.10 (2.35 with horns); 30s, outdoorsy. Cream wool. Striped wool cycling jersey (forest #4f8a5b / cream) with three back pockets, cargo shorts, thick socks, scuffed cycling shoes. Chain-lube smears, multitool on the belt, spare tube across the chest, cycling cap with the peak up. Hook: horns, beard, strong calves. Iris #8f8a5a, level brows. One foot on an imaginary pedal, hand on the tube.
13. **Rowan**, red panda, station. sleek, 1.92; 40s, exact, kind. Russet. Double-breasted navy railway coat #2f4f6f (short) with brass buttons and cream piping, grey trousers, polished boots. Conductor cap, ticket punch on a chain, pocket watch, green flag rolled under the arm. Hook: ringed tail and the peaked cap. Iris #4f7a4a. Heels together, watch hand up.
14. **Monty**, moose, cinema. broad but tall and soft, 2.40 (2.70 with antlers); 60s, theatrical. Dark brown. Wine-red usher's waistcoat #7a2f45 with gold braid over a cream shirt with full sleeves, black trousers with a side stripe, spats. Long knitted scarf with fringe, half-moon glasses, torch on the belt, a ticket stub behind the ear. Hook: antlers (a paper popcorn box caught on one tine). Iris #a8743a, heavy lids. One hand on the chest.
15. **Otis**, badger, furniture. stout, 1.98; 60s, gruff. White face, two black stripes. Leather shop apron #7a4e2c with stitched pockets and chisels over a charcoal henley with rolled sleeves, moleskin trousers patched at one knee, heavy boots, sawdust specks (splat mask, cream). Folding rule, flat pencil, magnifier on a cord, plaster on a thumb. Hook: no neck, wide, stripes. Iris #5a4a3a, eyeRest stern, one-sided smile. Arms crossed (IK pose; falls back to hands on apron if the elbows clip).
16. **Wren**, Jacob sheep, wool. stout but soft, 1.90; 40s, calm. Her own wool: sherpa cloth in cream with brown patches, dark face. Heather cardigan #6a5a8a in big moss stitch, unbuttoned, over a natural linen dress, wool socks, clogs. Knitting needles through the wool on top of the head, a yarn ball in the pocket with the thread running to her hand, stitch markers as earrings on the horns. Hook: four horns and a cloud outline. Iris #7f8f5a, resting kind.
17. **Willa**, young witch, nursery. slim, 1.98 (2.55 with hat); 19 to 22, eager. Freckles, chestnut braid over one shoulder. Moss pinafore #5a7f4f with seed packets in the pockets over a plum blouse #5a3f6a with full sleeves, striped tights, gardening boots with mud. Bent, patched hat #2a2238 with a fern in the band, watering-can charm, twine spool, trowel. Hook: the hat and the braid. Iris #4f8a5b, lashes, bright. Weight on one foot, hands clasped round the trowel.
18. **Pippin**, hedgehog, bakery. small, 1.58; 40s, early riser. Cream face, brown spines. White double-breasted baker's jacket #f0e6d2 with the sleeves pushed up, gingham neckerchief, terracotta apron #d9775f folded at the waist, clogs with flour prints. A wooden peel or rolling pin, oven mitt in the belt, berry stain, flour on the nose. Hook: dome of spines like a loaf. Iris #6b4a30. Rocks on his heels.
19. **Luma**, luna moth, lanterns. slim, 1.95; ageless, quiet. Pale green wool body, cream ruff. Honey smock #d9a850 with scalloped hem and brass snaps, linen trousers, felt shoes. A tiny lit lantern on a chain at the belt (glow by emissive colour, no light), wick scissors, matchbox. Wings folded down her back like a long coat with two tails. Hook: feather antennae and the wing tails. Iris #8a6fb0, lashes, sleepy-kind. Hands folded, head tipped.

### Neighbour
20. **Wendell**, raccoon, 11 Maple Row. elder, 2.05; late 70s, widower, dear. B's clothes: mustard cardigan #d39b36 in real knit with shawl rib and leather elbow patches, pale checked shirt, green knitted tie, brown cords, plaid slippers (outdoors: brown lace-ups with odd socks from C). C's ears (upright, pointed-round, dark inside, light rim) and C's stoop. Gold glasses low on the nose on a cord, three bottle caps pinned on, a tomato in the pocket, his mug. Hook: stoop, ringed tail seen at his side, cheek fur. White thick brows, iris #b9772a, resting kind, crow's feet. Both hands near the mug.

### Townsfolk
21. **Vesper**, vampire bat, night usher. small, 1.60 (1.9 with ears); looks 25, is 300, polite. Plum-black fur. Short burgundy usher jacket #6b2436 with brass buttons, high collar, pinstripe trousers, buckled boots; wing cape with a plum lining from the arms. Torch, popcorn tub, programme tucked in the belt. Hook: huge ears and the scalloped cape edge. Iris #c9a04a, lashes, two tiny fangs. Cape half drawn round her.
22. **Clem**, skeleton, busker. slim, 2.05; young in spirit, gentle. Ivory bones #ece2cc with warm shade. Patched charcoal hoodie with the hood down, a teal #3f7f80 knit vest over it, fingerless gloves, slim black jeans with safety pins, big boots. Ukulele (300 triangles) on a strap, spare picks tucked into a cloth headband, a flower in one rib gap at the open zip. Hook: thin limbs, big boots, the uke. Eyes: amber lights in the sockets, drawn brows. Hip out, strumming hand up.
23. **Hollis**, pumpkin-headed scarecrow, farmer. lanky, 2.15 with hat 2.45; ageless, shy, kind. Burlap hands with straw at every cuff, faded denim shirt #54708f, red plaid neckerchief, patched canvas dungarees, rope belt, gumboots. Straw hat with a crow feather, seed pouch, small pumpkin at the belt. Hook: ribbed pumpkin and wide hat. Carved eyes and smile with a warm inside. Arms slightly away from the body, as if still on the pole.
24. **Tabitha**, mummy cat, library assistant. sleek, 1.90; 3,000 years, tidy. Slate fur. Linen bandages round the head, arms and shins (bandage cloth, loose ends that hang), over them a neat charcoal cardigan and a sand-coloured pencil skirt #b99f77. Gold collar, card tray, reading glass, scarab hair clip. Hook: straight ears through the wrapping, one long loose end like a scarf, tail with a wrapped tip. Iris #6fae9a, vertical pupils when calm. Very upright, hands folded.
25. **Ambrose**, ghost, concierge. sheet body, 1.95 with hat 2.25, floats .12 above the floor; 1890s manners. Blue-white sheet #eef1fb with soft folds; over it a midnight waistcoat #2f3a5a with a watch chain, white dickey, bow tie, white glove hands. Top hat with a brass key pin, a folded towel over one arm. Hook: hat and bow. Drawn moustache, monocle, eyes calm. Bows from the waist.
26. to 28. **Fennel, Tuffet, Hush**, little ghosts, cemetery. Own small builder stays; give them the new sheet geometry at .48 / .42 / .45, hem stitch in an own colour (leaf green, rose, pale blue), no patch. Fennel: a fennel sprig behind the "ear" and a leaf-shaped clasp; Tuffet: a quilted bow and one tuft of stuffing; Hush: a striped knitted nightcap with a bell without sound. Faces simple like Mocha's but smaller eyes, so they never pass for him.
29. **Morel**, gnome, forager. small, 1.35 (1.75 with cap); old, content. Honeycomb morel cap #9a7a52 (carved cells in the lathe), weathered face, big soft nose, combed white beard to the belt. Moss tunic #5a7a3a in boiled wool with leather edging, patched breeches, wrapped shins, curled boots. Wicker basket on the back with chanterelles, small brush-knife, acorn button. Hook: the cap and the beard. Iris #5f7f99, twinkling. Hands on the staff.
30. **Honey**, rabbit, beekeeper. slim, 1.98 (2.45 with ears back); 30s, sunny. Golden fawn, both ears laid back under the hat. Cream linen dress with honey apron #d99a2e, netted hat pushed back (veil as a flat rim, no transparency), long gloves tucked in the belt, clogs. Honey jar with a cloth lid, smoker, lavender sprig. Hook: ears back under a wide hat brim. Iris #9a6b2f, lashes, freckles. Swings one arm.
31. **Reed**, frog, pier. lanky, 1.95; 60s, patient. Darker olive skin than Sol, heavier lids, pale throat. Waxed fishing vest #6f6a3f with six pockets and flies pinned on the patch, faded red union shirt with sleeves rolled, hip waders folded at the knee. Straw hat with lures behind the eyes, rod, creel basket. Hook: hat, rod line, waders. Iris #b98a2e, eyeRest sleepy, chews a stem. Sits or stands bent at the hip.
32. **Odalie Stillwater**, heron, mayor. wader, 2.55; 60s, stately. Slate-blue feathers, long S neck, plumes. Long charcoal frock coat #39424f with a pale high collar, plum sash with a brass town seal, no trousers: slim ochre legs, polished overshoes. Fountain pen, folded minutes, pearl brooch. Hook: tallest in town, beak, one leg up (stance `oneleg` exists). Iris #d9a640, calm stern. Head turns before the body.
33. **Marigold**, goose, clerk. pear, 1.85; 50s, brisk. White feathers, orange bill and webbed feet. Lavender twinset cardigan #8a6ab0 with pearl buttons, grey pleated skirt, sleeve protectors. Glasses on a chain, a row of rubber stamps on a belt, marigold in the buttonhole, forms under the wing. Hook: long neck, big behind, waddling hips (+40 % hip roll when walking). Iris #4a6a8a, short lashes.
34. **Jot**, crow, mail. sleek, 1.90; 30s, cheeky. Glossy blue-black. Postal-blue short jacket #3a5a8a with cream piping, grey shorts, bare bird legs. Peaked cap, big worn leather satchel with letters, bottle-cap collection on the strap, pocket whistle. Hook: beak + satchel + thin legs. Iris #7a90a8 pale. Head cocked, one wing on the bag.
35. **Dale**, beaver, builder. stout, 2.00; 40s, careful. Orange safety vest #d9702f with pale bands over a grey thermal shirt, double-knee canvas trousers, tool belt with hammer and tape, yellow hard hat with stickers (own drawings), ear protectors. Spirit level in the hand. Hook: hard hat + flat tail + teeth. Iris #7a5a34. Feet wide.
36. **Birch**, beaver, builder. stout, a head-top lower than Dale, 1.88; 30s, quick. Lighter fur. Lime vest #a9c24a over a checked shirt tied at the waist, dungaree shorts, thick socks, boots, orange hard hat worn backwards. Rolled blueprints, pencil bun, safety glasses. Hook: blueprint tube over the shoulder. Iris #5f8a5a. One knee bent, pointing.
37. **Captain Barnaby**, harbour seal, retired tugboat captain. elder, wide, 2.00; 70s, storyteller. Grey, spotted, wet shine on the nose only. Navy pea coat #2b3f66 with anchor-less brass buttons, cream cable roll-neck, wide trousers, sea boots, captain's cap gone soft. Unlit pipe-shaped bosun's whistle (no smoking), coil of rope with a fancy knot, brass spyglass. Hook: huge moustache-whiskers, roll-neck, round front. Iris #2f3f4f, deep crow's feet. Hands behind the back or conducting a story.
38. **Pepper**, black cat, pet. Stays on four legs with her own builder. Give her fur cloth, a sculpted head (cat recipe at .6), a purple ribbon with a tiny leaf charm, green iris #7fae5a, a chewed ear. At most 1,500 triangles.

### Visitor
39. **Tamarack**, larch goat, December. Own builder, gold mane, frosted dark coat. Only: re-proportion to `dog` 2.15 (head a third), coat as three wkRuff strips instead of ellipsoid tufts, the goat head with his curled bell horns, larch-gold mane as hair strips, tin-star garland, birch switch bundle with the red ribbon kept. Eyes warm amber. Rest of W2 (drive, puffs, gifts) unchanged.

The **crowd** (`crowd0..n`) uses keeper looks today. Give it 6 plain look tables (one per build) with 4 colour sets each, no personal things, far version only beyond 14 units.

## 8. The guy and his wardrobe (`S.you.look`, 19 slots; the save format must not change)
Default outfit = `FOLKB.guy` in the mix. Late 20s, Kansas City, arrived with one backpack: worn denim jacket #4f76a8 with corduroy collar and amber thread, sunflower pin, cream tee, khakis with turned cuffs, tan boots, canvas pack with a checked blanket roll and a brass lantern, red woven bracelet, leather watch.
| slot | values | build as |
|---|---|---|
| sk 7 skins, blush 2 | colours | done; freckle/blush strength per skin, check the 2 darkest for brow contrast |
| hc 9 | colours | done (hair2 = +30 % light, brow = x .75); grey hair gets grey brows |
| hs 7: side part, tufty crop, messy crop, buzz, curly crop, tousled swoop (default), side fringe | wkHair with other `line`, `vol`, `swirl`, `locks`. Buzz = vol .004, no locks. Curly = locks as short C-curves (k .5 turn). All connected haircuts, all male, short at the nape | new, 7 tables of 3 lines |
| ec 4 | iris | done |
| tp 11 tops | rain jacket (canvas, storm flap, hood) · knit-cuff jacket (the default) · zip hoodie (felt, zip strip, pouch, hood ring) · shirt (open collar, placket) · cable crew (top + cable) · shawl cardigan (Wendell's cardigan, guy rows) · argyle vest over shirt (vest + argyle) · tweed blazer (coat short, notch lapel, tweed) · duffle coat (coat long, toggles, hood) · belted mac (coat long, belt, storm flap) · field coat (coat mid, 4 pockets, cord collar) | 3 exist, 8 new, all from the parts in section 5 |
| jk 19 | main colour | done through `set('jacket')`; must work for every top |
| shc 7, pat 4, fl 4 | colour of tee/shirt, trouser cloth plain/cord/glen/tartan, flannel lining or shirt | cloth + second colour |
| bt 13 | trousers (exists), shorts, joggers (rib cuff), overalls (bibs), striped joggers | |
| sh 14 | tan boots (exists), sneakers, rain boots (shaft), oxfords, brogues, loafers, chelsea | wkShoe options |
| cap 12 | ball cap, 3 newsboys, beret, boater, porkpie, 4 beanies | hats list; hair volume under the band x .35 |
| bp 3 | none, backpack, satchel | |
| gl 3, nk 8, mit 4, fh 4 | round brass, tortoise · tie, bow tie, braces, 3 scarves · mittens (one thumb, one mitt) · stubble, short beard, moustache | beard = face-sheet cells laid as a patch from ear to ear + a .006 raised strip for the short beard |
Also: hood up in rain with a tucked fringe, lantern lit at night, umbrella, helmet on the bike, wardrobe thumbnails (`thPose` cuts old parts: render the whole person instead).
Rebuild on change is allowed to take 60 ms on a phone; while the Look page is open rebuild at most every 150 ms.

## 9. Budgets
| | limit | today |
|---|---|---|
| near, townsfolk | 7,000 triangles, 5,300 vertices | 4.7k to 5.8k |
| near, the guy with pack | 8,000 | 18,834 |
| far | 900 | about 5,000 |
| draws near / far | 1, plus 1 while holding a loose thing / 1 | 7 to 9 / 1 |
| textures | cloth 1024 (new), face 1024 (replaces two 1024 x 512), Mocha 512 x 512 (cut B's 1024 x 512) | |
| programs | +1 colour + its shadow twin; remove the old character and face programs at the end | |
| build | one person per frame, near and far on separate frames, target 15 ms on a phone; the rest while the title is up | |
| lights | 0 new | |
How to get there (near counts now: Wendell 7,164, Juniper 6,613, Gus 6,973, Rosalind 7,538, Sol 5,535, guy 10,744): set WQN .6 -> .55 for townsfolk. Guy, per piece now: jacket 2,370 -> 1,500 (sleeves nu 14, nv 16 with rings packed at the elbow; merge the two placket strips); head 1,586 -> 1,150 (hd [50,30]); hair 1,374 -> 1,000; pack 1,108 -> 700; trousers 644; hands 542; ribbed knit collar and buttons -200; sunflower 270 -> 120.
Never save on: head silhouette, shoulders, elbows, hands of the guy.

**Far version rules:** same function with WHI 0; own checks: (a) same silhouette within 3 px at 70 px height; (b) hats, tails, ears, bags, beaks, antlers stay; stitches, buttons, whiskers, laces, cords go; (c) eyes stay a drawn patch, 20 % bigger than near; (d) no holes: today Gus's far apron shows a red diamond and the frog's mouth is crooked, fix both; (e) switch at the existing distances, no pop in colour (compare average colour near and far, difference at most 3 %).

## 10. Order of work
1. **Kit** in a fresh copy of the current game: k1 to k8 from the mix, 13 edits of `integrate.js`, atlas 5 x 5, glint fix, stance + arm release + laps + ground contact from C and A, `w4Mat`/`w4Op` clone of WKM with `transparent`, `tProps` and `youUmbShow`, birthday hat and hand props on the new hand / head joints. Old and new people must run side by side (they do: `castBuild` uses FOLKB when there is an entry).
2. **The guy**: default outfit to final quality and 8,000 triangles, all 19 slots. Nothing ships before "Your Look" works fully.
3. **First seven to final** (Wendell, Juniper, Gus, Rosalind, Sol, Mocha) with the changes in their cards. Show the owner.
4. **Mammals**: Basil, Bea, Hank, Dale, Birch, Chip, Rowan, Otis, Pearl, Pippin, Honey, Reed, Tabitha.
5. **Hooves**: Kip, Monty, Wren, Tamarack. 6. **Birds**: Mabel, Marigold, Jot, Odalie. 7. **Special**: Barnaby, Willa, Morel, Clem, Hollis, Vesper, Luma, Dot, Ambrose, the three little ghosts, Pepper, the crowd.
8. Remove the old kit (chibiParts for people, faceAtlas, faceAtlasGuy, lod1Geo users) only when nobody uses it. 9. Speed pass on a phone, then review.
After every group: one line-up picture (front, side, back, black silhouettes, 70 px row) with `rows.js`.

Places in the code that still expect the old bodies (from grep): `u.M.HEAD` geometry for height (youDress about line 7519, castParts build about 9355, tamBuild about 15133): use `u.top`; `u.M.HOODU/HOODD`; `lod1Geo`; `w4Mat`; `thPose`; `tProps`; `youUmbShow`; nap and sit offsets `-.27` in chibiAnim; `hipY` in youSit (works); photo framing and name tags (`emY`); `b40GhostInit` (`u.M.BODY`); crowd.
World fix found on the way: `floorAt` gives .12 on the road but the road surface is at .30, so everybody stands 18 cm deep in it. With real shoes this now shows. Fix the height, not the shoes.

## 11. Tests (all must pass)
1. Silhouette: 39 black shapes at 100 px; a second person names every species without help.
2. 70 px row at phone scale, noon and 19:00: face direction, mood (happy/worried) and trade readable.
3. The guy, seven turns, four moods, every slot value once, 60 random outfits: always a guy, nothing cuts through (hood + hair + hat + collar + scarf + pack straps).
4. Poses for each build: idle, walk, run, seat, sit, nap, wave, read, photo, inspect, hop and all VERBS; elbows and knees bend the right way, hands do not enter the body, skirts and aprons make a lap.
5. World: every seat type, both beds, bench, bike (saddle and pedals), counters of all shops, all doors, train seat, talk camera (head and shoulders in frame for 1.35 and for 2.55), umbrella, party hat, keeper fade, someone standing between camera and Mocha.
6. Light: noon sun, snow, rain, lamplight indoors, night outdoors with and without a lamp: nobody burns out (under 2 % of a face at L > 248), nobody goes black, the guy equals the others by day.
7. Mocha: overlay new on old, eyes, cheeks, mouth, outline identical to the pixel at front and 3/4.
8. Counts: `WKSTAT` for all, Main Street with 12 people: draws and triangles at or below today (195 calls, 258k). No page errors in a 10 minute walk with a day change.
9. A real phone: 8 near people, 30 frames per second, loading not more than 1 s longer. NOTHING in this study was measured on a phone.
10. Save: load an old save with each outfit; the look array is unchanged after a save.

## 12. Traps
Those in `char-b/notes.md`, plus: the mesh ducks under the eye patch, so change `wkSm(.94,.6,d)` together with the eye size; `full` brows are shared by Wendell, Gus and the guy; `gSeat` y1 and an undershirt with the same `off` fight (keep .006 apart); cuffs lower than `end .925` push the laces through; test pictures need the light pinned (weather and hour drift), see PIN in `rows.js`.
