# v21 audit: shop fronts, houses and streets

All pictures are in `/tmp/claude-0/s/506499491324/scratchpad/v21/pics-shops/` (written below as `P/`). Game looked at: `m7/test/index.html` (test copy of `v20b.html`); line numbers are from that file.
- `d*`, `x-*`, `st-*`: Dec 22, 13:00. `n1-*`: Dec 22, 21:00. `stn-*`: 20:00. `fa-*`: Oct 20, 13:00 (the approved dry fall day).
- `ph-*` (13:00) and `phn-*` (20:00): the real phone view, 390 x 844, default walking camera. **These decide what matters.**
- Start with the two contact sheets: `P/sheet-fronts-day.png`, `P/sheet-fronts-night.png`.

Not game flaws: the coarse pixels in `st-*`, `x-*`, `fa-*` come from the slow test machine (the game lowered its own resolution). `d3-home-back`, `d3-fogwell`, `d3-fogwell-far` and `d2-thrift-back` were taken from inside another building by mistake; ignore them. Not looked at: lots L6 and L8, any spring or summer day, and the fronts from the ferry side.

## The verdict

1. **The town has one shop, stamped 16 times.** Same brown board, same slab awning, same two blank panes, same planter, same wreath, same bike rack, same blackboard. Only the wall colour and the name change. `shop()` (3335) + `polWall()` (5378) draw every one of them.
2. **By day no window shows anything.** Each pane is a grey-blue painted rectangle with one diagonal shine. By night there are silhouettes, some of them wrong (the arcade sells teapots and pumpkins).
3. **Between and behind the fronts there is nothing.** Doors open onto lawn, not pavement; backs are bare; streets stop in the snow like a cut ribbon; lots are flat rugs.
4. **On a phone the best part of the wall is empty.** The view reaches up to about y 7. The band from y 4.2 to 6 is bare wall, while the name hangs at `h - 1.1`: cut off at the grocery and the bikes, off screen at the thrift shop (y 7.9), and it must be at the cinema too (y 9.9; I have no phone picture of that one).
5. **The homes are worse than the shops.** Mocha's own front door is a broken picture. Willa's front has no window at all.

---

## A. The fronts

### A1. Sixteen copies of one front. Matters 5, work L
- **See:** `P/sheet-fronts-day.png`; on the phone `P/ph-cafe.png`, `P/ph-thrift.png`, `P/ph-bikes.png`.
- **Should be:** one kit of parts, sixteen different faces. Parts, in units, all vertex-coloured into the existing `PB 'vc'` batch:
  - bulkhead .6 high, panelled or tiled; door recessed .9 with a tiled threshold
  - four window types: bowed bay (out .55), square bay (out .7), full-height glass, folding or roll-up front
  - transom row y 3.0 to 3.6 with small coloured panes
  - sign band y 4.2 to 5.4 (inside the phone view), then an upper storey with real sills
  - a cornice, stepped or gabled parapet, .35 deep; no two neighbours the same height
  - Give each shop one big object that says what it is at 40 units, see the table in section G.
- **Code:** `shop()` 3335, `polWall()` 5378, `polFacades()` 5392, `FAMOF` 467, `PLACES` 471 to 519.

### A2. Shop windows are blank by day. Matters 5, work L
- **See:** `P/x-window-close.png`, `P/ph-cafe.png`, `P/d2-petstore.png`, `P/d2-grocery.png`.
- **Should be:** a real shallow stage behind glass. Cut the pane out of the wall (the door hole already does this with `clearRect` and `alphaTest`), build the stage outward as a bay .55 to .7 deep so the room inside is untouched: floor board, back card, 6 to 12 real goods, one lamp. Glass: one merged see-through mesh for the whole town, opacity .12, with two thin shines instead of one wide stripe. Goods follow the day and the season, and one thing moves in each window (record turns, kettle steams, fish swim, cat blinks).
- **Mocha:** floats up, presses his face to the glass, leaves a round fog patch and draws a heart in it. Townsfolk stop 3 to 6 s to look.
- **Budget:** about 500 triangles a window, 32 windows = 16k in town, about 4k on screen; +1 draw.
- **Code:** `wallTex()` 3307 (the `o.shop` panes), `glassPane()` 3321, `shop()` 3335.

### A3. The name is where the phone cannot see it, the bare wall is where it can. Matters 5, work M
- **See:** `P/ph-thrift.png` (no name at all), `P/ph-bikes.png`, `P/ph-grocery.png` (half cut), `P/phn-pets.png`.
- **Should be:** main sign centred at y 4.9, .9 to 1.3 high, on every shop whatever its height. Test: standing on the pavement in the default view, the whole name is on screen and not under the clock or the Mocha pill.
- **Code:** `shop()` 3335: `sign(p.name, min(9,p.w*.8), fw, 0, p.h-1.1, ...)`.

