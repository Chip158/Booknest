# The market and the gum wall: what is wrong, and the full design for both

All pictures: `S/v21/pics-market/` (S = /tmp/claude-0/s/506499491324/scratchpad). Units are game units; the walker is 2.18 tall (measured). Mocha's measured box is 3.2 wide and 3.3 high with arms and glow; his body looks about 2.6 high. North is -z, the water is west (-x). Line numbers are lines of `S/m7/test/index.html`.

I did not only write this design. I built it as a rough mock-up inside the running game (nothing in the game file was changed) and looked at it from the ground. So most sizes, colours, light and costs below were tried out. Not tried: the things to do (9), the people's days (10), sound (11), snow and fall dressing, and the hall pieces I only name (newsstand, window bar, stair head, crafts table). The mock-up code is `S/v21/mk/mock-all.js` (parts: `gumtex.js`, `pose.js`, `mock.js`), the camera script is `S/v21/mk/cam.js`. A builder can take whole pieces from it.

**Look at these three first**
- Today: `sheet-now.png`
- New, outside: `sheet-new-outside.png`
- New, the hall and the night: `sheet-new-hall-and-night.png`

---

## 1. What the real places look like (what people recognise)

Real photos I could look at (Wikimedia, for looking only, in `S/refs/market-audit/img/`): `01.jpg` the sign corner, `03.jpg` a produce stall, `00.jpg` the gum alley, `02.jpg` a gummed window. Wikimedia stopped me after four. The pig, the flower stalls, the fish counter and the theatre front are from what I know, not from a photo I checked.

**The sign corner (01.jpg).** Tall narrow red letters, PUBLIC over MARKET, standing on an open black steel frame ABOVE a low canopy, turned toward the street. The big round white clock with red hands sits at the RIGHT end of the letters and has a ring of bulbs. Below: a cream panel with thin red neon, FARMERS MARKET, between dark green fluted posts with red caps; two openings with a post between them. Left and right of it a low cream canopy edge with bulbs and planters full of flowers on top. Behind: beige stucco, red-brown window frames, a dark green cornice, a green roof sign with white letters. The street is worn red-brown brick. No blank wall anywhere: at street level everything is open and lit from inside.

**The stalls (03.jpg).** Steps of goods up to chest height, packed solid with no table showing. White price cards on wooden sticks, red border, big hand-written numbers. A long row of dark enamel lamps close together, white school-house globes, light bars full of bulbs on a cream ceiling. Neon window signs down the aisle.

**The gum alley (00.jpg, 02.jpg).** It is under the building: a flat ceiling with concrete beams, a big silver double duct along one wall, thin pipes along the other, shallow white enamel lamps on wires. Floor: small dark cobbles, a bit shiny, bits of paper. The gum is thousands of SMALL dots, thick from the ground to arm's reach, thinner above, then bare brick and pasted posters. Many pieces are pulled into strings, initials and hearts. Low barred windows with crusted sills. The wall is about 16 m long and 2.4 m high; about 180 pieces on one brick; up to 15 cm thick (Wikipedia and newspaper reports).
On colour: the real wall is white, grey-pink and mint with small hard specks of red, green and orange. Soft pastels alone look like sweets; the specks make it look like gum.

**Where it is.** You find it by going down a ramp at the LEFT of the neon sign, next to the theatre's sign, and then along the alley under and behind the market. That is the move we copy.

---

## 2. What is wrong today

