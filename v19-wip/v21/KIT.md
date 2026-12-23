# KIT.md: building the town (kit and goods together)

Read this once before you build. `kit.png` beside this file shows it all: upper half day, lower half night. S = /tmp/claude-0/s/506499491324/scratchpad. Units are game units, north is -z, the water is west (-x).

- **Start file:** `S/v21/base1.html`. Your copy: `S/v21/build/<your key>/index.html` (three.min.js lies beside it). Never edit another copy. What you must not break: PLAN.md section 2.
- **Your two places** (search for the text): `// ==== V21 <KEY> A ====` shapes, runs before the town is built. `// ==== V21 <KEY> B ====` behaviour, runs near the end of the start.
- **Working examples of every socket:** `S/v21/join/src/ex-a.js` and `ex-b.js` (a bandstand, a shop front, an alley, a room). Running copy to look into: `S/v21/join/ex/`. The show street of `kit.png`: `S/v21/join/src/mkshow.py`.

## 1. Where does my thing go? (the one table to remember)

| What you build | How | Draws |
|---|---|---|
| Stands still, outdoors | plain `K.` calls in block A, in `V21.build[id]` or in `V21.front[id]` | 0: it melts into the town's batches |
| Moves, swings or opens, outdoors | `const g=K.part(()=>{...});grp.add(g)` (or `scene.add(g)`), then turn `g` | 1 to 4 |
| Comes later than the start (a season, an event) | also `K.part`, then `scene.add(g)` | 1 to 4 |
| Stands in a room | `R.add(K.room(()=>{...}))` in the room's `L.fn` or `RS` recipe, room coordinates: middle of the floor, front = +z, **floor at y .3** | 0, and +1 each for walls, signs, labels |
| Moves in a room or comes later | `const g=K.room(()=>{...},{late:1});p.inner.add(g)` | 1 to 4 |

**One `K.room` call = one piece of furniture = one solid box people walk around.** `{solid:0}` = nobody bumps into it (stools, things on the wall, anything thin).

Frames: `K.at(place)` puts you on the ground point of a place, x along the front, +z out of the front, y 0 = ground (done for you inside `V21.build` and `V21.front`). `K.at({x,z,ry},y)` anywhere. `K.sub(x,y,z,ry,rx,rz,fn)` = a frame inside the frame.

**First line of block A and first line of every builder: `K.job='<your key>'`.** Builders run later than your block; without it your texts land in the sign rows of whoever set it last.

Everything is a little uneven on purpose, the same every day: `K.jit(c,.08)` varies a colour, `K.dim(c,.8)`, `K.mix(a,b,k)`, `K.R()` seeded random number, `K.rr(a,b)`, `K.pk(list)`, `K.seed(n)`. **Never Math.random in a builder.** Colours: any CSS colour or `[r,g,b]`.

## 2. Body sizes: `BODY` (use the names, not the numbers)

counter .90 · counterD .75 · step .25 (keeper) · stallLo .75 · stallHi 1.45 · card 1.75 · table .72 · chair .46 · bench .50 · stool .62 · shelf 1.6 (highest board with things to buy; above it only dressing) · winLo .6 · winHi 2.6 · transom 2.75 · knock 1.25 · slot .9 · scope 1.15 · clear 2.75 (lowest lamp or sign over a walk) · lane 2.0 · laneM 2.4 (where Mocha passes) · doorW 1.9 · doorH 2.7

Ground: pavement .20, kerb .22, road .10 (2.8 each side of the middle), pavement from 2.8 to 5.5, promenade .13, quay .5, room floors .3. People walk 4.25 from the middle of the road.

### Furniture at these sizes (goods stand on it by themselves)

`on` = `(h,w,d)=>{...}`: `h` is a heap, 0,0,0 = the middle of the board, front +z.

| Call | Triangles without goods |
|---|---|
| `K.counter(0,0,3,{c:'#8A3B34',step:1,on:(h,w,d)=>{h.trayOf('croissant',-1,0,0);h.add('scale',.4,0,0)}})` | 216 |
| `K.stall(0,0,3.6,{c:'#2F6148',on:[h=>h.pyramid('orange',4,-1,0,.1),h=>h.pyramid('pear',3,0,0,.1),h=>h.crateOf('cherries',0,0,0)]})` steps from stallLo to stallHi, front row first; `rows` 3, `d` 1.6 | 136 |
| `K.shelf(0,0,2.4,{fill:['jam','honey','tea','*loaves'],top:1})` | 126; full about 3 500 |
| `K.table(0,0,1.1)` round · `K.table(0,0,1.4,.8,{on:h=>h.add('teapot',0,0,0)})` four legs | 244 · 134 |
| `K.stool(0,0,{c:'#B8372B'})` · `K.chair(0,0,{ry:.4})` | 366 · 204 |

All take `y` (the floor they stand on) and `ry`.

## 3. Walls (one picture for the whole town, tinted by colour)

| Call | Example |
|---|---|
| `K.wall(x0,x1,y0,y1,z,ry,band,c,holes,o)`: bands `brick` `board` `stucco` `shingle` (1 to 4). `ry` turns the whole frame around `K.at`'s point, `z` is then the distance from it. holes `[x0,x1,y0,y1,1=arched 2=round]`. o: `paint:1` = painted brick (no pale joints), `foot:.2` darker foot, `top:1` | right-hand wall of a 12 x 10 house: `K.wall(-5,5,0,7,6,Math.PI/2,'brick','#A8553F')` |
| `K.front(x0,x1,y0,y1,z,ry,band,c,windows,o)`: the wall with its windows in it; a row is `[type,x,y,w,h,o]`, type `open` = only the hole | `K.front(-6,6,0,9.4,5,0,'brick','#A8553F',[['sash',-3,6,1.4,1.8,{slot:'cafe:up',lin:'brick'}],['open',0,0,1.9,3.4]])` |
| `K.gableWall(ry,z,width,y,h,band,c,holes)`: the triangle under a gable | `K.gableWall(0,5,10,7,3,'board','#8FA27C',[[-.7,.7,7.6,9,2]])` |
| `K.wq(band,c,[4 corners],[4 [u,v] in units])`: any one face in the wall sheet | `K.wq('stone','#9A9184',[[0,0,0],[2,0,0],[2,1,0],[0,1,0]],[[0,0],[2,0],[2,1],[0,1]])` |