### A4. One sign design for everybody. Matters 4, work M
- **See:** `P/sheet-fronts-day.png`; it even hangs on the glass library (`P/x-library-corner.png`), the arcade (`P/d3-arcade.png`) and the Ferris wheel (`P/st-main-end-west.png`).
- **Should be:** five kinds: gold letters on a painted band (books, bakery, threads), tube light (records, arcade, cinema, lit from dusk), cut-out letters on a rail (phones, bikes, station), an old painted wall sign fading on the brick (grocery, market side wall), a carved board (evergreen, nursery). Depth .12 to .25, not a flat plane.
- **Code:** `boardTex()` 3324, `sign()` 3329.

### A5. The hanging signs repeat the same name in words nobody can read. Matters 3, work S
- **See:** `P/ph-street-w.png`, `P/st-main-from-west.png` (words 6 to 8 pixels high).
- **Should be:** a shape, not a card: cup, record, open book, button, paw, bicycle wheel, lantern, loaf, fern, film reel. 1.1 wide, both sides, swinging 3 degrees in wind with a soft creak within 4 units.
- **Code:** `bladeDraw()` 5767, `bladeSign()` 5109.

### A6. Awnings are tilted slabs. Matters 4, work M
- **See:** `P/x-sidewall-close.png` (solid .25 thick, side stripes squeezed), `P/d1-cafe-corner.png` (held by nothing), `P/x-grocery-corner.png`.
- **Should be:** cloth: thin sheet with .06 sag, scalloped or straight valance .3, two iron arms, a rolled drum at the wall. Different per shop: striped, plain, half-round over the door, glass and iron, or none. **Out when open, rolled in when closed**, so you read "open" from across the street. In rain: drops off the edge and a soft drumming sound when you stand under it.
- **Code:** `shop()` 3335 (`if(p.awn)`), `stripeTex()` 3330.

### A7. North-facing fronts are grey all day. Matters 4, work S
- **See:** `P/d1-cafe.png`, `P/d1-records.png`, `P/d2-cinema.png`, `P/d2-thrift.png` against `P/d2-phones.png`. Ten fronts have `ry = PI` and never get sun: café, records, books, thrift, cinema, studio, bikes, lantern, threads, nursery.
- **Should be:** a warm bounce from the street: add about .14 of the wall's own colour on faces that look north, fading out at night, and let the window stages glow by day too. The café wall at noon should read coral, not dried blood.
- **Code:** `wallTex()` 3307 material (`emissiveIntensity`), `pxLight()` near 23540.

### A8. Everything is one storey, and people live upstairs who have no upstairs. Matters 4, work L
- **See:** `P/d2-thrift.png`: *Second Story* Thrift has a bare wall where its second storey should be. The code says Monty, Bea, Pearl, Pippin and Otis live above their shops (`b40Homes().above`), yet only the cinema has upper windows, because `rows = floor((h-3.4)/3.6)` is 1 for every other shop.
- **Should be:** upper floors on 9 of 16 shops (heights 9 to 12, never two alike in a row): real windows with sills, curtains, plant pots, a lamp that follows that keeper's evening, laundry in the alley. Thrift: an outside stair and a wide upper bay with two dressed dummies.
- **Code:** `wallTex()` 3307, heights in `PLACES`, WLT slot `:up` in `wltDef()` 3265.

### A9. The cinema has no marquee. Matters 4, work M
- **See:** `P/st-cinema-far.png` (only a white line at the top), `P/st-roofs2.png` (the board lies on the roof at y 12.3), `P/n1-cinema.png` (its windows show jars and gift boxes).
- **Should be:** a wedge canopy over the doors, 9 wide, 2.2 deep, y 4.1 to 5.3, white with black changeable letters for tonight's film; a tall upright sign (1.1 x 6) at the corner with running bulbs; a round ticket booth in the middle of the recess; four poster frames .9 x 1.35; a red carpet tile floor. Night: bulbs chase, warm light falls on the pavement, popcorn sound at the door.
- **Code:** `cinema()` 4741, `setMarquee()` 4746.

### A10. The big record is half buried in the roof. Matters 3, work S
- **See:** `P/x-main-south-row.png`, `P/st-roofs.png`. The hip roofs added later swallowed it (disc centre at `h+2.2`, `d/2-1`).
- **Should be:** the record becomes the shop's canopy: a half disc, radius 1.7, standing on the wall above the door at y 4.6, turning when the shop is open, with a light-tube needle at night.
- **Code:** `shop()` 3335 (`p.id==='records'`), `polRoof()` 5368.

### A11. Corner stones with torn stripes between them. Matters 4, work S
- **See:** `P/x-sidewall-close.png`, `P/st-drizzle-alley.png`, `P/d1-cafe-corner.png`, `P/d3-wendell-corner.png`.
- **Cause:** the .3 thick ends of the side walls carry the whole side picture, windows included, squeezed into .3. The corner stones have .16 gaps, so it shows.
- **Should be:** plain wall colour on the wall ends. Corner stones only on two or three brick buildings, close-set (gap .03, out .05), not on all 18.
- **Code:** `shop()` 3335: materials 4 and 5 of `lw`/`rw`, 0 and 1 of `bw`; same in `cottage()` 4415. `polWall()` 5378.

