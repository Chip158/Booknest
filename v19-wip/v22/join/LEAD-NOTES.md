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