A wall that looks north gets .15 of its own colour back by day, by itself.

## 4. Windows, stages, doors

| Call | Example |
|---|---|
| `K.win(type,x,y,w,h,o)`: x middle, y underside, on the plane `o.z`. Types `sash` `tall` `arch` `round` `glass` `shutter` `bay` `box`. It needs its hole: `K.front` makes it, or `K.wall(...,[K.hole(type,x,y,w,h)])`. o: `c` frame, `wall` colour of the reveal, `slot`, `cur` curtain colour or 0, `room`, `plant:1`, `lampIn:1`, `lin` `'brick' 'stone' 'board'` or 0, `linc`, `shut` + `cut` (`moon heart ghost star`), `box:1` flower box, `lite:1` fewer triangles | `K.win('arch',0,5.6,1.5,2,{slot:'cafe:up',linc:'#C9B08C',cur:'#D9A95B'})` |
| `glass`: `n` panes, `tr` height of the coloured top lights (0 = none), `tc` their colours | `K.win('glass',-3.5,BODY.winLo,3.4,2.7,{z:5,c:'#2F6F62',n:3,tr:.55,slot:'cafe:main'})` |
| `shutter`: `open` 0 to 1 | `K.win('shutter',0,0,3.2,3.1,{open:.4})` |
| `bay` (out .55) and `box` (out .7) stand in front of a wall without a hole; they return `{x,y,z,w,h,d}` for a stage | `const b=K.win('bay',-2.4,1,2.7,2,{bc:'#7E926C',rc:'#5B4E76'});K.stage(b.x,b.y,b.w,b.h,'books:main',(w,h,d)=>K.good('globe',0,0,0),b)` (hand `b` over as the options: it holds front edge and depth) |
| `K.stage(x,y,w,h,slot,fn,o)`: the lit little theatre behind glass. `fn(w,h,d)` builds in its own frame: middle of the floor board, front +z. `o.z` = where its front edge is, `d` depth, `back`, `lamp:0`, `k` strength | `K.stage(-3.5,.6,3.4,2.7,'cafe:main',(w,h,d)=>K.goods(g=>{g.add('cake',-.4,0,0);g.shelfFill(['mug','tea'],-1.5,1.5,1,-.1,.3,{H:.6,ticket:0})}),{z:5.3,d:.5})` |
| `K.door(x,w,h,o)`: the frame, header, coloured top light, threshold tiles around an existing leaf (`p.door.w`, `p.door.h`). `out` .34, `tr`, `step` n, `y`, `slot` | `K.door(0,1.9,3.02,{z:5,c:'#2F6F62',slot:'cafe:main',step:1})` |
| `K.planter(x,y,z,w,o)` box full of leaves (`hang:1`, `fl` flower colours or 0), `K.tuft(x,y,z,r,c)` leaves, `K.bloom(x,y,z,r,c)` one flower | `K.planter(3,.2,1.3,1.6,{hang:1})` |
| `K.lintel` `K.shutter` `K.reveal` `K.behind` `K.bar` `K.glas` | the pieces of a window, if you need one alone |

**Slots** = the window-light table that already runs the town: `'cafe:main'` (open hours), `'cafe:up'` (evening upstairs), `'home:kitchen'` ... `'night'` = after dark, `'on'` = always. After closing time a `':main'` stage is dark: give at least one window a slot that stays (`':up'` or `'night'`). For a picture at any hour: `WLT.force['cafe:main']=1;wltTick(.25,1)`.

## 5. Edges and roofs

| Call | Example |
|---|---|
| `K.cornice(x0,x1,y,z,kind,c,o)`: `plain` `teeth` `step` `shell`, .55 high, .35 deep | `K.cornice(-6.1,6.1,9.4,5,'teeth','#D3C09B')` |
| `K.sweep(c,x0,x1,[[y,z,colour?],...])`: any moulding along x | `K.sweep('#EFE2C6',-3,3,[[3,0],[3.1,.1],[3.2,0]])` |
| `K.roof(kind,w,d,h,o)` over the middle of the frame, `o.y` = eaves, h = rise. `hip` `gable` (`dir:'z'` = gable to the street, `wall:[band,c]`, `holes`, `lace` colour, `fin:1`) `mansard` `saw` (`slot`) `flat` (`par`, `wall`) `hat` (`tip:[x,z]`). All: `c`, `over`, `fas`, `pipe` -1, 1, 2 | `K.roof('gable',8,10,3.6,{y:6,dir:'z',c:'#5B4E76',wall:['board','#8FA27C'],lace:'#F0E6EC',pipe:1})` |
| `K.slope(band,c,A,B,C,D)`: one roof plane, eave A B, top C D | `K.slope(4,'#4F4468',[-3,5,2],[3,5,2],[3,7,0],[-3,7,0])` |
| `K.ridge(c,A,B)` `K.gutter(x0,x1,y,z,c,{pipe:1,wz})` `K.chimney(x,y,z,h,{w,lean})` | `K.chimney(2,8,-3,2.4,{lean:.05})` |
| `K.awn(placeId,x,y,w,o)`: cloth awning, **out while the place is open, rolled in when closed**. All of the town are one draw. `kind` `stripe` `plain` `round`, `c`, `c2`, `out` 1.5, `drop` .62, `val` `scallop straight wave`, `z`, `always:1`. `kind:'glass'` = glass on iron | `K.awn('cafe',-3.5,3.7,4,{z:5,c:'#2F6F62',c2:'#F4EAD8'})` |

## 6. Letters and light