### A12. Bricks as long as an arm-span, windows squeezed on the sides, everything blurred. Matters 4, work M
- **See:** `P/x-townhall-back.png`, `P/d3-market-side.png`, `P/d3-fogwell-back.png`, `P/ph-nursery.png`. A wall brick is 1.5 x .62 units; the walker is about 1.9 tall, and the pavement brick beside it is .7 x .22. Walls have 16 pixels per unit. Side walls reuse the front-sized picture, so the market's side windows come out 0.75 wide.
- **Should be:** two shared repeating textures (brick .42 x .14, boards .28) at 64 pixels per unit, tinted per building; windows as real frames (sill, head, .08 deep glazing bars) from the kit. Also saves the two or three private canvases of every building.
- **Code:** `wallTex()` 3307 (`ppu=16`, brick 24 x 10 px), `condoB()` 5202 (`ppu=8`).

### A13. Shutters and window boxes copied on every side wall. Matters 3, work S
- **See:** `P/st-gap-lib-ever.png` (shutters touch and become one red band), `P/d2-petstore-side.png`, `P/x-grocery-corner.png`.
- **Should be:** shutters only on homes and the bookshop. Shop sides get one thing each: painted advert, poster wall, ivy, stacked crates, a bench, a bike.
- **Code:** `polWall()` 5378, last loop.

### A14. The same clutter blocks every left window. Matters 3, work S
- **See:** all of `P/sheet-fronts-day.png`: hours post, planter and bike rack in one tangle.
- **Should be:** hours in gold on the door glass. Bike racks shared, one per block, at the kerb. That corner of the pavement goes to the shop's own thing (bookcart, crates, milk churns, dog bowl).
- **Code:** `b8World()` 5771 (`postPlaque`), `b11Props()` 5825 (racks).

### A15. In fall a hay bale is stuck in every bike rack. Matters 3, work S
- **See:** `P/fa-cafe.png`, `P/fa-bookstore.png`, `P/fa-cinema.png`.
- **Should be:** bale at least 1.2 clear of rack and post, and on four fronts, not all. The pumpkin stack must not stand inside the blackboard either.
- **Code:** `dressBuild()` 5072 (line 5076, offset `-f.pk*1.4`).

### A16. Christmas wreath in October, two wreaths in December, and it floats in the open door. Matters 3, work S
- **See:** `P/fa-bookstore.png` (bow peeping out under the awning), `P/d2-bikes.png` (two bows), `P/x-pave-close.png` (door open, wreath in mid air).
- **Should be:** remove the year-round one. The December one is a child of the door leaf, .42 radius, and does not cover the door's window.
- **Code:** `polWall()` 5378 (`AUT.wreath`), `holBuild()` 7059 (`wreaths`).

### A17. The same flowers all year, blooming in snow. Matters 2, work S
- **See:** `P/x-window-close.png`, `P/ph-grocery.png`.
- **Should be:** planters follow the season: bulbs, geraniums, mums, then fir cuttings with red berries and a snow cap. Leaf shapes, not five-sided stones.
- **Code:** `polWall()` 5378 (static); move to `dressBuild()` 5072.

### A18. Two sentences on twelve blackboards. Matters 3, work S
- **See:** "help wanted! 8 to 20 coins" on 7 fronts, "NEW LOOK come see the new us!" on 5 (café, thrift, cinema, bakery, library), where nothing is new. `P/sheet-fronts-day.png`.
- **Should be:** a chalk drawing and four words, made from today's real data: soup, new record, tonight's film, Pippin's last loaves. Help wanted is a small card in the window, on two shops at most. No "new look" unless the front really changes.
- **Code:** `chalkLine()` 5506 and its wrapper 19654, 18474.

### A19. OPEN next to CLOSED. Matters 3, work S
- **See:** `P/d1-records.png`, `P/d2-thrift.png`, `P/d3-library.png` (13:00: the post says OPEN, the door says CLOSED).
- **Should be:** the post says HOURS. A closed shop at noon looks closed: awning in, one lamp, and a readable card ("back at 2").
- **Code:** `b8World()` 5771 (`['OPEN',15,...]`).

### A20. Bulbs like brown potatoes. Matters 3, work S
- **See:** `P/ph-wendell.png` (three rows of them), `P/d2-phones.png`, `P/n1-grocery.png` (most look dead at night).
- **Cause:** a ball of 6 x 4 faces, radius .135; colours are multiplied down to grey-brown.
- **Should be:** drop shape, radius .07, a cap and a wire; by day clear glass with a glint; at night never below 75% of full. One row per front, and not on every front. Wendell: one row, crooked, because he put it up himself.
- **Code:** `hBulbG` 7002, `holString()` 7039, `frontString()` 7040, `b41Pat10()` 7305 (`.62 + .38`).

