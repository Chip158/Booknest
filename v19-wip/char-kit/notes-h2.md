# h2.js: heads of birds, frogs, seal, people, made and special heads; their hands, feet, wings, tails, sheets
Edit src/h2.js (my working copy is out/h2/h2.js, saved over after every good round). Helpers start with h2. Pictures: `node out/h2/hs.js NAME cols w h 'SET:ids[:{"json":1}]'`, sets: turn, faces, sil, one, cu (close up), far, body, back, hand, feet, poses; ids `owl,crow`, `all`, `hats`, `fam` (all heads of the town). Plain test people: out/h2/plain.js. It works on a copy of the kit in out/h2/kit (LIVE=1 = current src).

## Use: start from the colours of the species
`FOLKB.jot=Object.assign({},WSP.crow.pal,{sp:'crow',build:'sleek',h:1.9,wear:[...],P:{...}})`. pal holds coat colours, iris, resting eyes, hands, feet, tail: anything after it wins. Neck and head size come from the species (SP.nl, SP.headH).
| person | sp | build, h | own colours and switches |
|---|---|---|---|
| Mabel | owl | pear 1.80 | beak, wtip (feather tips of the hands) |
| Odalie | heron | wader 2.5 | beak; legs without trousers: `own(c,h){if(!h)for(const s of WS)h2Leg(c,s,wkMat('#b8a070','scale',{g:.7,z:.12}),{y:1.1,r:.026})}` |
| Marigold | goose | pear 1.85, nl .2 | beak, legC; feetO {k} |
| Jot | crow | sleek 1.90 | beak, legC; feetO {c,r,k,y where the leg starts, claw} |
| Sol, Reed | frog | lanky 1.95 | mk = darker spots, spots:[[x,y,z,r],...]. Reed: fur #7d8a4a light #efe9c6 dk #4f5c33 mk #65713c nose #35402a, eyeRest 'sleepy', clay:[[[.15,-.12,.05],[.09,.06,.1],{k:.06,m:1}]] (jowls) |
| Barnaby | seal | elder 2.0, girth 1.15 | whisk = length of the moustache, browC |
| Willa | witch | slim 1.98 | hairC, hair2, tieC, braid 1 (his left) / -1, hair:0 |
| Morel | gnome | small 1.35 | beard .3 to 1 (length, 1 = belt), beardC, beard2, hair:0 |
| Clem | skull | slim 2.05 | mk = sockets, teeth; hand {kind:'bone',glove:'#hex'} = fingerless glove |
| Hollis | pumpkin | lanky 2.15 | stemC, stem:0, leaf:0 (goes away by itself with a hat; the stem peeps through the crown), sack, straw |
| Vesper | bat | small 1.60 | earIn; wear ['wings',{c,lin,rib,y0,n}] = wing cape on the arms, scalloped; it opens when she lifts an arm |
| Luma | moth | slim 1.95 | wing, feelC; tail ['luna',{c,edge,k}] = four wings, they sway |
| Dot | octo | slim 1.95 | tail ['arms6',{k,r,up:{3:[[x,y,z],...]}}] = six arms, `up` = own path (body units, first point under the hem) for an arm that holds something; needs a skirt or hem down to about y .6; fore:{} and a top with end .6 for bare arms |
| Ambrose | ghost | sheet 1.95 | sheet:{y0,st stitch,wave,fold,dk}; sleeves = a felt top in the sheet colour with y0 'v2.2', off -.03, hem 0; stache:0, stacheC; hand 'glove' {c} |
| Fennel, Tuffet, Hush | wisp | (own) | `FOLKB.fennel=h2Wisp({fur:'#e8f3df',dk:'#a9c9a4',sheet:{y0:.08,st:'#7fae74',wave:.04,flare:.07},sc:.74,own(c,h){...}})`: makes the small see-through ghost with the names the cemetery code uses. sc .74 / .65 / .70. No patch, ever |
Hats on frogs sit BEHIND the eyes: straw `{z:-.1,y:.1,pitch:-.42,k:.86}`, beret (basque) `{z:-.1,y:.105,pitch:-.45,k:.8}`.
Hands: wing flipper bone burlap tentacle glove nub (all take k, curl, hold). Feet: bird web. Tails: fan {n,l,w,up,spread,c,tip}. Tools: wkBeak, h2Plume (one feather), h2Ring (feathers round a middle), h2Neck, h2Spot (flat shape on the skin), h2Tent (an arm of an octopus), h2Leg.

## How it works
- light from inside: `lit` on a face part (pumpkin .55, skull .4) or on a cloth, `wkMat('#ffdf9a','felt',{lit:.9})`: shines by itself at night, no light, no new program (Luma's lantern: use it).
- beaks and the jaw of the skeleton are real: they open on the jaw joint with laugh, o, grin, tongue (SP.jaw = hinge, SP.jawA = how much). Birds have no mouth patch.
- pumpkin and skeleton eyes, pumpkin mouths and the plain eye of the little ghosts are small drawings on the free cells of the face sheet (x 640..1023 y 832; x 512, 640, 896 y 896). SP.cells chooses them; mirrored and turned upside down where that saves room.
- frogs: the head without its eye domes plus two caps (h2DomeMesh), because the plain mesh cannot see round the domes.
- ghosts: SP.neck draws one skin from the crown to the hem (h2Sheet); body builds `sheet` and `wisp`.
- hair of Willa and Morel is drawn in SP.hair, after the hat, so wkTuck can tuck it under the band.
- checks without a browser for the plain people: `node out/h2/fcnt.js far|cnt|cntfar [ids]`, `node out/h2/pose.js [ids]`, sketches `node out/h2/fs.js W H json name`; a playable copy with them in the real town: `node out/h2/int.js` -> out/h2/game.

## State
All 15 heads, hands, feet, tails, wings, sheets are finished and used in the real game without errors (day line-ups, cemetery at night). Triangles of the head part (with nothing on): see `fcnt.js cnt`. In plain jumper and trousers: near 3.8k to 5.9k, far 390 to 840; with a hat Willa 6.4k and Morel 6.6k, so with all their things they need `qn:.52` or so in the look.
Left / ideas: the round spot pattern at the back of the seal's head runs together in one point (hidden by the cap); Morel's hair at the nape is a bit icicle-like; a look with the plain `skirt` and a goose tail: the tail comes through the skirt, set `tail:['fan',{in:-.12,...}]` to the size of the skirt.
Pictures of the state: out/h2/H2-*.png (lineup, faces, silhouettes, poses, night, game-1, game-2, cemetery-night, family = with the heads of h1).
