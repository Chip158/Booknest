# v21 BUILD PLAN: the town he will want to walk through

S = /tmp/claude-0/s/506499491324/scratchpad. Units are game units, north is -z, the water is west (-x).
Line numbers are lines of `S/m7/test/index.html`. **The start file will have moved lines: always find a place by its text or function name, never by number.**
Read with this: the five audits in `S/v21/`. This plan decides between them. Where a card here says something else than an audit, the card wins.

## 0. In one page

**What the owner said:** the gum wall and the market do not look like the real ones; find everything else that is off; make it ten times better.

**What is wrong, in one sentence:** sky, water, trees and snow are good, and everything people *built* is still a first sketch: one shop stamped 16 times, landmarks of 2 to 7 lines of code each, rooms that are 80 to 90 percent bare floor, and a town where the only verb is "Sit".

**What we do**
1. **Step 0, the kit** (two people, first, short): the sockets that keep eight builders out of each other's lines, the new ground heights, and one set of parts: walls, windows, cornices, roofs, signs, neon, crates, flowers, fruit, fish, bread, jars.
2. **Eight jobs at the same time**, each in its own copy:

| Key | Job | Size | The one picture that proves it |
|---|---|---|---|
| `market` | The market outside: sign corner, open arcade, pig, brick street, steps to the water | L | You under the clock, fish and flowers behind you |
| `gum` | Bubblegum Alley: arch, gum, little theatre, "stick some gum" | L | The long wall, close, with your own initials in it |
| `inside` | The market hall, the flying salmon, and the faults every shop room shares; café, grocery, bakery | L | Gus throwing, the hall full |
| `fronts` | 16 shop fronts with 16 faces, windows with things in them, signs, the station tower, the library | L+ | Main Street at dusk, no two alike |
| `homes` | Mocha's house outside and inside, Willa, the pink and the blue house, Wendell | L | Mocha's front door |
| `streets` | Paving, kerbs, lamps, crossings, street ends, lots, the lane, the lake, the far city | L | Any street corner looking both ways |
| `landmarks` | Repairs, lookout, troll, Needle, ferry and piers, wheel, lighthouse | L+ | The postcard view |
| `play` | Arrivals, talk, fog, buying and giving, riding with him | L | "i had a rough day", and he comes and sits down |

3. **Merge** in the order of the table. Show the owner pictures after `market` + `gum`, and again at the end.

**Three laws for every picture**
- *Judge at 390 x 844 from where he walks*, never from a free camera above. The portrait view shows about 5 to 6 units of width and reaches up to about y 7.
- *No phone screen shows more than one third plain wall or plain floor.*
- *Cover the sign: would somebody from Seattle still know the place?* If not, the shape is not finished.

**What I measured and tried for this plan** (test copy, Dec 22, 13:00, phone tier, walking view; `plan-work/meas.js`)

| View | Draws now | Triangles now | Allowed after everything |
|---|---|---|---|
| Main Street from the middle, looking west (the heaviest street view) | 158 | 263 k | 215 / 320 k |
| Main Street from the middle, looking east | 101 | 129 k | 170 / 230 k |
| Market corner | 67 | 120 k | 150 / 240 k |
| Café front | 78 | 138 k | 115 / 190 k |
| Fog Street | 106 | 137 k | 150 / 210 k |
| Mocha's gate / the side of his yard | 161 / 195 | 200 k / 242 k | 190 / 225 k, 220 / 265 k |
| Lantern Square | 81 | 180 k | 120 / 230 k |
| Promenade | 67 | 131 k | 120 / 220 k |
| Foot of the Needle | 129 | 182 k | 165 / 240 k |
| Behind the market, looking east (audit) | 227 | 322 k | **190 / 250 k**, with the hide rule in 1.6 |
| Lookout, whole town (audit: 263 / 296 k from the old hill) | 263 | 296 k | 300 / 325 k |

