# v21 audit: all other landmarks and nature

Looked at: `m7/test` (test build 2) on Dec 22 (snow) 13:00 and 19:30, and on Oct 20 (fall) 13:00 and 14:00, from a free camera and from the real phone view (390 x 844, walk mode).
Pictures: `/tmp/claude-0/s/506499491324/scratchpad/v21/pics-landmarks/` (called `P/` below). Code lines are in `/tmp/claude-0/s/506499491324/scratchpad/m7/v20b.html`.
Retake any picture: `SV=.../save14.json node v21/tools-landmarks/lm.js PREFIX hour date w h 'name|h|camX,camY,camZ|lookX,lookY,lookZ'` (phone view: `v21/tools-landmarks/play.js`).

## The short version

1. **The sky, the water, the firs, the snow and the shop fronts are now far better than the landmarks.** The painted mountains make the four-block ferry and the green-ball troll look like leftovers. All the famous places still use their very first drawing (`needle`, `wheel`, `dock`, `lighthouse`, `troll`, `hill`, `conservatory`, `park`: lines 4584 to 4620, 2 to 7 lines of code each).
2. **Six things are plainly broken, and cheap to fix:** the wheel's spokes are all turned 90 degrees; you and the townsfolk walk over open water to reach the wheel and the arcade; the lighthouse's red bands are hidden inside its wall; the ferry drives 5 units into its own dock; Cedar Lake is a blank white plate in fall; the station clock always says four o'clock.
3. **The famous view does not exist.** Lookout Hill looks at the back walls of two shops. But the game already holds a perfect one: from a spot north-west of the Needle, the Needle, the town and the big mountain line up exactly like the real postcard (`P/kerry-mock.png`).
4. **There is nothing for the player to do at any landmark.** Only Mocha can ride the lift, the wheel and the ferry. You get "Sit" on a bench, and that is all.
5. **A floating brown name board does the work the shape should do.** If you cover the sign, would a Seattle person know the place? Needle: yes, barely. Wheel: yes. Ferry, troll, lighthouse, conservatory, lookout, station: no.

There is room to build: a landmark view draws 50 to 120 calls and 100k to 200k triangles today (limits 380 and 330k). Only the view over the whole town from Lookout Hill is heavy (263 calls, 296k).

Score per place today (0 to 5, "worth the walk"): Needle 2, Wheel 2, Ferry and dock 1, Promenade 2, Lighthouse 1, Troll 0, Lookout Hill 0, Conservatory 1, Cemetery 3, Cedar Lake 2 (0 in fall), Lantern Square 4 (winter market), Town Hall 3, Station 3, skyline 1, streets 3.

---

## A. Broken things (fix first, small)

### A1. The wheel's spokes do not touch the hub or the rim
- **See:** `P/wheel-side.png`, `P/deck-west.png`, `P/night-waterfront.png`: a loose star of 16 sticks floats in the middle of the wheel. There is no hub. The two legs stop in the air on one side, 4.6 units apart at the top.
- **Should be:** every spoke from hub to rim. `P/x-wheel-fixed-spokes.png` is the same game with one line changed.
- **Matters 5, work S.** `wheel()` line 4591: `s.rotation.x=-a` must be `Math.PI/2-a`. Legs: line 4594 (they lean in only .32 rad and stop 2.3 units left and right of the hub).

### A2. You walk on water to reach the wheel and the arcade
- **See:** `P/x-water-walk.png` (you standing on the Sound, Reed fishing beside the deck with nothing under his boots), `P/fall-wheel-gap.png`, `P/x-arcade-water.png`, `P/deck-west.png`. The wheel's deck starts 6 units from the sea wall, the arcade's deck 15 units: both are islands.
- **Should be:** real piers from the sea wall. Wheel: extend the deck from x -69 to -61, 10 wide. Arcade: a gangway x -78 to -61, 6 wide (z -28 to -22), narrower than the deck so it reads as a pier. Same planks, pilings and rail as the new promenade kit (B7). Narrow the walkable box to the deck (today z -37 to -13).
- **Matters 5, work S.** `PIERS` line 11127 and `walkable` line 11129 say "yes, floor here"; the decks are `wheel()` line 4595 (`box(10,.8,30)`) and the arcade line 3350. Reed's spot is `pier:[-66.4,11]` line 697.

### A3. The ferry parks inside its own dock
- **See:** `P/x-ferry-docked.png`: every 90 seconds the hull slides 5 units through the planks.
- **Should be:** it stops with its bow at the ramp. `FERRY.dockX` is -92, the hull is 16 long, the dock ends at x -89: use -98 (or -89 minus half the new hull, see B4).
- **Matters 4, work S.** Line 5848; path in `fsFerry` line 12128.