| Call | Example |
|---|---|
| `K.sign(kind,text,x,y,z,h,o)`: h = height of the capitals. `gold` `cut` `tube` `wall` `board`. o: `w` most width, `c`, `bg` band (0 = none), `pw` band width, `sub` second line, `slot`, `lv` 0 to 3 glows by itself, `font` `serif round tall deco hand slab`, `sq` narrower letters, `up`, `it` | `K.sign('gold','Drizzle & Bean',0,4.9,5,.62,{pw:10.4,sub:'coffee, slowly',bg:'#2B4A40',slot:'cafe:main'})` |
| `K.neon(text,x,y,z,h,o)`: dark case, coloured face, pale tube. `face`, `side`, `tube`, `w`, `slot` (`'night'` unless given), `lv` | `K.neon('MARKET',0,5.9,-7,1.75,{sq:.8})` |
| `K.text(t,o)` + `K.card(uv,x,y,z,w,h,o)`: your own small sign (price card, plate) | `const q=K.text('$2 lb',{font:'hand',px:28,fill:'#8E2019'});K.card(q.uv,0,1.6,0,.4,.4/q.a)` |
| `SGN.cell(job,key,w,h,draw)` a drawn picture on the sign sheet; `K.panel(x,y,z,w,h,c)` a moulded board | `K.card(SGN.cell('gum','poster1',128,168,(g,w,h)=>{...}),0,3,.03,.68,.9)` |
| `K.bulbs(pts,o)` round bulbs; `K.hang(a,b,n,sag)` makes the points of a sagging line. `wire:1`, `c` colour(s), `r`, `k`, `slot`, `up:1` | `K.bulbs(K.hang([-3,4,1],[3,4,1],12,.4),{wire:1})` |
| `K.lit(slot,x,y,z,reach,k,fn)`: all that fn builds (**goods too**) stands in the light of a lamp at x,y,z. `K.glow(slot,k,fn)`: glows evenly | `K.lit('market:main',0,3,0,2.5,1.3,()=>K.good('crate:.72,.5,.24',0,0,0))` |
| `K.blade(shape,x,y,z,o)` hanging from a curled arm out of the wall z. Shapes: `cup record book button paw wheel lantern loaf fern reel key ghost`. `s`, `c`; `own:1` returns `{g,p}`: add `g` at `p` and swing `g.rotation.x` | `K.blade('cup',-5.6,4.3,5)`; the shape alone: `K.SHAPES.paw()` |

A halo or a pool on the ground is still yours: `glowPt(...)`, `poolAdd(x,z,r,colour,k)` (default height .23). Budget in section 11.

## 7. Street things (feet at `o.y`, turned by `o.ry`)

`K.bench(x,z,{t:'a line of lore',w})` · `K.bin(x,z)` · `K.hydrant(x,z)` · `K.post(x,z)` · `K.bollard(x,z)` · `K.lamp3(x,z,{ry})` returns its three globes · `K.lantern(x,y,z,{arm:1,s,slot})` · `K.barrel(x,z)` · `K.crate(x,y,z,w,h,d,{t:'PEARS'})` returns the room inside · `K.scope(x,z)` · `K.rail(x0,x1,z,{fill:0,top:0})` · `K.planks(x0,x1,z0,z1,y,{along:'x'})` · `K.pile(x,z,y0,y1,r)` · `K.steps(x,z,w,n,{rise,run})`

## 8. Plain shapes

`K.box(c,x,y,z,w,h,d,o)` soft edges; say what is never seen and it costs 18 triangles instead of 44: `{no:'b'}` back, `{no:'d'}` underside (also `u f l r`); `e` bevel, `e:0` sharp, `ao:[foot,top]` · `K.beam(c,x0,x1,y,z,h,d,o)` a long one, cut for the bend of the world · `K.cyl(c,x,y,z,r,h,{r2,n,rx,rz})` · `K.sph(c,x,y,z,r,{sy})` · `K.lathe(c,x,y,z,[[r,y],...],n)` · `K.tube(c,[[x,y,z],...],r,n)` · `K.plate(c,x,y,z,[[x,y],...],d,{holes})` any outline · `K.disk` `K.ann` `K.face('vc',c,corners)`. **Anything longer than 2.6 needs cuts** (the world bends): use `beam`, `wall`, `planks`.

## 9. Goods

A thing is a key: `name` or `name:arg,arg` (`'jar:jam,cloth'`); a `~` at the end = the lighter one (a third fewer triangles) for heaps and back rows. y = the board it stands on, front = +z.

```js
K.goods(h=>{h.pyramid('orange',5,0,0,0);h.add('apple',.6,0,.1,{t:'#C93A2E'})});   // in K's frame, glows inside K.stage and K.lit
K.good('teapot',0,0,0,{t:'#3F7F8A'});K.bouquet('tulip',0,0,0,{t:'#E0503A+#F2B63E'});  // one thing, one set
const h=GDS.heap({seed:7,back:1});h.add('loaf',0,.93,0);h.mesh(new THREE.Group());      // without the kit; back:1 = against a wall, 40 percent fewer triangles
const [plain,pic]=GDS.geo('salmonup:king');                                             // one thing as geometries (the flying salmon): plain for PBM.gd, pic for GDS.sheetT (rooms: BAKEMI, GDS.sheetR)
```
`h.add(key,x,y,z,o)`: `t` tint, `s` size, `sx sy sz`, `ry rx rz`, `dim`, `keep:1` = do not leave out undersides (needed when it hangs, leans or flies). `h.frame([x,y,z,rx,ry,rz,s])` moves what follows, `h.frame(null)` ends it. **A heap is empty after `mesh()` or `toK()`**: take a new one for the next piece.
Outdoors goods throw no shadow and end at 45 units (keys `gd`, `gdl`).

| Call: `h.name(...)` in a heap, or `K.name(...)` alone | What it does | Triangles |
|---|---|---|
| `pyramid(kind,rows,x,y,z,{s,ry,leaf:0})` | a sloping front, rows 5+4+3+2+1, each a step up and back, leaves tucked between; x,z = middle of the front row | 15 fruit about 1.9 k |
| `mound(kind,nx,nz,x,y,z,{lv,s})` | a heap seen from all sides, only the outer shell is made | 4 x 5: 3.0 k |
| `crateOf(kind,x,y,z,{w,d,h,tilt,ry,card,heap:0,paper})` | wooden crate, paper edge, heaped; `card:'Cherries\|in June!\|3'` puts a price card in | 1.0 to 1.9 k |
| `trayOf(kind,x,y,z,{w,d,hole,s})` | metal tray with paper, tidy rows, `hole` = how many are sold already | about 0.7 k |
| `fill(kind,x,y,z,w,d,{hole,turn,lo:1})` | one tight, slightly uneven layer | |
| `bunch(kind,n,x,y,z,{t,r,s})` | flower heads as a dome, no paper | |
| `bouquet(kind,x,y,z,{t:'#a+#b',paper,s,ry,rx})` | wrapped bunch, seven or so heads, ribbon | 380 to 780, `~` in the key 380 to 490 |
| `bucketOf(kind,n,x,y,z,{t,paper,col})` | open bucket with n wrapped bunches | 3 bunches about 2.5 k |
| `stems(kind,n,x,y,z,{t,col})` | open bucket with loose stems | 10 stems about 0.7 k |
| `icebed(w,d,x,y,z,{up,n})` | crushed ice, rising to the back by `up`, lumps on it and along the edge | 2.8 x 1.85: 1.9 k |
| `fishrow('king'\|'sock',x,y,z,w,{slope,st,s})` | whole salmon side by side, heads to the front; `slope` = angle of the ice (`Math.atan(up/d)`) | 106 a fish |
| `crabs(n,x,y,z,{c,slope})` | crabs in rows of c | 272 each |
| `shelfFill(kinds,x0,x1,y,z,depth,{H,free,i,one})` | one board: groups of 3 to 7 of one kind, a gap, the next; `H` = clear height, `free=[[x0,x1],..]` stays empty, ticket on the edge. kinds = names from `GDS.KN` (jam, honey, oats, soup, mug, yarn, jumper, seedA, candle ...) or `*loaves *croissants *donuts *rolls *baguettes` | about 60 a thing |
| `bookFill`, `recFill`, `boltFill` | the same for books (leaning ones, stacks, covers to the front), records, rolls of cloth | |

