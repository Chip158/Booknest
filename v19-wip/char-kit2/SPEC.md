# Version D, the mix (second round): how it is built, and how to build the other 30

Base is B "Storybook": pear bodies, big round heads, big low simple eyes, its poses. On it: C's navy eyes, felt markings with a stitched edge, bright cloth, Odalie's one-piece neck and head, both hands round one thing. From A: the moulded shoe and one door for the guy's whole wardrobe. The mended gingham patch is rare: Wendell, Willa's hat, Sol.

Pictures: `../mix.png` for the owner · `sheet.png` · `faces.png` · `small.png` 120 px, 70 px, far version, running game, faces at 70 px · `now-next.png` · `turn.png` guy and Odalie from four sides · `wardrobe.png` ten outfits · `game.png` running game, 1 pm and 8 pm · `pilot/basil.png` the fox, built with the recipe below. All but `game.png` are drawn from the real models without a browser; only ground shadow, cards and names are added. In the wide day picture of `game.png` the test script pins the light. The round before is in `out/before/`.

## What changed in this round (the critic's twelve)
1. Odalie's bill (`dBill`): 45 % longer in head units (.138 to .200), 64 % longer as drawn, 23 % narrower (.048 to .037), fine tip pointing down; slate above, dull yellow below. 2. Crest: white tuft gone, two plumes start together at the back of the crown and stand above the head; a navy stripe (`dBand`) runs from above each eye to them; two lower plumes show only from the side. 3. Head .68, slim neck with a light S, navy streak, legs shorter, skull still 2.34. Extra: she keeps her arms in place while walking (they used to sink into the coat).
4. Guy: eyes .073 at x .087, fringe about 5 degrees higher in all seven haircuts, mouth wider and higher, cheeks half again as strong, no lashes. 5. Shoulders and jaw a step wider, hanging hand curled (`hands:[..,{curl:.55}]`).
6. Juniper: small low ears, darker cooler brown, colour edge pressed flat, no crease, whiskers, hazel eyes. 7. Clem: small mouth with 3 stitches, thin light rings (`ring`), glow down, lower and wider headband, lower skull. 8. Mabel: short round tufts, dotted collar on top, round hem, both slippers show.
9. Wendell's fluff grows out of the cheek in the coat's own colour (`sPuff`); the bar of all glasses follows the head to the ear and sinks in (`WPR.specs`, `to:[lon,lat]`). 10. Sol: big thick beret on top, shallower jaw. 11. Cheeks 35 % larger (`WCK`, one number for everybody but the guy) and stronger, also in the far version; mouth lines 25 % thicker. 12. Far versions of guy, Rosalind, Willa redone; Rosalind keeps her book and Willa her pot from afar.

## Where it stands (Dec 24, after the critic's 25 changes; what was done: RESULT.md): all forty are built and in the game
| who | near / far | who | near / far | who | near / far | who | near / far |
|---|---|---|---|---|---|---|---|
| Wendell | 6869 / 892 | Juniper | 6832 / 852 | Gus | 6849 / 870 | Rosalind | 6798 / 894 |
| Sol | 6852 / 888 | Guy | 6907 / 815 | Mabel | 6782 / 804 | Willa | 6887 / 876 |
| Clem | 6876 / 817 | Odalie | 6882 / 880 | Bea | 6846 / 834 | Monty | 6949 / 873 |
| Wren | 6943 / 865 | Kip | 6772 / 807 | Tamarack | 6938 / 895 | Honey | 6957 / 890 |
| Basil | 6963 / 896 | Rowan | 6976 / 898 | Otis | 6987 / 884 | Tabitha | 6959 / 865 |
| Pearl | 6934 / 886 | Morel | 6987 / 900 | Hollis | 6984 / 869 | Dot | 6996 / 885 |
| Ambrose | 6466 / 806 | Hank | 6991 / 868 | Dale | 6948 / 784 | Birch | 6967 / 880 |
| Barnaby | 6943 / 824 | Pippin | 6873 / 896 | Chip | 6897 / 877 | Marigold | 6966 / 889 |
| Jot | 6912 / 900 | Reed | 6977 / 897 | Vesper | 6977 / 785 | Luma | 6997 / 889 |