### A4. The lighthouse's three red bands are buried in the wall
- **See:** `P/fall-lighthouse.png`, `P/lighthouse2.png`, `P/me-lighthouse.png`: a blank cream tube, no band, no door, no window, no rail.
- **Should be:** see B5. The quick repair is the band radius: it must follow the tower (`p.w*.52-(p.w*.14)*y/p.h+.06`), today it lies up to .4 inside the wall.
- **Matters 4, work S (quick), M (B5).** `lighthouse()` line 4597.

### A5. Cedar Lake is a white plate in fall
- **See:** `P/fall-park.png`, `P/fall2-lake-n.png`, `P/fall2-lake-w.png` (Oct 20, 13:00 and 14:00): no water at all, ducks on a white tablecloth. In winter the lake is right (`P/park.png`), because then it carries an ice picture.
- **Should be:** the same living water as the Sound, a little greener and calmer, with the red and gold trees mirrored in it.
- *What I tried (so nobody repeats it):* the plate is the lake mesh itself. Its material carries the sea mark and its compiled program holds the sea code, but it is drawn as plain lit white; it stays white with the Sound's own material, with a flat plane as shape, and when I move it out onto the Sound. Only the snowy season gives it a picture (`map`), and only then does it look right. I expect spring and summer to be white too (not tested). Cause not found. Check on a real phone first.
- **Matters 5 in fall, spring and summer, work S.** `pxLake()` line 23721, `pxSea()` line 23698, `park()` line 4614.

### A6. The station clock is always four o'clock
- **See:** `P/station.png` (13:00), `P/night-lake.png` (19:30), `P/fall-park.png` (14:00): 4:00 every time. The Town Hall clock is right.
- **Should be:** the live clock face. Rowan's whole joke is that his watch is never wrong.
- **Matters 2, work S.** `INTERIORS.station` line 4546 paints fixed hands; reuse `TCLK.tex` (line 5115).

### A7. Signs flicker and tear
- **See:** `P/_zoom-signs.png` (enlarged): Maple Row in green teeth, Fog Street as noise (taken on the phone view, 16 units away), the AVAILABLE board full of holes. The street names are also cut by their own post: "Fog S|reet", "Main S|reet" (`P/x-sign-street.png`).
- **Should be:** clean letters at any distance. The faces lie .005 to .01 units in front of their boards and the picture's depth has only 16 bits (a note in the code says so). Give the sign material a polygon offset like the streets have, and hang the street blades beside the post, not through it.
- **Matters 3, work S.** `pbSign` calls in `b8World` (line 5774 ff.), `lotB` line 5260.

### A8. Two benches on the lookout, one inside the other's space
- **See:** `P/fall-hilltop.png`, `P/x-hilltop.png`, `P/me-hill.png`: a thick brown plank bench without snow stands 2 units behind the good one, and you walk through it. Its back fills the lower third of the phone picture.
- **Should be:** one bench (it moves to the new lookout, B2). The same old plank bench also stands at the lake, turned sideways to the water (`P/park.png`): delete both and use one bench model in the whole town.
- **Matters 3, work S.** `hill()` line 4604, `park()` line 4617.

---

## B. The landmarks