Kinds for `shelfFill` and `K.shelf` (`GDS.KN`): oats pancake darn soap game teabox tea flour coffee kibble bird jam honey pickle smoked pepperj sugar soup beans pawtin cola syrup milk juice eggs butter mug cups teapot plates hat boots suitcase clock camera globe painting lamp books woodbox hatbox yarn jumper shirtst stripest blanket ball bone lead brush boo orca toycar lava paint brushes tubes seedA to seedD pots succ fern trail bloom can candle phonebox loaf boule croissant roll muffin pie cookie donutA donutB apples oranges, and `*loaves *croissants *donuts *rolls *baguettes`.
Colours: `GDS.FR.apple`, `.applegreen`, `.orange`, `.lemon`, `.pear`, `.plum` ... are picked by themselves when the kind has that name.

**Price cards** `card:`, `cardstick:` (`'Sockeye|so red!|17'`): 24 in the whole game, the shop shelves use 11. Of the other 13: market 8, inside 5. Everybody else takes `K.text` + `K.card`.

## 10. Sockets, each with a working example

All of these ran together in `join/ex/` (the bandstand stands at X=81, Z=-35, floor Y=.6). `X`, `Z`, `Y` below are those numbers.

| Socket | Working example | What it does |
|---|---|---|
| `V21.build[id]=(p,grp)=>{}` | `V21.build.gumwall=(p,grp)=>{K.job='gum';K.wall(-10,10,0,4.2,2.5,0,'brick','#9A5A44')}` | the whole place is yours; the game still hangs the doors |
| `V21.front[id]=(p,grp,fw,L)=>{}` | see `ex-a.js`: the café, complete | front, roof, sign, awning are yours, nothing of the old ones is drawn. Room and walls stay up to `p.h`; build from there to `p.h+p.up` |
| `V21.line[id]` | `V21.line.cafe={y:8.75,fz:5.4}` | where the holiday string hangs (fz = how far out) |
| `V21.floor` | `V21.floor.push([X,Z,1,0,3.2,2.6,Y])` | raised floor: x, z, cos, sin, half w, half d, height |
| `V21.floorFn` | `V21.floorFn.push({x0:X-1.2,x1:X+1.2,z0:Z+2.6,z1:Z+4.1,f:(x,z)=>Y*(1-(z-Z-2.6)/1.5)})` | stairs, ramps: wins over everything; NaN = nothing here |
| `V21.seg`, `V21.circ` | `V21.seg.push([X-3.2,Z-2.6,X+3.2,Z-2.6]);V21.circ.push([X-4.4,Z+3.4,.45,'barrel'])` | walls and round things nobody walks through |
| `V21.pier` | `V21.pier.push([-85,-61,-86,-74,0,'pier3'])` | walkable planks over water: x0, x1, z0, z1, open west end, id |
| `V21.path` | `V21.path.push({id:'band',f:4,pts:[[70.25,-36],[78,-29.6],[X,-29.6],[X,Z]]})` | a walking line for everybody. Start **on** an existing line (road middle +- 4.25), else nobody finds it |
| `V21.box` | `V21.box.push([X,Z-2.75,0,3.3,.15,0,3.3])` | the camera stays out: x, z, ry, half w, half d, y0, y1 |
| `V21.peel` | `V21.peel.push({id:'bandroof',x:X,z:Z,hw:4.2,hd:3.6,y0:3.25,y1:7,op:.15,want:(x,y,z)=>Math.abs(x-X)<3.2&&Math.abs(z-Z)<2.6})` | this roof fades while he stands under it |
| `V21.cover` | `V21.cover.push([X-3.6,X+3.6,Z-3,Z+3,3.4])` | no rain or snow below y, no umbrella, no wet hood |
| `V21.lampNo`, `V21.treeNo` | `V21.lampNo.push([16,5.6,2]);V21.treeNo.push([24.3,14.5,1])` | circles `[x,z,r]` or boxes `[x0,x1,z0,z1]` without street lamps, without seeded trees. The other trees do not move |
| `V21.act` | `V21.act.push({id:'band',near:(x,z)=>{const d=Math.hypot(x-X,z-Z);return d<2.4?d+.1:0},label:'Listen to the rain',run:()=>{}})` | one more thing for the big button. `in:'market'` = only inside that place |
| `V21.hide` | `V21.hide.push({in:[-54,-31,-27.5,-21.5,5],cut:(x,y,z,r)=>x-r>-32})` | while the **camera** is in there, what `cut` names is not drawn. Leave 3 units of room behind the mouth of an alley: the camera stands behind him |
| `V21.tick`, `V21.night` | `V21.tick.push(dt=>{});V21.night.push((k,h)=>{})` | every frame; once a second (k = how dark, h = hour) |
| `V21.arrive`, `V21.at` | `V21.arrive.band={from:[X+3,2.4,Z+9],to:[X,1.6,Z]};V21.at.band=[[X-1,Z+1],[X+1,Z+1]]` | plain data for `play` and `inside` |
| `V21.std.x=0` | `V21.std.quay=0` | "I draw that myself". `quay` quay and promenade, z -22 to -6 (market) · `prom` the slabs of the promenade (landmarks) · `hill` lookout with stair (landmarks: also bring your own floorFn, path, seg, box, seats) · `arcadeDeck` `boat` (landmarks) · `shed` (gum) |
| `V21.drop` | `V21.drop(V21.circ,'needle')` | take a stand-in entry out. ids: circ `needle lighthouse`; pier `arcade boardwalk wheel ferry pier3` |

