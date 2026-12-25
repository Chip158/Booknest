# Lead notes for merging the repairs (J/fix/*/edits.py)

## 1 cam's melting x soft-edged cutouts (reported by looks, 06:50 UTC)
- cam: last picture step averages 4x4 where the mean alpha is < .985. r128 writes the texture's alpha for opaque cutouts (alphaTest, not transparent), so their soft edges count as melting and smear.
- Seen in fix/looks/pic/z.png: RAIN CITY STATION and WATERFRONT smeared with cam's step, sharp without. Not tested by me beyond that picture.
- looks repairs the SIGNS at the source (alpha 1). By reading the code, the same can happen on ALL opaque cutouts (line numbers of town.html):
  - 5607 selfMat (signs SGNM and every other user of selfMat)
  - 3642 window material with o.hole (alphaTest .05)
  - 8565 ST.litM leaf litter (autumn!)
  - 9437 door/street decals DATL (key 'door9')
  - 18791 CATM.dec catalogue decals
- Harmless by reading: 2864 and 26521 (own small icon pictures), transparent ones (blending keeps alpha 1), pxScreen, contact shadows 28491 (blendSrcAlpha Zero / One), slush 8515 (opaque picture).
- Want: every opaque cutout ends with gl_FragColor.a=1. BEFORE cam's mark (mark only acts at a>.99), without a new shader program (limit 84).
- CHECK AFTER MERGE: read the alpha of the scene picture with nothing dissolving: no pixel < .985. Then look at signs, autumn leaves, door decals, catalogue pieces, shop windows; and that signs/leaves still melt when they stand before the lens. Seasons: fall and Dec 24.

## 2 Joined version c1 (08:06 UTC)
- all.sh OUT = seven repairs in fixed order. c1 = that. town2.html = c1/town.html = START of round 2 (TOWN=town2.html).
- looks' alpha repair is general (PATCH 'T': every opaque thing writes alpha 1 after the fog piece), so point 1 is covered by code; signs crisp in my pictures (market, cafe, cinema, Fogwell).
- 9 starts 0 errors, 76 to 81 programs. dl2 x3 GONE 0. Views: only square 264/278k (morn, looking the other way) and 157/295k (eve) are near or over.
- Seen by me: melting people keep crisp nose/eyes in a brown smear (square eve, Tamarack; gate fall, left edge); mailbox before him on the square; promenade two thirds sky with WATERFRONT cut; bare dark slabs in the snow at (-43.5,3.6).

## 3 Round 2 joined (Dec 25, 10:39 UTC on)
- all2.sh OUT [more edits.py] = town2.html + fix2/{perf,lens,look2,morn2,first,words,break} + more. fix3/lead/edits.py = my own repairs: jukebox and three other things leave the picture whole; his cabin: "outside" when closer than 55 cm to a side/back wall (OLD fault, same line in v18: the live game has it too); window frames inside the cabin.
- tools/: alpha.js (scene alpha clean: 0 low points in ten views, eve and fall), melt.js (random walkable places, share of the picture that melts, what melts there; 390 views, 17 over 2.5 %), wallwalk.js (every room against its four walls: in or out), mb.js (one place, four pictures, what stands in the way), svrun.sh (save tests), rt/ (real-time player as shipped).
- Leftover melting places (for the next round): (-31,23.5) bench/planter behind the notice board, (-32.5,-33.5) yard behind the gum alley, (11,80.5) Wendell's yard at night, (18.5,29.5) maple crown, Needle leg (-1,-77), (-25,89.5) hill.
- Save tests: known leftovers, all seen before in round 1 too: 'big' (doors list at its cap, 1 oldest text), 'full' (1 of 67 photos when the storage is full), 'deny' (cookie message in the test page).

## 4 TEST LINK 16 (Dec 25, 11:25 UTC)
- c4 = all2.sh + fix3/lead/edits.py. Live as test artifact version 1798197928-fd16, files index.html + three.min.js + town-a65d7dd66d.js. The platform puts a 546-byte frame round index.html (the same as for link 15); that framed copy starts with 0 errors.
- Played by me as shipped / with the test door: Christmas morning with two saves made in link 15 (7:54 and 9:15), all presents, Mocha's cup, out of the door, Krampus's BOO, talk, coal with the bow.
- Seen for the next round: Mocha says "open it. open it. i'm not looking" and "ooh. shake it. no, don't shake it" twice within 15 s; coming out of the cabin the porch beams lie blurred across the picture for a moment; tag "Open the long one" slides 70 px while it grows (a very fast tap misses).
