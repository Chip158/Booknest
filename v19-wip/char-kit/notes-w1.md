# The wardrobe (src/w1.js) and the cloth sheet (k1: WT, wkAtlas)

State: complete and usable. All pictures: `out/w1/cat/` (one small picture per piece, front and `_back`), sheets `SHEET-clothes.png`, `SHEET-hats.png`, `SHEET-shoes.png` there. Every piece was tried on the guy (`man`), a bear (`broad`) and a rabbit (`slim`).
Working files: `out/w1/dev/w/a.js .. h.js` are joined to src/w1.js by `out/w1/dev/put.sh` (checks that the whole kit parses, then moves it in place). `out/w1/dev/T.js` = the test people (every picture's exact options are written there: look up its name). `out/w1/dev/go.sh` draws them without a browser. `BAD=1 node out/w1/dev/ras.js` lists points without a normal (they would be black specks): must print nothing.

## The rules
- Every size has a default from the build and the body, so `['coat',{c:'#2b3f66',close:'dbl'}]` is enough. A look only says what is different. Heights `y0`, `y`, `wy` are units or `'v1.4'` (a level); `len`, `vee`, `yoke`, `lv`, `top` are plain numbers and always levels: -2 ankle, -1 knee, 0 crotch, 1 waist, 2 armpit, 3 neck.
- Colours everywhere: `'#hex'` or `['#hex','cloth','#second colour',size]`.
- `wear` goes from the skin outwards. Each layer finds the one below (c.x.out, c.x.of) and leaves away what a later layer hides (shirt body and sleeves under a coat, waistband under a jumper). `off` forces a height.
- WG.shoes instead of L.shoes (leave L.shoes away). Short sleeves draw the bare forearm by themselves; do not set L.fore then.
- HAIR UNDER A HAT: `const b=wn; wkHair(...); wkHairLocks(...); wkTuck(c,h,b);` The hat is drawn before `own(c,h)`, so it is known. Works for every hat, band and hood; without a hat it does nothing.
- EARS: small ears go under a hat by themselves, long ears stay outside. `tuck:0` never, `tuck:1` always. Between two tall ears a small cap sits well with `y:.165,z:-.01,pitch:-.02,tuck:0` (Rowan).
- Belts and buckles, bags, badges find the outside of the clothes by themselves (they come after the clothes in `wear`, or in `own`).

## Cloths (wkMat, second argument)
Old: felt fur knit rib denim canvas plaid leather cable cord tweed breton hair splat dots stitch. New: sherpa argyle feather floral glen straw bandage scale spots wood moss pin.
The sheet stays one 1024. 12 cloths keep the big cell (240 px, so knit and denim are exactly as crisp as before: compared side by side), 16 that repeat by nature sit in small cells. Changed on purpose in the old ones: cable has softer outlines, stitch has a twisted thread. `z` keeps its old meaning (units for 240 px of cloth). Tips of feather and scale point down the cloth (low v).

## Clothes WG
| piece | main options | picture |
|---|---|---|
| coat | t, len, close btn/dbl/zip/snap/toggle/open, neck notch/peak/shawl/point/stand/rib/none, nc+nt collar cloth, vee, n, bk flat/dome/snap, bc, pock flap/patch/four/welt, chest (handkerchief colour), belt 1/colour, storm, back vent/belt/pleat/none, hood {lin}, cuff hem/turn/strap/shirt/rib/fleece, cc, cbtn, st stitches, pipe, flare, amp, round, cut + tail (frock coat), lin, sl {epaul, elbow} | blazer duffle mac field rain pea usher rail n_sash |
| hoodie | zip 1/0, hood {}, col 'rib' (bomber), slant, snap, pouch, rib, open, cs sleeve colour, s gloss | hoodie pull bomber |
| shirt | tuck 1/0, neck point/camp/round/stand, vee, sleeves long/short/roll/full/puff/cap/three/0, pocket 1/'flap', st, btn, pipe, cc, garter | shirt bowl flannel |
| jumper | t knit/cable/argyle/moss/breton/felt, neck crew/roll/v, len, rib, sleeves long/roll/short/0 (0 = slipover), elbow, under 1 (thin, tucked in) | cable roll vneck slip |
| waistcoat | back, n, vee, dbl, pts, lap 1/colour, chain, pock, bands [light,edge] (safety vest), zip, trim, bk | waist hivis |
| dress, gown | neck round/point/v/square, cc, lace, sleeves, btn, long (buttons to the hem), belt, slip (petticoat), st, len, flare, n folds, pock, high (waist under the chest), top:'pinafore' over a blouse; gown = the skirt alone (pleat 1) | dress pina floral |
| smock | len, scal (scalloped hem), yoke, btn, bk, sleeves, pock, st | smock |
| waistapron | len, over (colour of the fold), tie, st, pw | wapron |
| cape | len, lin, open, n, scal, col, clasp, arm (how much the arms carry it) | cape |
| overalls | everything of pants, top, end:.5 (short), one 1 (a strap hangs), patch, bc | ov ovs |
| pants | w, end, hem turn/rib/hem/boot, tc, fly, pk, bpk, loops, st, knee [[side,colour,cloth,second]], stripe+sx+sw, cargo, cord | jac jog sho |
| shorts, legs | shorts: end, cargo, sock {c,t,c2,z,top,roll}; legs: bare legs with fur or skin, from, k, r, sock (or [right,left] = odd socks) | sho dress |
| tied | a shirt round the waist: c,t,c2,z | tied |
| scarf | ends front/one/side, len, bands, fr, k, t | n_scarf n_scarf2 |
| tie, bowtie, braces, sash | tie: sq, len, pin; braces: tab; sash: side, edge, medal | n_tie n_bow n_sash |
| girdle | the belt: k leather/rope/cloth/tool, c, buckle, lv, w, st | n_tie n_rope n_tool |
| hood | alone, when a garment without one needs it | duffle |
| shoes | k: boot work rain(h:.55 = waders) oxford brogue loafer chelsea sneaker hightop plim clog slipper felt mary pump spat wrap; c, c2 (cap, wing, rubber), lace, sm sole, welt, ln line, sock colour, fl fleece, turn, size, odd {..} for the left one | s_* |

## Hats WHAT (all measure the head)
ballcap (back, badge, fr, pc) newsboy cap (soft, pipe, cord, badge, pc, bc: conductor, captain, mail, usher) straw (kind:'boater', w, rb, rc, feather, flower, veil, droop, fray) porkpie (feather) hardhat (back, ears, stick) witch (patch, fern, buckle, dir) tophat (key) nightcap (bell, pom) morel cycling (up:0) eyeshade band (a = where the knot is) toque (pom, slouch, patch, t, c2) basque (= beret that fits, side) hoodup (lin, rim, face). Common: y z x pitch roll ease hair k tuck. Badge kinds: disc shield star leaf flower.
On frogs (eyes on top) every hat sits behind the eyes by itself.

## Things WPR
On the body: pouch satchel(cap: bottle caps on the strap, letters) tote(hand) basket(fill) backpack(roll, lantern, bottle) pin(k disc/star/leaf/flower/heart/moon) badge flower feather watch bangle(c list, t) phones pendant(k token/whistle/lens/key/charm, l) tape rag roll(blueprints, flag) rope tucked(gloves) lantern(side) torch(side) tag. On the head: specs(k round/half/cat/aviator/safety/mono, up, lens, r, y) headset. Hands: `L.hand={kind:'mitt',c}`, `{kind:'gloves',c,open:1}`.
`side:1` = in his left hand (joint of the thing), otherwise a (angle) and y on the body.

## The guy's slots, ready lines (JK = jacket colour, SH = shirt colour)
- tops: rain jacket `['coat',{c:JK,t:'canvas',s:.3,g:.6,len:-.25,close:'zip',flap:1,neck:'none',hood:{},pock:'patch',storm:1,cuff:'strap',st:..}]`, hood up in rain: `hood:0` there and `hat:['hoodup',{c:JK,t:'canvas',s:.2}]` · knit-cuff jacket = kit `jacket` · zip hoodie `['hoodie',{c:JK}]` · shirt `['shirt',{c:SH,pocket:1}]` · cable crew `['jumper',{c:JK,t:'cable'}]` · shawl cardigan = kit `cardigan` · argyle vest `['shirt',{c:SH}],['jumper',{c:JK,t:'argyle',c2:..,neck:'v',sleeves:0}]` · tweed blazer `['shirt',{c:SH}],['coat',{c:JK,t:'tweed',c2:'#d8c29a',len:-.05,n:2,pock:'flap',cuff:'hem',cbtn:3,round:.045}]` · duffle `['coat',{c:JK,t:'felt',len:-.62,close:'toggle',neck:'none',hood:{},pock:'patch',storm:1,cuff:'hem',vee:2.8}]` · belted mac `['coat',{c:JK,t:'canvas',len:-.95,close:'dbl',lw:.095,pock:'welt',belt:1,storm:1,cuff:'strap',sl:{epaul:1},flare:.06,vee:2.2}]` · field coat `['coat',{c:JK,t:'canvas',len:-.2,close:'snap',neck:'point',nc:..,nt:'cord',nz:.13,n:5,pock:'four',cinch:.01,cuff:'shirt'}]`
- bottoms: trousers `pants` hem turn; cords t:'cord'; glen t:'glen'; tartan t:'plaid'; shorts; joggers hem:'rib',cord; striped joggers + stripe; overalls.
- flannel: `tied`. Bag: backpack, satchel. Glasses: specs round, specs k:'safety' in tortoise colour. Neck: tie sq:1, bowtie, bowtie+braces, braces, scarf x 3. Mittens: hand kind mitt.
- shoes: tan boots boot · sneakers sneaker · rain boots rain (pants hem:'boot') · oxford · brogue · loafer · chelsea. Hats: ballcap, newsboy x 3, basque, straw kind boater, porkpie, toque x 4.

## Numbers (near / far, on the guy)
shirt 1,300 / 150 (under a coat 330 / 45) · jumper 1,140 / 130 · hoodie 1,500 / 210 · coat 1,650 (blazer) to 2,900 (mac with everything) / 220 to 270 · waistcoat 980 / 60 · dress with skirt 1,430 / 170 · overalls 1,660 · pants 600 to 850 / 70 · a pair of shoes 620 to 1,000 / 96 · hats 210 to 950 / 60 to 100 · scarf 630 / 92 · backpack with lantern 1,120 · satchel 790. Building one dressed person, near and far together, 9 to 20 ms on this busy machine.

## Left / known
- The sheets are drawn by the node renderer in out/w1/dev/ras.js (same shader maths, no shadows). In the real browser viewer six pictures were compared and one 10 second start of the built game ran without errors; both were before the last small additions (slipover arm holes, cycling ribbon, coats longer than the body profile). Nothing was measured on a phone.
- With head, hair and shoes the guy is at 7,300 to 8,500: the mac (8,280 without a bag) and a field coat with backpack (8,500) are over his 8,000 until his head and hair come down.
- The mac with belt, storm flap and epaulettes is heavy (2,900): leave `storm` or `sl.epaul` away on a townsperson with a detailed head.
- Laces are flat ribbons; from 20 cm they look simple.
- The hem of the kit's `cardigan` lets broad trousers through at the hips on some bodies (request to the kit owner written).
- WHAT.beret, WHAT.beanie, WHAT.headscarf, WPR.pack are the older pieces of the kit and still work; basque, toque and backpack are the fitted, lighter ones.
