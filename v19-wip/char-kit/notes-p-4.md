# p-4.js: townsfolk group 4 (Vesper, Clem, Hollis, Luma, Dot, Ambrose, Fennel, Tuffet, Hush, Tamarack) and the plain crowd
Work copy: out/p4/p4.js -> `bash out/p4/put.sh` checks it and moves it to src/p-4.js. (Or edit src/p-4.js directly and stop using put.sh.) Pepper has her own builder in h1.js; nothing of hers is here.
Pictures without a browser, with the real cloth and faces: `node out/p4/ras.js [WxH] name '<json list of cells>'` (same options as shoot.js; `night:1` = night light, `lod:1` far, `act` verb, `pose`), `bash out/p4/v.sh name ids` four views, `node out/p4/ps.js name ids` poses, `node out/p4/md.js name ids` ten face states. After a change of the drawn sheets: `node out/p4/dump.js` and turn atlasR.png / faceR.png into atlas.raw / face.raw.
In the real town: `node integrate.js --out out/p4/game --test`, then `bash out/p4/world.sh <hour> <prefix> name 'code' ...` (helpers at, place, shopv).
## Who has what (built right above each look table)
- Vesper: usher's cap r4 (in own), lace jabot r4Jab, tub of popcorn r4Pop (left hand, stays while walking), torch, tonight's programme in the belt, wing cape.
- Clem: ribs r4Rib (garment `r4rib`), open knitted waistcoat r4Vest (garment `r4vest`), ukulele r4Uke on the chest joint (x runs along the neck), strap, picks in the headband, daisy between two ribs, safety pin. `P.vb` = he really strums.
- Hollis: overalls with `sink`, straw blades h2Blade, tiny pumpkin and seed pouch at the rope. Waves with `act:r4Wav()` so that the hand clears the brim.
- Luma: cream ruff r4Ruf, lit lantern r4Lan in the hand (glass with lit:.95: shines at night by itself), wick scissors, matches.
- Dot: arms 2 and 3 of the six have own paths (`tail:['arms6',{up:{...}}]`); cup on WJ.x+2, cable coil on WJ.x+3; the phone is in her right hand.
- Ambrose: own build `r4gent` (a sheet with waist and shoulders), collar, towel r4Tow: worn as a thing in the hand (level), so it hangs straight and is put away when he waves.
- little ghosts: h2Wisp with r4Fen (fennel sprig), quilted bow and wool, nightcap with bell and a sleeping moth.
- Tamarack: pelt with frost, mane collar r4Man, tin stars r4Gar, birch bundle r4Bir. `P.vb`: the left hand keeps the birch in every task of tamPost (sweep, warm).
- crowd: FOLKB.crowd[0..5](k), k = 0..3: colours and cloths change with k.
## New hook in the kit (k9 wkPost)
`P.vb(q,i,x,z)` may answer with an own target {T,p,f,n} for arm i while a verb moves it: the hand keeps its thing and works with it. null = as before.
## State
Everything is built and used in the real town without page errors: line-up in day light, dusk and night street, promenade, market stall, phone and lantern shop, cafe chair, talk camera, cemetery at night, Tamarack 70 s through his evening (sweep, warm, bells, walk, puff, gift), a 60 s run at 21:12. Sheet: out/lineup-4.png (made by out/p4/line.sh, small.sh, sheet.py).
Near / far triangles: Vesper 7,010/889, Clem 7,264/899, Hollis 6,919/918, Luma 6,832/911, Dot 6,865/1,022, Ambrose 6,738/865, Tamarack 6,951/1,044, little ghosts about 2,700 to 2,900/440 to 480, crowd 5,300 to 6,900/760 to 975.
## Changed against the cards
- Vesper got a small usher's cap and a lace jabot (light at the throat, trade readable from afar). Luma holds her lantern instead of wearing it at the belt. Dot wears a navy skirt, so that the arms have a hem to come out of. Clem's vest is open so that the ribs and the daisy show. Ambrose got a collar and a waist: as a plain sheet he was a barrel.
## Left
- far a little over 900: Dot (eight arms), Tamarack, Hollis, Luma. Clem near 7,264.
- under Clem's open jaw his vest can be seen from the side when he laughs.
- Tamarack's arrival (puff, walk to the square) and his walk back to the platform were run by clock; the moment he steps into the train in January was not reached. Ambrose was seen in room light, not inside the Fogwell lobby itself. Nothing was tried on a real phone.