Three shared pots are nearly empty, which no audit saw:
- **Light pools: 144 of 160 used** once the window lights exist. Step 0 raises the limit to 224.
- **Sign sheet: 43 of 48 cells and 15 of 16 strips used.** Step 0 makes a second sheet.
- **Shader programs: 80 of 84.** The kit may add two, `gum` none (it uses the kit's), everybody else none.

One fault already has its cure: **Cedar Lake is a white plate in fall** (a 5 out of 5 in the audit, cause unknown). Give its material a 4 x 4 picture with alpha 0 ("no ice") and it takes the same path that is right in winter: living water. Tried in the running game on Oct 20, see `plan-work/lake.png` (before, after). Why it is white without a picture I still do not know; renaming a double patch id did not help.

---


## 1. Step 0: shared parts first

Two people, before anybody else starts. **K1** makes sockets, ground and building parts, **K2** makes the goods. Both work on the newest merged game (the v20 play-test round and the round 4 pieces must be in). Result: `S/v21/base1.html`. Everybody else copies that file.

### 1.1 Sockets (K1): why eight people do not collide

One object, declared on its own line right before `const PLACES=[`. Jobs only *fill* it from their own block. The old lines that read it are changed once, by K1, and then nobody touches them.

```js
const V21={build:{},front:{},line:{},box:[],peel:[],seg:[],circ:[],pier:[],floor:[],floorFn:[],path:[],
  arrive:{},act:[],lampNo:[],treeNo:[],cover:[],hide:[],tick:[],night:[],at:{}};
```

| Socket | A job writes | Read by (K1 edits this line once) |
|---|---|---|
| `build[id]=fn(p,grp)` | a whole new builder for a place | `buildPlace` 5418: asks here first |
| `front[id]=fn(p,grp,fw,L)` | front wall, roof, sign, awning of a shop; the room walls stay | `shop()` 3336 to 3354; `polFacades` 5392 then skips that shop |
| `line[id]={y,fz}` | where holiday strings hang (shops, Wendell, `h0`, `h1`) | `holFronts` 7036 to 7037 |
| `box`, `peel` | camera boxes, roofs that fade when you stand under them | end of `flBuild` 20321; after the three `flPeel` calls 20502 |
| `seg`, `circ` | walls and round things you cannot walk through | in `COL`, new line after 11343. The two fixed circles in 11333 (Needle, lighthouse) become entries, so `landmarks` can replace them |
| `pier` `[x0,x1,z0,z1,open]` | walkable planks over water; `open:1` = no wall on its west end | after `PIERS` 11127 and in 11337 |
| `floor` `[x,z,cos,sin,hw,hd,h]`, `floorFn` `{x0,x1,z0,z1,f(x,z)}` | raised floors; stairs, ramps, terraces. `floorFn` wins over everything, also over the "at least .62 over water" rule | `groundTop` 11134, `navFloor` 11155 (the old hill dome goes) |
| `path` | walking lines | after `EXTRA_PATHS` 11147 |
| `arrive[id]` | the arrival picture, see 10.1 | `play` reads it |
| `act` `{id,near(x,z),label,run(),cost}` | one more thing for the big button | one line in `flPrompt` after `note` 20864 |
| `lampNo` `[x,z,r]` | no street lamp here | `LAMPS` 5754 and `LAMPS_PTS` 5038 |
| `treeNo` `[x,z,r]` | seeded trees taken out here | after the seeded loop 5726 |
| `cover` `[x0,x1,z0,z1,y]` | a roof: no falling rain or snow under it, no umbrella up | the falling ribbons `PXFALL` 23857 (the six nearest roofs) and the umbrella choice 13040 |
| `hide` | see 1.6 | once per frame |
| `tick(dt)`, `night(k,h)` | motion near the camera only; once a second | `frame()` |

Two block places per job, made by K1 with the job's name in them. All new code goes there:
- `// ==== V21 <KEY> A ====` shapes: before `// B10: furniture capture` (5406), so it exists when the places are built (5640).
- `// ==== V21 <KEY> B ====` behaviour: right before `// ==== JOIN (v20)`.

K1 also splits lines that two jobs would need: `HOMEPT` 16059 (willa, boat, shed on one line) into one line per home; the houseboat and the shed in `b40Props` into two calls; the arcade deck out of `shop()` 3350; the long quay box 3295 into two pieces with a gap from z -22 to -6.

**The trees must not move.** Every tree in town comes from one row of random numbers that depends on the places. K1 freezes the old blockers as a fixed list for the seeded loop, then marks trees that stand in `treeNo` as `off`; an `off` tree still uses up its random numbers and draws nothing. Check: all other trees at the same spot to .01.

### 1.2 The town table (K1 writes these rows, nobody else)

| Place | Old | New |
|---|---|---|
| market | x -36, w 30, h 8 | x -33.7, z -16, w 25.4, d 12, h 6.7 |
| gumwall | (-50,-60) | x -41, z -24.5, ry 0, w 20, d 5, still secret |
| ghostlight (new) | | "The Ghostlight", x -41, z -32.3, w 20, d 10.6, h 10, solid, no path |
| hill | (-30,96) | x -43, z -112, w 16, d 9, floor y 10. Name stays Lookout Hill |
| needle | w 10 d 10 | w 3 d 3 (you walk between its feet) |
| shops with an upper floor | | new field `up` = height added on top of the room (rooms keep their ceilings): café 2.4, books 1.4, thrift .6, threads 2.1, bakery 2.2, lantern 1.5. `flBuild` uses h + up |
| Hollis' shed | (-36,-26.4) | (-46.5,-39.8), facing Fog Street |
| W_SPOTS.market | (-36,-4.5) | (-33.7,-4.9) |
| SECRETS.market | | (-57,-24.5) (-48.7,-24.5) (-32.2,-24.5) (-30.4,-26.2) (-28.6,-24.4) (-9.6,-24); and a new path (-48.7,-4.6) to (-48.7,-24.5) |

Old saves: discovered places stay discovered. If Mocha, you, a bike or a neighbour stands inside something solid after loading, he is put on the nearest free spot. No save field is lost.

### 1.3 The ground (K1)

| | Today | New |
|---|---|---|
| Pavement top | .14 | **.20** |
| Kerb stone | none | .22 high, .16 wide, `#B4AEA6`, one merged mesh |
| Road top | .155 (above the pavement!) | **.10** |
| Carriageway | 7 wide | **5.6** (x or z 2.8 each side); pavement 2.8 to 5.5 |
| Light pools outdoors | y .37 | **y .23** (today they cut chair legs and gate posts in half) |
| Paths to doors | start 3.5 in front of the wall | start **at** the wall |

`ROADTOP`, `groundTop`, `navFloor`, the kerb ramp (.25) and the walking lines (road +-4.6) follow. The market arcade floor is .20 too: no step for anybody.

### 1.4 Building parts (K1): made once, used by all

**The wall sheet `wal`.** One grey 1024 x 1024 picture, 64 pixels a unit, tinted by vertex colour, in the town batch. It repeats sideways only and has four bands, each 4 units high, so one picture dresses every wall in town with one draw per map cell:
1. old brick, .42 x .14, joints .012, one brick in nine darker, some lighter
2. boards, lap .28, a soft shadow under each
3. stone and stucco: blocks 1.6 x .6 with a thin joint, brushed
4. shingles .5 wide with round ends (roofs, gables, Mocha's house)

`K.wall(x0,x1,y0,y1,z,ry,band,col,holes)` builds the wall *around* its windows and doors, split every 2.5 units because the world bends. It replaces two or three private wall pictures per building.

| Part | Call | Rules |
|---|---|---|
| Windows | `K.win(type,x,y,w,h,o)` types: `sash` (4 over 1), `tall`, `arch`, `bay` (out .55), `box` (square bay, out .7), `glass` (floor to 3.0), `round`, `shutter` (roll-up) | frame .12 wide and .08 deep, sill .16 out, real bars. The glass of all windows in town is **one** see-through mesh, opacity .12, two thin shines |
| Window stage | `K.stage(x,y,w,h,slot,fn)` | floor board, back card, 6 to 12 goods, one lamp; built *outward* into the bay, so the room is untouched. It glows with the shop's own light slot |
| Doors | `K.door(...)` | dresses the existing door: frame, threshold tile, transom light. Clear opening at least 1.9 x 2.7 |
| Cornices | `K.cornice(w,kind)` | `plain`, `teeth` (blocks .2 every .72), `step`, `shell`; .35 deep |
| Roofs | `K.roof(kind,...)` | `hip`, `gable`, `mansard`, `saw` (glass saw-tooth), `flat` + parapet, `hat` (witch), all in band 4, gutter .1 and down-pipe .09 included |
| Awnings | `K.awn(id,...)` | cloth with .06 sag, valance .3, two iron arms, a drum at the wall. **Out when open, rolled in when closed.** Kinds: striped, plain, half-round, glass on iron |
| Signs | `K.sign(kind,text,...)` | `gold` letters on a painted band, `tube` light, `cut` letters on a rail, `wall` old painted advert, `board` carved. Depth .12 to .25. Text is always drawn at its true proportions |
| Hanging signs | `K.blade(shape)` | a shape, not a card: cup, record, book, button, paw, wheel, lantern, loaf, fern, reel; 1.1 wide, swings 3 degrees |
| Neon | `K.neon(text,h,face,side)` | three layers .09 apart: dark side, red face, pale tube; off by day it still reads |
| Bulbs | `K.bulbs(pts)` | round (10 x 8 faces), radius .06, cap and wire, clear glass by day; never below 75 percent at night. Replaces the brown six-sided "potatoes" (`hBulbG` 7002 gets the same shape) |
| Street things | `K.rail` `K.planks` `K.pile` `K.lamp3` `K.bench` `K.bin` `K.hydrant` `K.post` `K.bollard` `K.crate` `K.barrel` `K.scope` `K.lantern` | bench: slats with gaps, curled iron arms, seat y .50, brass plate with a line of town lore |

**The second sign sheet `SGN`**, 2048 x 1024, one mesh, one draw. Both sign sheets get a polygon offset, so street names stop tearing. Rows are given out now: market 0 to 255, gum 256 to 447, fronts 448 to 767, inside 768 to 831, streets 832 to 895, landmarks 896 to 959, homes 960 to 1023.

**Two shader patches, and no more:** `lit` (a stage takes the brightness of a light slot times its vertex colour) and `selfK` (a picture gives back a part of its own colour in the shade; without it gum and price cards go grey). Give every patch its own id: today two are called `q` and two `k`.

**Night glows:** limit 512 to 640. Allowed new glows and pools: market 16 / 10, gum 10 / 8, inside 0 / 0 (own room lamps), fronts 28 / 10 (and it gives back the cinema's 28), homes 6 / 4, streets 6 / 6, landmarks 24 / 8.

### 1.5 Goods (K2): about 60 small shapes, baked

They go into a new batch key `gd` (same material as the town batch, casts **no** shadow, hidden beyond 45 units). In rooms they go into the room's merged mesh plus one label picture (+1 draw).

| Family | Shapes (triangles) |
|---|---|
| Fruit and vegetables | apple with dimple, stem and blush (48), pear (48), orange (40), lemon with tips (40), cherries (36), grapes (70), tomato (40), cabbage (72), carrots with leaves (60), leek (40), corn (44), mushrooms (40); `pumpkinG()` exists. **Green leaves and paper between the rows: never bare plastic balls** |
| Fish | whole salmon .9 long: silver belly, blue-grey back, forked tail, eye, gill (84); sockeye, red; fillet with white lines (20), crab with legs (96), oyster (14), clams (12), prawn (24), ice lumps (12) |
| Flowers | tulip (36), dahlia in three rings (60), sunflower (48), daisy (32), lavender (18), eucalyptus (24), leaf (2), paper cone (14), open bucket with a rim (40). Petals, never faceted stones |
| Bread and sweets | loaf with three cuts and flour (44), baguette (32), croissant (60), roll with spiral (40), lattice pie (72), layer cake (60), cookie (16), donut (48) |
| Jars and boxes | jar with lid, label and contents to 80 percent (48), bottle (40), tin (36), box (12), flour sack (40), milk carton (20), egg box (28), teapot (90), plates (40), hat (40), boots (56), suitcase (36), clock, camera, snow globe, yarn ball, folded jumper, cloth bolt, plush ghost, plush orca, seed packet, lead, bone, brush |
| Sets | `K.pyramid(kind,rows)` 5+4+3+2+1, `K.tray`, `K.bunch(kind,n)`, `K.bouquet`, `K.icebed(w,d)`, `K.shelfFill(style,...)`, price card on a stick |

Label picture 1024 x 512, 32 drawn labels, all our own brands: Drizzle Oats, Ferry Wake Tea, Moss & Co. Soap, Hank's Pancake Mix, Damp Sock Darning Kit, Grandma Fogg's Pickles.

**`goods()` 3415 then asks the kit**, so 13 shops stop selling toy bricks without anybody opening them. Rules built in: groups of 3 to 7 of one kind, a gap, the next kind; one empty place per shelf; **the display places for today's stock stay free** (today teapots stick out of boxes).

### 1.6 Two speed rules (K1)

1. **Hide what a wall hides.** While the camera is inside Bubblegum Alley (x -51 to -31, z -27 to -22, y under 5), all town chunks east of x -32 are switched off. The bend at the east end makes this invisible. Measured in the mock-up: 269 draws / 367 k becomes 172 / 212 k.
2. **Small things end at 45 units** (`gd`, window goods, bulbs' wires).

### 1.7 Body sizes to build for (another team makes the people)

Three studies exist; the owner has not chosen. Heights of the skull: most adults 1.45 to 1.9, his guy 1.86 to 2.05, Gus 2.05 to 2.25, Odalie up to 2.3, tiny ones 1.25 to 1.4. **Heads are .9 to 1.25 wide, arms reach only .35 to .5.** Mocha stays as he is: about 2.6 high and 3.3 wide with arms and glow. Today's walker is 2.4 with hair.

| Thing | Today or in the mock-up | Build |
|---|---|---|
| Counter top above the customer's floor | 1.23 | **.90**, at most .75 deep; the keeper stands on a .25 step |
| Stall front edge, last row of goods | 1.0 to 1.7 | **.75 to 1.45** |
| Price cards, top | 1.9 | **1.75**, and always *behind* the front row |
| Table | 1.0 | **.72** |
| Chair, bench seat | .62 | **.46, .50** (feet may swing) |
| Stool | .76 | **.62** with a foot ring |
| Shelf for things you can buy | up to 3 | goods to **1.6**; above that only dressing |
| Shop window | glass from .63 to 3.5, planters before it | **.6 to 2.6**, transom above |
| Knocker, letter slot, telescope | not ruled | **1.25, .9, 1.15** with a small step |
| Lowest edge of lamps and signs over a walk | not ruled | **2.75** (Mocha) |
| Narrowest lane | not ruled | **2.0**, 2.4 where Mocha and you pass each other |

Put these numbers into one table `BODY` in the kit and use the names. If the chosen people are taller or smaller, one table changes.

### 1.8 Step 0 is done when
- The game looks the same as before except: lower road, kerb, light pools, round bulbs, real goods on shelves. Smoke at 1, 9, 15, 21 without errors; three old saves load.
- All trees stand where they stood (except those in `treeNo`). `node --check` is clean.
- A test page `kit.png` shows every part once, at walking distance, day and night, **and they look good enough to buy**. If the wall sheet flickers or bleeds between its bands on a real phone, fall back to four pictures of 512 (three more draws per map cell).
- Programs at most 82. Boot time on this machine at most 250 ms longer.
- K1 and K2 write `KIT.md`: every call with one line and one picture.

*Not tried yet by anybody: the wall sheet, the `lit` patch, the `cover` test in the falling rain. Try these three in the first hour.*

---

## 2. Rules for all eight jobs

**Working copy:** `S/v21/build/<key>/index.html`, a copy of `base1.html`. Never edit another copy. New code only in your two blocks. Old lines only if your job card lists them under "Owns". Something wrong elsewhere: write it into your report, do not fix it.

**Never break:** phone first (390 x 844, then 844 x 390); Mocha keeps his exact face and his own will (the player only nudges through `userBias`; nothing writes `G.act`, `G.target`, `G.mode` from input or camera); the approved dry fall-day light; soft, near-only sounds; no brand names; no photo in the game; saves never lose anything, new save fields are short, capped and have a fix function; no new lights; nothing allocated per frame; new materials go through PREWARM; the three.js loader and the `#err` texts stay.

**Budget for one job:** at most 60 KB of new code, 50 ms at boot, big pictures painted in idle slices of 4 ms with a plain stand-in until then. All new pictures together at most 48 MB on the phone's graphics chip.

**Tools:** `S/v20/mk.sh` makes a test copy; `S/v21/tools-landmarks/lm.js` free camera; `S/v21/tools-shops/walk.js` the real walking view; `S/v21/rooms-work/room.js` rooms; `S/v21/plan-work/meas.js` budgets; `MOCHA_SLOTS=7`, one browser per person, always closed.

**Pictures every job makes.** *Before* first, on `base1.html`; *after* from exactly the same cameras: 13:00 snow (2026-12-22), 13:00 fall (2026-10-20), 13:00 spring (2027-04-20: nobody has looked at spring or summer at all), 17:00 dusk, 20:00 rain. One sheet `BA-<key>.png`, before above, after below, at most 12 pictures, no text over them.

**Finished means:** the numbers of the job card are met and written down; `node --check`; smoke at 1, 9, 15, 21 without errors; three saves load; no camera above a roof you stand under; no walking through goods; a report `RESULT.md` with what is still wrong, honestly.

**Later wrappers:** many functions are wrapped again further down (`{const f=X;X=function...}`). Search for every wrapper of a function you own; they are yours too, but add to them, do not remove them.

**Merge order:** market, gum, inside, fronts, homes, streets, landmarks, play. Three-way against `base1.html`. After each merge: smoke, the job's own three pictures again, and the budget table in section 0.

---

## 3. Job `market`: the market outside

**Goal:** from one phone picture, without a caption, a Seattle person says "Pike Place", and the front of the market is the fullest, warmest place in town.

**Start from:** `S/v21/mk/mock-all.js` (the audit's working mock-up, 63 KB) and `sheet-new-outside.png`. It is right in plan, proportion and light. It is *not* right in: exploded arch stones, a pig like a potato, six-sided bulbs, fruit like plastic balls, a globe that hangs in front of the word GUS'S, floor names that shout.

**Owns:** `market()` 4564 to 4570; the awning boxes 20317; the brick street plane; the quay between z -22 and -6 (it draws its own piece of quay there; K1 has already split the long quay box 3295); block A and B `MARKET`; `V21.at.ice`, `V21.at.throw`; the season dressing site `muertos:market` 16161. World area: x -65.5 to -20.7, z -22 to 3, **not** the arch (x -51 to -46.4, z -22 to -10: that is `gum`) and not the room.

### 3.1 The sign corner (x -51 to -41.3)
- **Shape:** two green posts .52 square, 5.2 high, red caps .58 x .75. A cream panel 8.9 x 1.24 at y 4.28, thin red neon FARMERS MARKET, twelve small green blocks under it. The middle post stops at 3.4, under the panel. On the canopy, turned 24 degrees to the south-east, an open black steel frame 8.1 wide, y 4.95 to 9.0. MARKET 5.0 x 1.75 centred at y 5.95, PUBLIC 4.6 x 1.75 at y 7.75, tall narrow letters (width .62 of the height). The clock at the right end of the letters, 2.84 across, .36 thick, centre y 6.9, red hands, 40 bulbs. **It shows the real time** (`TCLK`, once a minute).
- **Colours:** post `#3F5F52`, light green `#6E9482`, cream `#EFE2C6`, dark cream `#D3C09B`, letter face `#E0362B`, side `#5A1713`, tube `#FFD9C9`, frame `#2A2628`.
- **The pig:** bronze, on a stone slab 1.5 x .9 x .3 at (-46.4,-4.85), nose to the street. 1.25 long, .95 high at the shoulder: clay builder (`wkClay`), real snout disc, four trotters, fold at the neck, curled tail, one bent ear, small rain hat on her head (our own), coin slot in the back. Bronze `#8A5A34`, worn gold `#D9A24E` on snout, ears and back. 900 triangles.

### 3.2 The arcade: five little scenes, each 5.08 wide (x -46.4 to -21, z -10 to -5.9)
- **Frame:** floor .20, clay tiles .5 square `#C9A888` / `#B58F72`. Every second tile carries a name, letters only a shade darker than the tile (in the mock-up they shout): a sheet 1024 x 512 so that no name repeats on one screen. Canopy 3.4 at the front edge, 4.3 at the wall, cream edge with a round bulb every .62, light green rafters every 1.27, flower boxes on top. Green posts at x -36.24, -31.16, -26.08, -21.25 (light foot and capital, brackets). Light bar at y 3.05 with an enamel lamp every 1.27 (lowest edge 2.75); one milk globe .48 per bay near the street, **between** the signs, never before a word.
- **Back wall:** a painted warm "deep inside" (1024 x 512): heaps, garlic, hams, people far back. It buys an open market for one picture.

| Bay, centre x | What stands there (edges at the new low heights, 1.7) |
|---|---|
| 1 chowder, -43.86 | red counter 3.9 long, top .90, four red stools .62 (real SEATS, view 'street'), steaming pot, bread basket, chalk board. Sign y 2.55 "Hot Chowder, and a stool with a view" |
| 2 **fish**, -38.78 | blue front `#1F4E79`, ice bed 4.5 x 1.9 in three steps y .78 to 1.40, 35 whole salmon side by side with heads to the front, ten crabs, oysters, clams in a net, lemon halves, cards behind row one: "Sockeye, so red! 17", "Crab, he pinches", "Yes, we throw them", "Oysters, shy ones". Sign "Gus's Fish, low-flying salmon since 1931". Wet floor under it, a hose, a drain |
| 3 the door, -33.7 | roll-up door 3.2 x 3.1 to the hall, crates and a hand truck, a bench with a sleeping cat |
| 4 fruit, -28.62 | green steps y .75 to 1.45, six pyramids in clean colour blocks, a second row behind, leaves between, garlic strings, a scale, paper bags. Sign "Pyramid Produce, please take from the top" |
| 5 flowers, -23.54 | 14 buckets on two steps, 42 bunches in brown and cream paper, seven heads each, a table with paper roll, scissors and ribbon. Sign "Rainy Day Flowers, wrapped while you wait" |

### 3.3 Above, street, water
- **Above:** warm stucco `#E3CFA6` y 4.2 to 6.7, six red-brown window bands `#8E4338` 3.9 x 1.5 (kit `sash`), a cornice with teeth, green roof sign 12.4 x 1.55 "Meet the Growers" on the east half. Flat roof. A pigeon row.
- **Street, x -58 to -20:** worn red-brown brick `#8F5544 #9A6250 #84493B`, laid in arches, between two pale stone bands; two crossings of cream bars; no centre line. One picture 512, wet-look flag on.
- **The water end, x -65 to -51, z -22 to -6:** eight broad pale steps .62 deep and .13 high, 9 wide (z -17.5 to -8.5), going down into the water; green rails, two wooden blocks to sit on, two benches, a telescope at (-59.3,-8), a gull on the rail, a heron sometimes on the lowest step.

### 3.4 Light and weather
| Day | Dusk | Night | Rain | Snow | Seasons |
|---|---|---|---|---|---|
| Arcade in shade, lamps on all day: the front glows at noon | neon wakes letter by letter at sunset, two flickers, then steady | red glow 10 wide in the sky behind the sign; stalls under green cloth after 18:00, bars, globes, chowder and big sign stay lit until 21:00, sign and clock all night | **no rain under the canopy** (`V21.cover`); drops in a line off the edge; red mirrored in the brick; no umbrellas up under the roof | lies on canopy, sign frame, clock top, pig's hat | daffodils; geraniums; heather and small pumpkins; fir, lights, garland, a wreath on the clock (hang them through `V21.line.market`) |

**Moves:** steam from the pot, bulbs swing 1 degree in wind, water off the ice, pigeons, awning cloth over the stalls rolls down at 18:00.
**Sounds that exist:** `gull`, `tink`, `bell`, `rustle`, `plip`, `splashS`; Gus's calls through `kSay` with `babble`.
**Small stories:** tiles ("for nana Ruth", "rain club 1987", "clam day", "sorry, Kevin"); a lost glove on the hand truck; a list of thrown-fish records on the fish bay's side wall.
**Mocha and people:** Mocha bows to the pig, floats at the fish edge (spot `market.ice`), waits in the arch when it rains. Clem busks by the middle post 11 to 14. Hollis sells pumpkins at the crates on Saturdays. 4 to 8 visitors: `inside` writes the timetable, you give it standing places `V21.at.arcade` (ten points, facing the goods, .9 from the edge).
**You can:** rub her snout (gold sparkle, low bong `bell` at half pitch); drop 1 coin for the town (asks first, goes to `S.town.fund`, the card says how much is in it); sit on a stool; look through the telescope (`scope` camera).

**Budget:** 14 draws, 45 k triangles. *Baked:* everything that stands still. *Instanced:* nothing. Frame and stalls in `vc` and `wal` (0 extra per cell), goods `gd` 1, neon and clock 3, floor, street, inside picture 3, signs 1, pig in `vc`. Shadows only from frame, posts and sign.
**Order:** posts, floors and collisions with grey boxes, walk it with the real camera; sign corner; fish bay finished to the last lemon, **show it**; other bays; upper floor; street; steps; night, rain, snow; pig.
**Checks:** from the pavement no phone screen with more than a third plain wall (look at every 3 units from x -50 to -21); the pig sees the gum through the arch; nobody can walk through a stall; clock right to the minute; letters readable from (-20,4) and from the promenade; budget row "market corner".
**Pictures:** `corner|h|-41.5,2.6,12.5|-46,4.6,-6`, `fishbay|h|-37.5,1.9,-2.4|-38.8,1.5,-9`, `street|h|-22,2.4,2.4|-44,3.4,-7`, `flowers|h|-24.5,1.8,-3|-23.5,1.4,-9`, `steps|h|-53,3.2,-4|-64,0,-15`, `far|h|-14,3,3|-46,6,-6`, and the walk view at (-33.7,-3).

---

## 4. Job `gum`: Bubblegum Alley

**Goal:** you see it, you say "ew", you smile, and you come back next week to look for your own piece.

**Start from:** `S/v21/mk/gumtex.js` and `mock.js` (alley part), `sheet-new-outside.png` lower row. Better than today by a mile, but in the close-up `new/10-gum-close.png` **the pieces are as big as pebbles and all pastel: it reads as sweets.** The real wall has about 180 pieces on one brick; white, grey-pink and mint with small hard specks.

**Owns:** `gumwall()` 4611 to 4613; camera boxes 20313; Hollis' shed (K1's split call from `b40Props`, `HOMEPT.shed`, `COLX` 16092); the gum lines 590 and 21868; `S.you.gum`; blocks `GUM`. World area: the arch x -51 to -46.4, z -22 to -10; the alley x -51 to -30.8, z -27 to -22; the Ghostlight; the loading court x -30.8 to -20.5, z -31 to -22; the old lot at (-50,-60) (grass, a bench, one lamp).

### 4.1 The way in
Under the clock, left of the neon, an arch in old brick: 3.4 wide, 3.65 high, 13 pale wedge stones laid **tight** (gap .02), pink sign 3.0 x .62 "Bubblegum Alley. Down here. Mind the wall". Behind it 12 units of covered passage, ceiling at 4.2 with concrete beams every 1.6, three enamel lamps, two thin pipes, gum on both sides from the first step, thin at the mouth and thicker inside. At its end, exactly on the axis (x -48.7), the lit box office. That is what pulls you in.

### 4.2 The gum: four layers
1. **Painted wall**, 2048 x 1024 for 10.7 x 5.3 units, repeats sideways. Old brick first, then **about 26,000 pieces** stamped from 96 ready-made little pictures (8 shapes x 12 colours, each with contact shadow, dent and shine): 70 percent with radius .012 to .022, 22 percent to .036, 8 percent to .06. A third are smeared by a thumb. Fullness: 65 percent at the foot, solid from .5 to 2.3, 45 percent at 2.9, almost nothing at 4, a few brave throws above.
   Colours by share: white `#F4F0E8` and old grey `#CFC8C0` 34, grey pink `#DDB9BC` 10, pinks `#F08FB0` `#E35D92` 14, mint `#A9DCC0` 9, sky `#9CC9E8` 7, butter `#F2DC86` 7, lavender `#C4B0E0` 4, peach 3; **small hard specks 12:** red `#D8352E`, orange `#F07A2A`, green `#3FA65A`, teal `#1F9C9C`. Joints and the oldest pieces nearly brown-black.
2. **Messages** pulled from thin strings (.006 thick, wobbly): hearts, initials, BOO, MOM, RAIN, and a small portrait of Mocha in white gum. Nobody says who made it.
3. **Real pieces:** 1,400 flattened lumps (height .4 of the radius, radius .02 to .06), thickest on sills, pipes and corners; 120 drips from the sills; 70 sagging strings. They give the wall a broken edge against the light. Shade help `selfK` .24 by day, .20 at night.
4. **Yours and the neighbours'** (4.5).

Thickness is what sells it: at the arch corner and at every sill the outline must be lumpy.

### 4.3 The alley, 5 wide and 20 long
- **Left (north), the Ghostlight**, a tiny theatre, z -37.6 to -27, h 10, old brick band 1 in `#9A5A44`: dark red box office with gold rail, red curtains, a lit clock card "tonight 8:00"; marquee 5.6 x 1.5 at y 4.45 with bulbs on two edges, the text changes with the day; double doors `#6E1F24` at x -45.3; a stage-door lamp that is never off (the ghost light).
- **Right (south), the market's back:** five low barred windows (1.0 high, centre 1.15) with warm light behind and crusted sills, a down-pipe each side, a green staff door, a meter box, a pink bin "Not here either".
- **Above:** beams at 5.1 from x -44.6 to -35.4, two hanging lamps, a big silver double duct along the north side (y 4.45, 4.05, r .28), thin pipes south.
- **Posters** at 3.0 to 4.4 from our own town: "Lost: one shadow", "The Damp Socks", "Clam Opera", "Moth Night", "Free Soup". Drawn, not two rectangles. Two change every week with real town events.
- **East end:** a painted postcard wall 3.4 x 4.6, "Greetings from Rain City": the mountain, an orca, Mocha up to his waist in the Sound, gum creeping up from the ground. Beside it a doorway 1.8 wide, then a bend into the **loading court**: crates, a small green van (3.4 long, our own), fish boxes, a cat, a net to dry, the hall's staff door, Needle Way beyond.
- **Floor:** small dark cobbles `#7D6359`, a bit shiny, gutter in the middle, four drains, wrappers, gum trodden flat near the walls. West end open to the sea.
- **Hollis' shed** in its new place turned to Fog Street: tin roof with a stove pipe, half door, lit window, sunflower stalks, straw, spare hats on pegs, pumpkin patch 6 x 5.

### 4.4 Light and weather
Day: warm pools under the lamps, sun only at both ends. Dusk: marquee bulbs start to chase. Night: lit box office, lamp circles at half strength (at full strength they burn people white), glows at most 1.6 wide; the theatre lets people out at 21:30. Rain: dry under the beams, a drip line at each edge, the gutter runs, cobbles mirror pink. Snow: a small drift at the west mouth, none inside. Fall: leaves blown in at the mouth.
**Moves:** bulbs, a drip, curtain breathing, a moth at the lamp, steam from a grille, the cat.
**Sounds that exist:** `plip`, `step` with a long echo (send it to the room bus), `creak`, `gull` far off, muffled `giggle` through the doors on show nights, `pop` and `tok` for sticking.
**People:** 2 to 4 in the alley: one takes a picture, one poses, one stretches, one shakes the head. 19:40 a small queue at the box office that sticks gum while it waits; Ambrose tears tickets; Sol touches up the mural. Mocha holds one arm across himself so that nobody thinks he is gum; he looks at his portrait and says nothing. New acts: "adding a very small gum", "checking that he is not gum".

### 4.5 Stick some gum
Within 1.2 of a wall the button says "Stick some gum". The camera moves to 2 units. Choose one of 8 colours, then a shape: blob, heart, star, string, two initials. Touch the wall where it goes; press longer and it gets flatter, a thumb print stays. Undo while the panel is open. Three a day are free from the machine at the box office, more for 1 coin (asks). Saved as `S.you.gum=[[wall,u,v,colour,shape,day],...]`, at most 60, drawn as extra instances of layer 3; fresh gum is brighter for two weeks and never disappears. After some days a neighbour answers next to yours with a heart. Mocha adds one now and then, near yours, always white. Two photo spots: the close-up and the mural.

**Budget:** 10 draws, 30 k triangles. *Baked:* walls, theatre, pipes, court. *Instanced:* lumps, drips, strings, because yours are added later. (Gum picture 1, pieces 3, cobbles, mural and posters 2, marquee 1, the rest in the town batches). Gum picture painted in slices: under 250 ms in total here; until then plain brick.
**Order:** grey boxes, collisions, two fading lids and the hide rule, **walked with the real follow camera first** (4 to 5 units between walls is the biggest risk of the whole plan: if it feels tight, make the arch 5 wide and tell `inside`); gum layers 1 to 3; the way in; the rest; night; sticking.
**Checks:** people who know Seattle name it from one picture without a caption (ask the owner first); from the pig to the wall in under 10 seconds; you and Mocha pass each other in the arch; camera never above the lids; view east at most 190 draws / 250 k; your gum is still there after closing and opening the game; two saves with 60 pieces load.
**Pictures:** `pull|h|-46.9,2.2,-3.5|-48.7,2,-20`, `east|h|-50.4,2.1,-24.2|-36,1.9,-24.8`, `west|h|-33,2.1,-24.2|-52,2,-24.6`, `close|h|-40.5,1.6,-24.2|-39.2,1.5,-22`, `mural|h|-37,2,-24.6|-31,2.2,-24.4`, `box|h|-48.7,2,-21|-48.7,2,-27`, `court|h|-22,3,-29|-29,1,-24`, and the walk view at (-41,-24.4).

---

## 5. Job `inside`: the market hall, the flying salmon, the faults every room shares

**Goal:** you step into the market and there is too much to look at; and no shop in town looks like an empty box any more.

**Owns:** every row of `LAYOUTS` except `neighbor` and `townhall`; the matching `RS.*` recipes (3621 to 3644, 3761 to 3815), a new `RS.market`; `layoutRoom` 3445 to 3472; the fixes in the block of `INTERIORS.station` 4550 to 4562 (platform side), `makeBike` 3361; `polRoomDist` / `inTarget` 20257 to 20263; `tToss`, `tTossFrame` 13045 to 13049; `stockFor` 15199 for the market only; new catalog rows **at the end** of the catalog; the timetable of who stands at the market; blocks `INSIDE`.

### 5.1 The hall (25.4 x 12, h 6.7; room coordinates, door at (0, 6))
- **Shell:** cream walls `#E9DFC9`, green band 1.1 high `#3F5F52`, cream beams every 3, four green-footed posts at x -7.8, -2.6, 2.6, 7.8, z -1.9 (never at 0: it stood in front of Gus's sign), milk globes, one light bar over the back row. **The mock-up is far too orange:** tiles `#C2AE96` / `#AF9880`, names on one tile in four, warm grade down by a third.
- **First screen, from the door:** a clear lane 2.4 wide straight to Gus. Left of it the **flower island** (x -6.4 to -2.9, z .4 to 2.4, two steps), right of it the **fruit island** (x 2.9 to 6.4). They fill the lower half of the phone picture, where today there are only tiles.
- **Back middle, Gus's Fish:** ice bed 8.6 x 1.5, front .78, back 1.35, 40 salmon laid like roof tiles in two rows, 14 crabs, fillets, oysters, scale, cards, paper roll. Gus behind it on a step at his old spot. Wet floor, drain, hose.
- **Back left, Round & Warm:** pink counter with the little donut machine: copper hopper, glass ring of oil, donuts float round, flip, slide down a rail. "The donut machine hums in B flat." It moves, steams and sells.
- **Back right, Honey & Jam:** three shelves of glowing jars with a lamp behind them; Honey.
- **By the door:** newsstand with the town paper (real headlines from the diary of the town), a table with carved whales and knitted hats.
- **West wall:** a big window with a bar and four stools: chowder with the water in front of you.
- **East wall:** a stair head, chained: "Down Under: magic, comics, one giant shoe. Back in 5 minutes. (Since 1974.)" **Staff door** back right: it leads to the loading court and the gum.
- **Overhead:** four paper-fish kites, enamel signs drawn at true proportions, a pigeon who lives here.
- Keep the spot names `main, fish, flowers, fruit, t1..t4`; add `donut, honey, window, news`.

### 5.2 The flying salmon (one throw, two places)
Outside at `V21.at.ice` 8 to 11 and 14 to 17 (dry or wet, the canopy covers him), else in the hall. About every 40 seconds while you are near: a customer points, Gus shouts "ONE KING SALMON!", a second voice repeats it, the fish flies 4 units, 2.4 high, turning once, 1.1 s, and lands in white paper in the partner's arms; ice flies, heads follow, people clap. Mocha ducks. Never back into the same hands.
**You:** at the ice the button says "Throw me one!". "ONE KING SALMON FOR {name}!" A ring closes round your hands; tap. Good: you hug a fish in paper and the arcade cheers. Late: it slaps your hat. Very late: Mocha catches it by accident. Three tries a visit; the first catch gives a fish pin and Gus likes you more. The fish can be given away or cooked.
Sounds that exist: `swish`, `catch`, `splashS`, `rustle`, `yay`.

### 5.3 What the market sells
Today: bread, seeds, pots, each two or three times. New: salmon in paper, crab, oysters on ice, smoked fish in a jar, three bouquets, honey, pepper jelly, a bag of donuts, a paper fish. Never the same thing twice on one page.

### 5.4 Four faults, repaired once for all shops
| Fault | Repair (in `layoutRoom` and the LAYOUTS rows) |
|---|---|
| One flat primary rug per shop | six drawn rugs on one picture (plaid, braided, kilim, worn oriental, fish-scale, sheepskin) with border and fringe, colours at 80 percent strength, one corner curled. The station gets none |
| The same giant brown doormat | 1.4 x .8, coir, a picture or word per shop ("boo welcome", a paw, "WIPE YOUR HOOVES"), wet prints when it rains, a pair of boots |
| STAFF ONLY: a smear over a blank brown box | drawn at true proportions; a panelled door with frame, round window, one thing on it (apron, calendar, dartboard), ajar when the keeper is in the back |
| Lamps before faces, black beam over your head | lamps and beams between camera and person fade to 25 percent (`polOccTick` shows how); four shades instead of one: green enamel, paper, coloured glass, bicycle wheel |

And per room, small and cheap: **floors** below 45 percent colour strength and not white (café walnut + sage wall; books grey-brown + deep green; library pale oak; bakery cream-and-sage checker; phones lilac-grey; station worn cream and green mosaic); counter tops `#D8CBB8` instead of white; the plaid plate out of the café sofa; the fire *inside* the Evergreen stove; the station clock on real time; no doll furniture on counters (big things full size on a floor place, or as a framed card); round-1 posters replaced by 24 small paintings on one picture.

### 5.5 Three rooms get a hero
- **Café:** an espresso machine 1.2 x .8 x .7, copper dome with a heron, two groups, wand, cups warming on top, steam and `kettle` hiss when Juniper works; grinder; paper cups with names, one says MOCHA; round tables get marble tops and iron feet.
- **Grocery:** five glass cold doors with chrome handles, dark inside, lit shelves of milk, juice, butter, eggs, frost in the corners, one door open with mist; pyramids and crates from the kit; carts with wire sides.
- **Bakery:** bread steps, croissants, a cake under a dome, trays with one missing, an oven with a glowing door, flour dust; by two o'clock "sold out" cards.

**Light:** day from the windows, lamps warm; night like today but no white floor (`rmKnee`). **Rain:** you hear it on the hall roof, umbrellas in a bucket by the door. **Snow:** melting prints on the mat.
**Budget:** hall 40 draws, 85 k triangles. *Baked* into the room's one mesh: stalls and goods; *own meshes:* donut machine, kites, the flying fish; other rooms at most +6 draws each, never over 80; pet shop is at 82 to 84 now: bring it under 80.
**Order:** the four faults (every room gets better on day one); hall shell and fish; the throw; islands and stalls; stock; café, grocery, bakery; small fixes per room.
**Checks:** bare floor in the first frame, measured like the audit: hall at most 55 percent (now 91), other rooms at most 75, café, grocery, bakery 65; add it to `layoutLint()`. Gus is visible, with his face, when you stand at the counter. A clear lane of 2.0 everywhere. Keepers visible down to the apron behind .90 counters. The throw can be caught by touch at 10 frames a second (window .35 s). Old activities at `fish, flowers, fruit` still run.
**Pictures:** each room from the game's own entering camera, 13:00 and 20:00, before and after; the hall also at the fish, the donuts, the window bar; the throw in three frames.

---

## 6. Job `fronts`: sixteen shops, sixteen faces

**Goal:** you know every shop from across the street by its shape, see its things in the window by day, and its light by night.

**Owns:** `shop()` after K1 (3335 to 3354), `wallTex` for shops, `boardTex`, `sign`, `stripeTex` 3324 to 3330, `library()` and `paneGrid` 4571 to 4583, `cinema()` `setMarquee` 4741 to 4746, `grocery()` 4718 to 4721, the cupola of `INTERIORS.station` 4546 to 4549, the bakery hatch and the nursery glasshouse 4243 to 4268, `polWall` `polRoof` 5368 to 5391 and the `flat`/`gab` lists 5318, `bladeDraw` 5767 and the shop signs in `b8World` 5777 to 5781, bike racks 5838 to 5842, chalk boards `chalkLine` 5506 and 19654, `doorBuild` 5513 (glass light, wreath on the leaf), hay bales 5076, holiday strings and wreaths 7035 to 7040 and 7044 to 7062, window night pictures `pxMask` 23554 and `pxSpill` 23548, `fsRecords` 12127, trivia table 18362; blocks `FRONTS`. Not the market. Not the paving in front (that is `streets`).

### 6.1 One front, from the ground up (all measures in units)
- plinth .6 high; window from .6 to 2.6; transom with small coloured panes 2.75 to 3.3; awning at 3.45; **sign band 4.1 to 5.2, letters .8 high: in the phone view on every shop**; above it upper windows 5.9 to 7.9 with sills, curtains, a plant pot; cornice .35 deep; top edge different from both neighbours.
- door recessed .5 (the leaf keeps its place in the wall; the *frame* comes forward), tiled threshold, hours in gold on the glass, letter slot .9.
- plain wall colour on the wall ends: the torn stripes at every corner go. Corner stones only on café and station, close-set (gap .03).
- north-facing walls get back .14 of their own colour by day, so the café is coral at noon and not dried blood.
- each front may use at most 1.6 k triangles, its two window stages 500 each.

### 6.2 The sixteen cards
Colour = wall / accent. L, R = left and right window by day. "Night" = colour of its light.

| Shop (top edge) | Face and big thing | Windows | Night, motion, sound |
|---|---|---|---|
| **Drizzle & Bean Café** (9.4, brick cornice with teeth) | old brick `#A8553F` / evergreen `#2F6F62`; copper cup 1.3 wide over the door, real steam; fold-open glass on dry days; gold letters | L pastry shelf and the copper machine; R window bar, three stools, real guests | three low amber lamps; steam; `clink` |
| **Rain City Records** (stepped, 9.0) | painted brick `#3E5568` / butter `#E9B949`; **half record r 1.7 over the door, turns when open**, light-tube needle | L wall of 12 sleeves; R turntable, turning | red tube light; muffled music when the door opens |
| **Rainy Day Books** (gable, 9.4 + 2.6) | sage boards `#8FA27C` / berry; canopy like an open book, pages as its underside | L deep bay with seat, lamp and the cat; R towers of books, today's pick on a stand | green lamp shade; the cat blinks; book cart with a rain hood |
| **Second Story Thrift** (gable, 9.6 + 2.8) | plum `#8A5E6E` / butter; outside stair to a wide upper bay; a chair hangs on the wall | below: curios; above: two dressed dummies | upper bay glows, lower dim; spoons chime |
| **Puget Pantry** (long false front 8.6, painted apple 2 across) | butter `#EBC873` / evergreen; open front, sliding doors | slanted crates with leaves and prices, bread shelf | awning bulbs, cool milk-fridge glow; doors slide |
| **Wag & Whisker** (round gable 9.2) | mint-sage `#A6BFA8` / berry; paw arch, a second small door .7 high | L puppy pen; R tank wall | green-blue water light on the pavement; `bubbles`; water bowl |
| **Rain City Cinema** (11, upright sign to 14) | plum `#7A3F52` / gold `#F2C14E`; **marquee** wedge 9 wide, 2.2 deep, y 4.1 to 5.3, black letters with tonight's film; upright sign 1.1 x 6; ticket booth; carpet tiles | poster frames .9 x 1.35, popcorn machine | running bulbs, red floor; queue at 19:00; popcorn `pop` |
| **Fog & Easel** (glass saw-tooth 8 to 10) | butter plaster `#E8D29A` / plum; a brush 3 long leans on the wall; paint footprints on the step | Mocha's newest painting on an easel; jars of brushes | cool north light, one lamp |
| **Cascade Mobile** (flat, 7.4) | pale tile `#B9C3D6` / navy; all glass; a phone 2.4 high with a sleepy face that shows the time | charms on threads, cases by colour | the only cool-white shop |
| **Spoke & Sprocket** (8.4, wheel in the gable) | brick `#B0623F` / evergreen; roll-up door; a real bicycle on the wall, wheels turn in wind | repair stand; wall of wheels | work lamp; `freewheel`, `bikebell`; air pump |
| **Rain City Station** | 6.3 | | |
| **Pixel Pier Arcade** (8.8) | night blue `#2F2E5A` / pink `#FF5FA2`, cyan `#3AD1E0`; **our own pixel ghost 2.4 high**, two pictures, 1 a second | rows of flickering screens | pink and cyan on wet boards; `blip` |
| **Puddle & Crumb** (narrow, chimney to 11) | cream `#F0D9A8` / berry; gold pretzel; hatch 2.6 wide with a counter on Needle Way, Pippin in it | bread steps, cake; "sold out" after two | from 4:30 only the oven light |
| **Drizzle Threads** (mansard 9.6) | plum-grey `#8E7A98` / butter; button 1.4 across; bowed window | three figures in today's clothes | spots on the figures; scarves on a line towards Maple Row |
| **Fern & Moss** (7.4 + glasshouse) | sage `#9DB38E` / evergreen; watering can that drips; glasshouse 10 x 2.5 on the Maple Row side | ferns, terrariums | green glow; drip; pots on the steps |
| **Evergreen Home & Hearth** (big log gable 11) | logs `#A8703F` / evergreen; carved fir, smoke | two furnished rooms, one with a lit hearth | the hearth is the light; `crackle` |
| **Lantern & Wick** (crooked gable, 9 + 2.4) | slate boards `#5B6A82` / butter; twelve different lanterns under the eave | jars, candles, brass behind tiny panes | the keeper lights them one by one at dusk; `strike` |

### 6.3 Two big ones
- **The station tower** closes the view down all of Main Street. At the north front corner: 4 x 4, 17 high; brick `#A85B42` to y 9, pale stone `#E3D8C2` above with three arches a side, four live clock faces 2.4 wide (`TCLK`), green tile pyramid `#3F6B5C` with a gold tip that glows after dark. The hall gets three tall arched windows. The name in cut letters, no lamp in front of it. Bells before each train (`chime4`), Rowan winds the clock at six.
- **The library** must be known at once: three slabs pushed against each other (20 x 14 x 5; 22 x 12 x 5 shifted 1.5; 18 x 11 x 4 shifted -1), joined by *slanting* folds, wrapped in one bold diamond net (diamonds 1.3 wide, bars .09, `#9FB4C4`), sea-green glass `#8FB8AE`, 90 percent closed by day with a solid core (today you read the street behind through it). Seen through the net: book ramps and one loud yellow-green stair `#C9D44A`. Night: the brightest lantern in town, gold to green from inside. Plain cut letters on the concrete lintel. 3 k triangles, 2 draws.

### 6.4 Light, weather, seasons
Dusk: windows light one by one (`wltTick`). After closing: stage lamp at 60 percent until 23:00, then one night light; the upstairs light goes on when the shop light goes off, as if the keeper walked up. Rain: drops off awnings, `rain on cloth` = the existing rain bed through a low-pass when you stand under one; umbrellas in stands. Snow: on awnings that are out, cornices, sills, the cup. Fall: hay on four fronts only, 1.2 clear of racks. December: one wreath per door, fixed to the leaf (today it hangs in the air when the door opens), one straight row of bulbs per front, not on every front.
**Little stories:** a chalk drawing and four words made from today's real data (soup, record, film, last loaves). "Help wanted" is a card in at most two windows. No "NEW LOOK" unless something is new. Closed at noon looks closed: awning in, card "back at 2".
**Mocha and people:** he presses his face to the glass, leaves a round fog patch and draws a heart (once a day per shop); townsfolk stop 3 to 6 s at a window.

**Budget:** +1 draw for all glass. *Baked* into the town batches: bodies, stages, signs. *Own meshes:* at most 10 moving things in town, three in view. At most +35 k triangles in the heaviest street view.
**Order:** first hour: the cheap ten (wall ends, signs down, wreath, HOURS not OPEN, hay, trivia table off the café door, black corners of number plates and TOWN HALL sign 5277 / 4765, arcade and cinema night pictures). Then five fronts on Main Street finished to the last bun: café, records, books, cinema, pets. **Show them.** Then station tower, library, the other eleven, night, seasons.
**Checks:** standing on the opposite kerb, default view: whole name on screen and not under the clock or the pill, for all 16; nobody in the team mistakes two silhouettes in black at 40 units; things in every window recognisable by day at 6 units; in the row no two equal top edges side by side; budget row "Main Street, looking west".
**Pictures:** walk view `cafe,-30,3,180` `records,-14,3,180` `book,12,3,180` `cinema,40,3,180` `pets,8,-4,0` `phones,-15,-4,0` `thrift,-24,-47,180` `bikes,28,-47,180` `grocery,88,-3,0`; `st-main-from-west`, `st-main-end-east`, `st-roofs`; library `|h|14,4,0|26,6,-22`; the two contact sheets (day, night).

---

## 7. Job `homes`: where the heart is

**Goal:** the first and the last thing he sees every day, Mocha's door, is the best door in the game, and his empty house is a story, not a void.

**Owns:** `gothicTex` 4618, `dollhouse` 4628 to 4714, `neighborHouse` 4715 and its call 5689, `cottageB` 5231, `cottage()` and its style 4405 to 4453, `LAYOUTS.neighbor` 4457 to 4510, `RS.neighbor`, `rsHome`, `b14Home`, the nest (`NEST_FRESH` 2016, `nestVis` 17400, `rmHomeWall` 19967), `radioMesh` 16981, the glass fix at 3705 for home only, `b40Wins` `b40Sil*`, HOMEPT pink, blue, willa, the snow flag for these roofs (21238), porch dressing sites 5010 to 5017, house number plates 5783, his house in the holiday lights 7041 to 7043; blocks `HOMES`.

### 7.1 Mocha's door (first)
Pointed, 1.9 clear, 3.3 to the tip, coral `#C9604F` with a fern of black iron hinges, a round ghost-shaped window at 1.9 that glows when he is home (his shadow passes), a little ghost as knocker at 1.25, frame of grey-lilac stone .3 deep, two steps .15, a mat "boo, come in", boots, an umbrella stand, one iron lantern on the wall at x 1.6 with *his* light in it. The painted second door behind it goes, the orange pixel steps go. The gate: two low iron lanterns (today a yellow ball stuck in a yellow cube), an iron name plate with a ghost cut out of it instead of the floating "Mocha's" pill, roses as bare canes with snow and three red hips in winter, climbing over an arch in summer.

### 7.2 Mocha's house (the room inside stays 28 x 14; only the shell changes)
Three volumes instead of one barn: left gable 8 wide pushed .8 forward, ridge 11; middle 12 wide, eave lower (5.2), a veranda with turned posts; right gable 8 wide, ridge 10. The turret stays where it is (its camera boxes too) but its witch hat gets a bent tip leaning .9. Lace boards on gables and veranda, moon and ghost cut-outs in the shutters, two crooked chimneys.
Colours: boards `#6A5478` (today near black), lace `#F0E6EC`, shingles .5 wide in `#4F4468` and `#5B4E76`, coral only on the door. **Ask the owner before the merge: his black house becomes plum.** Snow on it like on everyone's.
Night: windows dark blue when he is out, honey when he is in, one room at a time. Day: no orange burning windows with nobody home. Smoke when the stove is on.
12 k triangles, 4 draws, no more than today.

### 7.3 Inside, while he owns little (the first two weeks)
- The tall window that stands alone in the middle of the floor goes with its wall. The radio stands on the floor beside the blanket until there is a desk.
- **One room is lived in.** The doorways to kitchen, bedroom and bath hang with dust sheets he takes down when that room gets its first piece. In the living room a nest: patched blanket tent with a string of lights, a stack of moving boxes in his writing (KITCHEN?, SOCKS, DO NOT OPEN (crying)), a candle in a jar, one mug, chalk outlines on the floor where furniture will go.
- Dark panelling two steps lighter: `#3A2A22` to `#6A4A38`. The portrait camera shows a wall, a window and a lamp, not only boards.
- **One small thing every day of the first week** (rug, lamp, shelf, plant, picture, kettle, chair), and what the diary says is in the room: the little tree, the lights over the bed, the armchair.
- When the furniture comes: pillows, cushions, mattress with `rbox` and a sag, a quilt that hangs over the edge, a claw-foot tub with foam and a duck, an enamel stove with a kettle, hanging pans, magnets and his drawings on the fridge, a computer half as big.

### 7.4 The neighbours
| House | Face | Life |
|---|---|---|
| **Willa's cottage** (today no window at all) | walls lean 4 degrees, sagging shingle roof with moss `#6E7A4A`, a round window, a bay full of bottles and herbs, dormer with a lit window, crooked chimney with violet smoke, door `#4A3A5A` with a moon. 10 x 9 x 5 | pot on the porch that bubbles and throws green light at night, a broom, Honey's bee boxes, round stepping stones, a crow on the ridge |
| **The pink house** (Juniper, Sol) and **the blue house** (Rosalind, Tabitha) | real Seattle bungalows: porch the whole front width, tapered posts on stone feet, low roof with brackets, 4-over-1 windows, a real door 2.7 high. Pink `#D98F86`, blue `#8FA9BF`, cream trim | pink: coffee sacks, easel, wind chimes, one odd shutter; blue: books on the sill, two chairs, one umbrella. Light by who is home (exists: `b40Light`) |
| **Wendell's** | cross gable over the bay, a second window with a cat-shaped lamp, a roof patch in another colour, woodpile, rain barrel, bird feeder he fills at eight, kitchen window at the back with steam | inside: river-stone fireplace, leather armchair with a blanket, two mugs, checkers in play, quilt with soft edges, photos of the two of them |

**Dusk:** Mocha's lantern first, then the ghost window; Willa's pot starts to glow. **Rain:** gutters run, a rain chain at Willa's, drops from the veranda. **Snow:** all five roofs, steps cleared in front of Wendell's only (he shovels), a snowman between the two bungalows. **Sounds that exist:** `chime`, `creak`, `kettle`, `crackle`, `bubbles`, `crow`.
**People:** Mocha sits on his step, sweeps, waves from the ghost window; Wendell on his porch; Tabitha reads on the blue porch when it rains.

**Moves:** smoke, curtains, his shadow, wind chimes, the porch swing, the pot's bubbles.
**Budget:** gate view at most 190 draws / 225 k; side view 220 / 265 k; his rooms at most 60 draws. *Baked:* houses and gardens; *own meshes:* smoke, swing, dust sheets (they come down).
**Order:** the door; bugs of 7.3 (window, radio); the house; the nest; Willa; bungalows; Wendell; soft furniture.
**Checks:** at the gate on a phone the door is the brightest coral thing on the screen and whole; nothing floats in his house on day 1, 7 and 14 (make a new game and two saves); the camera never shows the inside of a gable; Mocha still finds bed, stove, desk, couch (`SPOTROOM`); a dust sheet never blocks a walk.
**Pictures:** walk `home,40,57,0`, `phn-home` at 20:00, `st-home-back`, `x-home-corner-wide` from its camera, `willa,121,62,-90`, `st-pinkhouse`, `wendell,14,54,0`; rooms: home at day 1, 7, 14 with 13:00 and 20:00.

---

## 8. Job `streets`: the ground, the gaps and the distance

**Goal:** wherever you stop, the ground belongs to something, the gap between two houses shows a place, and the street leads somewhere.

**Owns:** the look of roads and walks 3297 to 3305 (after K1), `autSettTex`, `autBondTex`, `polSett` 4825 to 4836, 5344 to 5354, `autGrass` 460, `LAMPS` 5753 to 5763, street posts and Drizzle Alley in `b8World` 5772 to 5776 and 5784 to 5795, `lotB` 5260 to 5266 (also Pier 3), `park()` 4614 to 4617, `fsDucks` 12131, `pxLake` 23721, park benches 5829, the fall maple block 5737 to 5738 and `leafTierG` use there, `p_sky` 5694 to 5695, `autSkyMerge` 5058, `pxCity` 23729, the haze lines 4848 and 23757 to 23758; blocks `STREETS`. World area: all ground except market, gum, promenade.

### 8.1 Pavement and road
- **Forecourts:** from the pavement (5.5) to every wall on Main and Fog Street: warm concrete `#C2B8AA`, slabs 1.8 scored, brick edge, doormat stone, a cellar hatch, drains, leaves in the corners, tree pits 1.3 with an iron grate. No shop door opens onto lawn any more.
- **Purple glass blocks** in the pavement before café and records, 3 x 2 grids of .2 squares `#7E5F9E`; at night they glow from below, and now and then a small ghost light drifts under them.
- **Road:** setts without white dashes; crossings at all six corners, cream bars on brick; **one rainbow crossing** at Needle Way and Main (`#C8483E #E0863A #E6C14A #5F9A5E #4A7FB0 #7A5A9E`). Round iron covers with a map of the town cast in, one is a treasure hint.
- **Things:** hydrant, blue post box, bin (a raccoon looks out at night), one shared bike rack per block at the kerb, a delivery trike, bronze dance steps by the record shop. One thing every 8 units, never in front of a sign or door.
- **Rain City gets gutters:** puddles at crossings that mirror windows (exists), drain gurgle `plip`.

### 8.2 Lamps
Main and Fog Street: the old Seattle form, green post 4.6 high with three round globes (one high, two low, .42 across). Elsewhere the lantern. By day milk glass `#EDE3CC`, not brown wood. No lamp within 4 units of a line from the street to a sign (`lampNo` from all jobs). One glow per post as today.

### 8.3 The five street ends
| End | Becomes |
|---|---|
| Main Street, west | two masts with a lit blue wave and the word WATERFRONT at (-52.4, +-4.2), 7 high, mountains framed under it |
| Needle Way, north | a small square of setts with a lamp, a bench and a sign with an arrow: here begins the public stair up to Lookout Hill (`landmarks` builds the stair from x -13) |
| Cedar Avenue, north | two bollards, a chain, a trail sign, a gravel path with ferns to the troll (`landmarks` starts at x 104) |
| Cedar Avenue, south | a garden gate and raised beds the neighbours share |
| Maple Row, west | a small boat ramp, nets, a hand-painted arrow "ferry" |

### 8.4 Gaps, lots, the lane
- **Street walls:** between houses brick garden walls 2.2 high with ivy, an arch with a lantern, a kiosk, a flower stall, a narrow house 3.5 wide with a cat. From any point of Main Street at most one open gap.
- **Lots:** ground in the colour of the season (today neon green in golden October). Four get a small scene until somebody builds: Cinema Corner two food carts with stools and lights; Cedar North a meadow with a rope swing; Corner Green a chess table; Pier 3 nets, crab pots and a small crane. A board "what should stand here?" with Mocha's drawing.
- **The lane** behind the shops, 3.4 wide at z -30.5 from x -12 to 56: brick, centre drain, back doors with a step and a lamp, bins, a washing line, a painted wall by Sol. The west end meets the loading court at x -20.5.

### 8.5 Nature and distance
- **Cedar Lake:** the white plate fixed (section 0). Then a natural outline instead of the oval: two bays, a small island with a leaning willow, muddy edge, stones, reeds, a plank jetty 6 long with a rowing boat, bark path 1.8, four kit benches that face the water. Ducks with a neck, a wing and a tail, in a line; they come when you sit. Old plank benches at the lake go. Winter: heron on the ice.
- **Fall maples** are stacked roof tiles today: four or five loose leaf clouds on two visible boughs, gaps with sky, gold inside, red outside, three sizes, same triangle count (at most 420).
- **The far city:** the 26 grey boxes that stand in the snow (and in the sea) go. One bent strip, 1024 x 128, one draw, at the distance of the far shore: 16 towers in two depths with their feet in haze, a white old one with a pyramid top, a tall dark one in three steps, a round-shouldered one, two cranes (a star of lights in December). The same city every day. Windows light at dusk, never on roofs. In front of it firs and small roofs, so the town does not simply stop.
- **Haze:** beyond about 90 units things sink into the colour of the hills behind them, in fall and winter too (today they turn into white paper). Closer nothing changes: the light is approved.
- **Fall ground:** dark moss green with leaf drifts, straw-gold only in patches. *This changes the approved picture: make it as a switch, show the owner both.*

### 8.6 Light, weather, life
| Dusk | Night | Rain | Snow |
|---|---|---|---|
| lamps come on one after another down the street, 1 s apart | pools of light at the right height; purple glass glows; washing lit from kitchen windows in the lane | joints fill, puddles at crossings, gutter water runs to the drains, bark path stays dry under the cedar | kerbs and covers show through where people walk; caps on walls, bins and bollards; the lake freezes from the edge |

**Moves:** a paper bag in the wind, washing, ducks, leaves that really fall from the maples, the raccoon's eyes. **Sounds that exist:** `plip`, `crow`, `robin`, `owl`, `bikebell`, `creak` (rope swing).
**Mocha and people:** he hops over purple glass, reads iron covers, feeds ducks, knows every cat in the lane; keepers take their break at their back doors; two people sit at the chess table.

**Budget:** +3 draws in a street view, +12 k triangles; lake and far city together no more than today. *Baked:* paving, walls, furniture. *Instanced:* lamps (as today), kerb stones none (one merged mesh).
**Order:** the lake fix (minutes); forecourts and lamps; crossings; lots' colour; street walls; ends; far city and haze; lane; maples; lake shore.
**Checks:** walk every street in the default view: no door on lawn, no lamp before a sign, no cut ribbon at an end; `navSim` and the stuck watch stay clean; four seasons looked at; budget rows of Main and Fog Street.
**Pictures:** `st-ave5-north`, `st-ave66-north`, `st-ave66-south`, `st-maple-west`, `st-main-from-mid`, `st-gap-book-cinema`, `st-L1`, `st-L7`, `fall-street`, `park`, `lake-a` (with fall and spring), `street-cross`, `night-skyline` replaced by `|h|10,2.4,-50|0,14,-200`.

---

## 9. Job `landmarks`: the shapes a Seattle person checks first

**Goal:** troll, Needle, ferry, wheel, lookout: each is known without its name board, none is broken, and one view makes you take a picture.

**Owns:** `needle` 4584 to 4588, `wheel` 4589 to 4595, `dock` 4596, `lighthouse` 4597 to 4598, `troll` 4599 to 4603, `hill` 4604 to 4605, `conservatory` 4606 to 4610; ferry and sails 5847 to 5849 and the hut 23925 to 23932; `fsWheel` 12126, `fsFerry` 12128, `fsBeacons` 12132; rail posts 5688, old quay benches 5687, promenade benches 5828, hill, Needle seats and lift rail 5834 to 5837; the lift numbers `NEL` 11450 to 11452 and `lhStep` 11472; camera boxes 20297, 20298, 20302, 20314, 20316; the lids `booth` and `deck` 20501 to 20502; the houseboat call; the arcade deck (split off by K1); blocks `LANDMARKS`. World area: promenade x -61 to -53 (not z -22 to -6), everything over the water, the troll x over 104 at z -46, the point and the lookout north of z -96, the Needle's lawn north of z -56.

**Names that must stay,** because Mocha and `play` use them: `p.wheel`, `p.gond` (24 now), `ferry`, `FERRY`, `NEL`, `p.deckY` 40, `p.tip`, `p.beam`.

### 9.1 First: the eight repairs (each small, each a visible insult)
| # | Fault | Repair |
|---|---|---|
| 1 | Wheel spokes are turned 90 degrees and float | `rotation.x = Math.PI/2 - a` (tried by the audit: right) |
| 2 | You walk on open water to the wheel and the arcade | real piers: wheel x -69 to -61, 10 wide; arcade gangway x -78 to -61, z -28 to -22, and `V21.pier` cut to the planks |
| 3 | The ferry parks inside its dock | `dockX` = -89 minus half the new hull = -104.5 |
| 4 | Lighthouse bands buried in the wall | radius follows the tower + .06 |
| 5 | Station clock always four | done by `fronts` (tower) and `inside` (hall) |
| 6 | Street name signs tear and flicker | polygon offset on the sign material (K1 does it for both sheets) |
| 7 | Two benches in one on the hill, a sideways bench at the lake | gone with the new lookout and lake |
| 8 | The same brown board floats before every landmark | each says its name its own way: metal letters on the ground (Needle), bulbs on an arch (wheel), painted on the hut roof (ferry), enamel plate (conservatory), nothing at all (troll, lookout, lighthouse) |

### 9.2 Lookout Hill, the postcard (second)
- **Place:** a terrace 16 x 9 at y 10, centre (-43,-112), next to the lighthouse point. From there the Needle stands 60 units away, the town spreads behind it, and the painted volcano rises right beside it: `pics-landmarks/kerry-mock.png` is an untouched shot. The best picture in town already exists; we only have to build the place to stand.
- **Shape:** wall of rough blocks 1.0 high `#9A9184` with an iron rail, grass bank below, a stair 3 wide, 60 steps of .167 in five flights, from the little square at the north end of Needle Way (x -13) west to x -35 at z -109.5; **you climb with your back to the view, turn round at the top, and there it is.** Two lamps, three madronas with red peeling bark `#A5523A`, a low hedge. Our own sculpture: two upright steel rings 3.2 high; from a brass footprint the Needle stands exactly inside both.
- **Clear the view:** `treeNo` for the wedge from the terrace to (20,-60).
- **On it:** two benches (seat view 'sky'), a telescope with four things to find (the ferry, Mocha's turret, the lighthouse, a dog in a raincoat), a painter on Sundays.
- **Light:** best at sunset (pink mountain) and at night (window lights, Needle ring, wheel). Snow lies on wall and rings. In fog only the Needle's hat shows.
- The old hill becomes grass with nine firs, drawn in your own block (never through the seeded tree list).

### 9.3 The Bridge Troll
- **Place:** no creek, no swimming-pool blue. A bare earth bank `#8A7458` 20 wide rising to the back, ferns, ivy, leaves. The bridge deck 10 up on two round concrete columns r 1.1 with a steel arch, a railing, now and then a rumble and two lights passing over. The path ends in a half circle of old setts.
- **Him:** 11 wide, 6.2 high, 6 deep, one sculpted mesh, 7 k triangles, with `wkClay`: skull, heavy brow, nose .9 long, cheek bags, mouth 2.2 wide with a lower lip, beard in five thick strands, hair combed back into the bank in nine ridges, two huge forearms, fingers .55 thick. Warm concrete `#A39C8E`, folds `#7C7568`, moss `#7E8A55`.
- **Eye:** a hubcap r .5 with a rim and eight slots; its glint follows you a little; at night it holds the moon. The other eye is under the hair.
- **Car:** a round old car of our own drawing, 3.2 long, faded sea green `#7FA79A`, one cracked headlight, half under his palm, plate RAIN 18.
- **Stories:** what the town did this week lies before him (a scarf, a pumpkin, a cake), chalk drawings, bottle caps on a string, a plate "please climb".
- **Seat for two on his right hand** (y .9). Rain drips from the deck edge, he stays dry; in snow he wears a hat. Sounds: `plip`, a low `creak` as a stone sigh when you sit. Mocha perches on his nose. Oct 31 is his birthday.

### 9.4 Sky Needle
Three pairs of slim white legs `#F3EEE2` at 0, 120 and 240 degrees (the lift at 60 passes between), each a box .42 x .7 in 14 pieces: feet on a circle r 6.2, pinched to 1.5 at y 25, out to 3.6 at y 38.5, cross ties every 4. Core r .85. A small glass ring at y 8. Head: cone r 2.2 to 6.0 with 24 fins (y 38.5 to 40), glass band r 6.0 (to 40.9), halo ring r 7.8 on 24 thin spokes, **an open deck at y 41.3** r 5.6 with outward tilted panes 1.3 high, golden roof `#E79A3C` from r 4.6 at y 44.3 to 1.3 at y 45.9, mast in three steps to y 55, red blinker. Today Mocha stands *inside* a solid saucer. Foot: a small glass spiral hall r 3.2, open on the lift side, and between hall and feet a ring 2.5 wide where you walk and look up; ticket window, round flower beds, the name in metal letters on the ground. Two white and gold capsules you can follow with your eyes.
Night: deck band warm, 24 bulbs on the halo, soft light up the legs; December: strings of lights on the mast like a tree. 6 k triangles, 3 draws.

### 9.5 Ferry, dock, piers, promenade
- **Boat:** 30 long, 7 wide, 9 high, the same at both ends. White `#F4F1EA`, green band `#2F6B4F`, black boot line; an open car tunnel 3.6 x 2.3 you can look through, five toy cars, yellow light; 14 big windows a side; sun deck with rail, benches, life rings; two wheelhouses; stack with a green band; name M/V PUDDLEJUMPER. 4 k triangles, 2 draws. A V of foam, four gulls, people as small shapes at the rail. At night a row of lit windows glides over its own mirror.
- **Dock:** planks with gaps, bundles of three pilings, two green gantries 8 high that hold a ramp (this is what makes it a ferry dock), painted lanes, two waiting cars, a NEXT SAILING board with live minutes. The hut moves to z +5 so the boat stands free at the end of the view. Hut windows are glass by day, not brown boards.
- **Promenade** (z -22 to -6 belongs to `market`: no rail post, bench or board there): boards 3 wide along the edge, slabs behind, a brass line of small salmon that swims the whole length; rail with two iron bars and a flat wooden top at .95; one thing every 12 units all year: telescope, chip stand with a gull that steals, crab pots, planters with grasses, life rings, a little library in a buoy.
- **Gus's houseboat:** shingles, curved roof, porch with a rail and a chair, stove pipe, lights on the water, a gangway from the promenade so you can knock.

### 9.6 Wheel, lighthouse, conservatory
- **Wheel:** turned 35 degrees so Main Street sees the circle; hub r .9 with a lit star, two rims joined by 24 bars, 24 white cabins with dark blue glass, one red one with a glass floor; A-legs that meet at the hub; striped booth, rope lane. Night: 160 bulbs in one draw, slow patterns (snowflake, heart, salmon), a soft streak in the water. Sounds: `chime1` as a music box from 40 units.
- **Lighthouse:** same height (98 steps are in the stories), eight sides, 6.4 wide at the foot, white with two red bands, four windows going round, green door; a real gallery at y 19.6 r 3.7 with a rail (today he balances on the bare edge), lamp room, red cap, a heron as vane. A keeper's cottage 7 x 5 x 3.4 with a red roof. A sandy point with 12 bleached logs and tide pools instead of the grey block. After dark two soft cones turn once in 12 s; in fog `foghorn`.
- **Conservatory, outside only:** white ribs every 1 unit, brick foot, a round-roofed palm house 7 x 12 x 6.6 with a fan window, two lower wings, real plant shapes inside (palm, banana, fern), honey light at night. The ball and the nine green boulders go. You look in; walking in comes later.

### 9.7 Light, weather, life
| Dusk: they wake one after another | Night | Rain and fog | Snow |
|---|---|---|---|
| lighthouse, Needle ring, wheel, ferry windows, conservatory, ten seconds apart | Needle and wheel mirrored in the bay as soft streaks; the troll's eye holds the moon | ferry horn and `foghorn` in turns; only the Needle's hat over the fog; the beam becomes a solid cone | on the troll's head and knuckles, cabin roofs, gantries, rail; the terrace is swept |

**Moves:** wheel, capsules, ferry with wake and gulls, beam, flag, crane hook, grass. **Sounds that exist:** `gull`, `buoy`, `ferry`, `foghorn`, `elevator`, `chime1`, `creak`.
**Mocha and people:** he perches on the troll's nose, waves from the ferry rail, points from the deck; Reed fishes from real planks; Captain Barnaby tells his storm on the promenade bench; a visitor takes the postcard picture.

**Budget:** *Baked:* every still body. *Instanced:* wheel bulbs, cabins, halo bulbs. *Own meshes:* wheel, two capsules, ferry, beam. Each landmark view at most 165 draws / 240 k; lookout 300 / 325 k (the town beyond 60 units drops `gd`); one landmark at most 8 k triangles.
**Order:** repairs; lookout; troll; ferry, dock, piers; Needle; promenade; wheel; lighthouse; conservatory; houseboat. **If time runs out, stop at the end of a line, never in the middle of one.**
**Checks:** cover the name: three people name each place from one phone picture; nobody stands on water anywhere (`walkable` against the planks, every .5 unit); boat and dock never touch over a full 90 s; Mocha's trips to Needle deck, gallery, wheel and ferry still work and he stands *on* things; from the terrace Needle, town and mountain are in one phone picture; no tower in the sea.
**Pictures:** the audit's own list in `tools-landmarks/run1.sh` to `run9.sh` (same names, prefix `after-`), plus `lookout|h|-47.5,13.6,-116|8,15,-70` at 13:00, 17:00 and 20:00.

---

## 10. Job `play`: it answers

**Goal:** the town reacts to you: you arrive well, he answers what you said, giving feels like giving, and you two do things together.

**Owns:** `fmGoPlace` `fmGoMocha` 22468 to 22473, `mapDoorstep` 11487; `flPrompt` 20857 to 20871 (keep K1's `act` line); `localReply` 11967, `txGeneral` / `txLocalReply` 6295 to 6330, `mochaReply` `mochaChips` 13264, 13391 to 13398; `npcReply` `npcChips` 13258 to 13330, `BIBLE` 749 to 763, the printed role texts; the fogged window `wdF*` 23085 to 23205; `buySlot` 15222, `giveTo` 12575 to 12600, `coinFly`; `catMilestones` 15115 to 15117; the photo button 11116; `tap` world answers 11400, 11547; new ride code; blocks `PLAY`. No shapes, no places.

### 10.1 Every arrival is a picture
"Take me there" today puts you waist-deep in fruit, or with your back to the Needle. New: each place has `V21.arrive[id]={you:[x,z],cam:[x,y,z],look:[x,y,z],snd}`. A camera layer shows that picture for 2.4 s with the name card and one sound of the place, you walk in three steps, then the normal camera takes over. A finger ends it at once. Start values (**check each on screen**):

| Place | You | Camera | Look at | Sound |
|---|---|---|---|---|
| market | -43.5, 3.6 | -41.5, 2.6, 12.5 | -46, 4.6, -6 | gull, Gus |
| gumwall | -46.6, -24.4 | -50.6, 2.3, -24 | -36, 1.9, -24.8 | plip |
| needle | 8, -55 | 11, 1.9, -46.5 | 6, 19, -72 | elevator |
| wheel | -58.5, 20 | -52.5, 2.6, 25 | -80, 13, 14 | chime1 |
| ferry | -58.5, 42.5 | -52.5, 2.6, 38 | -90, 4, 46 | ferry |
| lighthouse | -57.5, -93 | -53.5, 2.2, -85 | -64, 11, -104 | foghorn |
| troll | 113, -46 | 104.5, 2.2, -44.5 | 122, 3.4, -46 | creak |
| hill | -42, -110 | -47.5, 13.6, -116 | 8, 15, -70 | chickadee |
| conservatory | 111, 82 | 102.5, 2.4, 80 | 122, 3.6, 82 | plip |
| park | 76, 27 | 68.5, 2.8, 31 | 96, 1, 21 | bubbles |
| square | -23, 28 | -18.2, 2.9, 25.5 | -32, 2.2, 35 | chime |
| station | 125, 1 | 117, 2.3, 2 | 139, 8, -2 | chime4 |
| library | 26, -9.5 | 29, 2, -1 | 26, 6, -22 | page |
| home | 40, 55.5 | 41.5, 2.2, 63 | 40, 5, 49 | creak |
| every shop | door + 3.2 | 9 out, y 2.0, 1.5 to the side | sign, y 3.6 | bell |
| Mocha | 4 in front of him on open ground | behind you | his face; he turns and waves | |

### 10.2 He really answers
A feelings layer before anything else: sad, tired, sick, scared, lonely, proud, bored, thanks, sorry, love, miss you, joke, plans, come here, who is X, what did you do today (from his diary), want to be friends. Six or more lines each, never twice in a day, and **the body answers too**: he comes closer, leans, sits down beside you, brings tea (gestures and poses on top of what he is doing; his plan is not written). "i had a rough day" never again gets "that's so interesting". One name (`S.you.name`); he never asks again. When he does not understand he says so in his own way and asks one real question. Town questions have facts ("who is wendell?" is not a shopping plan).

### 10.3 The neighbours speak their own words
No role text is ever printed (today: "i'm the keeper (coffee and tea)", "my usual: waits on B38 blueprints"). For each of the 38: a first hello, three "about me" steps, six small daily lines, four for weather and season, three about Mocha, two about a neighbour, one running story in five parts. About 25 short lines each, 950 in all, 45 KB. A used chip is replaced by a follow-up. First twelve: Gus, Juniper, Wendell, Barnaby, Willa, Pippin, Sol, Reed, Rosalind, Mabel, Honey, Hollis.

### 10.4 The fogged glass is a gift
Only in his house, at most once a day, not in the first two days, never under a card. It creeps in from the edges to 25 percent of the screen, stays 60 to 90 s, a palm wipe clears it (`swish`). First time he taps the glass from his side.

### 10.5 One honest button
Order: person, door, thing. A person within 2.2 counts even when you do not face him. Anything that costs coins asks. "(over his shoulder)" is no longer printed. Within one room you speak, you do not text. "Catalog: food 50% found!" goes into the book, quietly, once a day. Bubble *or* card, not the same words in both.

### 10.6 Giving and buying are felt
**Buy:** the thing hops from the shelf into a paper bag, coins ring one by one, the keeper's own line in a bubble, then: eat it now, keep it, it is for Mocha. **Give:** you hold it out, he floats up, takes it in both hands, sniffs, reacts with his whole body, eats it (crumbs) or puts it on his shelf, where it stays. A marionberry pie is never "very apple". Food can be eaten on any bench.

### 10.7 Ride with him
| Ride | How | Picture |
|---|---|---|
| Wheel | "Ride": 60 s, one stop at the top for a photo | the town turns below you |
| Needle | "Go up": 8 s, then walk round the deck; he points at his own house | the town sinks |
| Ferry | "Stand at the rail": one full crossing, 90 s, there and back | the city gets small |

You always can. He comes along if he wants: "wanna come?" uses the existing wish (`hangAsk`, `userBias`); a no comes with a counter-offer. Nothing here writes his plan. Ends in a photo of what happened and a diary line. Ride code reads `p.gond`, `NEL`, `ferry`; it moves *you*, never the machine.

### 10.8 Small answers in the world (20 of them, 300 ms each)
Shake snow off a tree, ring the shop bell, lamp flickers, puddle plop, snowman's hat hops, gull takes off, chimes, cat purrs, fountain drop, bin raccoon blinks. He squishes aside with a small "oop" when you walk into him. The photo button turns him to the lens, counts 3-2-1, shows the print for two seconds.

**Budget:** 0 draws except the bag, the held thing and the print (3). Text 60 KB more than the job limit is allowed.
**Order:** fog, button, printed role text (first day, all small); arrivals (data from all jobs, so start with placeholders); feelings; twelve neighbours; give and buy; wheel ride; world answers; Needle, ferry; the other 26 neighbours.
**Checks:** 60 sentences typed as a tired person would, each answered in sense and with a body move; `npcReply` dumped for all 38: no brackets, no "B38", no line twice in ten questions; every arrival looked at on 390 x 844 by day and night: landmark in the upper two thirds, you whole, nothing in front; autonomy test of the old suites stays green (nothing writes G.act, G.target, G.mode); fog in at most one of ten evening visits.
**Pictures:** all 16 arrivals before and after on one sheet; three talks; the give in four frames; the top of the wheel.

---

## 11. Who owns what: the lines where two people might meet

| Line or thing | Owner | Others |
|---|---|---|
| Place table, PIERS, NAV paths, COL, ground heights, `buildPlace`, `goods()` | K1, K2, then frozen | use the sockets |
| `INTERIORS.station` 4546 to 4549 / 4550 to 4562 | fronts / inside | |
| Bakery hatch and nursery glasshouse 4243 to 4268 | fronts | inside does not touch |
| `b8World` 5772 to 5776, 5784 to 5795 / 5777 to 5781 / number plates 5783 | streets / fronts / homes | |
| Seats 5828, 5834 to 5837 / 5829 / 5838 to 5842 (racks) | landmarks / streets / fronts | new seats through `seatAdd` in your block |
| Holiday strings 7035 to 7040, 7044 to 7062 / Mocha's house 7041 to 7043 | fronts / homes | others give `V21.line` |
| Dressing sites 5010 to 5017 / 16161 / hay line 5076 | homes / market / fronts | new sites in your block |
| HOMEPT willa, pink, blue / boat / shed | homes / landmarks / gum | |
| Gus: outdoor place / timetable and throw / his words | market / inside / play | |
| Pier 3 (a lot) / all other piers | streets / landmarks | |
| Little square at Needle Way's north end / stair and terrace | streets / landmarks | meet at x -13 |
| Rail, boards and steps z -22 to -6 / the rest of the promenade | market / landmarks | |
| `S.town.fund` from the pig | market | |
| Library outside / inside | fronts / inside | |
| Sign rows, glows, pools | 1.4 | |

## 12. What is left out, and why

- **The people.** Another team makes them cuter and smaller. We build for their sizes (1.7) and touch no figure.
- **A real ramp down under the market.** The ground is one flat sheet; a hole means rebuilding ground, walking and camera. A low ceiling, beams and lamps give the feeling.
- **Walking into the conservatory, the theatre and "Down Under".** Three new rooms. The outsides promise them; they are the best next step.
- **Lantern Square, cemetery, Town Hall, the Fogwell outside.** The first three score 3 to 4 out of 5 in the audit; the Fogwell is a plain brick box, but no Seattle person misses it. The square gets kit benches and round bulbs only. First what scores 0 to 2.
- **The other rooms' heroes** (cinema, arcade, library, pet shop, studio, lantern shop, phones, bikes, threads, thrift, nursery). They get real goods, floors, rugs, doors and lamps from the shared work, not a new centrepiece.
- **Arcade and cinema you can use, jobs inside the shops, fishing with a real rod, easier decorating, a directed first quarter of an hour.** Each is a job of its own, some touch the play-test round that is still being merged, and none of them fixes what he pointed at. They are the list for the next round, in this order: first quarter of an hour, fishing, jobs, decorating, arcade and cinema.
- **Streetcar or monorail, passport stamps, food-cart shopping, other players' gum.** Nice, new, not a flaw.
- **New music or recorded sounds.** We use the sounds that exist.
- **Photo-true Seattle.** It stays Rain City: own names, own jokes, no brands.

## 13. Risks, honestly

1. **Camera in the alley and arch** (4 to 5 units wide). Not tested with the real camera by anybody. `gum` tests it on the first day with grey boxes.
2. **Eight copies of one 4.4 MB file.** The sockets make it possible; a job that edits a line it does not own breaks the merge. The merger sends it back.
3. **`fronts` and `landmarks` are the biggest.** Both have an order in which every step is a finished picture. If they are late, the last lines go to the next round.
4. **The untested parts of the kit** (wall sheet, `lit` patch). First hour, with a fallback written down.
5. **Phone memory:** 48 MB of new pictures is a limit I set, not one I measured. Look at it on his phone after `market` and `gum`.
6. **Nobody has seen spring and summer.** Every job takes the spring picture.
7. **Speed was counted, never felt.** Everything here ran on a machine that draws in software. A real phone decides.
8. The pig, the stalls, the fish counter, the library's net, the bungalows and the station tower come from knowledge, not from photos anybody checked. Look at two or three pictures each before modelling (rules in `AUDIT.md`: one download every 10 seconds, own folder, never into the game).

## 14. Questions for the owner (ask with a picture, never with words alone)

1. Mocha's house: black as today, or plum with a coral door?
2. Autumn ground: golden as approved, or moss green with leaves?
3. After `market` and `gum`: "Would you know these two places?"
4. The direction he picks for the people decides the numbers in 1.7.

## 15. The ten things he will notice first

1. The gum wall looks like the gum wall, under the market, and he can stick his own piece on it.
2. The market has its red sign, the clock with the real time, fish on ice, flowers, and a pig to rub.
3. Gus throws a salmon to somebody, and to him.
4. Mocha's own front door and house are the prettiest in town, and his empty rooms tell a story.
5. Every shop has its own face, with real things in the windows by day and its own light by night.
6. The postcard view: Needle, town and mountain in one picture.
7. The troll is a troll, the ferry a ferry, the Needle a needle, and nobody walks on water.
8. "i had a rough day", and Mocha comes closer and sits down.
9. "Take me there" always ends in a beautiful picture instead of a fruit stand.
10. Real pavements, crossings, lamps and lit street ends: the town feels built, not placed.