## B. Night

### B1. Windows at night tell the wrong story. Matters 4, work S (or free with A2)
- **See:** `P/n1-arcade.png` (pumpkins, teapots, table lamps: the arcade is missing from the list), `P/n1-cinema.png` (jars), `P/n1-petstore.png` (fish bowls that read as vases), `P/n1-bakery.png` (one teapot).
- **Should be:** real stages (A2). Until then: arcade = cabinets with coloured screens, cinema = posters and a popcorn machine, threads, lantern and grocery each their own set. Colour of light differs too: arcade pink and cyan, pets aquarium green, records red, lantern amber.
- **Code:** `pxMask()` 23554 (table `sp`).

### B2. After eight the street goes blind. Matters 4, work S
- **See:** `P/phn-pets.png`, `P/stn-main-from-west.png`.
- **Should be:** a closed shop keeps its window stage lit until 23:00 at 60% (one lamp), then a single night light. Upstairs lights go on when the shop light goes off, so the keeper seems to walk up. Awning bulbs stay.
- **Code:** WLT schedule (`wltTick()` 13787, slots `:main`, `:sec`), `pxSpillTick()` 23550.

### B3. Pools of light cut through things. Matters 3, work S
- **See:** `P/n1-cinema.png`, `P/n1-arcade.png`, `P/n1-grocery.png` (crates), `P/phn-cafe.png` (chair legs), `P/n1-home.png` (gate posts): a hard line, bright below, dark above.
- **Cause:** the light discs float at y .37 to .385, the ground is at .15.
- **Should be:** outdoor pools at y .17; indoor ones stay.
- **Code:** `poolAdd()` 4784 (`y=.37`), `pxSpill()` 23548 (`.385`).

### B4. Door glass and hall lights stay cold. Matters 2, work S
- **See:** `P/n1-grocery.png` (blue doors between golden windows), `P/n1-station.png`, `P/stn-fogwell.png`, `P/phn-fogwell.png`.
- **Should be:** the door panes take the shop's own light slot.
- **Code:** `doorBuild()` 5513, the `DIM` door batch.

### B5. The library is a grey ghost at night. See C1.

## C. The big buildings

### C1. The library is see-through jelly. Matters 5, work L
- **See:** `P/x-library-corner.png`, `P/d3-library.png` (you read the Fogwell and the trees through it), `P/n1-library.png` (dull grey, no light), `P/st-alley-behind-pets.png`. Its hanging sign floats in the air beside the glass.
- **Should be:** Seattle people must know it at once: slabs shifted against each other, joined by **slanted folds**, wrapped in one bold **diamond steel net** (diamonds 1.3 wide, bars .09, pale blue-grey). Glass sea-green, 90% closed by day, with a solid core behind it so nothing behind the building shows. Inside, seen through the net: rising book ramps and one loud yellow-green stair. By night the brightest lantern in town: warm gold to green from inside, diamonds dark. Name in plain cut letters on the concrete lintel, no brown board. Rosalind walks up and turns lamps on.
- **Code:** `library()` 4576, `paneGrid()` 4571, `sign(p.name,9,...)`.

### C2. The Fogwell is a box with stickers. Matters 4, work L
- **See:** `P/x-fogwell-wide.png`, `P/st-fogwell-corner.png`, `P/x-fogwell-back-wide.png`, `P/ph-fogwell.png` (hall windows are two blank cream plates; black strips beside the doors), `P/stn-fogwell.png` (one lit window, no life).
- **Should be:** a Capitol Hill brick apartment house of the 1920s, in our own way: uneven dark "clinker" brick, a U shape round a small planted court with a path, a pond and one lamp, steep slate gables of two heights, a round stair tower with a cone roof and small leaded panes, an arched door with a tiled name. Windows with curtains, cats, plants, one bicycle on a balcony; every lit window belongs to a named neighbour and shows his shape. Roof: a small garden with string lights instead of the New York water tank.
- **Real thing:** Fred Anhalt's houses are known for landscaped courtyards and rustic clinker brick (sources below); the round tower and leaded glass are from what I know of 1005 E. Roy, not from the sources.
- **Code:** `condoB()` 5202, `FOGWELL.cells` (keep the cell table, move the panes).

### C3. The station could be any shop. Matters 4, work M
- **See:** `P/st-main-end-east.png`, `P/d3-station.png`, `P/ph-street-e.png`. It closes the view down the whole Main Street, and it is a shed with a toy clock.
- **Should be:** a brick hall with three tall arched windows and a **real clock tower**: 4 x 4, 17 high, pale stone top with arches, green pyramid roof, a clock on four sides, lit at night. The game's own fact list already talks about King Street Station's tower. Rowan winds the clock at six. It chimes.
- **Code:** `shop()` 3335 with `kind:'station'`, the clock cupola in `INTERIORS.station` (block from 4545).