### B1. The Bridge Troll (matters 5, work L)
- **See:** `P/troll-front.png`, `P/troll-side.png`, `P/fall-troll.png`, `P/troll-face.png`, phone: `P/me-troll.png`, `P/phone-troll.png`. A smooth green ball with one cartoon eye hovers over a strip of flat swimming-pool blue. A blue box is "the car". A plank bridge on two blocks, with nothing on it and no road to it. The brick path runs into the creek and stops; you stand in the water. It is the worst picture in the game, and the real one is Seattle's best loved.
- **The real one:** a grey concrete giant, three people high, crawling out of the dirt under a high bridge. Head, shoulders and two huge forearms. Hair combed back into the bank. One eye hidden under the hair, the other a shiny hubcap. Big nose, wide sad mouth, beard. His left hand crushes a real little round car, his right hand lies flat with fingers people sit on.
- **Should be:**
  - *Place:* no creek. A bare earth bank (brown `#8A7458`, leaves, ferns, ivy) rising to the back, 20 wide. The bridge deck 10 units up on two round concrete columns (r 1.1) with a steel lattice arch, a railing, and now and then a car's rumble and light passing over. The brick path ends in a small half circle of old setts in front of him.
  - *Troll:* 11 wide, 6.2 high, 6 deep, one sculpted mesh (6k to 8k triangles, vertex colour) in warm concrete `#A39C8E`, darker `#7C7568` in the folds, moss `#7E8A55` on hair and shoulders, snow on head and knuckles in winter. Use the clay builder that already makes the characters (`wkClay`, line 8280): skull, brow ridge, nose .9 long, cheek bags, mouth 2.2 wide with a lower lip, beard in 5 thick strands, hair in 9 ridges. Fingers .55 thick.
  - *Eye:* a hubcap disc r .5 with a rim, 8 slots and a sharp white glint that follows you a little. At night it holds the moon.
  - *Car:* an old round car of our own design, 3.2 long, faded sea green, one headlight cracked, half under his palm, number plate RAIN 18.
  - *Small things:* flowers and a knitted scarf people leave, chalk drawings, a "please climb" plate, a string of bottle caps, a moth lamp.
  - *Do:* Sit on his hand (seat for two). "Tell him a secret": a line from Mocha, and once in a hundred times the hubcap winks. Mocha perches on his nose. On October 31 the town brings him a cake (the real one's birthday is Halloween). In snow he wears a hat.
  - *Sound:* slow drip, bridge hum, one very low stone sigh when you sit.
- **Code:** `troll()` line 4599, path in line 3301, collision `flBox(122,-46...)` line 20316, seats line 5822.

### B2. Lookout Hill, the famous view (matters 5, work M)
- **See:** `P/hill-view.png`, `P/fall2-hill-view.png`, `P/me-hill.png`: from the top you see a green wall with three windows, a lamp post and an AVAILABLE board; the Needle is a hat on a roof. The hill itself is a smooth white pudding (`P/hill.png`), lime green in golden October (`P/fall-hilltop.png`), with no steps, no wall, no trees.
- **The real one:** a small park on a steep street: a stone wall with a rail, a big steel sculpture with round holes that people photograph through, and beyond it the Needle, the city, the bay with a ferry, and the mountain floating over everything.
- **Should be:** move it. From (-46, 14, -114) the Needle stands 60 units away, the town spreads behind it to the right, the big mountain rises right beside the Needle: `P/kerry-mock.png` and `P/kerry-mock2.png` are untouched shots of today's town from there. The bay lies further to the right (outside these two shots). Nothing in the sky has to change.
  - *Shape:* a terrace, not a dome: 18 x 10 at y 10 centred near (-44, -112), held by a stone wall (rough blocks, 1.0 high, iron rail on top), grass bank below, a 3 wide stair and ramp up from Fog Street's end, two street lamps, three madronas with red bark at the sides, low hedge.
  - *Clear the view:* cut or lower the firs in the wedge between the terrace and (20, -60) (they fill the lower third in the mock); the Fogwell stands left of the Needle, good.
  - *On it:* two benches, a coin viewer (use: the picture zooms, pans with your finger, four things to find: the ferry, Mocha's turret, the lighthouse, a dog in a raincoat), our own sculpture: two upright steel rings, 3.2 high, through which the Needle fits exactly from one marked spot (a brass footprint: photo spot), a painter with an easel on Sundays.
  - *Arriving:* the camera pulls back and low for 3 seconds so all four parts are in the phone picture. "Take a picture" gives a postcard for the diary. Best at sunset (pink mountain) and at night (town lights).
  - *Old hill:* keep a small sledding hill there (it is by the cemetery), or give the place to the woods.
- **Code:** place line 516, `hill()` line 4604, `navFloor` line 11155 (the dome's height), the seat line 5834, `segClear` line 7495, the seeded tree loop near line 5730.

### B3. Sky Needle (matters 5, work M)
- **See:** `P/needle-base2.png` (four columns glued together, a name board on a stick of nothing), `P/needle-top.png` and `P/x-needle-deck.png` (a grey lampshade), `P/kerry-mock.png`, night: `P/night-needle.png` (completely dark: no window, no light). It reads as a water tower. There is no deck: when Mocha goes up "to look at the view" he stands **inside** the solid saucer, which turns to pale ghost glass around him, benches and all (`P/m-needle-follow.png`). The best view in town is a lilac disc.
- **The real one:** three pairs of slim white legs that lean in, pinch at two thirds, and flare out again; an hourglass. A flying saucer with a thin ring of sunray spokes, an open deck with tilted glass, a golden orange roof, a thin mast. Gold lift cabins crawl up the outside.
- **Should be:**
  - *Legs:* 3 pairs; each leg a box section .42 x .7, 14 segments; feet on a circle r 6.2, pinched to r 1.5 at y 25, out to r 3.6 at y 38.5; cross ties every 4 units; warm white `#F3EEE2`. Slim six-sided lift core r .85. You can walk between the feet and look up.
  - *Low ring* at y 8: a small glass disc r 3.4.
  - *Saucer:* underside cone r 2.2 to 6.2 with 24 fins; restaurant band r 6.0, .9 high, glass; halo ring r 7.8, .22 thin, on 24 thin spokes; deck r 5.4 with outward tilted panes 1.3 high and a rail; roof cone r 5.2 to 1.3 in golden orange `#E79A3C`; small top dish; mast in three steps, 9 high, red blinking light.
  - *Base:* a glass spiral pavilion r 5.2, 3 high, gold door towards the street, ticket window, small souvenir stand, round flower beds, the name in low metal letters on the ground, not a hanging board.
  - *Lift:* two capsules, white and gold, on rails you can follow with your eyes. The capsule route in `NEL` (line 11450) must pass between the legs.
  - *Night:* deck band warm, 24 bulbs on the halo, soft uplight on the legs. In December the mast carries strings of lights like a tree (Seattle really does this). On New Year's Eve the fireworks start here.
  - *Do:* go up with Mocha (B11).
- **Code:** `needle()` line 4584, `needleStep` line 11454, deck benches line 5835, camera boxes `flBox` line 20297. About 6k triangles, 3 draws.

### B4. The ferry and Ferry Dock (matters 5, work M)
- **See:** `P/ferry-boat.png`, `P/ferry-side.png`, `P/x-ferry-docked.png`: three boxes and a pipe. No windows, no car deck, no bridge, no rail, no wake. The dock is a bare brown slab with "hockey pucks" where the pilings poke through (`P/fall-boat-boards.png`); the hut's windows are brown boards by day (`P/ferry-dock.png`). From the shore you see the hut's front and nothing of the sea.
- **The real one:** the most loved thing on the water: long, white, a green stripe, the same at both ends, a wheelhouse at each end, an open car tunnel you can look through, a row of big windows, and the horn: one long, two short.
- **Should be:**
  - *Boat:* 30 long, 7 wide, 9 high. White hull with a green band `#2F6B4F`, black boot line; open car deck, arch 3.6 x 2.3 at both ends with five toy cars and yellow light inside; cabin deck with 14 windows a side; sun deck with rail, benches, four life rings, two orange lifeboats; two wheelhouses; twin stack with a green band; mast with a flag; name M/V PUDDLEJUMPER on both sides. 4k triangles, 2 draws (body, windows).
  - *Life:* a V of foam and a boiling wake, 4 gulls that follow it, passengers as small shapes at the rail, the ferry pigeon by the life rings (his story exists, line 22023). At night the row of lit windows glides over its own reflection.
  - *Dock:* planks with gaps, bundles of three pilings with caps and gulls, two green gantry towers 8 high that hold a ramp (this is what makes it a car ferry dock), painted lanes 1 to 3 with two waiting cars and a bike, a sign NEXT SAILING with live minutes, a covered bench, a coffee cart window in the hut. Move the hut to the side (z +5) so the boat stands free at the end of the view from Maple Row.
  - *Do:* ride it with Mocha (B11).
- **Code:** boat line 5847, `fsFerry` line 12128, `dock()` line 4596, the hut line 23925. Horn: `audShot('ferry')` line 14424.

### B5. Point Lighthouse (matters 4, work M)
- **See:** `P/fall-lighthouse.png`, `P/me-lighthouse.png`, `P/night-lighthouse.png` (no light turns at night, only a dull glow), `P/lighthouse2.png`. A blank tube on a grey block, next to a snow lawn, with office towers behind it. Mocha "climbs 98 steps" to a gallery that is not there: he balances on the bare edge of the tube, half over the drop (`P/m-lighthouse-top.png`). In the picture he takes up there, **a grey office block stands in the open sea** (`P/m-lighthouse-follow.png`, see B9).
- **The real ones** (West Point, Alki): white, a red roof, a small tower with a keeper's house joined to it, on a sandy point covered with bleached drift logs, the mountains behind.
- **Should be:**
  - *Tower:* keep the height (the 98 steps are in the stories) but eight-sided, 6.4 wide at the foot, white stucco with cream corner stones, two red bands, four small windows going round, a green door. Gallery at y 19.6: deck r 3.7, iron rail, brackets. Lantern room with a real lens (stacked glass rings), red cap, wind vane (a heron).
  - *House:* keeper's cottage 7 x 5 x 3.4, white with a red roof, joined to the foot, geraniums, a bench, a fog bell on a frame. A light in the window at night.
  - *Point:* swap the grey block for a rocky, sandy point: 24 x 16, 12 drift logs, tide pools with orange and purple stars, beach grass, a rowing boat.
  - *Light:* two soft cones that turn once in 12 s after dusk and sweep the water, the fog and, once in a while, your window. In fog: the horn.
  - *Do:* 98 steps together; ring the fog bell; skip stones; look into the tide pools (three small animals a day for the nature book).
- **Code:** `lighthouse()` line 4597, `lhStep` line 11472 (Mocha at `p.x-2.9`, tower edge at 2.66), `fsBeacons` line 12133.

### B6. Glass Conservatory (matters 4, work M to L)
- **See:** `P/conserv.png`, `P/conserv-close.png`, `P/fall-conserv.png`, `P/night-conserv.png`, `P/me-conserv.png`. A glass box with a glass ball on it. Nine green balls inside, on snow. The frame lines vanish in the glass and leave white crosses. No door, no floor, you cannot go in. The brick path passes in front of it and ends on the lawn. The sign cuts the view in half. At night it is the same flat blue.
- **The real one:** a white Victorian glass palace in a park: a tall round-roofed palm house, a fan window over the door, two lower wings, thousands of small panes, warm and wet inside.
- **Should be:**
  - *Outside:* palm house 7 wide, 12 deep: brick foot .7, walls to 3.2, barrel roof to 6.6, a raised strip on top; fan window with 9 rays over a white double door; wings 3.5 wide and 3.6 high on both sides; white ribs as real bars every 1 unit (one merged mesh), one glass draw, faint inner mist.
  - *Inside, walk in:* a loop path 1.6 wide; middle bed with three palms (4 to 5.5 high), tree ferns, a banana; left wing cactus and a sleeping cat; right wing orchids and pitcher plants; hanging baskets; a small pond with lilies; butterflies; Morel with a mister.
  - *Season magic:* in snow this is the green, warm room of the town: panes fog up, Mocha writes "boo" on the glass. Once or twice a year the giant stinky flower opens and the whole town queues with pegs on their noses (a real Seattle event).
  - *Night:* it glows like a lantern, honey inside, leaf shadows on the panes, light on the snow.
  - *Sound:* drip, mister hiss, a frog.
- **Code:** `conservatory()` line 4606; make it a `p.interior` place with a door like the nursery; path line 3301.

### B7. Promenade and piers (matters 4, work M)
- **See:** `P/promenade.png`, `P/x-rail.png`, `P/me-mainwest.png`, `P/pier3.png`, `P/deck-west.png`. A plain beige strip and a grey kerb with blue posts every 3 units and **no rail between them** (the diary counts icicles "along the pier rail"). Nothing to buy, see or lean on; in winter all dressing is off (`DROW.off`, line 4923), so 150 units of waterfront hold nine benches. Main Street, the best axis of the town, ends at two bench backs.
- **The real one:** wood and iron, piers with sheds, a carousel sound, telescopes, fish smell, gulls, people with chips; steps down to the tide.
- **Should be:**
  - *Floor:* wooden boardwalk 3 wide along the edge, exposed-stone slabs behind, a brass line with small salmon that swims the whole length, tide steps (5 steps, 14 wide) down to the water at Main Street with two drift logs to sit on.
  - *Rail:* posts every 3, two iron bars and a flat wooden top at 1.1; in winter icicles hang from it (already in the diary).
  - *Things,* one every 12 units, all year: coin viewer, chip stand with a gull that steals, crab pots and coils of rope, planters with grasses, a rack of life rings, a map stone, Clem's busking spot with a hat, a little free library in a buoy.
  - *Main Street's end:* an arch or two tall masts with a lit blue wave and the word WATERFRONT, so the street has a goal, with the mountains framed under it.
  - *Pier 3:* until someone builds there, make it a working net pier: nets, a small crane, seals on a float (today: an empty brown slab).
- **Code:** lines 3295 and 3296 (slabs), posts line 5688, benches line 5828, `lotB` line 5261. Use the dressing kit (`kCrate`, `kBarrel`, `kGrass`, `kCart`, lines 4950 to 5010) with a new all-year row.

### B8. Cedar Lake Park (matters 4, work M)
- **See:** `P/park.png`, `P/fall-park.png`, `P/night-lake.png`: a perfect oval with a concrete rim, like a hotel pool; the ducks are snowmen (two balls and a cone); benches face along the shore; no reeds, no jetty, no path round it; the walking path is cut off at the rim.
- **Should be:** a natural shore: outline with two bays and a small island with a leaning willow; muddy edge, stones, reeds, lily pads (summer), a plank jetty 6 long with a rowing boat, a loop path of bark chips 1.8 wide with four benches facing the water, one great cedar with a swing, a duck house. Ducks with a real shape (body, neck, wing, tail curl; male and female), in a line, that come when you sit; in winter a heron on the ice and one skating corner. *Do:* feed the ducks, skip stones, swing, skate in January. *Sound:* quacks, reeds, drips.
- **Code:** `park()` line 4614, `fsDucks` line 12131, `pxIceTex` line 23723, path `lake` line 11146, benches line 5829.

### B9. The far city (matters 4, work M)
- **See:** `P/needle-base2.png`, `P/me-lighthouse.png`, `P/fall-lighthouse.png`, `P/night-skyline.png`. 26 grey boxes at random places (a different city every time you open the game), standing on the empty snow field 60 to 100 units behind the Needle, close enough to see that they have no ground floor. Some stand in the sea (`P/m-lighthouse-follow.png`). At night there are lit windows **on the roofs**.
- **Should be:** a fixed, painted Seattle-like outline in the sky picture itself, at the same distance as the far shore: about 16 towers in two depths with their feet in haze: a white old tower with a pyramid top and a globe, a tall dark one in three steps, a round-shouldered one, a slim one on a narrow foot, a library-like folded glass one, two cranes with a star of lights in December. Lights at dusk window by window, two red blinkers. No triangles, no draw calls. In front of it, behind the Needle: a band of firs and small roofs, so the town does not simply stop.
- **Code:** `p_sky` line 5695, `autSkyMerge` line 5058, `pxCity` line 23729; better inside `pxRidgeTex` line 23579.

### B10. Rain City Station (matters 3, work M)
- **See:** `P/station.png`, `P/x-station-back.png`: a shop with a garden shed on the roof. The front lamp stands exactly in front of the name. The back platform is good.
- **The real one:** a tall slim brick clock tower you see from everywhere, green glowing roof at night.
- **Should be:** a tower 3.6 x 3.6 and 17 high at the north corner, brick below, cream arches above, four live clock faces 2.4 wide, a green tile pyramid that glows after dark; the main door in its foot; the word STATION upright on it. It then closes the view along Main Street from downtown. Bells at the full hour before each train. Move the lamp 3 units.
- **Code:** `INTERIORS.station` line 4546 (cupola), lamp from `LAMPS` line 5754.

### B11. Nothing to do at the landmarks (matters 5, work L in all, S to M each)
- **See:** all phone pictures `P/_sheet-me.png`: the only button that ever appears is "Sit". `flPrompt()` (line 20858) knows talk, enter, sit, shop, note, stand up. The lift (`needleStep`), the wheel and the ferry (`rideStep` line 11478) take only Mocha.
- **Should be:** one clear button at every landmark, always for both of you:
  - Needle: "Go up" (8 s ride, the town sinks below; on top walk round the deck, viewers, and Mocha points at his own house).
  - Wheel: "Ride" (2 minutes, one stop at the top; he holds your sleeve; talk choices).
  - Ferry: "Board" (a real crossing of 60 to 90 s, wind, gulls, the city gets small; get off on the far side at a tiny landing with a snack stand, or stay on).
  - Troll: "Sit on his hand". Lighthouse: "98 steps". Lookout: "Take the picture". Conservatory: "Go in". Lake: "Feed the ducks". Cemetery: "Brush off a stone". Fountain: "Wish" (exists).
  - A small paper passport in the book: one stamp per place, a different stamp for sunset, snow and fog. Never a chore, no numbers on screen.
- **Code:** add kinds to `flPrompt`; camera pushes like `scope` (line 15658).

### B12. Waterfront Wheel, beyond the spokes (matters 4, work M)
- **See:** `P/wheel-pier.png`, `P/x-wheel-deck.png`: solid coloured cubes stuck on two pipes, no windows, no gate, no booth; at night it is dark (`P/night-waterfront.png`). From Main Street you see it edge-on, as a pole with boxes (`P/wheel-front.png`, `P/me-mainwest.png`).
- **The real one:** white, closed glass cabins, on the very end of a pier, and at night a huge light show mirrored in the bay.
- **Should be:** hub r .9 with a lit star; two rims joined by 24 bars; 24 cabins, white with round corners and dark blue glass all round, one glass-floored red one; A-legs on both sides meeting at the hub (feet 3.2 in front and behind, 6 left and right); a boarding deck with a striped booth, rope lane and bulbs. *Night:* 160 bulbs on spokes and rim (one draw), slow patterns: snowflake, heart, salmon, holiday colours; mirrored in the water as a soft streak. *Turn it* 35 degrees so Main Street sees the full circle. *Sound:* a music box you hear 40 units away.
- **Code:** `wheel()` line 4589, `fsWheel` line 12126, `byId.wheel` ry line 489.

### B13. Old Pioneer Cemetery (matters 3, work S to M)
- **See:** `P/cemetery.png`, `P/fall2-cemetery.png`, `P/x-cem-inside.png`. The best kept of the group, but: nine equal stones in a 3 x 3 grid on a perfect flat circle; no names; in snow the stones have no snow, in fall the grass is poster green in a golden town; the garden bulbs hang straight across the sign; the path stops at the gate. Mocha is a ghost: this could be the most touching place in the game.
- **Should be:** a winding gravel path in, a small rise, one giant maple in the middle with roots, a dark yew, 16 stones of five kinds (round, square, obelisk, a little stone lamb, a bench stone), leaning, mossy, snow on top; readable names with gentle jokes ("Here lies Edna Fogg, she told you it would rain"); fresh flowers that change weekly; a crow; one small blank stone he never talks about. Three ghost friends' lanterns at night. Bulb line up to 4.2 or away.
- **Code:** `cemeteryB()` line 5242; strand L5 line 5050.

### B14. Lantern Square (matters 3, work M)
- **See:** `P/square-market.png`, `P/night-square.png`, `P/square-arch.png`, `P/fall-square.png`. The winter market is good. But: **Lantern Square has no lanterns** (bulbs and street lamps only; the heron holds the single one); the arch's name is crossed out by a street lamp in front of it (`P/square-arch.png`: "L NTERN SQUARE"); the pigeons are seven bricks each; the snack cart's flat striped roof fills your view from the east; the fountain basin is an empty grey pan in winter; outside December the square is benches and planters.
- **Should be:** 24 paper and glass lanterns in five shapes, hung on five wires at 4 to 5 high all year, lit one after another at dusk (one draw), each season another colour; in the east strip an iron and glass pergola, 12 x 4 x 4.4, like the old one downtown: green columns, scrolls, a dry place in the rain with two long benches and Clem's piano on Thursdays; ice with a frozen leaf in the basin; proper round pigeons that scatter. Weekly small changes: flower carts in April, chairs and films in July, pumpkins in October.
- **Code:** `plazaB()` line 5280, arch line 5296, lamp from `LAMPS` line 5754 (Needle Way), pigeons line 18355.

### B15. Town Hall (matters 2, work S)
- **See:** `P/townhall.png`, `P/night-square.png`: a flat mustard wall with drawn lines; the grey name on a navy plate reads as an office; at night one lit window.
- **Should be:** a stone foot 1.2 high, three tall arched windows each side that glow, a copper-green cap on the clock tower, a lit clock face at night, two lamps with round globes at the steps, a flag that moves, Jot's crow nest sticking out of the tower.
- **Code:** `civicB()` line 5120.

### B16. Gus's houseboat (matters 3, work S)
- **See:** `P/x-houseboat.png`, `P/x-rail.png`: a red shoe box on a block; its boarding plank ends in open water.
- **Should be:** a real floating home, one of the things Seattle is loved for: cedar shingles, a curved roof, porch with a rail and a rocking chair, flower tubs, a stove pipe with smoke, lights on the water, a dinghy, and a small gangway from the promenade so you can knock. A row of three in soft colours would be a postcard.
- **Code:** `b40Props()` line 16093.

---

## C. Streets, trees and the ground between

### C1. Streets are roads for cars that never come (matters 3, work M)
- **See:** `P/street-main.png`, `P/fall-street.png`, `P/street-cross.png`, `P/fall2-main-far2.png`. Lane dashes run right up to and into the crossings; there is not one crossing for walkers, no kerb corner, no drain, no hydrant, no post box, no bin, no parked bike or car. The brick path stubs end in the lawn (left edge of `P/fall-street.png`).
- **Should be:** brick-red crossings with cream edges at all 6 crossroads, and one rainbow crossing at Needle Way and Main (every Seattle person will smile); dashes stop 5 units before; round iron covers with a map of the town cast in them (one is a treasure hint); hydrants, blue post boxes, bins with a raccoon at night, bronze dance steps set in the pavement by the record shop that you can step through with Mocha. One slow little streetcar on Main Street instead of cars (see Big ideas).
- **Code:** line 3298 (`ROADS`), sett canvas `autSett`, kit `kBoard`, `kBarrel`.

### C2. The street lamps (matters 3, work S)
- **See:** `P/street-cross.png`, `P/square-arch.png`, `P/station.png`: by day the glass is a dark brown wooden block; lamps stand in front of the station's, the market's and the square's names.
- **Should be:** milky glass by day (`#EDE3CC`, a little self light); downtown the old Seattle form: a green post with three round white globes, one high and two low; a rule that no lamp stands within 4 units of a line from the street to a sign.
- **Code:** `LAMPS` line 5754, head colour `#5b5446` when off.

### C3. Far things turn into white paper cut-outs (matters 3, work S)
- **See:** `P/fall-street.png` (left, on the horizon: white house, white lamp, white posts), `P/fall2-main-far2.png` (a white lamp post, the grocery washed out), `P/fall-conserv.png`. Fog paints far objects cream while the painted hills behind them are dark teal, so distance looks like missing pictures.
- **Should be:** far things sink into the colour of the hills behind them, in every season. The spring and summer rule does it already.
- **Code:** `pxSky()` line 23757 (`SEASON_KEY==='spring'||'summer'`: `scene.fog.color.lerp(U.f1.value,...)`). Use it in fall and winter for objects beyond about 90 units only, so the approved near light stays.

### C4. Fall maples look like stacked roof tiles (matters 3, work M)
- **See:** `P/fall-hilltop.png`, `P/fall2-lake-w.png`, `P/fall2-main-far.png`: every maple is a beehive of hard orange shingles with a straight trunk. The bare winter maples and the firs are much better.
- **Should be:** loose, round, uneven crowns: four or five soft leaf clouds on two visible boughs, leaf-shaped edge, gaps with sky, gold inside and red outside; two or three sizes; leaves that really fall from them. Add three Northwest trees so nature is not only "cone or ball": the madrona (peeling red bark, leaning, at the lookout and the point), the big-leaf maple with moss and ferns on its arms (cemetery, troll), flowering cherries (along the library and the lake, the great week in late March). Sword ferns, ivy, moss at every tree foot.
- **Code:** maple block line 5738, `leafTierG`.

### C5. Colour patches that do not know the season (matters 3, work S)
- **See:** `P/fall-hilltop.png`, `P/fall2-hill-view.png`, `P/fall2-cemetery.png`: lime green hill, lots and cemetery in a gold town.
- **Should be:** the ground's own season colour, with a soft edge.
- **Code:** `hill()` `#79a06a`, `lotB` `#7fb26a`, `cemeteryB` `#6f9a5c`. The winter repair for the hill is at line 23875: do the same for fall.

### C6. Name boards in the air (matters 3, work S)
- **See:** `P/needle-base2.png`, `P/conserv.png`, `P/x-water-walk.png`, `P/me-wheel.png`: the same brown serif board hangs in front of every landmark, without a post, often cutting the picture in half.
- **Should be:** each place says its name in its own way: metal letters on the ground (Needle), bulbs on an arch (wheel), painted on the roof (ferry dock), an enamel plate by the door (conservatory), a carved log (park), nothing at all (troll, lookout, lighthouse: those are secrets).
- **Code:** `sign(p.name,...)` in `needle`, `wheel`, `dock`, `conservatory`.

### C7. Two forgotten houses (matters 2, work S)
- **See:** `P/mountain.png`: the blue house on Maple Row: one box, a dark roof without snow while all others are white, no door step, no garden.
- **Should be:** porch, chimney, snow, two bushes, a light, a cat in the window. Small Craftsman houses with deep porches are Seattle's face.
- **Code:** `neighborHouse()` line 4715, `HOUSES` line 7032.

---

## D. Order I would build in

1. All of A (small repairs; the pictures get better at once).
2. B2 Lookout, because the view costs little and is the picture people will share.
3. B1 Troll, then B4 Ferry, then B3 Needle (the three shapes a Seattle person checks first).
4. B11 one button each, starting with Needle, Wheel and Ferry (Mocha's side already works).
5. B7, C1, C2, C6 as one "street and waterfront kit" (rail, planks, piling, globe lamp, viewer, crossing, sign letters): the wheel, dock, arcade, lighthouse and houseboat all use it.
6. B9 and C3 (the distance), then B5, B6, B8, B10, B12 to B16, C4.

## E. Big ideas

1. **The postcard view.** Move Lookout Hill north-west of the Needle; the town, the Needle, the bay and the mountain then make one unforgettable phone picture, in every season and every light.
2. **Everything Mocha can ride, you can ride with him.** Needle lift, wheel, ferry: one button, one short trip, one talk that only happens there.
3. **The little train in the sky, or the green streetcar.** Seattle has a monorail to the Needle and once had old green streetcars on the waterfront. One small vehicle that hums along Main Street to the water and back every few minutes gives the empty streets a reason, and a seat for two.
4. **Lights-on hour.** At dusk the landmarks wake one after another: lanterns, wheel, ferry windows, Needle, lighthouse beam, glowing conservatory, station roof. Today every one of them is dark at night.
5. **A Rain City passport** in the book: a stamp for each place, special stamps for fog, snow, sunset and "the mountain is out". A gentle reason to walk everywhere.
6. **The town leaves things for the troll.** What the town did that week (a scarf, a pumpkin, a birthday cake) lies in front of him, so he is worth a visit every week.