The crowd 5,054 to 5,549 / 575 to 767. Fennel 3,736 / 444, Tuffet 4,022 / 474, Hush 3,896 / 492, Pepper 4,706 (no far version). Pictures: out/ALL.png, out/ALL-70.png, out/ALL-sil.png. What was done to join them: README, last section.

## Files (`src/`)
- `s1` bodies, face sheet, mitten, hair and ear parts · `s2` heads of B, only a base · `s3` parts of C and A (`mfFelt mfOv mfIn mfEdge mfFluff mfCoat MFP zshoe`) · `s4` the ten heads and `dPair dHem dBand dBill dNeck` · **`s5` new: the tools for tables** (`L9 Z9 C9 sc9 M9 H9 T9 patch9 bow9 wave9`, garments `s9cull s9trunk s9in d9coat`), now reachable from every p file · `p-9` the ten people and the guy's door `wkGuyDoor`.
- `join.js` also joins `s6-<team>.js` (heads, tails, hats; shared scope) and any `p-*.js`. The later table with the same id wins.
- `EXTRA=<folder>` before any tool joins that folder's `s6-*.js` and `p-*.js` too, without touching `src`.

## Numbers
| who | build | height | head | heads tall | near / far |
|---|---|---|---|---|---|
| guy | sguy | 2.12 | .70 | 3.0 | 6988 / 891 |
| Wendell | spear | 1.88 | .75 | 2.5 | 6960 / 829 |
| Rosalind | ssm | 1.80 (ears 2.4) | .75 | 2.4 | 6770 / 894 |
| Gus | sbig | 2.26 | .88 | 2.6 | 6849 / 870 |
| Mabel | segg | 1.68 | .79 | 2.1 | 6983 / 804 |
| Juniper | ssm | 1.82 | .74 | 2.5 | 6976 / 852 |
| Sol | sfrog | 1.62 | .62, very wide | 2.6 | 6852 / 888 |
| Willa | ssm | 1.80 (hat 2.36) | .75 | 2.4 | 6811 / 876 |
| Clem | ssm, girth .94 | 1.84 | .75 | 2.5 | 6848 / 817 |
| Odalie | dwade | 2.34 (crest 2.6) | .68 | 3.4 | 6994 / 887 |

One mesh, one draw each. Near and far outlines lie .4 to .7 px apart at 70 px.

**Eyes** `sEye(x,y,w)`: navy, `lit .8`, the person's colour only as a glow in the lowest third, one white light up right. w: guy .073, bear .076, most .078 to .082, owl .096. x .087 to .13, y -.02 to .006. On felt `up:.0085`, beside a muzzle cushion `up:.0075`. Yellow, blue and green glow well; pink and lime look ill: take them down by half.
**Mouth, brows** navy line; brows lift at the inner end. **Cheeks**: write the size as before (w about .042), `WCK` makes it larger.
**Light** `WLF .36` for everything on the head, cheeks .6, white fluff .42 to .5. A part of a head without it is a dark spot at 8 pm.
**Colour edge** `paint` with `mfEdge(edge,.12)` plus `dHem`. The edge must run level or fall towards the back; if it rises at the side it reads as a bandit mask.
**Shoes** `Z9(colour,{sc sole, cuff, lace, bow:0})`. Trousers end .85 to .87 with a turn-up, or `hem:'hem'` when the shoe has a cuff. Never both.