### C4. Far buildings turn into white paper in fall. Matters 3, work S
- **See:** `P/fa-main-from-mid.png` (the station is a cream cut-out in bright sun).
- **Should be:** haze starts at 80 and is complete at 210, and tends to blue-grey; the station keeps its colour from Needle Way.
- **Code:** `styleSky()` 4847 (`near 45, far 125`).

### C5. Town Hall: yellow blocks, and black corners on its sign. Matters 2, work M
- **See:** `P/x-townhall-back.png`, `P/st-townhall.png`; the same black corners on house numbers in `P/d3-home.png`, `P/ph-home.png`, `P/x-bluehouse-corner.png`.
- **Should be:** warm grey stone with real joints, tall windows on both floors, council flags, a lit clock. Sign cards: cut the corners (fill the cell with the edge colour, or alpha).
- **Code:** `civicB()` 5120; `plaqueDraw()` 5277, `sgStrip` 4765 (rounded card on an unfilled, so black, atlas cell).

## D. The homes

### D1. Mocha's front door is a broken picture. Matters 5, work M
- **See:** `P/ph-home.png`, `P/d3-home.png`, `P/n1-home.png`: a pointed door painted on the wall, a square door cut into it, a painted window sticking out behind the door's point, orange steps like stairs of pixels at night.
- **Should be:** the best door in the game. Real pointed door, 1.9 x 3.3, plum with an iron hinge pattern, a round ghost-shaped window that glows, a knocker that is a little ghost, a stone frame .3 deep, two steps, a mat ("boo, come in"), boots, an umbrella stand, one lantern with his light in it. When he is home the ghost window glows and his shadow passes.
- **Code:** `dollhouse()` 4628 (`fr`, `bayT`, `door:[0,46,56]`, `hole`), `gothicTex()` 4618.

### D2. Mocha's house is a black barn. Matters 5, work L
- **See:** `P/x-home-corner-wide.png`, `P/st-home-back.png`, `P/d3-home-corner.png`, `P/phn-home.png` (black on black). 28 long, one straight roof, no snow while every shop roof is white, windows burning orange at noon with nobody home.
- **Should be:** a small crooked gothic cottage that is cute first: three volumes instead of one (left gable 7 wide, middle with veranda, right round tower with a witch-hat roof, tip bent), lace boards on the gables, moon and ghost cut-outs in the shutters, colour lifted from `#3b3446` to about `#6A5478` with cream lace and one coral door, fish-scale roof with scales .5 wide (today they are noise), snow on it like everyone else's. Windows dark blue when he is out, honey when he is in, one room at a time.
- **Code:** `dollhouse()` 4628; roof snow: `wsnFlag()` 21238 skips `home` and `b41RoofTick()` 7258 does not reach the scale texture.

### D3. Mocha's front yard: lamps that melt together, a floating name pill, bushes like boulders. Matters 3, work S
- **See:** `P/d3-home.png`, `P/ph-home.png`, `P/x-home-corner-wide.png`. From the street the round gate lamps (z 11) line up exactly with the square porch lamps (z 9.8), so they read as a yellow ball stuck in a yellow cube. The white "Mocha's" pill hangs in the air over the right post. The winter rose bushes are sixteen grey balls, each with a small ball on top, in a row behind the fence.
- **Should be:** gate lamps become low iron lanterns, porch lamps move onto the wall beside the door at x 1.6. The name is a small iron plate on the gate, with a ghost cut out of it. Roses: bare thorny canes with snow caps and three red hips; in summer real climbing roses over an arch.
- **Code:** `dollhouse()` 4628: lines 4704, 4710, 4711 (`sign("Mocha's",...)`) and 4712 (roses).

### D4. Willa's cottage has no window in front and a black wedge on the roof. Matters 4, work L
- **See:** `P/fa-willa.png`, `P/d3-willa.png`, `P/n1-willa.png`, `P/x-willa-wide.png`. The porch roof cuts the door frame. It is called crooked and is dead straight.
- **Cause:** `wallTex` skips the panes near the middle; a 10-wide front has only two, so both vanish.
- **Should be:** a storybook witch's house: walls that lean 4 degrees, a sagging thatch or shingle roof with moss, a round window and a bay full of bottles and drying herbs, the dormer with a real lit window, a crooked chimney with violet smoke, a broom by the door, bee boxes for Honey, a path of round stones. Green light from the pot on the wall at night, and it bubbles.
- **Code:** `cottageB()` 5231, `wallTex()` 3307 (`Math.abs(c-(cols-1)/2)<1.1`).

### D5. The pink and the blue house are boxes with a painted giant's door. Matters 4, work M
- **See:** `P/x-bluehouse-corner.png`, `P/st-pinkhouse.png`. The door is paint, 2.75 wide and 3.9 high beside people of 1.9; the front has no windows; the roofs have no snow. Four neighbours live there.
- **Should be:** two real Seattle bungalows (wide porch, tapered posts on stone feet, low roof with brackets, four-over-one windows), each like its owners: Juniper and Sol = coffee sacks, easel, wind chimes; Rosalind and Tabitha = books on the sill, two chairs, one umbrella. Use the real door kit so they can be visited.
- **Code:** `neighborHouse()` 4715, called at 5689; snow: they are not in `PLACES`, so `wsnFlag()` misses them.

