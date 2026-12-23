> **OWNER'S DECISION (Dec 23, 08:40 UTC): "I like the taller more grown up proportions".** All characters except Mocha get direction C's proportions. Read `look/char/OWNER-DECISION.md`; it overrides older briefs.

# People and interiors: notes for the builder (key "people")
Shots: (first machine) shots/people-*.png   Scripts: this folder (proto.js, proto2.js, proto3.js, wex2.js are tested recipes, run with node).

## Tested recipes (seen working in-engine, before/after on one sheet)
1. Ghost shading  people-q-sheet.png (top = now, bottom = proto.js). Share of body pixels at pure white (L>=248), front, snow, 1 PM: 0.75 -> 0.01.
   proto.js was a touch too lilac: use hem #CFD2F0 instead of #B9BEEA and emissiveIntensity .12+.35*nightAmt instead of .05.
2. Props in Mocha's hands  people-z-sheet.png (proto2.js: book, mug, pan, brush+palette; hand positions are in POSE).
3. Apron  people-crop3.png (proto3.js; left of each pair = now, right = fixed).
4. Townsfolk indoors at night  people-y-sheet.png (left now, right with CHIBI_MAT.color .92 and YMAT.color 1).

## What each room looks like (phone, walker inside, HUD off)
- people-rooms-day / rooms-night: home, Wendell, cafe, bookstore, Town Hall, cabin. people-r2d-a: studio, arcade, records, lantern, nursery, petstore. people-r2d-b: grocery, threads, bakery, evergreen, library, thrift.
- Rich (has an RS recipe): home, cafe, threads, bookstore, library, thrift, neighbor, bakery, townhall. Plain (none): records, petstore, grocery, cinema, studio, arcade, market, nursery, evergreen, lantern, phones, bikes, station.
- Best: cafe, bookstore, library, home study. Weakest: grocery (28% of pixels clip), petstore (18%), evergreen (bare floor), cabin when empty.
- Top of the phone screen that is only dark void: bedroom 33%, cabin 26%, couch 22%, Wendell 21%.
- Floating trim: bookstore right wall. Crown y 7.9 projects to (319,4)-(112,279), picture rail y 4.6 to (306,190)-(126,541), wainscot cap y 1.55 to (296,330)-(136,713): exactly the bars seen in people-rail.png, while the wall itself is visible=false.
- Leaking glows: neighbor glow points 171 (lx 3.3,y 2.3,lz 5.2) and 297 (3,3.1,5.3) are outside the front wall (d/2=5) and draw at screen (98,749),(69,711).

## Mocha
- Moods: people-m-moods.png. Body and acts: people-b-sheet.png, act1, act2, fa-sheet, fall-sheet. Profile: people-crop2.png (right): the eye and its highlight hang outside the outline, both arms show through the body.
- Sleeping = same upright body tipped .5 rad. Bath = in front of the tub. Desk = through the chair, back to the screen.
- (My mood shots show a sparkle each time because the test pins the mood; ignore it.)

## Walker
- people-v-sheet.png, s-seat-*. He reads as a guy from every side, sits well. Read, nap and photo gestures have empty hands. Eyes show white all round the iris, so he looks a little startled.

## Townsfolk
- people-fk-all.png (all 38, LOD1 row, side row), people-fk-crop.png, people-fkn.png (night). One body, one eye colour, one shoe for all. LOD1 eyes are plain black ovals.
- people-w-sheet.png: the walker standing inside Pearl. youFree() is true at the position of 8 of the 31 visible townsfolk.
