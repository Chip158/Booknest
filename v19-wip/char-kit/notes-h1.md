# h1.js: heads of mammals and hoofed animals, ears, horns, spines, tails, hooves, Pepper
Source pieces: out/h1/w.js (tools), sp.js (species), tl.js (first four, finish pass, tails, hooves), pp.js (Pepper); `bash out/h1/put.sh` joins and checks them into src/h1.js. Edit src/h1.js directly once out/h1 is gone.
Pictures: `node out/h1/hs.js NAME cols w h '"all"'` (sets: all, front, side, back, sil, far, states, dark, tails, body, bodyb) or a list of cells `[{"id":"fox","ry":0.4,"w":0.8}]`. Plain bodies for viewing: out/h1/plain.js (q_* = the planned build and height of each person in a plain sweater).
Without a browser: `node out/h1/ras.js NAME cols w h '"all"'` takes the same lists (also `"states:fox,cat"`, town, townb, townsil, town0, nf = near beside far). `python3 out/h1/nf.py` compares the colours of near and far.
## Use
- A look starts from the species colours: `FOLKB.basil=Object.assign({},WSP.fox.pal,{sp:'fox',build:'sleek',...})`. pal = fur, light, mk, dk, earIn, nose, paw, iris, whisk, and lash:0. Ladies: `lash:1`. Pink cheeks come with the coat; off with `blush:0`.
- species: raccoon otter bear rabbit (calmer fur, bigger eyes, new nose and ruffs), beaver chipmunk redpanda badger possum hedgehog fox beagle cat goat moose sheep larchgoat (Tamarack).
- extra colours a look may set: hedgehog spine, spine2; goat horn, horn2, patch:0 (no tan patch); moose antler, antler2; sheep wool, wool2, horn, horn2; larchgoat mane, mane2; cat plain:1 (no stripes); rabbit flop:1 (left ear folded) or earBack:1 (both laid back, for a hat); beagle both:1 (tan round both eyes).
- tails `tail:['name',{side:1|-1,k:size}]`, side 1 = swings to his left: brush (fox), rings (red panda), stripe (chipmunk, higher than the head), flat (beaver), bare (possum, curl at the end: tip about [.3,-.05] from the joint), up (beagle), cat ({c2} = ring and tip colour), goat, stub (badger), wool (sheep), ringed (raccoon), taper (otter), puff, nub.
- hooves: `hand:{kind:'hoof',k,curl}`, colour `hoof` in the look; bare hooves `feet:'hoof'`, `feetO:{k,turn,cuff:0}`.
- Pepper: `FOLKB.pepper={make:h1Pepper}` is set here. Her movement is `userData.anim(dt,t)`.
- long hair coat for Tamarack: garments `['peltlegs',{}],['peltarms',{}],['pelt',{c2:frost colour,k:length,n:points a row,frost:0..1}]`, with `feet:'hoof'`, `tail:['goat',{}]`. No shoes. About 6,750 near triangles before the garland, bells and birch switches: use n:10 or fewer rows (lv) when more is needed.
- eyes shut on dark coats are drawn in cream (own cells on the face sheet: x 768 to 895, y 896 to 959); lashes that sit on the lid: x 768 to 895, y 960 to 1023. Do not draw there.
- Triangles near with a plain sweater, trousers and shoes: 4,200 (beagle) to 6,000 (sheep, wool cap and four horns); so clothes and things may add 1,000 to 2,500.
- hats: ears of fox, cat, red panda, raccoon, possum stand at lon 42 to 50, lat 44 to 50; horns at lon 20 to 34, lat 60 to 68. The moose needs his hat off. With `hat` set (not eyeshade or band) the tuft on the crown is left away by itself.
## Left / ideas
- far version of the chipmunk is 3 percent darker than the near one; everything else is within 2 percent.
- Pepper: 1,596 triangles (limit in the brief 1,500).