### D6. Wendell's: a long yellow wall. Matters 3, work M
- **See:** `P/ph-wendell.png`, `P/d3-wendell.png`, `P/d3-wendell-back.png` (no window at the back).
- **Should be:** break it: a cross gable over the bay with a round window, a second window with a cat-shaped lamp, a mended roof patch in another colour, a woodpile, a rain barrel, shelves of jars, a bird feeder he fills at eight. Kitchen window at the back with steam.
- **Code:** `cottage()` 4415, `COTTAGE_STY.wendell` 4408.

### D7. Hollis lives in a crate facing a wall. Matters 3, work S
- **See:** `P/st-alley-hut.png`, `P/fa-alley-behind-market.png`. A brown cube; its door looks at the market's back wall from 3 units away, so nobody ever sees it.
- **Should be:** turned to the lane, a tin roof with a stove pipe, a lit window, a half door, sunflower stalks, a pumpkin patch 6 x 5 with straw, a scarecrow's spare hats on pegs.
- **Code:** `b40Props()` 16093, `HOMEPT.shed` 16059, `COLX` 16092.

### D8. The cabin: brown tiles on the snow. Matters 2, work S
- **See:** `P/d3-cabin-corner.png`: beam ends poke through the roof. `P/d3-cabin.png`: porch posts almost one unit thick stand in front of both windows.
- **Should be:** beam ends below the roof skin; posts .45 thick, beside the windows.
- **Code:** the cabin builder (B26, `cot` style), roof purlins.

## E. The ground and the streets

### E1. Doors open onto lawn. Matters 5, work S for the path, M for the pavement
- **See:** `P/x-pave-close.png`, `P/ph-grocery.png`, `P/st-roofs2.png` (stubs of paving like jigsaw teeth), `P/fa-main-from-west.png` (café tables on yellow sand).
- **Cause:** every path starts 3.5 units in front of the wall.
- **Should be:** along the shop blocks the pavement runs to the wall: warm concrete slabs 1.8 x 1.8 with a brick edge, a doormat stone, a cellar hatch, drains, leaves in the corners, tree pits 1.3 x 1.3 with an iron grate. In front of the oldest brick shops a grid of small **purple glass blocks** in the pavement, as in Pioneer Square (they lit the rooms below the street; the glass turned purple with age). At night they glow from below, and now and then a small ghost light drifts under them.
- **Code:** path builder 3302 (`p.dx`, `best.d`), door point 516, `AUTF.walks` 4918 (merge, 0 draws).

### E2. No kerb, and the road lies above the pavement. Matters 4, work M
- **See:** `P/ph-street-e.png`, `P/ph-street-w.png`. Road top .155, pavement top .14. On the phone the lower half of the screen is grey blocks.
- **Should be:** pavement at .22, granite kerb .16 wide, ramps at the corners. Carriageway 5.4 instead of 7; the 1.6 won goes to a planted strip with trees, bikes, benches. No modern white dashes on old stone. Striped crossings at the six corners, and one of them in rainbow colours, as on Capitol Hill. Iron covers with our own lantern sign, puddles that mirror the windows, one parked delivery trike, a post box.
- **Code:** `ROADS` 543 and 3298, `autSettTex` 4825 (dash baked in), `polSett()` 5345.

### E3. Streets end like a cut ribbon. Matters 4, work M
- **See:** `P/st-ave5-north.png`, `P/st-ave66-north.png`, `P/st-ave66-south.png`, `P/st-maple-west.png`, `P/st-main-end-west.png`.
- **Should be:** each end is a place:
  - Needle Way north: a wide public stair with a middle handrail up a planted bank to the Needle (Seattle is full of such stairs), lanterns, a landing with a bench
  - Cedar north: two bollards, a chain, a trail sign, a gravel path with ferns to the troll
  - Cedar south: a garden gate and raised beds shared by the neighbours
  - Main Street west: a round lookout with a coin telescope, a buoy bell, gulls on the rail; no road into the bench
  - Maple Row west: a small boat ramp, nets, a ticket window for the ferry
- **Code:** `ROADS` 543, road boxes 3298 (`len+7`, `len+11` make the square ends).

### E4. The backs are a field. Matters 4, work L
- **See:** `P/st-alley-behind-market.png`, `P/st-alley-behind-pets.png`, `P/fa-alley-behind-market.png`, `P/x-fogwell-back-wide.png`. A gap of 9 to 14 units between Main Street and Fog Street, 100 long, with nothing in it.
- **Should be:** Seattle's alleys are half the fun. A brick lane 4 wide with a centre drain, back doors with a step and a lamp, bins, crates, a fire stair, washing lines from the flats, gas meters, a painted wall by Sol, Otis's timber yard with a saw, a band practising behind the records, cats, puddles. Keepers take their break there; Mocha knows all the cats.
- **Code:** new sites in `DSITES` 5009 (dressing batch `DB`), back doors through `p.doors` `back:1`.