## Recipe for one person (tried on Basil the fox: two rounds, 6912 / 776, nothing in `src` changed for him)
1. **Look first**: his old table in `p-1..p-4.js` and his old picture. Keep species, job, colours, clothes idea and things. Write down the one outline that is his (Basil: ears and brush).
2. **Head** in `s6-<team>.js`: `dfox:dH('sraccoon',{clay:sCl({...}),eye,mouth,brow,blush,edge,paint,ears,extra})`. Change clay numbers by at most 15 %, then ears, then marks. `mk` in the table is the SECOND colour: leave it out if muzzle and belly are to be the light one (the first fox had a brown chin because of it).
3. **Body** in the table: a build of s1, `h` from the list below, `headH` .72 to .79 (big .88), no `rows`, no `sc`.
4. **Clothes** in this order: legs, `C9(level)`, shoes, what is under, `s9trunk`, what is over. The level of C9 lies ABOVE the hem of the coat or shirt (hem v.62, C9 .78), or a hole shows. Darkest colours up to at least .28 brightness. At most one busy cloth.
5. **Things**: one, both hands on it if it is a mug, book or pot. `holdFar:1`. Small own things (headphones, pins, chains) only `if(WHI)`, with two plain balls in their place for far: headphones alone cost 204 far triangles.
6. **Stance** `P`: old hand places do not fit the short arms, set them again.
7. **Look**: `EXTRA=work/<team> ./view4.sh <team>1 basil` (four sides, whole and head), then at 70 px, `sil:1`, `lod:1`, `mv:1`, `pose:"seat"`, `night:1` with `look.sh`; moods with `moods.sh`. At full size, beside Mocha.
8. **Done when**: `farcheck.js id` prints no capitals (near 7000, far 900, outline 1.5 px, colour 3 %), `posecheck.js id` clean but for the soles on a chair, no page errors, and at 70 px species and job can be named without the label.

Rules: one strong outline a person · mended patch on one in three, never officials · cheek fluff only fox, badger, raccoon, lynx, with `sPuff`, never on white heads · cream for white, navy for black · triangles go to the outline, first cut what is hidden (`node cnt.js [--far] id` shows the bill) · nobody like a figure of another game, film or toy line · Mocha is not touched.

## Who builds what (seven at once; nobody writes in a file of somebody else)
Each team has `work/<team>/s6-<team>.js` (heads, tails, hats) and `work/<team>/p-d-<team>.js` (tables). Own helper names start with the team's letter pair (`ma`, `wa`, `ho`, `wi`, `od`). Pictures start with it too.

| team | people (head from, build, height) | new heads |
|---|---|---|
| **mask** | Basil (pilot, take over and finish) · Rowan `dpanda` from fox, ssm 1.84 · Otis `dbadger` from raccoon, spear 1.90 · Tabitha `dcat` from fox, ssm 1.82 · Pearl `dpossum` from raccoon, ssm 1.84 | 4 + fox |
| **water** | Hank, Dale, Birch: one `dbeaver` from otter (two teeth, flat tail), told apart by coat colour, size and hat, spear 1.86, 1.92, ssm 1.80 · Barnaby `dseal` from otter, spear 1.90 · Pippin `dhedgehog` from otter, ssm 1.45, the smallest · Chip `dchipmunk` from fox, ssm 1.55 | 4 |
| **hoof** | Bea `dbeagle` from bear, ssm 1.84 · Monty `dmoose` from bear, sbig 2.30, antlers · Wren `dsheep` from bear, spear 1.80, wool cap · Kip `dgoat` from beagle, ssm 1.95 · Tamarack = `dgoat` with his larch pelt, sguy 2.05 · Honey `drabbit` as it is, ssm 1.84, both ears behind the hat | 4 |
| **wing** | Marigold `dgoose` from heron with a short neck and an orange bill, spear 1.82 · Jot `dcrow` from owl without dishes, `dBill` dark, ssm 1.80 · Reed `dfrog` as it is, sfrog 1.86, girth .86 · Vesper `dbat` from raccoon clay with big ears, ssm 1.60 · Luma `dmoth` from Clem's clay with feelers (`xj`), ssm 1.86 | 4 |
| **odd** | Morel `dgnome` from guy with beard, ssm 1.30 · Hollis `dpumpkin` own ribbed clay, sguy 2.00 · Dot `docto` from Clem's clay, ssm 1.84, her arms · Ambrose `dghost`, own build · Fennel, Tuffet, Hush own builders: only eyes, cheeks, mouth and stitches renewed, clearly smaller than Mocha and in their own colours · the crowd: `FOLKB.crowd`, six builds with four colour sets, plain and quiet | 4 + 3 sheets |
| **guy** | owns `wkGuyDoor`, `hair9 cut9 col9 pack9` in `p-9.js` and all of `p-guy.js`: beard and moustache (`gBeard` on the new jaw), bike helmet, hoods, glasses under hats, every jacket, trousers, shirt, bag, scarf and mitten once by eye, the things in his hand (`GTH`, `GACT`), Look page and wardrobe wall, far version under 900 for every outfit | 0 |
| **join** | owns `k*`, `s1` to `s5`, `w1`, `h1`, `h2`, the drawn sheets (`dump.js`), `join.js`, `integrate.js`, all shared pictures; Pepper the cat; chairs, beds, counters, umbrellas and hand-overs for shorter people | 0 |

