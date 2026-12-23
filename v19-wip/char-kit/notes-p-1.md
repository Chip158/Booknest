# p-1.js: townsfolk group 1 (Wendell, Juniper, Gus, Rosalind, Basil, Bea, Pearl, Tabitha, Honey)
Work copy: out/p1/p.js -> `bash out/p1/put.sh` checks it and moves it to src/p-1.js. (Or edit src/p-1.js directly and stop using put.sh.)
Pictures without a browser, with the real cloth and faces: `node out/p1/ras.js [WxH] name set:ids` with set = person | face | moods | poses | verbs | far, or `name '<json list of cells>'` (same options as shoot.js). It uses out/p1/p.js, with SRC=1 the files in src. `node out/p1/cn.js [far] ids` = triangles per garment.
How the looks are built (see the top of p-1.js):
- `q1q` = any garment with fewer points and other options from far: ['q1q',{as:'shoes',q:.7,fo:{...},...}]. `q1far` = only from far. q1apron, q1scarf, q1legs, q1toque, q1straw, q1bare, q1cat, q1puff, q1nub = the wardrobe's piece near, a cheap one from far.
- `L.tint` = soft colour on the face (Pearl's eye shadow). `F.cells` in a look = own cells of the face sheet (Tabitha's slit pupils when calm, Basil's one raised brow).
- Wendell has two looks: slippers indoors, brown lace-ups with one mustard and one teal sock outdoors (FOLKB.wendell.out). He changes by himself (end of p-1.js, wraps wkFrame) only while nobody sees him: not built yet, invisible, or more than 38 units from the camera. It reads W.inside and CASTB.wendell; if those names change, he simply keeps the slippers.
- Things in the hand show in the idle stance and while waving (right hand); they are away while walking, working and sitting.
## Changed against the cards, because the picture asked for it
- Bea: teal and cream striped tee instead of white (white fur on a white tee had no edge). Basil: shirt tucked in, open over the tee, so there is one belt and long legs; thumb hand at the belt, 7-inch sleeve turned to the viewer. Honey: small lavender flowers on the linen dress (everything was yellow), the veil is rolled round the crown. Juniper: a cup on a saucer in her free hand. Gus: grins when others smile (F.mmap), waves with the salmon still in his fist. Tabitha: skirt a hand shorter and a little wider, legs came through the pencil skirt; linen on the neck as the light at the throat. Rosalind: date stamp is there but mostly behind the book arm.
## Checked
Nine people: front, side, back, three quarter, twelve face states, idle, walk, run, seat, floor, nap, wave, read, inspect, photo, hop, umbrella arm, box arms, verbs of their shops; posecheck and farcheck; in the game at 13:00 and 20:00 in the street, at the counters of cafe, market, records, library, thrift, pets, at Wendell's table, on cafe chairs, in a talk (Rosalind, Gus). No page errors. Line-up: out/lineup-1.png; shops: out/p1/g/shops.png; night: out/p1/g/nstreet.png.
Scripts: out/p1/street.sh, shops.sh <hour> <prefix>, big.js, sheet.py (puts the line-up together).
## Left
- posecheck: soles of Pearl (.045) and Basil (.037) dip in `inspect` (limit .035).
- Seated on the floor or a chair a wide skirt or Pearl's coat opens like a plate seen from the front; from the side it is right.
- At the end of a long stride a knee can still come through Juniper's apron.
- Honey's hives and Tabitha's second place outside, beds, doors, train seat and a real phone were not looked at.