### E5. Shops turn their bare backs to Maple Row. Matters 4, work M
- **See:** `P/ph-nursery.png`, `P/x-maple-row-north.png`. The main street of homes looks at two blank walls (nursery, threads); the bakery does the same to Needle Way (`P/x-bakery-back.png`: hatch squeezed between two painted windows).
- **Should be:** a second face: the nursery gets a glasshouse lean-to 10 x 2.5 full of ferns, lit green at night; threads gets a dye yard with coloured yarn on lines; the bakery hatch grows to 2.6 wide with a counter, trays and Pippin in it.
- **Code:** `shop()` 3335 (`bw`), the bakery hatch (B13 block, from 4217).

### E6. Empty lots are flat rugs. Matters 4, work M (colour alone: S)
- **See:** `P/fa-L1.png`, `P/fa-L7.png` (neon green stripes in a straw-gold October), `P/st-L1.png`, `P/st-L2.png`, `P/st-L5.png`, `P/st-L9.png` (two bare green domes in the snow).
- **Should be:** ground in the season's colour now. Then each lot is a small place until someone builds: Cinema Corner = two food carts, stools and lights; Cedar North = meadow with a rope swing; Parkside = shared raised beds; Pier 3 = nets and crab pots; Maple West = a half-built frame with Dale and Birch measuring; Corner Green = a chess table. A wooden "what should stand here?" board Mocha pins his drawing on.
- **Code:** `lotB()` 5260 (`#7fb26a`, `#8cc075` fixed).

### E7. Gaps between houses show the end of the world. Matters 3, work M
- **See:** `P/st-main-from-mid.png`, `P/ph-street-e.png`, `P/x-fog-street-row.png`, `P/st-gap-book-cinema.png` (one fir plugging a hole of 12).
- **Should be:** street walls. Between buildings: brick garden walls 2.2 high with ivy, a gate, an arch with a lantern, a narrow house only 3.5 wide, a flower stall, a newspaper kiosk. From any point of Main Street at most one gap at a time.
- **Code:** new `DB` sites; `PLACES` spacing 474 to 501.

### E8. Lamps: brown glass by day, and one stands on the café's name. Matters 3, work S
- **See:** `P/ph-cafe.png`, `P/d1-cafe.png`, `P/x-main-north-row.png`.
- **Should be:** milk glass (`#EDE3CC`) by day with a pale edge; posts slimmer; no lamp within 3 units of a sign or a door (they are placed every 22 units without looking).
- **Code:** `LAMPS` 5754 (`set`: `#5b5446`).

### E9. Trivia night walls up the café door. Matters 3, work S
- **See:** `P/phn-cafe.png`: a table and six chairs right in front of the open door.
- **Should be:** table at x -34, under the awning, with a lamp and a scoreboard.
- **Code:** event props 18362 (`D('trivia',...)` centred on -30, 7.4).

### E10. The town called Rain City has no gutters. Matters 3, work M
- **See:** every front in `P/sheet-fronts-night.png` (it is raining).
- **Should be:** a gutter under every eave, a down pipe per corner, two shops with a copper rain chain, drips off awnings, a splash and rings where they land, moss on the north side of roofs, stacked umbrellas at doors. Sound: rain on cloth, on tin, on glass, by where you stand.
- **Code:** `polRoof()` 5368, rain system, sound mix.

### E11. Yellow desert in fall. Matters 3, work S
- **See:** `P/fa-main-from-mid.png`, `P/fa-needle-west.png`.
- **Should be:** in the blocks between buildings, dark moss-green grass with leaf drifts (Seattle greens up in October); straw-gold only as patches.
- **Code:** `autGrass()` 460, `AUT.grass` `#BFA45E`. This changes the ground of the approved light, so show the owner first.

## F. Repairs that take minutes each (do these first)

| # | What | Where |
|---|---|---|
| 1 | Paths start at the wall, not 3.5 in front | 3302 |
| 2 | Plain colour on wall ends (torn stripes gone at every corner) | 3335, 4415 |
| 3 | Light pools at y .17 outdoors | 4784, 23548 |
| 4 | Remove the year-round wreath | 5378 |
| 5 | "HOURS" instead of "OPEN" on the posts | 5771 |
| 6 | Hay bale off the bike rack | 5076 |
| 7 | Trivia table off the café door | 18362 |
| 8 | Lamp glass pale by day; lamps not in front of signs | 5754 |
| 9 | Lots in the season's ground colour | 5260 |
| 10 | Black corners of number plates and TOWN HALL | 5277, 4765 |
| 11 | Snow on Mocha's, the pink and the blue roof | 21238, 4715 |
| 12 | Arcade, cinema, lantern, threads in the night-window table | 23554 |
| 13 | Shop signs down to y 4.9 | 3335 |
| 14 | Library's hanging sign fixed to something | 5771 |