| # | Place | What you see | Matters | Work | Code |
|---|---|---|---|---|---|
| 1 | Gum wall | Two flat sheets, 9 high, covered from ground to top with equal, hard-edged dots in party colours. No thickness, no drips, no strings. Reads as confetti wallpaper. `now/now-gum.png`, `now/play-gum.png` | 5 | L | `gumwall()` 4611 |
| 2 | Gum wall | No alley: 8 wide, empty dark grey slab with a hard edge, no ceiling, pipes, windows, doors, lamps, people. | 5 | L | 4611 |
| 3 | Gum wall | Wrong place: alone on an empty lot at (-50,-60), across Fog Street, 38 units north of the market. Nobody would look for it there. | 5 | M | PLACES 518 |
| 4 | Market front | A blank orange-red box, 30 wide and 8 high plus a roof to 12.4. Most of a phone screen is empty wall. The real one is long, low, open and full. `now/now-street.png`, `now/now-streetL.png` | 5 | L | `market()` 4564, `shop()` 3335 |
| 5 | Sign | A black board with a glowing word behind two posts: the posts cover letters and the word is cut at both ends. No clock, no steel frame. | 5 | M | 4564-4567 |
| 6 | Second sign | A wooden pub sign "Salmon Street Market" in the middle of the wall fights with the neon. | 3 | S | `sign()` in 3335 |
| 7 | Stalls | Five brown boxes with six big coloured balls each. No fish, flowers, prices, lamps or sellers. | 5 | L | 4568-4571 |
| 8 | Stalls | You can walk straight through the tables and the fruit. `now/play-in4.png` shows the walker standing inside a stall, balls up to his shoulder. The stalls are not in COL. | 4 | S | COL 11325, stalls 4568 |
| 9 | Market front | Same corner stones, planters, wreath and chalk board as every shop on the street. The landmark is dressed as shop number twelve. | 3 | S | `polWall`, POL.flat 5318 |
| 10 | Inside | Bare beige walls, bare tiles, one red rug, one counter with nine pastel lozenges as fish, eight buckets of balls. No market at all. `now/play-sheet-in.png` | 5 | L | LAYOUTS.market 4202 |
| 11 | Inside | "FRESH FISH" is stretched to almost four times its width (a square picture on a 5 x 1.3 plane). | 3 | S | `artPlane` 5 x 1.3 in 4208 |
| 12 | Behind | An empty field and a windowless brown shed (Hollis' home) on a "secret path". `now/now-back.png`, `now/now-backE.png` | 4 | M | SECRETS 11149, `b40Props` 16093 |
| 13 | West end | The market turns a side wall to the best view in town. No stairs, seats or look-out. | 4 | M | 3295 (quay box), PIERS 11127 |
| 14 | Street | The setts and the painted centre line run past as on every road. Nothing says "market street". | 3 | S | 3300, `autSettTex` 4825 |
| 15 | Fish toss | One salmon flies up and comes back to the same bear. The real thing is two people and a crowd. | 4 | M | `tToss` 13045, `tTossFrame` 13048 |
| 16 | Holiday lights | Will hang in the air once the roof is lower: they follow p.h and p.d. Seen in my pictures as bulbs in the sky. | 2 | S | `holFronts` 7035 |

---

## 3. Where everything goes

Sketch: `plan-town.png` (today and new, side by side). From above in the game: `new/12-from-above.png`.

- The block keeps its outline: x -51..-21, z -22..-10. It is cut in two.
- **West 4.6 units (x -51..-46.4): the covered arch.** It starts left of the neon sign and goes 12 units through the block, under the building.
- **East 25.4 units (x -46.4..-21): the market hall.** `market` becomes x -33.7, z -16, w 25.4, d 12, h 6.7 (was x -36, w 30, h 8).
- **In front: the open arcade**, z -10..-5.9, the strip where the balls lie today.
- **Behind: Bubblegum Alley**, z -27..-22, x -51..-30.8. It sits exactly on the secret path that already exists at z -24, so Mocha's shortcut becomes the alley. 5 wide, 20 long.
- **North wall of the alley: a new house, the Ghostlight** (a tiny theatre, our own name), x -51..-31, z -37.6..-27, h 10. A "ghost light" is the lamp theatres leave on at night. It fits this town.
- `gumwall` becomes x -41, z -24.5, ry 0, w 20, d 5, still `secret:1`.
- Hollis' shed moves to (-46.5, -39.8), facing Fog Street. One seeded tree at (-36.3, -39.1) goes away after the trees are made. Do not add a new blocker before that point: every tree in town would move.
- The old gum lot at (-50,-60) becomes grass with a bench again.

**Why this works for a player.** Standing under the clock you look through the arch and see gum on both sides and a lit box office at the end (`new/05-arch.png`, `new/06-passage.png`). Turn right at the end: the long wall, with a painted postcard wall closing it (`new/07-alley-east.png`). Turn left: the sea (`new/09-alley-west.png`). You find it behind and under the market, as in Seattle.

**A real step down?** The ground is one flat plane, so a true ramp means a hole in it. Not worth it. Low ceiling, beams, lamps and the sign "Down here. Mind the wall" are enough; the pictures show that.

---

## 4. The market outside

Sketch with heights: `plan-front.png`. Pictures: `new/01-corner.png`, `new/02-street.png`. `new/03` and `new/04` are from an earlier colour pass: the posts and the canopy edge there are superseded by 01 and 02.

A phone in portrait shows only about 5 to 6 units of the front from the pavement. So the front is built as **bays of 5.08 units, one small scene each.** No bay may be empty.

**Colours**: post green #3F5F52, light green #6E9482, cream #EFE2C6, dark cream #D3C09B, window frame #8E4338, letter red #E0362B on side red #5A1713, street brick #8F5544 / #9A6250 / #84493B, floor tiles #C9A888 / #B58F72.

**4.1 The corner (x -51..-41.3)**
- Entrance frame: two green posts .52 square, 5.2 high, with red caps .58 x .75. The middle post stops at 3.4, under the panel. (I first ran it through the panel; it cut the word in two.)
- Cream panel 8.9 x 1.24 at y 4.28, thin red neon FARMERS MARKET, a row of small green blocks under it.
- On the canopy over it, turned 24 degrees to the south-east so it reads all along Main Street: steel frame 8.1 wide; PUBLIC 4.6 x 1.75, MARKET 5.0 x 1.75. Letters are three layers .09 apart (two dark, one red with a pale tube line). `new/20-night-far.png` shows it from 30 units away.
- Clock: 2.84 across, .36 thick, 1-12, red hands, 40 bulbs, right of the letters. **It shows the real game time** (draw it with TCLK / drawClock, once a minute).
- The bronze pig on a stone slab at (-46.4, -4.85), nose to the street. The mock-up pig is a lump: she needs a real snout, trotters, a fold at the neck and a shiny worn back.

**4.2 The arcade (five bays, x -46.4..-21)**
- Floor .2 high, 4.1 deep, clay tiles .5 square. **Three of four carry a name**: townsfolk, pets, jokes ("for nana Ruth", "rain club 1987", "clam day"). Draw a wide sheet (1024 x 512) so no name repeats within one screen. See 9 for the player's own tile.
- Canopy 3.4 to 4.3 high, cream edge with bulbs every .62, light green rafters, flower boxes on top (daffodils in spring, heather and small pumpkins in fall, fir and lights in winter).
- Four green posts at x -36.24, -31.16, -26.08, -21.25.
- A green light bar at y 3.18 over the goods with an enamel lamp every 1.27; one white globe .48 across per bay near the street.
- Back wall: a painted, warm "deep inside" picture 1024 x 512 (heaps, garlic strings, hams, people in the back). It gives an open market for the price of one picture. No row of upright boxes: my first try looked like a bookshop.

| Bay | Content |
|---|---|
| 1 chowder | Red counter 3.9 long, four red stools (real SEATS), steaming pot, sign "Hot Chowder, and a stool with a view" |
| 2 **fish** | Blue front, ice bed 4.5 x 1.9 in three steps (y 1.0 to 1.7), about 35 whole salmon side by side with heads to the front, ten crabs, clams in a net, cards: "Sockeye, so red! $17 lb", "Crab, he pinches", "Yes, we throw them", "Oysters, shy ones". Sign "Gus's Fish, low-flying salmon since 1931" |
| 3 door | The roll-up door to the hall, 3.2 x 3.3, crates and a hand truck beside it |
| 4 fruit | Green steps, six pyramids in clean colour blocks, a second row behind, garlic strings. Sign "Pyramid Produce, please take from the top" |
| 5 flowers | 14 buckets on two steps, 42 bunches in brown and cream paper cones, 7 heads each. Sign "Rainy Day Flowers, wrapped while you wait" |

Fix from my pictures: price cards must stand BEHIND the front row of fish; the globe must not hang in front of the word on the stall sign.

**4.3 Above.** Beige stucco 4.2 to 6.7, six red-brown window bands, little blocks under a green cornice. On the east half a green roof sign "Meet the Growers", 12.4 x 1.55. Flat roof; no hip roof, corner stones, wall planters or wreath here (take `market` out of POL.flat).

**4.4 The street.** x -58..-20: worn red-brown brick between two pale stone bands, two crossings of pale bars, no centre line. One plane over the road, or better a second road material.

**4.5 The water end (x -65..-51, z -22..-6).** Picture `new/11-terrace-steps.png` (black gaps there are my cut in the quay, not the design).
- Cut the quay box (3 x 1.4 x 500 at x -61.5) between z -17.5 and -8.5. Eight broad pale steps, .62 deep and .13 high, 9 wide, into the water, green rails at both sides, two wooden blocks to sit on.
- Two benches, a coin telescope at (-59.3, -8), a gull on the rail.
- Code: PIERS + [-65.2,-61,-17.5,-8.5]; the floor table `groundTop` 11132 has the quay as one strip 500 long at height .5: split it there too and add a slope for the steps.

---

## 5. Bubblegum Alley

Sketch across: `plan-alley-section.png`. Close up: `new/10-gum-close.png`. The painted wall alone: `gum-texture.png`.

**5.1 The gum: four layers.** This is what turns wallpaper into the gum wall.
1. **Painted wall**, 2048 x 1024, covers 10.67 x 5.33 units, repeats sideways only. Old brick (.56 x .2 per brick, seven reds), then about 11,000 pieces, small to large (radius .027-.05, .045-.075, .07-.11). Each has a contact shadow, a lumpy body, a dent and a shine. About a third are smeared by a thumb.
   How full: 55% at the foot, solid to 2.6 (the picture uses 2.35), falling to 45% at 3.1, almost zero at 4.4, a few brave throws above.
   Colours by weight: pinks 38, creams and old greys 28, mint 11, sky 10, butter 9, lavender 8, peach 6, soft green and blue 5, small strong red / orange / green / teal 12.
2. **Messages**: hearts, initials, BOO, MOM, RAIN, and **a small portrait of Mocha in white gum**. Nobody says who made it. Strings must be thinner and more wobbly than in my picture; my letters look like a font.
3. **Real pieces**: about 1,000 instanced half-domes, .034 to .1, thickest on sills, pipes and corners; about 120 drips from the sills; about 70 sagging strings. These give the edge against the light.
4. **The player's and the neighbours' gum** (see 9).

Two findings from the engine:
- In the shade the toon ramp turns pastel gum grey. Add .24 of its own colour back (day), about .2 at night: a small new PATCH entry, already in the mock-up (`selfK`). Without it the wall looks dead (compare `steps/m2-wall.png` with `new/10-gum-close.png`).
- Painting takes about 780 ms on this machine at once, so longer on a phone. Stamp ready-made pieces and paint in idle slices through PREWARM; until then show the plain brick.

**5.2 The parts**
- Arch: brick front, 3.3 wide, 3.65 high, pale wedge stones, pink sign "Bubblegum Alley. Down here. Mind the wall". Inside: gum on both sides from the first step, ceiling at 4.2 with beams, three enamel lamps, two pipes.
- Box office, on the arch's axis at x -48.7: dark red wood, gold rail, lit window with red curtains and "tonight 8:00". It is the light at the end of the arch.
- Marquee 5.6 x 1.5 at y 4.45, bulbs on two edges: "The Ghostlight. Made up on the spot. Ghosts half price, sit anywhere". The text changes with the day (a line list; it can use what happened in town).
- Dark red double doors at x -45.3.
- Covered stretch x -44.6..-35.4: beams at 5.1, two hanging lamps, a cream covered way above with green windows. The silver double duct on the theatre side (y 4.45 and 4.05), thin pipes on the market side.
- Five low barred windows (1.0 high, centre 1.15, up to 2.2 wide; two are higher) with warm light behind and crusted sills; a down-pipe on each side; a green steel staff door; a meter box; a pink bin with a sign "Not here either".
- Posters 3.0 to 4.5 high from our own town: "Lost: one shadow", "The Damp Socks", "Clam Opera", "Moth Night", "Free Soup", "All-Ghost Choir", "Wanted: umbrella". Two change every week with real town events.
- **East end: a painted postcard wall**, 3.4 x 4.6, "Greetings from Rain City": mountains, an orca, Mocha up to his waist in the Sound, with gum creeping up from the ground. It is the photo spot. A doorway 1.7 wide beside it leads by a short bend to a loading court (crates, small green van, cat) and Needle Way.
- Floor: small dark cobbles, a gutter in the middle, four drains, a few wrappers, gum trodden flat near the walls. West end open to the sea.

**The bend at the east end is also needed for speed**, see 8.

---

## 6. The hall inside

Sketch: `plan-inside.png`. Pictures `new/13` to `new/16`.

25.4 x 12, h 6.7. Name-tile floor, cream walls with a green lower band 1.1 high, cream beams every 3 units, four green-footed posts at local x -7.8, -2.6, 2.6, 7.8 (**not at 0**: my middle post stood in front of the door and through Gus's sign), white globes on the posts, one light bar over the back row only (a front bar hides the signs from the high room camera), four paper fish kites.

- Back, middle: **Gus's Fish**, ice bed 8.6 x 1.5, 40 salmon in two rows, 14 crabs, scale, cards, Gus behind at the same spot as today.
- Back, left: **Round & Warm**, a pink counter with the little donut machine: ring, oil, flip, slide. "The donut machine hums in B flat." It moves and it sells.
- Back, right: **Honey & Jam**, three glowing shelves of jars.
- Front, left: flowers. Front, right: fruit pyramids. By the door: a newsstand with the town paper, and a table with carved whales and knitted hats.
- West wall: a big window with a bar and four stools: chowder with the water in front of you.
- East wall: a stair head "Down Under: magic, comics, one giant shoe". Closed at first ("back in 5 minutes" since 1974); a place for a later room.
- Staff door at the back right: it leads to the alley. A second way to find the gum wall.

Keep the spot names `main, fish, flowers, fruit, t1..t4` so all old activities work; add `donut, honey, window, news`. The room light is too yellow on cream; take the warm grade down a third here.

---

## 7. Light and weather

**Day** (approved dry fall light): arcade and arch are in shade, so the lamps are on all day, as in the real one. That makes the front glow at noon.

**Night** (`new/17` to `new/21`, rain, 19:30). Red neon colours the sky behind it (one soft glow 10 wide) and the wet brick. After 18:00 the stalls are covered with green cloth and the goods are gone, but bars, globes, sign and chowder counter stay lit until 21:00; the big sign and the clock all night. In the alley: warm lamp circles, lit box office, marquee, two hanging lamps. The theatre lets people out at 21:30.
Fixes from my pictures: lamps near people burn them white (alley glows at most 1.6 wide, light pools at half strength); stall signs go violet unless their picture gets +.42 of its own colour at night; small bulbs need a round shape, the six-sided ones show.

**Rain.** The best place in town when it rains. No rain streaks under the canopy, in the arch or in the covered stretch (today they fall through; seen in `new/19-night-alley.png`), no umbrellas up in there (`tProps` 13038 needs a "covered" test). Water runs off the canopy edge in a line of drops, puddles outside, the gutter runs, brick darkens and mirrors the red.

**Snow.** On canopy, sign frame, clock top, roof, never inside the arch. **Fall**: leaves blown into the alley mouth, pumpkins on the crates. **December**: garland along the canopy, a wreath on the clock, re-hung lights at the canopy edge.

---

## 8. What is baked, what is instanced, what it costs

| Part | How | Triangles | Draws |
|---|---|---|---|
| Market frame, counters, posts, boxes, planters, crates | one merged colour mesh | 15 k | 1 |
| Alley, theatre, pipes, windows, terrace | one merged colour mesh | 4 k | 1 (split at x -51 for culling) |
| Signs, price cards, posters | one 1024 atlas, one mesh | .2 k | 1 |
| Gum walls | one 2048 x 1024 picture, 4 planes merged | .2 k | 1 |
| Bare brick, cobbles, street, name tiles, painted inside, mural | one picture each, planes merged per picture | .5 k | 6 |
| Neon letters, panel, clock, marquee | canvas planes, no light needed | .3 k | 5 |
| Gum pieces / drips / strings | 3 instanced meshes | 28 + 4 + 3 k | 3 |
| Fruit, flower heads, paper cones, buckets, fish, crabs, bulbs, globes | 8 instanced meshes | 10 + 8 + 1 + 1 + 6 + 2 + 4 k | 8 |

Measured in the mock-up: 52 draws and 87 k triangles for everything, not yet merged as above. Target: **at most 30 draws and 75 k**. Shadows only from the two merged meshes and the sign.

| Camera | Today | Mock-up |
|---|---|---|
| Sign corner, noon | 111 draws, 192 k | 126 draws, 231 k |
| Behind the market looking east | 227 draws, 322 k | 269 draws, 367 k; **172 draws, 212 k** when everything east of x -32 is hidden |
| Hall, at Gus | 30 draws, 71 k | 25 draws, 77 k |

(Measured with `polMeasure()` on the phone tier; people in view differ a little between runs.)

**So the rule is**: while the camera is in the alley (x -51..-31, z -27..-22, y under 5), hide all town chunks east of x -32. The wall and the bend make that invisible. Looking east without it breaks the 330 k budget.

Other limits: the glow list is at 442 of 512 and light pools at 106 of 160. Use at most 24 glows and 16 pools here; bulbs are plain bright balls. Any flat piece longer than 2.6 must be split because the world bends.

---

## 9. What the player can do

All of it hangs on the one context button (`flPrompt` 20858, `add(...)`).

**Add a gum of your own** (the reason to come back)
- In the alley, within 1.2 of a wall: "Stick some gum". The camera moves in to about 2 units.
- Pick 1 of 8 colours, then a shape: blob, heart, star, string, or your two initials. Touch the wall where it should go; press longer and it gets flatter. A small squish sound, a thumb print stays. Undo while the panel is open.
- Three pieces a day free from the box office machine, more for 1 coin.
- Saved as `S.you.gum = [[wall,u,v,colour,shape,day], ...]`, at most 60, drawn as extra instances of layer 3. Fresh gum is brighter and gets duller over two weeks. It never disappears.
- Mocha adds one now and then, always near yours, always white. After some days a neighbour answers with a heart.
- Photo: the gum close-up and the mural are two new photo spots.

**Catch a salmon.** At the ice when Gus is there: "Throw me one!" Gus calls "ONE KING SALMON FOR {name}!", Reed repeats it, the fish flies an arc from the street side in 1.1 s, a ring closes, tap to catch. Good: he hugs a fish in brown paper and people cheer. Late: it slaps his hat. Very late: Mocha catches it by accident. Three tries a visit. First catch: a fish pin, and Gus likes you more. The fish can be given away or cooked.

**Rub the pig.** "Rub the pig for luck": hand on her snout, a gold sparkle, a low bronze bong. "Drop a coin": it goes to the town pot; the card says how much is inside. When it is full (200 coins from everybody) something small in town is paid for: new flowers in the boxes, a bench. Luck: until midnight one better find when gathering or fishing. You can also sit on her.

**Smaller**: buy a bunch (3 bunches, 5 colours) and carry it to somebody; take fruit from the top of the pyramid (from the bottom: it rolls, once a day, everybody laughs, he puts it back); a stool and a bowl of chowder with steam; a donut from the machine; look through the telescope (existing sea view); listen to the busker and leave a coin; read tiles. **Your own name tile** appears in front of the fish bay when you have five friends in town; Mocha shows it to you.

---

## 10. Who is there

- **Mocha.** At the fish he floats at the edge and copies the throw. Before the pig he bows. In the alley he holds one arm across himself so that nobody thinks he is gum ("a kid asked if I was gum", line 21868, now has its place). He looks at his gum portrait and says nothing. In rain the arch is his favourite waiting place. New acts: `gumwall: adding a very small gum`, `market: guarding the pig`, `market: reading floor tiles`, `market: trying to hold a salmon`.
- **Gus.** 8 to 11 and 14 to 17 outside behind the ice (new outdoor spot `market.ice`, world -38.4, -9.35), else at his counter inside. He calls out about every 40 seconds. Close by, the throw really goes to somebody else (`tToss`: from Gus to a second person 3.4 away, up to 2.6 high, once; two heads follow it).
- **Reed** throws from the street side on market mornings. **Hollis** sells pumpkins from the crates by the door on Saturdays. **Honey** stands at her jars. **Clem** plays the ukulele by the middle post, case open, 11 to 14, and moves into the arch when it rains (it echoes). **Sol** touches up the mural. **Ambrose** checks tickets at the box office on show nights. **Captain Barnaby** sits on the steps and looks at the water. **Jot** walks the canopy edge and eyes the peanuts.
- **Visitors**: 4 to 8 in the arcade by day, 2 to 4 in the alley: one takes a picture, one poses, one stretches to put gum high up, one looks and shakes the head. Evenings at 19:40 a small queue at the box office, sticking gum on the wall while they wait. That is how the real wall began.

---

## 11. Sound

Arcade: soft crowd murmur, ice scoop, paper, a bell, Gus. Alley: everything drops away, long echo, a drip, steps on cobbles, muffled laughter through the theatre door on show nights. Steps to the water: small waves, gull. Inside: the donut machine's hum and a "plop". Neon: a very quiet buzz within 6 units at night.

---

## 12. What must change in the code

- 478 `market` numbers; 518 `gumwall` numbers; 535 `doorL.gumwall` to the arch mouth; new house `ghostlight` (solid box, no room yet).
- 3335 `shop()`: for `market` skip front wall, roof, sign, awning. 4564 `market()` and 4611 `gumwall()` new. 5318 take `market` out of POL.flat; 5470 door: `x` stays 0.
- 4202 LAYOUTS.market new; PIECE entries for the ice bed, donut machine, jar shelves.
- 7035 `holFronts`, 23548 `pxSpill`, 23802 and 23888: these skip `gumwall` by name or use the market box; check each.
- 11127 PIERS, 11132 `groundTop` for the steps, arcade and alley floors; 3295 quay box in two pieces; 11149 SECRETS.market points: (-57,-24.5), (-48.7,-24.5), (-32.2,-24.5), (-30.4,-26.2), (-28.6,-24.4), (-9.6,-24); a new path (-48.7,-4.6) to (-48.7,-24.5).
- COL 11325: all five stall fronts, posts, pig, counter, alley walls (as segments, the arch must stay open), theatre, end wall with its doorway, benches.
- 20313 and 20317 `flBox`: new alley walls, theatre, canopy (y 3.3-4.3), sign frame; remove the five awnings and the old alley. 20500: two more `flPeel` lids like the station canopy, for the arcade and for the covered alley. Without them the camera sits on the roof.
- 16059 HOMEPT.shed, 16092 COLX, 16097 shed parts; 7721 W_SPOTS.market to (-33.7,-4.5); 16161 `muertos:market` to the terrace; 21921 WSWIN brazier spot.
- 11680 the small map: colour and shape of both; 22384 names; add "The Ghostlight".
- 2917 WSN.skip: let snow lie on the new roofs.

## 13. Order of work and checks

1. Move and cut the houses, NAV, COL, camera boxes with grey blocks (M). 2. Alley with gum (L). 3. Corner sign, clock, frame, pig (M). 4. Arcade bays (L). 5. Hall (L). 6. Night, rain, snow (M). 7. Gum, salmon, pig (L). 8. Steps to the water (M). 9. People and lines (M).

Done when:
- A person who knows Seattle names both places from one phone picture each, without a caption.
- From the pig, the alley gum is visible; the walk to the wall takes under 10 seconds.
- No place in the arcade where a phone screen shows more than a third plain wall.
- No walking through goods; no camera above the canopy while he is under it; Mocha and the walker can pass each other in the arch.
- Budget table in 8 holds at noon, at night and in rain on the phone tier.
- Old saves: `gumwall` stays found, Mocha standing at the old place is moved, old activities still run.

## 14. What I did not check

- Walking with the real follow camera in the arch and the alley. My pictures use a free camera. With 4 units between the walls the camera boxes and the two lids need care; this is the biggest risk. If the arch feels tight, widen it to 5 and make the hall 25 wide.
- A real phone. Costs are counts, not frame times.
- The people in the pictures were placed by hand and are the old designs.
- The pig, flower stalls, fish counter and theatre front against photos (see 1).
