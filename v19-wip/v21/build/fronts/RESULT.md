# RESULT: fronts (sixteen shops, station tower, library), after the critic

File: `S/v21/build/fronts/index.html` (from base2.html). Parts: `src/` (a0* helpers and door leaves, a1-a9 fronts, a985 the other three walls, a99 library, a995 lamp boxes, b1 behaviour, `ed.py` every changed old line with its reason, `src/mk.sh` builds). Pictures: `BEST.png` (five phone pictures with the new people; his ghost and the neighbours were placed there for the picture), `BA-fronts.png` (before above, after below: snow, fall, spring, dusk, rain). All 18 fronts from the game's own camera: `crit/r/g1.png` fall, `g2.png` spring evening, `g3.png` winter dusk, `g4.png` lying phone; along the streets `o1.png` `o2.png` `o3.png` `o4.png` (23:36); both windows of every shop `w1a.png` `w1b.png` (before the last changes).

## Built
- All 16 shops of the card table through `V21.front`, each with its own body, top edge, windows full of things, door, name and big thing; bakery hatch on Needle Way; nursery glasshouse.
- Station: brick hall, three arches, iron and glass canopy, the 18 high clock tower with four live faces that closes Main Street.
- Library: three pushed slabs in one folded skin, bold diamond net, books and the yellow-green stair behind it.
- Doors with hours in gold, one wreath per door that opens with the leaf, blackboards with a drawing and a few words of today, marquee with tonight's film.
- Night: each shop its own light; twelve lanterns light one after another; marquee lamps run; arcade ghost changes once a second.

## What the critic found by walking (real touches), worst first, all repaired
1. **One could walk through every blackboard, every pumpkin stack, the hay and the library's pillars.** Now solid (`V21.circ` 'board'; season things in `COLX` with key 'fr', cleared when the season changes).
2. **A white hole at the end of Main Street:** doors were left out beyond 60 units and one looked into the empty station. Doors of the new fronts are always drawn (ed.py 19).
3. **Library:** glass and net hung across the open doorway; the back wall was turned the wrong way; over the door a flat green nothing. Doorway cut out, reading room of books behind the net, paler and bolder net.
4. **Names cut off** on phones, arcade, station, library, bikes; string lamps lay across the square's names. Every name is whole now, upright and lying (see g1 to g4).
5. **Bare back and side walls everywhere:** painted pictures, back doors, pipes, wood piles, shrubs (a985.js).
6. **After 23:00 the whole town was black.** Every shop keeps one night light, the station stays lit, the last two lanterns burn till morning, somebody reads late over the bookstore and the thrift shop.
7. Feet sank into the cinema's red floor; hay stood inside the book cart.
8. Three sage-green houses looked alike: the pet shop is sea-blue now, the nursery pale. Thrift lighter, its windows twice as full. Cinema wall without white flecks, first line on the marquee no longer cut.
9. The record shop's board showed one letter instead of the record; painted words on the grocery and the bakery were scratched to pieces; "back at one" covered the hours.
10. New: **people of the town stop at a shop window for 3 to 6 seconds and look in** (only near him, one at a time per shop, seldom). Paint runs down the front of the studio. After dark the blackboards stand in the light of their shop and can be read.

## Numbers (tools/meas.js, save14, 13:00; draws / thousand triangles)
| | main west | main east | cafe | Fog St | Mocha's gate | square | market corner |
|---|---|---|---|---|---|---|---|
| base2 winter | 116/157 | 133/195 | 126/280 | 116/150 | 178/220 | 217/287 | 98/215 |
| now winter | 114/181 | 126/224 to 129/229 | 138/308 to 140/320 | 109/167 | 162/244 to 174/247 | 155/273 to 200/327 | 97/222 |
| now fall | 117/201 | 122/223 | 129/298 | 110/162 | 156/246 | 88/192 to 152/257 | 94/221 |

Programs 82 winter, 75 fall (none added). Halos 442 to 408, pools 144 to 141, textures 229 to 138. Start: processor time +76 ms (four pairs, 2 171 to 2 247). The jumps in the café view and on the square come from shop doors that happen to stand open: the whole room behind is drawn then (market hall 45 k, nursery 27 k, threads 13 k).

Checks on the final file: `node --check` clean, no `__ev`; smoke at 1, 9, 15, 21 without errors; three saves load, no key missing (the diary shrinks a little in two of them; base2 does the same, tried); tour 390 x 844 errs []; the way to all 18 doors free, none of the known spots blocked that were free in base2.

## Not met, or not done
1. **Size of code: 150 KB, the plan said 60.** The three other walls (15 KB) and the repairs came on top. Start +76 ms, the plan said 50.
2. **Main east stands at 224 to 229 of 230 thousand triangles** and `streets` still wants 12 there. Café view 298 to 320, the plan's table said 190 (base2 already stood at 280). First to cut: string lamps of the season (14 k in one draw), the awnings (8 k, all of the town in one draw), lintels and window frames of the far fronts.
3. In winter the square's lamps and the Christmas tree still cover parts of Fern & Moss from some places; from straight in front the name is whole.
4. Not built: fold-open café glass, real guests at the window bar, drops off the awnings, muffled rain under cloth, umbrella stands, a queue at 19:00, Rowan winding the clock, Mocha's face on the glass (job `play` has the fogged glass).
5. Never seen on a real phone.

## For the others
- **Kit fault:** `K.awn` starts with `k=0` but draws the cloth out: repaired from block B; the kit should start with `k=1`. `K.sign('wall',...)` cannot be drawn without scratches (`o.wear||.6`): use `K.text` and `K.card` for small painted words.
- `streets`: five lamp posts before names are out (`V21.lampNo`). The snow lawn lies across the road at the west end of Main Street (x about -55). Things on the forecourts have their feet at .20.
- `streets` or `market`: an old post and an open white cloth stand close behind him when he looks at the records shop from (-21, -1).
- One tree at (137, -12) is out: the tower stands there.
- `play`: `FRO.move`, `FRO.marq(g,1024,256,title)`, `setMarquee(title)` work as before.
- The film list contains "Steamboat Willie"; marquee and board skip it because of the name.
