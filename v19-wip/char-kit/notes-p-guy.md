# The walker (src/p-guy.js): notes
Working copy: `out/guy/dev/p-guy.js`; `out/guy/dev/put.sh` checks it inside the whole kit and moves it to src. Change it there, not in src.

## What is in the file
- `WSP.guy` his head (own clay on the kit's human), ears, neck, painted beard shadow; own smile and four own brow shapes on the face sheet (x 0..383, y 896..1023).
- Hair parts: `gCap` (short base that hugs the skull, skin shows between the last hairs at the nape), `gLayer` (one strip of shingled points, used for the back), `gLock` (a combed lock), `gCurly`/`gCurl`. `GHAIR[0..6]` = the seven cuts. Under a hat or hood: `gTucked` + `wkTuck`.
- `gBeard(h,c,k)`: 2 short beard, 3 moustache = strips whose rim shows skin between the hairs. Stubble is only painted (`gShade`).
- Own garments: `denim` (his jacket), `gTee`, `gBelt`, `gNeck` (shirt collar out of a round neck), `gTied` (flannel, clear of what sags), `gOut` (tells later pieces how high the last layer stands), `gSkin`.
- `guyLook(A,{hood,lit})` : the 19 numbers of S.you.look -> look table. `wkYou.tab` points to it. Colours that differ from the swatch are in `GP`. `gQn` estimates the triangles of an outfit and builds heavy ones a little coarser.
- `GTH`, `GACT`, `gAfter`: open book with a page that turns, phone (reading in the dark or in the rain, taking a picture), both hands on the thing. One extra small mesh, only while he reads or takes a picture. Own joints 26 (thing) and 27 (page).
- `wkYou.pic / want / tick`: the small pictures on the Look page.

## Slots
0 skin, 1 hair colour, 2 haircut, 3 eyes, 4 top colour, 5 bottoms, 6 shoes, 7 bag, 8 warm cheeks, 9 voice, 10 flannel, 11 hat, 12 top, 13 facial hair, 14 shirt, 15 trouser pattern, 16 glasses, 17 neck, 18 mittens. The array never changes format.
- Rain: a hood goes up on the rain jacket, denim jacket (hood of a sweatshirt comes out under it), hoodie, duffle, mac, field coat. A hood that is up replaces the hat.
- A tie or bow needs an open neck (denim jacket, shirt, cardigan, vest, blazer, mac); on a tee it brings a cream shirt with it. Braces show with shirt, denim jacket and cardigan. The flannel is left away over the two long coats.
- Cords (bottoms 6, 7, 8), glen check (10) and flannels (9, 11, 12) have their cloth by themselves; the pattern slot wins over it.

## Test tools (out/guy/dev)
- `one.sh cols cell name  a '{json}' b '{json}'` pictures without a browser in 1 to 3 s each, with cloth, face sheet and light (ras.js, from the wardrobe's own tool). An outfit is written `g:12=9,4=6` or as 19 numbers `g:1.8.5. ...`, then `;hood` `;lit`.
- `set.sh`, `two.sh` (front and back row), `hair.sh`, `rand.sh seed n name` (random outfits), `stat.js n seed` (triangles, errors), `fit.js` (numbers for gQn), `dump.sh` (re-reads the cloth and face sheets from the browser, needed after a change of the sheets).
- `game.js hour name 'code' ...` the real game in one start (runA.sh Look page, runB.sh town, runC.sh line-ups).

## Added later
- Helmet and bike: `WHAT.bikehelm`, pose 'bike' (`gBike`, numbers in `u.st.bk`: seat, bars, pedals), `wkYou.helm=colour` puts the helmet on and `null` takes it off. No bike for him exists in the game; the town's bikes are too high for his legs.
- `wkYou.wall(pts,looks,hats,step)`: the outfits on the stands in Drizzle Threads, in five steps, one mesh; five start jobs 'wk:wall0..4' in the game.
- Numbers a look may carry (read in k9): `lapB`, `lapF`, `step`, `umbX`; for the backpack `cl`, `lg`, `dz`; for the hood `sag`, `nu`; for the flannel `wd`, `tl`.
- Night: he is 12 % brighter than the townsfolk and lit while the Look page is open (`wkLight`). The small pictures are always taken in the same day light: lamps are set, picture taken, lamps set back.
- Far version: a fuller cap instead of single locks (the spikes at the nape showed gaps). The walker himself never shows it.
- Two spellings of the bobbing line (before and after the feel track) are both covered by `opt()`.
- Sheets to look at in out/guy/dev/p: every1, every2 (each value of each slot once), r1, r2, r3 (60 random outfits front and back), turns, moods, fits, fits2, gD (street), gE/gL (night), gF (shop), gA (Look page), sil (black shape and 70 px).