Not tried with a new entry: `V21.pier` (only its old entries run). The old hanging name card and the hours post beside a door (`bladeDraw`, `b8World`) still stand next to a new front: job `fronts` owns those lines.

A picture of your own that must not go grey in the shade (gum, posters): `selfMat(texture,.24)`, geometry with a `color` attribute. Same shader as the signs: no new program. Big pictures: paint them in steps after the start, `BOOT.late(()=>{...})`, as the wall sheet does (search `WALT.paint`).

## 11. What each job may use

Measured in `base1.html` (winter): 442 of 640 halos, 144 of 224 light pools, **82 of 84 shader programs in winter, so nobody adds one**. The old sign sheet `SIGN` is full (43 of 48 cells, 15 of 16 strips): use `K.sign`, `K.text`.

| Job | Rows of the second sign sheet (2048 wide) | Free now | New halos / pools | Price cards |
|---|---|---|---|---|
| market | 0 to 255 | all 256 | 16 / 10 | 8 |
| gum | 256 to 447 | all 192 | 10 / 8 | |
| fronts | 448 to 767 | all 320 | 28 / 10, and gives back the cinema's 28 halos | |
| inside | 768 to 831 | all 64 | 0 / 0 (room lamps exist) | 5 |
| streets | 832 to 895 | 42 (854 to 895; the stand-in lookout's bench plate uses 22) | 6 / 6 | |
| landmarks | 896 to 959 | all 64 | 24 / 8 | |
| homes | 960 to 1023 | all 64 | 6 / 4 | |
| play | none: `K.job='play'` writes into the rows of `streets` | | 0 / 0 | |

How far a row goes (letters 48 px): gold "Drizzle & Bean" 323 x 39, sub line 178 x 29, cut "DRIZZLE THREADS" 441 x 38, tube "open late" 219 x 53, neon "PUBLIC MARKET" 662 x 64 **and** 658 x 60, bench plate 248 x 21, crate name 87 x 23. So 64 rows = one line of six big signs and one line of small ones. Smaller: `px:32`. The same text with the same look is kept only once. Full = `SGN full` in the console and an empty sign. Look with `__mocha.v21()`.

Views (tools/meas.js, save14, 13:00, base1): draws / thousand triangles

| | main west | main east | market corner | café | Fog St | Mocha's gate | square | promenade | Needle | alley | lookout |
|---|---|---|---|---|---|---|---|---|---|---|---|
| base0 winter | 114/149 | 126/167 | 91/184 | 129/271 | 109/139 | 178/244 | 212/274 | 67/157 | 57/131 | 73/157 | 142/223 |
| base1 winter | 118/157 | 133/193 | 98/215 | 127/286 | 113/150 | 173/225 | 222/287 | 58/117 | 58/133 | 79/181 | 60/114 |
| base1 fall | 118/170 | 128/193 | 95/215 | 120/277 | 112/145 | 167/227 | 81/171 | 56/125 | 53/114 | 81/174 | 59/100 |

One measure jumps by up to 40 k when the shadow picture falls into it: measure three times, take the lowest. The numbers of PLAN section 0 were taken with another camera; compare with this table.

**Start** (quiet machine, medians): base0 2 665 ms, base1 2 794 ms; town visible 4 956 and 5 186 ms. The 250 ms of step 0 are nearly used up; each job has 50.

**Triangles** of the kit: sash 284 (lite 196) · tall 274 · arch 516 · round 352 · glass, 3 wide 154 · bay 542 · box 578 · shutter 256 · stage 114 empty · door 288 · cornice per 10 units 280 to 400 · roofs: hip 776, gable 626, mansard 664, saw 1104, flat 470, hat 682 · signs 14 to 136 · bulb 71 · cloth awning about 400 · lamp3 867 · bench 686 · bin 648 · rail 155 a unit · planks 37 a square unit · barrel 528 · crate 446 · hanging shapes 310 to 1080. A whole front about 3 000.

## 12. Traps (each one cost somebody an hour)

1. **`K.job` again at the start of every builder** (section 1).
2. **Colours vanish or things stop moving** when a mesh of your own with vertex colours goes into `grp` or `p.inner`: `bake()` and `innerMerge()` melt everything that shares a material and drop the colours. `K.part` and `K.room` are safe. Your own mesh: `mesh.userData.keep=1`.
3. **Light stays off** if you build geometry yourself: only what goes through `K.` inside `K.stage`, `K.lit`, `K.glow` learns to glow.
4. **`K.awn` only while the town is built** (block A, front, build). Later it does nothing and says so.
5. **Longer than 2.6 needs cuts**, the world bends: `beam`, `wall`, `planks`, `slope` do it, `box` does not.
6. **Planks and tiles have gaps**: put a dark face under them, or the lawn shines through: `K.face('vc','#2A211C',[[-3,.5,2],[3,.5,2],[3,.5,-2],[-3,.5,-2]])`.
7. **Flat goods behind a sill are not seen** (eyes at 2.0): stand trays on a box .15 high or lean them with `h.frame([0,.1,0,.3,0,0])`.
8. **Bare in the sun, pale goods and ice burn out.** They are made for the shade of a canopy or a stage.
9. **A bay or box window's stage** takes `b` as options (section 4). With hand-made numbers it lands behind the house wall and stays dark.
10. **A room is drawn from the street while its door stands open** and the camera is within 30 units: the full market hall is 45 k triangles. Count it in.
11. **In winter** everything in the town batch and on walls and roofs that looks up above 2.6 gets snow by itself; goods do not.
12. **A path must begin on an old walking line**, a floor needs `floor` or `floorFn`, or feet sink in.
13. **Test pictures:** wait for `BOOT.shown`, not a fixed time (a picture before that is black). With `save14` he stands in Mocha's house for the first second: leave first, then enter a room.
14. **Start time:** wall time on this machine jumps by seconds. Use `tools/cpu.js` (processor time), five pairs.
15. `V21R.err` counts faults in your `tick`, `night`, `act`; the first six stand in the console.

## 13. Tools (S/v21/tools, first line of each says how; test copy: `S/v21/mk.sh index.html DIR`)

`cam.js` fixed cameras · `room.js` rooms · `ev.js` run a line of code inside · `meas.js` budgets · `br.js` who draws what in a view · `cmp.js` trees and tables, old against new · `cpu.js`, `shown.js` start · `saves.js` nothing lost in three saves · `stick.js` does the stick walk · `check.sh index.html` all that "finished" means.
After the merge: `S/v21/join/src/join.py` made `base1.html` from K1 and K2; every line edit with its reason is in `join/src/edits.py`.

## 14. All goods: sizes and triangles

`t` = the tint in the picture. "on a shelf" = seen only from the front (`back:1`). Sizes w x h x d.

### Fruit and vegetables

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `apple` t `#C8322A` | apple; tint red, green #9CC24A or gold #E9C24E | 0.20 x 0.21 x 0.20 | 131 | 80 | 95 |
| `pear` t `#C9CC58` | pear | 0.19 x 0.28 x 0.19 | 114 | 70 | 78 |
| `orange` t `#F08A2C` | orange, also plum #6A2C5A and peach | 0.20 x 0.19 x 0.20 | 103 | 62 | 75 |
| `lemon` t `#F6D43E` | lemon with tips | 0.24 x 0.15 x 0.15 | 110 | 62 | 80 |
| `tomato` t `#D8382A` | tomato with star leaf | 0.20 x 0.18 x 0.20 | 117 | 73 | 89 |
| `cherries` t `#A81E32` | two cherries on stems | 0.16 x 0.19 x 0.10 | 88 | 56 | 80 |
| `grapes` t `#5E3A74` | bunch of grapes, lying | 0.24 x 0.15 x 0.32 | 292 | 177 | 292 |
| `cabbage` | cabbage with open outer leaves | 0.35 x 0.24 x 0.36 | 269 | 161 | 248 |
| `carrots` | five carrots with leaves, red band | 0.52 x 0.16 x 0.37 | 260 | 142 | 260 |
| `radish` | bunch of radishes | 0.47 x 0.16 x 0.34 | 320 | 183 | 320 |
| `beets` | bunch of beets | 0.46 x 0.16 x 0.30 | 262 | 145 | 262 |
| `leek` | leek, standing | 0.21 x 0.60 x 0.22 | 82 | 48 | 82 |
| `corn` | corn in its husk | 0.30 x 0.16 x 0.21 | 113 | 55 | 86 |
| `mushroom` t `#E9D6BC` | mushroom | 0.15 x 0.11 x 0.14 | 82 | 33 | 61 |
| `pepper` t `#D8382A` | bell pepper (red, yellow, green) | 0.19 x 0.20 x 0.17 | 86 | 47 | 65 |
| `potato` | potato | 0.19 x 0.12 x 0.11 | 42 | 21 | 36 |
| `onion` t `#D9A35A` | onion | 0.15 x 0.17 x 0.15 | 63 | 39 | 42 |
| `garlicstring` | string of garlic, hangs from y 0 down | 0.16 x 0.69 x 0.14 | 240 | 120 | 240 |
| `berries` | punnet of berries (berries:#4A4E86 = blue) | 0.17 x 0.10 x 0.13 | 218 | 134 | 218 |
| `greens` | head of salad leaves | 0.38 x 0.16 x 0.33 | 72 | 40 | 72 |
| `tuck` | small leaves to tuck between fruit | 0.20 x 0.05 x 0.13 | 24 | 20 | 24 |

### Fish on ice

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `salmon:king` | king salmon, lying, head to the front (salmonup = swimming / flying) | 0.29 x 0.18 x 0.90 | 106 | 77 | 106 |
| `salmon:sock` | sockeye, red with a green head | 0.29 x 0.18 x 0.90 | 106 | 77 | 106 |
| `fillet` | salmon fillet with white lines | 0.38 x 0.04 x 0.16 | 48 | 32 | 48 |
| `crab` | crab with claws, eyes up | 0.50 x 0.11 x 0.40 | 272 | 168 | 252 |
| `oyster` | open oyster | 0.19 x 0.04 x 0.20 | 84 | 58 | 60 |
| `clam` | clam | 0.12 x 0.06 x 0.10 | 81 | 55 | 54 |
| `prawn` | prawn | 0.16 x 0.07 x 0.21 | 87 | 44 | 87 |
| `ice:1` | ice lump (1, 2, 3) | 0.08 x 0.07 x 0.07 | 10 | 7 | 10 |
| `icesheet:1,.8,.2` | crushed ice sheet: width, depth, rise | 1.00 x 0.31 x 0.81 | 194 | 194 | 194 |

### Flowers

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `tulip` t `#E0503A` | tulip head, looks up, centre at 0 | 0.09 x 0.15 x 0.08 | 40 | 23 | 40 |
| `dahlia` t `#D8608A` | dahlia, three rings | 0.19 x 0.10 x 0.19 | 71 | 44 | 59 |
| `sunflower` | sunflower | 0.23 x 0.06 x 0.23 | 99 | 68 | 72 |
| `daisy` t `#FFFFFF` | daisy | 0.14 x 0.05 x 0.14 | 48 | 29 | 41 |
| `rose` t `#E88AA0` | rose | 0.15 x 0.10 x 0.16 | 75 | 45 | 64 |
| `lavender` | lavender spike | 0.04 x 0.17 x 0.04 | 55 | 33 | 55 |
| `eucalyptus` | eucalyptus twig | 0.10 x 0.20 x 0.09 | 92 | 48 | 92 |
| `stalk:.4` | stem with a leaf (height) | 0.08 x 0.40 x 0.03 | 14 | 9 | 14 |
| `sprig` | tiny filler flowers | 0.07 x 0.14 x 0.08 | 36 | 22 | 36 |
| `bouquet:tulip,#E0503A+#F2B63E,#EFE0C2,1` | wrapped bunch: kind, colours, paper, variant 1-3 | 0.34 x 0.47 x 0.34 | 579 | 332 | 411 |
| `bouquet:dahlia,#D8608A+#F2B63E,#C9A87A,2` | wrapped bunch of dahlias in brown paper | 0.35 x 0.43 x 0.33 | 791 | 488 | 525 |
| `bouquet:sunflower,,#EFE0C2,1` | wrapped bunch of sunflowers | 0.34 x 0.43 x 0.35 | 754 | 469 | 531 |
| `bouquet:rose,#E88AA0+#F6E0D8,#EFE0C2,3` | wrapped bunch of roses | 0.34 x 0.45 x 0.36 | 826 | 504 | 555 |
| `bouquet:lavender,,#EFE0C2,1` | wrapped lavender | 0.37 x 0.56 x 0.34 | 775 | 460 | 594 |
| `bucket:#8FA6B4` | open flower bucket with water | 0.32 x 0.28 x 0.31 | 176 | 120 | 124 |

### Bread and sweets

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `loaf` | loaf, three cuts, flour | 0.43 x 0.17 x 0.19 | 90 | 47 | 90 |
| `boule` | round loaf | 0.30 x 0.15 x 0.30 | 84 | 56 | 56 |
| `baguette` | baguette | 0.68 x 0.09 x 0.10 | 70 | 32 | 70 |
| `croissant` | croissant | 0.28 x 0.10 x 0.14 | 154 | 59 | 154 |
| `roll` | cinnamon roll with icing | 0.17 x 0.08 x 0.17 | 77 | 53 | 56 |
| `muffin` | blueberry muffin | 0.17 x 0.14 x 0.16 | 160 | 98 | 139 |
| `pie` | marionberry lattice pie | 0.37 x 0.08 x 0.37 | 154 | 116 | 110 |
| `cake` | layer cake on a stand, one slice gone: icing, sponge, berries | 0.41 x 0.25 x 0.41 | 422 | 228 | 386 |
| `cookie` | cookie | 0.13 x 0.02 x 0.14 | 27 | 19 | 18 |
| `donut:A` | donut, pink with sprinkles | 0.18 x 0.05 x 0.18 | 96 | 72 | 64 |
| `donut:B` | donut, chocolate | 0.18 x 0.05 x 0.18 | 96 | 72 | 64 |
| `donut:C` | donut, sugar glaze | 0.18 x 0.05 x 0.18 | 96 | 72 | 64 |
| `donut:D` | donut, white with sprinkles | 0.18 x 0.05 x 0.18 | 96 | 72 | 64 |

### Jars, bottles, tins, bags, boxes

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `jar:jam,cloth` t `#7A2A4E` | jar: label, lid cloth or tin, height; tint = what is in it | 0.19 x 0.23 x 0.18 | 136 | 81 | 99 |
| `jar:honey,tin` t `#E8A028` | honey (also pickle, smoked) | 0.16 x 0.22 x 0.16 | 120 | 74 | 87 |
| `bottle:` t `#3E6B4A` | bottle: label or none | 0.12 x 0.36 x 0.13 | 117 | 59 | 78 |
| `tin:soup` | tin: soup, beans, pawtin | 0.16 x 0.16 x 0.16 | 98 | 70 | 70 |
| `teatin` | square tea tin | 0.15 x 0.18 x 0.15 | 82 | 56 | 67 |
| `box:oats` | box: oats, pancake, soap, darn, game, tea | 0.20 x 0.29 x 0.08 | 34 | 24 | 34 |
| `box:pancake` | Hank's Pancake Mix | 0.21 x 0.29 x 0.09 | 34 | 24 | 34 |
| `box:darn` | Damp Sock Darning Kit | 0.17 x 0.17 x 0.09 | 34 | 24 | 34 |
| `box:soap` | Moss & Co. Soap | 0.18 x 0.11 x 0.12 | 34 | 24 | 34 |
| `sack:flour` | paper bag: label, colour, width, height | 0.22 x 0.34 x 0.15 | 102 | 64 | 102 |
| `sack:coffee,#3A2A26,.18,.29` | coffee | 0.18 x 0.29 x 0.12 | 102 | 64 | 102 |
| `sack:kibble,#E58A3A,.24,.36` | Good Boo Kibble | 0.23 x 0.35 x 0.16 | 102 | 64 | 102 |
| `sack:bird,#DDE8D2,.2,.29` | Sparrow bird seed | 0.19 x 0.29 x 0.13 | 102 | 64 | 102 |
| `milk` | milk carton | 0.13 x 0.30 x 0.13 | 46 | 32 | 46 |
| `eggs` | open egg box | 0.33 x 0.14 x 0.26 | 154 | 82 | 154 |

### Second hand and home

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `teapot` t `#3F7F8A` | teapot with dots | 0.37 x 0.21 x 0.23 | 277 | 183 | 225 |
| `plates` t `#6C8EBF` | four plates | 0.30 x 0.10 x 0.30 | 351 | 249 | 243 |
| `mug` t `#C8573E` | mug | 0.16 x 0.11 x 0.11 | 140 | 88 | 107 |
| `cups` t `#E3B04A` | stack of cups | 0.12 x 0.16 x 0.11 | 190 | 127 | 133 |
| `hat` t `#8A5A3C` | hat with a feather | 0.41 x 0.14 x 0.43 | 218 | 136 | 158 |
| `boots` t `#8A5230` | pair of boots | 0.28 x 0.31 x 0.27 | 316 | 208 | 296 |
| `suitcase` t `#A8693F` | suitcase with stickers | 0.47 x 0.37 x 0.17 | 304 | 202 | 304 |
| `clock` t `#B8442E` | alarm clock | 0.24 x 0.32 x 0.10 | 216 | 134 | 174 |
| `camera` | old camera | 0.25 x 0.15 x 0.13 | 251 | 186 | 230 |
| `globe` | snow globe | 0.19 x 0.23 x 0.19 | 204 | 128 | 136 |
| `painting:art` | framed picture | 0.37 x 0.29 x 0.07 | 132 | 90 | 132 |
| `lamp` t `#5F8F86` | table lamp | 0.24 x 0.31 x 0.25 | 176 | 102 | 128 |
| `woodbox` | wooden chest | 0.25 x 0.15 x 0.17 | 150 | 100 | 150 |
| `blanket:plaid` t `#B8442E` | folded blanket (plaid, knit, stripe) | 0.34 x 0.13 x 0.26 | 180 | 132 | 180 |
| `candle:candle` t `#E9D8B8` | candle in a glass (candle:candle,1 = lit) | 0.13 x 0.13 x 0.13 | 126 | 84 | 93 |

### Wool, clothes, pets, toys

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `yarn` t `#B8442E` | ball of wool | 0.30 x 0.19 x 0.21 | 96 | 50 | 72 |
| `jumper:knit` t `#2F5B73` | folded jumper (knit, plaid, stripe) | 0.29 x 0.10 x 0.23 | 132 | 75 | 132 |
| `bolt:plaid` t `#3F6F5A` | roll of cloth | 0.13 x 0.54 x 0.12 | 139 | 97 | 94 |
| `hatbox` t `#C98AA0` | hat box with a bow | 0.26 x 0.19 x 0.26 | 162 | 114 | 126 |
| `garment:shirt,plaid` t `#B8442E` | on a hanger: shirt, coat, dress, vest; hangs from y 0 down | 0.53 x 0.57 x 0.12 | 290 | 166 | 278 |
| `garment:coat,` t `#C99A3A` | coat | 0.53 x 0.85 x 0.13 | 374 | 218 | 362 |
| `garment:dress,stripe` t `#8E5A7A` | dress | 0.47 x 0.81 x 0.13 | 270 | 150 | 250 |
| `boo` | plush ghost | 0.28 x 0.27 x 0.21 | 170 | 102 | 134 |
| `orca` | plush orca | 0.39 x 0.24 x 0.24 | 245 | 139 | 245 |
| `toyball` t `#C8453A` | toy ball | 0.16 x 0.16 x 0.16 | 165 | 109 | 121 |
| `toycar` t `#C8372B` | toy car | 0.23 x 0.13 x 0.15 | 330 | 218 | 270 |
| `lava` t `#C84A7A` | lava lamp | 0.12 x 0.31 x 0.12 | 152 | 94 | 113 |
| `lead` t `#B8442E` | dog lead | 0.18 x 0.04 x 0.24 | 144 | 80 | 144 |
| `bone` | bone | 0.23 x 0.06 x 0.15 | 120 | 76 | 120 |
| `brush` t `#3F7F78` | brush | 0.21 x 0.06 x 0.14 | 84 | 46 | 84 |
| `phonebox:#F6F1EA` t `#EF8FAE` | phone in its box | 0.13 x 0.23 x 0.06 | 71 | 48 | 71 |
| `phones` t `#C8573E` | headphones | 0.21 x 0.21 x 0.11 | 190 | 118 | 148 |

### Art and plants

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `paint` t `#E9A82E` | tin of paint | 0.15 x 0.17 x 0.16 | 229 | 141 | 178 |
| `brushjar` t `#6C8EA8` | brushes in a jar | 0.12 x 0.34 x 0.13 | 266 | 163 | 245 |
| `tube` t `#C8372B` | tube of paint | 0.09 x 0.04 x 0.18 | 69 | 49 | 69 |
| `packet:seedA` | seed packet A tulips, B sunflower, C carrots, D sweet fern | 0.13 x 0.19 x 0.01 | 42 | 30 | 42 |
| `pots` | stacked clay pots | 0.18 x 0.22 x 0.18 | 363 | 191 | 264 |
| `succulent` t `#C8744A` | succulent (tint = pot) | 0.17 x 0.17 x 0.17 | 193 | 116 | 160 |
| `fern` t `#E3D3BC` | fern | 0.32 x 0.22 x 0.30 | 229 | 138 | 196 |
| `trail` t `#6C8EA8` | trailing plant | 0.29 x 0.15 x 0.27 | 273 | 155 | 240 |
| `bloom` t `#C8744A` | flowering plant | 0.20 x 0.21 x 0.20 | 417 | 248 | 384 |
| `can` t `#6C8EA8` | watering can | 0.40 x 0.22 x 0.19 | 175 | 117 | 138 |

### Books and records

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `book:.3,.045,.2,1` t `#8E3A34` | book, spine to the front: height, thickness, depth, band 0-3 | 0.04 x 0.30 x 0.20 | 20 | 20 | 20 |
| `bookface:bookA` | book with its face to the front (A, B, C) | 0.20 x 0.29 x 0.12 | 66 | 50 | 66 |
| `bookflat:3` t `#2F4F63` | lying stack of 2-4 | 0.28 x 0.14 x 0.21 | 36 | 30 | 36 |
| `bookopen` | open book | 0.36 x 0.04 x 0.24 | 66 | 56 | 66 |
| `sleeve:recA` | record sleeve (recA-D, or none) | 0.30 x 0.30 x 0.01 | 12 | 10 | 12 |
| `disc` t `#E3B04A` | record | 0.28 x 0.29 x 0.01 | 90 | 84 | 65 |

### To put things on and in

| Call | What | w x h x d | Triangles | on a shelf | light `~` |
|---|---|---|---|---|---|
| `crate:.72,.5,.24` | wooden crate: width, depth, height | 0.72 x 0.24 x 0.50 | 142 | 116 | 142 |
| `frill:.72,.5,#86AE70` | crinkled paper along the edge | 0.78 x 0.07 x 0.56 | 90 | 64 | 90 |
| `basket:.2,.14` | wicker basket: radius, height | 0.42 x 0.15 x 0.41 | 154 | 90 | 110 |
| `tray:.6,.4` | metal tray | 0.61 x 0.02 x 0.41 | 130 | 88 | 130 |
| `board:.44,.3` | small board | 0.44 x 0.02 x 0.30 | 30 | 20 | 30 |
| `stool:.44,.4,.15` | low wooden stand | 0.44 x 0.15 x 0.39 | 130 | 92 | 130 |
| `doily` | paper doily | 0.31 x 0.00 x 0.31 | 48 | 32 | 33 |
| `cardstick:Sockeye\|so red!\|17` | price card on a stick: lines split by a bar, then height | 0.27 x 0.49 x 0.02 | 20 | 14 | 20 |
| `card:Crab\|he pinches\|11` | small standing card | 0.20 x 0.13 x 0.03 | 12 | 10 | 12 |
| `ticket:3` | shelf ticket 0-7 | 0.09 x 0.04 x 0.01 | 12 | 10 | 12 |
| `paperroll` | roll of wrapping paper | 0.45 x 0.16 x 0.23 | 148 | 110 | 108 |
| `scale` t `#E3E0D8` | market scale | 0.28 x 0.33 x 0.28 | 284 | 192 | 224 |
