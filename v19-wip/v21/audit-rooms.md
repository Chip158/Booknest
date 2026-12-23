# v21 audit: rooms and things

S = /tmp/claude-0/s/506499491324/scratchpad. P = /tmp/claude-0/s/506499491324/scratchpad/v21/pics-rooms.

Game looked at: `S/m7/v20b.html` (test copy `S/m7/test/`), save14, 22 Dec 2026, 13:00 and 21:00, portrait 520x900. Line numbers are from `S/m7/v20b.html`. M = how much it matters to a player (1-5). W = work (S, M, L).

Sheets to open first: `P/sheet-game1.png` to `sheet-game5.png` (what the player sees when he walks in), `sheet-c1` to `sheet-c8` (close up), `sheet-hf` and `sheet-home` (Mocha's house), `sheet-o1` to `sheet-o4` (street things), `sheet-night` (21:00), `sheet-pm` (what Mocha holds).

## The short answer

1. **The goods are not goods.** Six one-line shapes in `goods()` (line 3415) fill 13 shops: a plain box, a plain 8-sided can, a plain ball, a slab, a thin slab, a book without a title. The thrift shop, the pet shop, the yarn shop, the arcade prize wall and the seed shelf all sell the same coloured bricks.
2. **The rooms are floors.** I measured how much of each room's floor has nothing on it (0.1 grid, flat rugs not counted as things). See the table. Pike Place's stand-in is 91 % bare floor.
3. **Five rooms never got a dressing pass**: market, station, phones, bikes, cinema (no `RS[...]` recipe). They have flat walls, no wainscot, no windows, a white floor that burns out, and a lamp on a stick.
4. **Every shop has the same three giveaways**: one flat primary-colour rug, the same oversized brown doormat, the same brown "STAFF ONLY" door whose sign is squashed until nobody can read it.
5. **What Mocha holds is already at the right level** (`P/sheet-pm.png`: mug with rim, band and milk, pancake with butter, watering can, camera). That is the bar. A shelf 1 m behind him must not look ten times cruder than the mug in his hands.

| Room | Bare floor | Things standing in it | Draws in the room now (limit 80) |
|---|---|---|---|
| station | 92 % | 7 | 20 |
| **market** | **91 %** | 14 | 24 |
| lantern | 90 % | 5 | - |
| studio | 88 % | 8 | - |
| thrift, phones | 86 % | 8, 7 | - |
| library, Wendell | 85 % | 16, 14 | - |
| bookstore | 84 % | 7 | - |
| grocery, pet shop, arcade | 83 % | 12, 15, 9 | 16 (grocery) |
| cafe, nursery | 82 % | 19, 12 | 29 (cafe) |
| bakery, evergreen | 81 % | 5, 12 | - |
| threads | 79 % | 13 | 31 |
| records 76, bikes 71, town hall 67, cinema 62 | | 9, 5, 10, 6 | 18 (bikes) |

A cosy shop in this kind of game sits near 55-65 % bare, with a clear lane 1.4 wide. There is a lot of draw budget left: rooms use 16 to 31 of 80.

---

## A. The market (the owner's complaint, seen from inside)

### A1. The market hall is an empty beige box. M5 W L
- **See:** `P/g-market.png`, `P/market-wide.png`, `P/n-market.png`. Walking in you see: a flat red rectangle, beige tiles, a white slab with nine orange lozenges, a blank wall. 30 x 12 units, 14 things. The flowers, fruit and shelves are all off screen to the sides.
- **Should be:** a narrow, crowded arcade that people know at once. Make the hall three stalls deep on the first screen.
  - One long aisle, 2.2 wide, running left to right. Stalls on both sides, 1.1 high fronts, stepped displays rising to 1.9 at the back.
  - Dark green iron columns (r .12, cap .5 square) every 4 units, green beams at 4.2, bare bulbs under green enamel shades (r .34) every 1.5 along both stall fronts. Hang the fixtures low (3.0) so the light sits in the picture.
  - Floor: small worn terracotta-red tiles (0.35 square), with about 1 in 12 carrying a name in cream letters. Use the town's own people ("JUNIPER", "MABEL & BASIL", "FOR WENDELL"). Mocha can find his own tile.
  - Overhead signs, painted wood and neon: FRESH FISH, FLOWERS, HONEY, PRODUCE, a big round clock in the middle.
  - A bronze piggy bank as big as Mocha at the entrance (own design: a pig in a rain hat). Coin slot, polished snout. He rubs the snout, he can drop a coin, the coins go to the Town Fund.
  - Crates, hoses, a floor drain, wet patches by the fish, paper on the floor by the flowers.
- **Code:** `LAYOUTS.market` line 4202-4208; no `RS.market` exists (add one after `RS.lantern`, line 3809); shell `shop()` through `market()` line 4564.

### A2. The fish counter is nine orange lozenges on a white slab. M5 W M
- **See:** `P/market-fish.png`. `SPH` scaled .4/.12/.15, no head, no tail, no eye, no ice, no price. The slab burns out white.
- **Should be:** the hero of the building.
  - A tilted bed of crushed ice (6 x 1.6, front .85, back 1.5, a lumpy grid mesh in two pale blues, 400 triangles).
  - Whole salmon, 0.9 long: tapered body, silver belly, blue-grey back, tail fork, one eye, gill line (one lathe or 60-triangle mesh, 14 instances, laid overlapping like tiles). Then pink fillets with white lines, 6 orange crabs with legs, a pile of mussels, prawns, lemon halves, parsley.
  - Yellow price cards on sticks, hand lettered (KING 24, CRAB 18, "I WAS FLYING YESTERDAY").
  - The toss. A small one exists (`tToss` 13045): every 2.5 to 4 minutes Gus throws one salmon 3.4 units out and it flies back to him; nobody catches it. Make it the show: a customer orders, Gus shouts, the salmon flies 4 units to a partner behind the counter, he catches it in white paper, people clap, ice scatters. Mocha ducks. Once a week he tries to catch one.
  - Sound: shouted order, slap on ice, hose.
- **Code:** line 4206 (`for k<9`), counter colours in line 4202 (`col:'#f4f1ea',top:'#e0f4ff'`).

### A3. Flowers are bowling balls in buckets. M5 W M
- **See:** `P/market-c1.png`: four balls of radius .18 pushed into each other on a solid blue drum. No stems, no leaves, no water. The buckets have a closed top.
- **Should be:** a flower stall 5 units long: two steps of open white buckets (rim, dark inside), each holding one kind.
  - Six flower heads made once and instanced: tulip (6 petals closed), dahlia (3 rings of petals), sunflower, daisy, lavender spike, eucalyptus leaf. 30-60 triangles each, on thin stems of uneven height, 9-14 per bucket.
  - Bouquets wrapped in white paper cones standing in front, ribbon, roll of paper, scissors, a chalk card.
  - He can choose a bouquet; it shows in his hand and then in a jar at home for four days, and droops on the last.
- **Code:** line 4207 (`kind='bucket'`). The same balls stand outside in `market()` lines 4568-4569 and in `PIECE.produce` line 3425.

### A4. Fruit is one ball per kind, floating in rows on a plank. M4 W M
- **See:** `P/market-prod.png`, `P/market-fruit.png`, `P/groc-produce.png`. Apples, oranges and lemons are the same sphere in another colour. They stand 8 cm apart on a solid brown box. A diary line even says "Admired a pyramid of Washington apples. A very tidy pyramid." There is no pyramid.
- **Should be:** tilted crates lined with green paper; real pyramids (5+4+3+2+1 rows). Apple with dimple, stem and a red-gold blush; pear; lemon with a tip; bunch of carrots with leaves; leek; pumpkin (`pumpkinG()` is already good); cabbage; mushrooms in a basket; honey jars with light in them. Paper price flags. Make the shapes once and use them in the market, the grocery, both street stalls and Mocha's pantry.
- **Code:** `goods()` style `'fruit'` line 3417, `PIECE.produce` line 3425.

### A5. A flower stall stands right in front of the market's front door. M4 W S
- **See:** `P/o-mktfront.png`, `P/o-mktdoor.png`. The third of the five street stalls is at x 0, the door is at x 0. You look over a plank with six balls into the hall. The awning hides the wreath and half the door.
- **Should be:** an open entrance 4 wide under the big sign, stalls left and right of it. Move the stall loop to x -12, -7.2, +7.2, +12.
- **Code:** `market()` line 4568, `const x=-12+i*6`.

### A6. Signs are cut off or stretched. M4 W S
- **See:** `P/market-wide.png`: "FRESH FISH" loses the F and the H; the letters are stretched to twice their width. `P/g-station.png`: "TICKETS" is cut by the frame. `P/grocery.png`: FRESH COLD stretched.
- **Should be:** every sign drawn at its real proportions. `artFit()` (line 4227) already does it; only the newer shops use it.
- **Code:** `artTxt` (3412) calls at lines 3459, 4173, 4208.

---

## B. The goods kit (one job, thirteen shops)

### B1. `goods()` boxes: every shelf in town is a rack of toy bricks. M5 W L
- **See:** `P/thrift-shelf.png`, `P/thrift.png`, `P/pet-shelf.png`, `P/grocery.png`, `P/nur-table.png` (back shelf), `P/arc-claw.png` (prize shelf), `P/thr-shelf.png`. The same random box .2-.3 wide in one flat colour out of `GOODC`.
- **Should be:** a goods kit with one shared label atlas (1024 x 512, 32 cells of drawn labels with the town's own brands: "Drizzle Oats", "Ferry Wake Tea", "Moss & Co. Soap", "Hank's Pancake Mix"). One extra draw per room. Bevelled shapes, 24-60 triangles:
  - **Grocery:** cereal box, flour sack with a folded top, milk carton, tin with label and lid, bottle, egg box, bread in paper, jam with a cloth lid.
  - **Thrift (Second Story Thrift):** teapot, stack of plates, hat, old camera, lamp without a shade, suitcase with straps, clock, snow globe, framed picture, toy bear with one ear, board game, pair of boots. Nothing matches; nothing repeats within one shelf.
  - **Pet shop:** kibble bags, tins with a paw, ball, bone, rolled lead, small bed, bird seed, brush.
  - **Yarn and cloth (Drizzle Threads):** yarn balls and hanks in cubbies by colour, folded jumpers with a visible fold, bolts of plaid, hat boxes.
  - **Arcade prizes:** plush animals, slinky, yo-yo, big toy car, lava lamp, ticket numbers.
  - **Nursery seeds:** packets with a drawn flower in a wire rack.
- Rule: groups of 3-7 of one kind, then a gap, then the next kind. One empty place per shelf. A small price ticket on the board edge.
- **Code:** `goods()` line 3415-3418, called from `PIECE.shelf` 3421, `gondola` 3427, `table` 3426.

### B2. `goods()` jars: 8-sided cans without lids, labels or contents. M4 W S
- **See:** `P/groc-shelf.png`, `P/stu-shelf.png`, `P/market-shelf.png`, `P/nur-caul.png` (left), `P/neigh-kitchen.png`. In the art shop paint pots are sealed drums as big as a head; in the market it is meant to be jam and honey.
- **Should be:** a 12-sided glass jar (.09 r, .24 h) with a lid, a paper label and coloured contents to 80 %; paint tubes and brushes standing in tins for the studio; terracotta pots stacked rim in rim for the nursery.
- **Code:** line 3418.

### B3. The things for sale stick out of the bricks. M4 W S
- **See:** `P/thrift-shelf.png`: a teapot half inside a teal box, a roller skate cut through an orange box. `P/thr-shelf.png`: a wooden bed and a purple scarf rack pushed through boxes. `P/stu-shelf.png`: camera between drums, a picture floating before a jar. `P/groc-fridge.png`: a fish on a board hanging on a white wall.
- **Why:** shops pour filler over the whole shelf, then the catalog puts today's stock at the same places.
- **Should be:** leave the display places empty when the filler is laid. Stand each item for sale on its own small riser with a card, so a player sees what he can buy.
- **Code:** `PIECE.shelf` line 3421-3422 pushes the display places `S` onto the same board it just filled; `lyPut` line 3442; stock from `catStock0` line 15066.

### B4. Doll furniture stands on shop counters. M3 W S
- **See:** `P/cafe-bar.png`: a bistro table and a chair, both the size of a cup, on the cafe's bar. `P/thr-shelf.png`: a bed the size of a shoe box. `P/evergreen.png`, `P/arcade.png` (a grey boulder: a bean bag, on the air hockey table).
- **Should be:** big things never shrink onto a table. Show them full size on the floor (a "furniture corner" place of 1.4 x 1.4 per shop), or as a framed card on the wall with a drawing.
- **Code:** `catStock0` 15066 / the three counter places in `layoutRoom` line 3457 (`maxW: c.w*.28`).

### B5. Clothes are slabs on a rail. M4 W M
- **See:** `P/thrift-rack.png`, `P/g-threads.png`. `box(.14,.62,D*.8)`: no shoulders, no sleeves, no hangers. In the clothes shop, where he picks his outfit. The four dressed stands behind them are at a much better level.
- **Should be:** a wire hanger with a hook, a garment with sloped shoulders and two sleeves (70 triangles), three lengths (shirt, coat, dress), hem at slightly different heights, plaid and stripe from the vertex checker the wardrobe already uses, one sleeve pulled out. Hats on top of the rail, shoes below.
- **Code:** `PIECE.rack` line 3430, `PIECE.wrack` line 3432.

### B6. Records are coloured strips. M3 W S
- **See:** `P/rec-crate.png`. One comb of 40 identical slabs, the first one a blank ochre square.
- **Should be:** 6 divider cards with letters or genres (JAZZ, RAIN, FERRY DISCO), covers tilted at slightly different angles, the front cover of each block with real art (the shop already draws sleeves: "Rainy Lo-Fi", "City Pop Drizzle" on the counter). One sleeve half pulled out. When Mocha flips, two sleeves move.
- **Code:** `PIECE.bins` line 3423.

### B7. Books have no life. M3 W S
- **See:** `P/book-table.png`: thick coloured bricks on edge down the middle of the table, no pages, no titles. `P/bookstore.png`. The wall cases (`HERO.bookcase` 3551) are finer.
- **Should be:** on the table: flat stacks of three, one open book, one on a stand with a face-out cover, a card "Mabel's picks". On the shelves: a gold line or title bar on every second spine, cream page tops, a gap with a leaning book, face-out covers at eye height, a ladder on a rail.
- **Code:** style `'books'` line 3416; `LAYOUTS.bookstore` island line 4147.

---

## C. The same four faults in every shop

### C1. The floor is the picture. M5 W M
- **See:** every game view in `P/sheet-game1.png` to `sheet-game4.png`. The lower 60 % of a phone screen is planks.
- **Should be:** bring things to the player. Move islands into the lower half of the frame; add two low pieces near the door (a table with today's things, a bench with a coat on it, a basket, an umbrella stand with wet umbrellas, a cat). A lane of 1.4 stays free. Or make the largest rooms smaller: station, market, grocery and Mocha's house have more room than furniture.
- **Code:** `LAYOUTS` 4127-4214, 4270-4392; check with `layoutLint()`.

### C2. One flat primary rug per shop. M4 W S
- **See:** `P/g-market.png` (red), `P/grocery.png` (green, 3 x 9), `P/arcade.png` (cyan), `P/studio.png` (blue), `P/petstore.png` (pink), `P/lantern.png` (yellow), `P/g-threads.png` (purple). They look like missing textures. The inner field the code draws (`scale.y=.5`) is sunk below the outer one, so the border was never visible.
- **Should be:** six woven rugs on one 1024 x 512 atlas (plaid, braided oval, kilim stripe, worn oriental, fish-scale, sheepskin), with a border and fringe, 80 % of today's colour strength, a soft edge and one corner curled. The station gets no red carpet at all.
- **Code:** `layoutRoom` line 3448.

### C3. The same huge brown doormat at every door. M3 W S
- **See:** all game views; in the market and the station it is 4 units wide. It is the nearest thing to the camera in the whole game.
- **Should be:** 1.4 x .8, coir texture, a different word or picture per shop (a cup, a paw, "WIPE YOUR HOOVES", a crescent), wet footprints on rainy days, two pairs of boots next to it.
- **Code:** line 3449.

### C4. STAFF ONLY: unreadable sign, blank door. M4 W S
- **See:** `P/cafe.png`, `P/g-phones.png`, `P/g-station.png`, `P/records.png`. The word is a black bar with a yellow smear. The door is one brown box with a yellow cube. In 12 shops it stands in the middle of the back wall. In the record shop it also cuts the third poster.
- **Should be:** draw it with `artFit`. A panelled door with frame, a round window or a coat hook, one shop-specific thing on it (calendar, apron, dartboard), ajar when the keeper is in the back.
- **Code:** `layoutRoom` line 3458-3459.

### C5. Burnt-orange rooms. M4 W S
- **See:** `P/cafe.png`, `P/bookstore.png`, `P/library.png`, `P/g-townhall.png`, `P/g-fogwell.png`, `P/g-neighbor.png`. Floor, walls, counter and shelves are the same red-orange. You cannot tell the cafe from the bookshop, and orange people (fox, red panda) sink into it. The herringbone is laid as a stair pattern with black ticks, it does not read as herringbone (`P/fog-far.png`).
- **Should be:** one floor colour per room, below 45 % saturation as the round 3 "honey" floor already proves. Cafe: dark walnut boards + sage green wall. Bookshop: grey-brown herringbone + deep green shelves. Library: pale oak + slate. Town Hall: keep the red-brown, add a stone border. Wendell: honey boards + cream wall.
- **Code:** `rsFloorMat` line 3515-3519 (`INT.chestnut`), `INT.plaster` line 3495.

### C6. White floors that burn out. M4 W S
- **See:** `P/g-phones.png`, `P/g-bakery.png`, `P/g-station.png`, `P/n-station.png` (21:00, worse). Tile lines vanish; the counter tops lose their edges (`P/sta-desk.png`).
- **Should be:** darken the base tile to about 75 % lightness (bakery: cream-and-sage checker; phones: soft lilac-grey; station: worn cream and green encaustic tile), and pull counter tops from `#fff6e6/#fbf6ff` down to `#d8cbb8`. The round 3 soft knee (`rmKnee`) exists but is not used here.
- **Code:** `LAYOUTS.bakery` 4271, `phones` 4357, `station` 4384; `rmKnee` 3757.

### C7. Lamp cones hang in front of faces. M3 W S
- **See:** `P/g-bikes.png` (a black rod through Kip's face), `P/g-bakery.png` (rod through the menu), `P/g-threads.png`, `P/cafe.png`, `P/petstore.png`. Shades are white cut-off cones with 12 sides, all alike in 8 shops.
- **Should be:** a lamp between the camera and a person fades to 25 % (the lamp posts outside already do it: `polOccTick`). Different shades per shop: green enamel (market), paper globe (studio), Tiffany (bookshop), bicycle wheel with bulbs (bikes), fish trap (market).
- **Code:** `L.pend` line 3460; `rmDropPend` 3723; `polOccTick` 20956 is the model for the fade.

### C8. Every painting in town is two or three rectangles. M2 W S
- **See:** `P/studio.png`, `P/petstore.png`, `P/arcade.png`, `P/evergreen.png`: the same red-square-on-navy picture hangs in at least five rooms. Record posters: a black circle and a white bar, three times (`P/records.png`). Easels in the art shop: random circles (`P/stu-easel.png`).
- **Should be:** 24 small paintings in one atlas (512 x 512): ferry at dusk, the mountain, an umbrella, a fern, a salmon, a cat in a window, a ghost by candlelight. Gig posters with an invented band and a date from the calendar. On the easels: the view from the window, half done, a new one every day.
- **Code:** `rsFrame` 3605, `artPoster` 3413, `PAINT` 5647, `HERO.frame` 3561.

---

## D. Room by room (what is special about each, and missing)

### D1. Cafe: the sofa is a shelf, and there is no coffee machine. M5 W S
- **See:** `P/cafe-sofa.png`: a white board covers the whole seat of the pink sofa. The plaid stripes are drawn as full plates through the sofa. `P/cafe-bar.png`: the "espresso machine" is a blank white box, `P/cafe.png` right; the four round tables are white glare on a drum.
- **Should be:** stripes as thin bands on the front, or a plaid from the checker colours. A real espresso machine as the hero: 1.2 x .8 x .7, copper boiler dome with an eagle-shaped, no-brand ornament (use a heron), two group heads, steam wand, gauge, cups warming on top, steam and hiss when Juniper works. Grinder, syrup bottles, jar of biscotti, tip jar, milk jug, a queue of paper cups with names on them ("MOCHA").
- **Code:** `HERO.sofa` line 3545-3546 (`P.B(w+.02,.035,.84,0,y,0,1)` for y .24/.5/.9); coffee machine line 4134; tables `HERO.bistro` 3554.

### D2. Grocery: the cold wall is blank. M4 W M
- **See:** `P/grocery.png`, `P/groc-fridge.png`. 14 units of one pale slab. Two small items hang on it.
- **Should be:** five glass doors with chrome handles and dark insides lit from above, three shelves of milk, juice, butter, cheese, eggs, frost at the corners. One door stays open with cold mist when somebody stands there. A freezer chest with ice pops in front.
- **Code:** `PIECE.fridge` line 3434; `RS.grocery` 3761.

### D3. Library: no library. M4 W M
- **See:** `P/library.png`, `P/lib-table.png`, `P/lib-desk.png`. Two empty tables with green oil drums as stools. Computers: a black board on a pole before a black wall. No reading lamps, no catalogue, no people corner. Outside it is a glass tower; inside it is a brown box with church windows.
- **Should be:** Seattle's Central Library is steel diamonds, slanting glass and one bright yellow escalator. Do that in the town's own way: the back wall becomes a slanting diamond lattice of glass (lines .12 thick) with grey daylight; one bright yellow stair or slide; red-orange meeting nook; a book spiral. Then long oak tables with green glass lamps (`fxBanker` exists), wooden armchairs, open books, a globe, card drawers, a children's round rug with cushions, a returns trolley, a sleeping reader. Mocha keeps a favourite chair and a bookmark in one book that moves forward.
- **Code:** `LAYOUTS.library` 4209-4214, `RS.library` 3639.

### D4. Station: a white floor, two benches and a clock that is always at four. M4 W M
- **See:** `P/sta-far.png`, `P/g-station.png`, `P/n-station.png`. The clock shows 4:00 at 13:00 and at 21:00. The keeper's story is that his watch is never wrong. 92 % of the floor is empty.
- **Should be:** real hands on all clocks (also on the cupola, line 4547: drawn at four o'clock too). A waiting hall like King Street Station: white coffered ceiling band, green and cream mosaic floor with a compass rose, brass chandelier, oak double benches with a newspaper, a split-flap board that flutters, luggage cart with trunks, a rack of folded maps, lost-property shelf with one glove (story hook), hot chestnut smell of the kiosk.
- **Code:** `LAYOUTS.station` 4384-4395, clock at 4395 (`artPlane` with fixed hands), `INTERIORS.station` 4546.

### D5. Cinema: you cannot see the screen, and the projector is a black box in the air. M4 W M
- **See:** `P/g-cinema.png`: first view is a red rug, a fence, box seats; the screen is cut off at the top right. `P/cin-seats.png`: seats are two boxes each; the backs flicker where they touch the base. The projector is a black block at head height over the door in the fence.
- **Should be:** lower the camera and aim at the screen here (the film is the hero). Rounded velvet seats with arms and cup holders (120 triangles, instanced 18 times), brass row numbers, aisle lights, gold proscenium with a scalloped curtain that opens, popcorn on the floor. Projector inside a small booth window. The lobby: a glass popcorn wagon with red wheels, candy jars, a ticket roll, velvet ropes, posters of the films in the programme.
- **Code:** line 4180 (seats), 4182 (projector), 4185 (popcorn), camera `polRoomDist` 20257 and the `inCam` wrap 20260.

### D6. Pet shop: fish are cones, tanks are empty boxes. M4 W M
- **See:** `P/pet-tanks.png`: four coloured cones and air. No gravel, no plants, no water line. `P/pet-pens.png`: a clay-red poodle of balls in a bare tray. The pens have no straw, bowl or name.
- **Should be:** tanks with gravel, three plants, a small castle, a light bar, bubbles, caustic light on the wall. Fish 0.2 long: body, tail that swings, fin, eye (24 triangles, instanced). Pens with straw, water bowl, blanket, chew toy, name board ("GUS, 2, likes thunder"). Animals react: come to the edge, tilt the head. The animals themselves belong to the character team's rebuild.
- **Code:** 4160-4161 (tanks), 4162-4163 (pens), `makePet` 6127.

### D7. Arcade: four black cupboards. M4 W M
- **See:** `P/arc-cab.png`: a black box with random coloured squares on it, no buttons, no joystick, no marquee. `P/arc-claw.png`: seven balls on a pink block; the glass and the claw cannot be seen. `P/arcade.png`.
- **Should be:** a cabinet profile (side panel shape with a slanted screen, 180 triangles), lit marquee with an invented game title (RAIN DODGER, FERRY RUSH, SALMON RUN), joystick ball, six buttons, coin door, side art. The screens show a simple moving game (one 128 x 96 canvas shared by all, 6 frames a second, only when near). Claw machine: steel frame, chrome claw that moves when he plays, plush ghosts and orcas (the same as the prize wall). Skee-ball lane, change machine, tickets on the floor.
- **Code:** cabinets 4197-4198, claw 4199, table 4200.

### D8. Studio: puddles of paint are floating discs. M3 W S
- **See:** `P/studio.png`, `P/stu-easel.png`: thick 10-sided coins lie on the rug.
- **Should be:** paint splashes in the floor texture, brushes in tins, a stained apron on a hook, a still life on a stool (pears and a rain boot, as the diary says), drying canvases leaning at the wall, a tall north window, a drop cloth instead of the blue rug.
- **Code:** 4193 (`cyl(rand(.15,.35)...)`), easels 4191, `LAYOUTS.studio` 4188.

### D9. Nursery: plants are stacked green plates. M4 W M
- **See:** `P/nur-table.png`, `P/nur-planter.png`: balls and squashed balls in pots; one green boulder with two toy mushrooms in a drum. The new catalog plants in the same room are clearly better.
- **Should be:** eight real leaf shapes from flat, slightly bent leaves (monstera, fern fronds, string of pearls, cactus with flower, orchid, snake plant, herb box, fir seedling), 60-150 triangles, wind sway. Hanging baskets, a mist sprayer, seed drawers, a potting bench with spilled soil, wet floor by the tap, glass roof light. Cauldron: a brick hearth under it, ladle, herbs drying above, soft foam; not a flat neon green disc (`P/nur-caul.png`).
- **Code:** `b13Pot` 4244, `LAYOUTS.nursery` 4295-4308 (planters 4301, cauldron 4304).

### D10. Evergreen Home & Hearth: the fire burns on the floor outside the stove. M4 W S
- **See:** `P/eve-hearth.png`: a yellow square hangs on the stove front and a heap of cones burns on the planks before it. `P/eve-living.png`: a ladder shelf stands inside the sofa. The armchairs flicker at the corners (two boxes in the same plane). `P/evergreen.png`: the workshop is one blank orange board.
- **Should be:** flames inside the firebox behind a barred door with a glass pane; ladder shelf beside the sofa; rounded cushions. Workshop: bench with vice, planes and saws on a pegboard, half a rocking chair, curled shavings, sawdust in the light.
- **Code:** 4338 (stove), hearth point `lx:7.7` 4342 with the flame cones at 13726; display place `lx:-7.9` 4331; partition 4318.

### D11. Lantern & Wick: the most magical shop has cubes and balls on shelves. M4 W M
- **See:** `P/lantern.png`, `P/lan-wall.png`: 24 white and yellow balls, cubes and cones. Thick dark beams cover a third of the picture; daylight falls through the wall as a grey grid.
- **Should be:** stained-glass lanterns in 6 shapes with lead lines and coloured light on the wall, paper stars, a carousel lamp that turns, a jar of fireflies, a lighthouse lamp, wax drips, dipping frames with rows of candles, matches, melted wax pots on a small stove. Beams fade when they stand before the player. At night this must be the one room people come back to.
- **Code:** `PIECE.lampwall` 4231, `LAYOUTS.lantern.fn` 4345-4355.

### D12. Phones: tablets as big as torsos, a wall of blank cards. M2 W S
- **See:** `P/pho-table.png`, `P/pho-pegs.png`, `P/g-phones.png`.
- **Should be:** phones half as big on small cork stands with cables, cases with drawings (fern, orca, moon), a repair corner with tiny screwdrivers and a magnifier lamp, a demo phone that rings, stickers, a phone booth for retro charm.
- **Code:** 4357-4369, `PIECE.pegs` 4235.

### D13. Bikes: good bikes, bad helmets, blank price cards. M2 W S
- **See:** `P/bik-row.png`: the basket is a closed wooden crate that cuts into the wheel; the price cards have no price. `P/bik-helm.png`: half balls with a black bar in front.
- **Should be:** woven open basket above the wheel, brake cables, chain guard, price and name on each card ("THE PUDDLE 240"). Helmets with vents and straps. Wheels hanging from the ceiling, pump, oil stains, tyre rack, a repair log, a sleeping dog.
- **Code:** `makeBike` 3361-3380 (basket 3375), `PIECE.helmets` 4239, `LAYOUTS.bikes` 4370.

### D14. Bakery: bread is potatoes. M4 W M
- **See:** `P/bakery-case.png`, `P/g-bakery.png`. Plain ellipsoids and a pie whose filling is a flat disc; the crust bottom shows triangles. The bread wall is brown bricks. The takeaway window glows yellow.
- **Should be:** loaf with three cuts and flour, baguettes in a basket, croissant (curved, 5 segments), cinnamon roll with a spiral, pie with a lattice, layered cake under a glass dome, tray of cookies with one missing. Steam at 6 in the morning, sold-out cards by noon (Pippin's story). An oven with a glowing door behind the counter, flour dust, rolling pin.
- **Code:** case 4275-4277, shelf 4272.

### D15. Town Hall: the model town is a tray of building bricks. M3 W S
- **See:** `P/th-dio.png`: plain boxes on a flat green sheet; the brass rail runs through the plate "RAIN CITY in miniature".
- **Should be:** the one object every player wants to bend over. Each block gets its roof shape and colour, tiny trees, the Needle, the wheel, a train that runs, water, lights at night, a tiny ghost on the spot where Mocha really is. Move the plate below the rail.
- **Code:** `b38DioBuild` 5147-5153, plate 5172.

### D16. Wendell's house: boxes, and the fireplace is a grey slab. M3 W S
- **See:** `P/neigh-fire.png`, `P/neigh-bed.png`, `P/neigh-kitchen.png`. Chairs are boxes with a white tile as cushion, the pillow is a block, a red board stands before the bed as "curtain", the pot is a bucket.
- **Should be:** the friend's home must be the warmest place in town. River-stone fireplace with uneven stones, worn leather armchair with a blanket over it, two mugs, checkers board in play, fishing rods, photos of the two of them (polaroids he already takes), slippers by the fire, a quilt with soft edges.
- **Code:** `LAYOUTS.neighbor` 4457-4510.

---

## E. Mocha's house

### E1. A window hangs in the middle of the room. M5 W S
- **See:** `P/home-window.png`, `P/g-home.png` (left), `P/n-home.png`. In the empty house the wall between kitchen and living room is hidden with the furniture, but its arched window glass stays: a tall picture of houses standing free in the air. This is a bug every new player sees on day one.
- **Fix:** hide the glass with its wall, or better keep the wall. It is mesh `rmGlass`, made at line 3705; unlike the wall it has no `b12` mark, and the empty-house switch `nestVis` (17400) only hides meshes that have it. The glass of the other windows sits in a second mesh and must stay.

### E2. The radio floats on the wall. M4 W S
- **See:** `P/home-radio.png`. The gift from his parents hangs at desk height without a desk.
- **Fix:** stand it on the floor beside his blanket (or on the moving box) until he owns a desk; then on the desk. `radioMesh` line 16981-16983 sets a fixed place (-1.55, 2.25, -6.3).

### E3. On day 14 the house is still a dark warehouse. M5 W M
- **See:** `P/home-far.png`, `P/home-kitchen.png`, `P/home-bath.png`. 28 x 14 units with one chair, one lamp, two flat green blocks (the "floor cushions"), a plant. The kitchen corner and bathroom contain nothing but a dado as black as a hole. The drawing pinned up in the kitchen hangs across the window (`P/home-window.png`).
- **Should be:** emptiness as a story, not as a void. While he has little: use one room only, the other doorways closed off with dust sheets he takes down one by one. In that room a nest: patched blanket tent with fairy lights, a stack of moving boxes with his handwriting (KITCHEN?, SOCKS, DO NOT OPEN (crying)), a candle in a jar, one mug, chalk outlines on the floor where furniture will go. Paint the dado two steps lighter (`#3a2a22`, line 4641, to about `#6a4a38`). Something small must arrive every day of the first week.
- **Code:** nest set lines 4521-4531, `rmHomeWall` 19967, `NEST_FRESH` 2016, `nestVis` 17400.

### E4. The furnished house: beds, sofa, tub and stove are crates. M4 W M
- **See:** `P/hf-bed.png`, `P/hf-living.png`, `P/hf-bath.png`, `P/hf-kitchen.png`, `P/hf-game.png`. The pillow is a brick. The sofa cushion is a brick. The bath is a box with six grey stones on a blue tile. The kitchen is a white plank and a black cube with four orange coins. The computer screen is twice as wide as the player.
- **Should be:** soft shapes, because he is soft. One bevelled box helper with sagging middle (`rbox`, line 2939, exists) for cushions, mattress and pillow; quilt with folds that hangs down; claw-foot tub, foam that moves, rubber duck; kitchen with an enamel stove, kettle, hanging pans, open shelf with mugs, fridge with magnets and his drawings. The computer half as big, with a sticker.
- **Code:** kitchen 4646, living room 4652, bedroom 4665, bathroom 4672, study `rsHome` 3819.

### E5. The blanket, the box, the bed must be used. M4 W M
- He sleeps, bathes and cooks at these. When he lies down, the blanket should rise over him, the pillow dent, the water ripple. Today he hovers over a brick.
- **Code:** `moSurf`, `moS` in LIFE-1 (19176-19240).

---

## F. Things in the streets

### F1. Boats: a triangle on a box, a stack of boxes. M4 W M
- **See:** `P/o-sail.png`: hull is a box 1.2 x .6 x 4, the sail is a flat cone. `P/o-ferry.png`: three boxes and a pipe. No windows, no bow, no car deck. The ferry is Seattle's most loved sight and Mocha rides it.
- **Should be:** a white and green double-ended ferry with rounded ends, an open car deck with a dark mouth, two rows of windows that glow at dusk, a pilot house at each end, railings, life rings, a funnel stripe, wake, gulls, horn at the full hour. About 1,800 triangles, 2 draws. Sailboats with a curved hull, mast, main and jib with belly, coloured spinnaker on Sunday, lean and bob. Add 3 kayaks and a tug.
- **Code:** 5847 (ferry), 5849 (sails), `dock()` 4596.

### F2. Winter market stalls: the roof hides the goods. M4 W S
- **See:** `P/sheet-o1.png`. The dressing (bow, garland, hearts) is rich, but a second row of flat octagon lights (they are unlit grey by day) and big hearts hang exactly between your eyes and the counter. The goods behind: 5 cups, 6 hats, 10 balls, 4 discs, 8 sticks. The same six gingerbread hearts hang on every stall, the candle stall too. No keeper by day.
- **Should be:** lift bulbs and hearts to the eave (y 2.15 or higher), hearts only on the gingerbread stall. Fill the counters in two steps: copper cocoa kettle with ladle and steam, paper cones over a glowing pan, mittens on pegs, glass birds and stars that sparkle, iced houses, honeycomb and candle pairs hanging from their wicks. A keeper, or a sign "BACK AT 4:30" with a bell.
- **Code:** `w1Stall` 21097-21127; hearts 21105 and 21108, goods 21114-21123, bulbs 21125 (`gy-.3`).

### F3. Street stalls at the market: a brown crate and six balls. M5 W M
- **See:** `P/o-mkt1.png`, `P/o-mkt2.png`, `P/o-mktfront.png`. No legs, no slats, no price. The same six balls on all five.
- **Should be:** use the flower and fruit kits of A3 and A4. Wooden trestle with a cloth, stepped crates, a scale, paper bags, a hand-painted board, a stool, a cat below. Awning with a valance and a pole hook. In winter: citrus, kale, wreaths, holly, tulips forced in February.
- **Code:** `market()` 4568-4570; the grocery's crates outside: `grocery()` 4718.

### F4. The town square cart is empty all winter. M3 W S
- **See:** `P/o-cart.png`. Wheels are dark 12-sided plates without spokes. A bare white top (pumpkins are taken away after November).
- **Should be:** spoked wheels and a cargo for every season: roses and tulips, cherries, lemonade, pumpkins, chestnuts, wreaths.
- **Code:** `kCart` 4976-4979.

### F5. Cafe terraces: a drum with a lid, chairs with black boards. M3 W S
- **See:** `P/o-cafe.png`, `P/o-bakery.png`. The table's skirt hangs like a lampshade; the coffee cup is a stump. Nobody wipes snow off: ground white, table clean.
- **Should be:** round marble top on a cast-iron foot, curved cane chairs (the `windsor` hero is close), a sugar jar, a small vase, crumbs with a sparrow. In snow: a round white cap on the table, and one clean chair.
- **Code:** `kBistro` 4971-4973.

### F6. The jukebox in Lantern Square. M3 W S
- **See:** `P/o-juke.png`: an arch, one pink tube, a tan board, two grey sticks. It is a thing he uses and it plays the town's music.
- **Should be:** bubbling colour tubes, a window with a record that turns, chrome grille, song buttons with tiny titles, a coin slot. Lights beat with the music (`BEAT` exists).
- **Code:** `plazaB` lines 5297-5300.

### F7. Benches all alike. M2 W S
- **See:** `P/o-prom.png`, `P/sta-bench.png`. A plank, a plank and two black blocks, in the park, on the promenade, at the Needle, in the station.
- **Should be:** slats with gaps and curled iron arms; brass plate with a dedication (one line of town lore each: "for Barnaby, who waited"). Promenade ones face the water with a gull post. Snow on the seat until somebody sits. This is where players stay longest (sit a while).
- **Code:** `SQUARE.bench` 5286, `kBench` 4966 (better: use it everywhere).

### F8. Shop mailboxes, racks, hours boards stand in each other. M2 W S
- **See:** `P/o-rack2.png`: the OPEN sign's post grows out of the bike rack at the cafe. `P/o-mbox.png`: the mailbox stands behind a lamp post.
- **Fix:** move the rack .9 along the wall. **Code:** `b11Props` racks 5838-5842.

### F9. The glass conservatory: green boulders behind plastic. M4 W M (landmark team may own the outside)
- **See:** `P/o-conserv.png`. You cannot go in. A pale box with nine giant balls that stick out through each other.
- **Should be:** white iron ribs, palm, banana leaves, agaves, orchids, a small pond, warm mist on the panes in winter. Let the player in: the warm green place when it snows is a strong contrast.
- **Code:** `conservatory` 4606-4612.

---

## G. Things Mocha holds (`P/sheet-pm.png`)

Good enough to keep: mug, pan, watering can, basket, popcorn, plate, camera, notepad. Small faults:
- **Ukulele** (`P/pm-uke.png`): two lumpy eight-sided balls, one thick white string. M3 W S. Make a flat figure-eight body (shape + bevel), four strings, tuning pegs; the hand must strum. Line 19222.
- **Brush and broom** (`P/pm-brush.png`, `P/pm-broom.png`): the brush is out to the side, mostly hidden behind the hand; the broom's stick is broken by the glove. M2 W S. Line 19228 (`moPR`).
- **Book**: blank purple cover with a five-sided blob. Give it six covers from his real reading list. M2 W S. Line 19211.
- **Record**: the same orange sleeve for all albums; use the art of the record he plays. M2 W S. Line 19223.
- **Envelope**: the bottom corners are eaten by his hands. M1 W S.
- **Missing:** a tote bag when he comes home from shopping, an umbrella in rain, the bouquet, a baguette under the arm, gum at the gum wall, a fish wrapped in paper.

---

## Order I would build it

1. **Two days of quick wins (all S):** E1, E2, D1 sofa, D10 fire, A5, A6, C2, C3, C4, C6, B3, B4, D4 clock.
2. **The goods kit** (B1, B2, B5-B7 with A3, A4 shapes): label atlas + about 45 small shapes, instanced. It lifts 13 shops, both street markets and Mocha's kitchen in one go.
3. **The market hall** (A1, A2) as the showpiece.
4. **Mocha's house** (E3-E5).
5. **One hero per room**: espresso machine, popcorn wagon, claw machine, model town, stained-glass lanterns, aquarium wall, oven, card catalogue, split-flap board, ferry.
6. **Empty floor** (C1) with a new target: bare floor 65 % or less in the frame you see on entering; add it to `layoutLint()`.

Budget: rooms use 16-31 draws now. Kit + atlas + rug atlas cost +3 draws a room. Reuse `BAKEMI` and one label material, so no new shader programs beyond one. Limits I would set: 80 draws a room, 120k triangles.

## How sure I am
- Every flaw above was seen in a picture listed there, except E5 and the "missing" list in G (judged from code and from play design).
- Bare-floor numbers come from the game's own list of furniture boxes (`p.lay`), so tables count as filled floor and things off the ground do not. Seats of the cinema count as one block.
- The furnished house was shown by switching the empty-house flag off in the test copy (`S.v2fresh=0`); a real save grows into it piece by piece.
- Not looked at: the cabin after moving day with bought furniture (the catalog furniture is a separate, better kit), floors 2-5 of the Fogwell, Willa's cottage (no inside), rooms on trips.