Hats: all eleven town hats already sit on the new heads, because `w1Hat` measures the head (`pilot/hats.png`). Left to do: Hank's eyeshade sinks into the skull (water), the straw hat slides behind frog eyes (wing: set it like Sol's beret), morel cap a little lower (odd), dark caps one tone lighter (each team). The guy's nine hats belong to team guy.
Drawn mouths and eyes: nobody but **join** changes the face sheet; there is no free cell row. Hollis uses the frog's wide mouth, the ghosts the plain one. A wish goes to `requests.md` with the size and one line why.

## Order of work
1. **join**, before anyone starts: copy `d/` to the build folder, make `work/<team>/`, put `pilot/*` into `work/mask/`, run `node join.js`, `./st.sh`, `farcheck.js` on the ten (must give the table above), then freeze `src`.
2. All teams: **heads first**, all of the team's heads in one picture beside Mocha and the ten, in colour and as black shapes at 70 px. Gate: no two alike, nobody a neighbour's twin (beaver and otter, fox and red panda, crow and owl). Only then tables.
3. Tables one person at a time, steps 1 to 8. A finished person is reported by name; **join** copies the team's two files into `src` when the team is through, never half a file.
4. **join** meanwhile: chairs, beds, counters, umbrellas, Pepper; then all 40 through `nk.js`, `farcheck.js`, `posecheck.js`, one line-up of forty at one scale by day and at 8 pm, then `integrate.js` and the running game: street, cafe, beds, phone size, frame time.
5. One critic looks at the forty together at 70 px and full size; one round of changes; then all forty go into the game **in one step**, because eyes and mouths are one shared sheet and an old head beside a new one looks wrong.

Time, estimated from the fox (two rounds, a few minutes): about half an hour for a team of six people, the guy's wardrobe and the joining about as long again, so roughly an hour and a half with seven at once.

## Checked
No page errors in the running game, day and evening. Eight moods of guy, Clem, Odalie, Sol; walk, seat, wave of guy, Odalie, Mabel, Clem by eye. All 42 tables build. 60 random outfits of the guy: no errors, all under 7,000 near.

## Open
- At full screen small corners remain: hair tips of the guy, rim of Gus's cap, Willa's brim, Wendell's fluff.
- From the front Odalie's crest is short; the heron is clearest from three-quarter and side.
- Clem's closed eyes sit inside empty rings. Closed eyes on Wendell's mask are low in contrast.
- On a chair the soles hang above the floor: wanted since the second part of join (short people sit forward to the edge, legs hang).
- Checked since: beds, counters, umbrellas, hand-overs, phone size, rooms indoors (README, last two sections). Not checked: fog, frame time on a real phone.