## G. What each front should tell

Heights are from the ground. "Big thing" must be readable at 40 units on a phone.

| Shop | Big thing | In the windows by day | By night | Moves or sounds |
|---|---|---|---|---|
| Drizzle & Bean (brick, 2 floors) | copper cup 1.3 wide over the door, steam | left: pastry shelf and the machine "Duchess"; right: window bar with three stools and real guests | three low amber lamps | steam, grinder, cups; the front folds open on dry days |
| Rain City Records (blue-black, 1 floor, stepped top) | half record over the door | wall of 12 sleeves, a turning turntable | red tube light, needle | muffled music that opens with the door; gig posters down Drizzle Alley |
| Rainy Day Books (sage, 2 floors) | open book, pages as the canopy | deep bay with a seat, a lamp, the cat | green-shade lamp, reader's shadow | cat turns; book cart with a rain hood |
| Second Story Thrift (plum, 2 floors) | outside stair, chair hung on the wall | below: curios; above: two dressed dummies | upper bay glows, lower dim | mirror flash, wind chime of spoons |
| Cascade Mobile (pale, 1 floor, all glass) | phone 2.4 high with a face that blinks the time | charms on threads, cases by colour | cool white, the only cool shop | ring tone at the hour |
| Wag & Whisker (sage, round door) | paw arch, small second door .7 high | left: puppy pen; right: tank wall | green-blue water light | bark, bubbles; water bowl and tie-up post |
| Rain City Cinema (plum, 3 floors) | marquee and upright sign | posters, popcorn machine | running bulbs, red floor | popcorn, a queue at 19:00 |
| Fog & Easel (butter, saw-tooth glass roof) | brush 3 long leaning on the wall | easel with **Mocha's newest painting** | north light goes blue, one lamp | Sol paints the window at rain |
| Spoke & Sprocket (brick, roll-up door) | a real bicycle on the wall, wheels turn in wind | repair stand, wall of wheels | work lamp on the stand | ratchet, bell; air pump outside |
| Evergreen (log, wide, big gable) | carved fir and smoke from the chimney | two furnished rooms, a lit hearth | the hearth is the light | fire crackle, saw from the yard |
| Lantern & Wick (blue, leaning, tiny panes) | twelve different lanterns under the eave | jars, candles, brass | keeper lights them one by one at dusk | match, small bell |
| Puget Pantry (butter, open front) | painted apple 2 across | slanted crates with leaves and prices, not balls | awning bulbs, milk fridge glow | doors slide; carts with wire sides |
| Puddle & Crumb (butter, narrow, tall chimney) | gold pretzel | bread steps, cake on a stand; empty with "sold out" after two | only Pippin's oven light, from 04:30 | warm steam, bell |
| Drizzle Threads (plum, bowed window) | button 1.4 across | three figures in the clothes on sale today | spots on the figures | needle light; scarves on a line |
| Fern & Moss (sage, glasshouse) | watering can that drips | ferns, terrariums | green glasshouse glow | drip, mist; pots on the steps |
| Pixel Pier Arcade (night blue, on planks) | our own pixel ghost, 2.4 high, two frames | rows of screens | pink and cyan, screens flicker | bleeps, coin; real boards on the pier (`P/st-arcade-far.png`: a brown slab) |
| Rain City Station | clock tower | arches, departures board, cases | clock and arches lit | chime, train |

## H. Order and budget

1. Section F (one day): the corners, paths, light and signs stop looking broken.
2. Kit and window stages on five fronts on Main Street (café, records, books, cinema, pets), then Mocha's door. Show the owner.
3. Pavement, kerb, closed street walls; the ends.
4. Mocha's house, Willa, pink and blue; library; station tower.
5. The other fronts, the lane behind, the lots, the Fogwell.

Draws: kit, goods and frames go into the existing vertex-colour batch per 36-unit cell (0 new), glass +1, tube lights into `PBM.win` (0), shared wall textures replace two or three private canvases per building (fewer materials). Triangles: about 1.6k a front, at most 6 in view, about 10k. I have not measured the current outdoor count here; check it before and after.

## Sources
- Purple pavement glass: [National Trust](https://savingplaces.org/stories/illuminating-the-path-forward-for-seattles-pioneer-square-prisms), [KQED](https://www.kqed.org/news/11791667/what-are-those-grids-of-glass-in-the-sidewalk-and-why-are-they-purple)
- Anhalt apartments: [Seattle landmark report, 1600 E. John](https://www.seattle.gov/documents/departments/neighborhoods/historicpreservation/landmarks/relateddocuments/desrptanhalt1600ejohn.pdf), [Wikipedia](https://en.wikipedia.org/wiki/Fred_Anhalt)
- The library's diamond net, station tower, bungalows, public stairs, alleys and rainbow crossings: my own knowledge, not looked up. Check a photo before modelling.
