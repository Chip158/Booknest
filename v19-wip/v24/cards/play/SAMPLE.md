# play: his thumb is fun (sample, Dec 28)

Build: `bash N/with25.sh OUT play=N/cards/play` · blocks `1-snow.js` (snow, lens, sounds), `2-hand.js` (flick, ball, hits), `3-folk.js` (people as players), `4-fight.js` (the fight and its end), `5-small.js` (the first ball, the silence afterwards, puddles), `6-sled.js` (the sled). No old line is changed. **Everything lies in the second file** (`far-play-<hash>.js`, 41 KB packed); in the page stand three lines (`0-page.js`) that fetch it four seconds after the picture has come, only when there is snow (or puddles). `PLY_INLINE=1` puts it into the page instead.

## What he sees, second by second
**The snowball fight** (anywhere outdoors, winter, no button)
- 0:00 He stands in the snow. A child comes from the side, bends down, takes aim. PAF: his hat is white, crumbs, the picture jumps a hand's breadth, his arms fly up. The child laughs and points. ("Flick upwards to throw one back" once in a lifetime, only if he has never thrown.)
- 0:03 He flicks upwards. He winds up while the thumb is still moving, the ball leaves 60 ms after the glass is let go. It meets whom he meant, sticks where it met: cap, brow, nose, back of the head. The one who was hit stands with closed eyes, shakes it off, grins, throws back.
- 0:06 "he started it! i saw it!" Out of doors and round corners they come running, six to eight. All against all, no sides, no number anywhere. They bend, aim, run, duck, laugh at each other; children hide behind Mocha.
- One is terribly good: she stands at the side, reads a book, throws every three seconds without looking up, always hits ("a little to the left. there").
- One throws straight up, with all his strength. Then he stands and looks up. "it went up. it has to come down". For the rest of the fight.
- 0:12 Mocha: "is this free snow? all of it?" First ball in his face: he IS a lump of snow with two eyes. Two seconds nothing. He blinks. He shakes it off and throws three, very fast.
- 0:20 to 0:30 The next one in his face. The street stands still. The lens goes close: two eyes. Blink. Blink, blink. The eyes get narrow. "okay."
- He floats up, all the snow of the street streams to him and becomes one ball, bigger than the shop window. He is seen from behind the player: one boy with one thumb, and THAT. Everybody runs in circles. "hit it! hit the big one!"
- **He can change the end:** three flicks at the big one and it breaks over Mocha: small heap, two eyes, everybody stands round him. Does he not hit it (or only looks): it comes down on everybody. White. Under the white it is quiet. The snow slides off the glass, and there is one heap: his own laughing head, the bear, the beaver, two boots in the air, one arm with a book, and on top a lump with two eyes.
- Silence. A foot moves. One begins to laugh, then all. Mocha shakes himself: "i won. what did i win". Silence again. And then what went up at the beginning comes down: on Mocha. Two eyes. Blink. "THERE it is!"
- They climb out, shake themselves, wave, and go on with their day, with white hats. The heap stays. Seven seconds later one comes along, looks at the heap, looks at him, says nothing, goes on.
- Tomorrow: the heap is there, a little lower, with a red hat and one boot in it, and somebody asks for a boot. In two days it is gone.

**The sled** (Lookout Hill; and at the lamp at the end of Needle Way a sled leans)
- "Sled down". Mocha sits in front: "hold on to me. i do not know where". Down the snowed-in steps, round the corner between two firs, the whole of Needle Way in fourteen seconds, between two rows of twigs with red cloths and small lanterns. The thumb steers, wherever it lies. Snow flies, crows go up, people jump aside and get a hat of snow for it ("a sled with a ghost in it!"), a tunnel of snow, low and echoing. Then the tram stands right across the street, full of people. There is one way: over it, and for one long moment one sees the two of them from the front, his eyes huge.
- The bank. White. Two boots. The sled stands upright in the snow. Then Mocha comes down, last, and is in it to the eyes: "did we win". [Again!] 1.2 s later they sit at the top.

**Small** a tree that is hit lets go of its snow, on whoever stands below. Lamp posts ring. Walls and windows keep a white splat for half a minute. Who throws three into an empty street is not alone for long. Snow flies from his heels when he runs, a hard turn throws a fan of it, and who stands in the way hops. He can climb the heap. Puddles splash when he runs through (rain, no snow).

## How it feels under the thumb (numbers in the code)
| | |
|---|---|
| flick | at least 30 px up, more than .38 px/ms over the last 95 ms, up to 63 degrees to either side, thumb down for at most 460 ms. As long as snow flies slow swipes count too (up to 760 ms, 56 px, .16 px/ms), and a tap ON somebody |
| arm goes back | after 22 px of thumb, 60 to 90 ms after it moved |
| ball leaves | 55 ms after the glass is let go |
| flight | .26 s + .036 s per unit (6 units = .48 s, 15 = .8 s), gravity 15: a real arc, with a round shadow on the ground |
| who is meant | under the start of the flick, or within 24 degrees of its line (from the thumb or from his hand), nearer ones first. His ball follows a running one softly. They may still duck (26 %) |
| nobody there | 3.5 units + 7.5 per px/ms, between 5 and 24 |
| look and throw | the look waits for up to a sixth of a second when a thumb goes straight up, then the picture is where it was. Sideways looking is not delayed at all |
| hold still .33 s | packs a bigger one in 1.05 s (four small pats, 7 ms each): twice the size, the one it meets sits down |
| shake when hit | 7 cm, gone in .25 s · vibration 18 ms (hit), 12 (he hits), 40+60 the big one |
| in the glass | a small splat at most every 6 s, 2.6 s; the big white 1.05 s, then it breaks up in 2.1 s |

## How it works
Every ball, crumb, cap and splat is written into ONE shape in each picture (42 or 12 corners a lump, only what is there): one draw, the material of the snow people, **no new program**. Lumps that stick are tied to the joint of the head they met. Whoever plays is taken over whole (`PLY.take`: legs, arms, face; passer-by or neighbour) and given back to his plan. Mocha: the same reflex as with the snow person (`SNW`): nothing writes `G.act`, `G.target`, `G.mode`; afterwards he is where he was.

## Words
- `PLY.throw(from,to,{by,r,T,on})` places or somebody of `PLY.folk()` · `PLY.hit(who,ball)` · `PLY.flick` · `PLY.burst(x,y,z,dx,dy,dz,n,r)` · `PLY.splat` · `PLY.stick(joint,x,y,z,nx,ny,nz,r,flat,life,who)` · `PLY.lens(seconds,x,y)` white glass (a small splat with 0) · `PLY.hill(R,H)` a heap · `PLY.tree(t)` shakes a tree · `PLY.side(x,z,yaw0,dist,pitch,people)` from which side one sees a thing free of posts, trees, walls and backs (good for everybody).
- `PLY.prank()` starts it with a ball at his head, `PLY.start(null)` without, `PLY.stop()`. `PLY.sled()`. `PLY.F.on`, `PLY.S.on`.
- **One door** (`PLY.door()`): it never begins by itself while `HAP.on`, `SHT.on`, his outstretched hand or the outstretched sheet is there, nor when this visit has had its big thing already (`HAP.nBig`). Only who has never thrown one gets his first ball all the same, a minute after the big one. While it runs `HAP.on` says what goes on, in words, and it counts as the big thing of the visit; the sled too.
- Registered with `HAP.def({id:'snowfight',size:2,can,*run})`: `happen` picks it like its own (not again within three days). Headline and lines for the next day in `HAP.NEWS.snowfight`. `MND.mem` gets one line. Save: `S.x24.play={d,x,z,k,n,f,b}`, 45 to 70 bytes, optional.

## Without snow: what takes its place (said, not built)
- **Rain (Oct to Mar without snow, and spring rain):** the same flick throws a wet leaf ball in autumn (leaves stick to hats, orange and brown), in spring rain he kicks: a flick DOWN while running stamps into the puddle, the fan of water goes where he flicked; who is hit opens his umbrella like a shield. Mocha gets wet and is for ten seconds as heavy as a wet sheet: he drips and hangs. The big one: he fills himself with a whole puddle and wrings himself out over the street.
- **Spring:** cherry petals. Nobody is hurt, everybody is pink. The big ball is a cloud of petals, the heap is pink, somebody sneezes and it is gone.
- **Summer:** water balloons at the fountain, one lawn sprinkler that somebody steps on. Autumn: leaf piles, with the same heap at the end, and the same boot.
- The sled in summer: a tea tray on the grass of the hill, then nothing but the lawn; the street run stays a winter thing (that is why one looks forward to it).

## Only sketched
- People choose their cover only roughly (they hide behind Mocha, not yet behind stalls and trees); nobody builds a wall of snow.
- The sled leans at the lamp on Maple Row and stands at the hill, but nobody brings it to him. It must come to him: Mocha pulls it along the street on a string and does not look round.
- Ice to slide on, door bells and pigeons are not in. The puddles are built, I have not looked at them.
- Mocha's lines are the written ones; with a mind `MND.say` could give the one in the heap.

## The full version, most valuable first
1. Mocha pulls the sled past him on a string, at dusk, when the lanterns on the track are lit: that is how one finds it (his wish, not a sign). Until then: only the button at the hill and at the lamp.
2. Cover and walls: two children build a wall of snow in ten seconds, one can duck behind it, and it breaks when the big one is thrown.
3. Everybody has his own way of throwing: the baker throws snow rolls, the hare over his shoulder, the old one with his walking stick, the postman never misses a mail box. And everybody remembers it the next day ("you owe me a hat").
4. The second ride is not the first: he sits behind, a sheep jumps on, the third time there are five on it, and the bank gets every one of them.
5. Rain and spring: puddles, leaves, petals with the same hand and the same three acts (above). Then his thumb is fun in every season.
6. Mocha asks for a revenge days later, out of nowhere, with one ball that he has kept in the ice box since then.
7. Ice: the pond and one street corner. Everybody slides through it once a day, and he can push.
8. Small answers of the town to every ball: door bells ring and somebody comes out, a sign turns, a snow person loses his hat and takes it back.
9. The heap of the day becomes something: children dig a door into it, in the evening there is light inside.
10. The picture: one photo a fight is taken by the one with the book, and it hangs in the café the next morning.

## Costs
| | |
|---|---|
| packed | first load: under 1 KB. Second file 110 KB raw, 42 KB gzip |
| programs | 81 before, during and after (limit 84) |
| draws | Main Street at noon 171; in the fight 188 to 199; giant ball 205; heap 230; sled 70 to 240. Mine are 1 to 3 (all snow in one shape, big ball, heap) and 6 to 8 on the sled; the rest are the people who come running, 4 to 5 each. **This is more than + 8 %** while the fight lasts; if it is too much on his phone, `X.want(6)` in `start` is the one number to lower |
| corners | up to 14,500 triangles of snow at the worst moment, 0 when nobody plays |
| save | 45 to 70 bytes in `S.x24.play` |

## What I do not like myself
- The first ten seconds of a fight are the weakest: three or four people, some of them with their back to him, until the street has come. (In four runs he then looked at a house wall for many seconds. Now the lens turns to the open street even while he flicks: seen right in the last run, only in that one.)
- When Mocha stands right behind him the player covers him (the lens moves back, but not to the side).
- A street with many things in it (café tables, bins, posts) still puts one of them before the heap now and then. It is chosen from up to 17 directions, but there is not always a free one.
- By night the big ball is a little blue and heavy, not yet a moon.
- On the sled one sees two backs, except over the tram. The lens looks straight through a garland for a moment behind the tunnel.
- Whoever stands on the way jumps aside with 60 % a white hat; nobody holds up a sign, nobody jumps on.
- No real thumb has touched it. All numbers under "How it feels" are chosen by me and tried with a machine that plays touches in slow motion.

## Tried, and how
By a machine that plays real touches (flicks, holds, taps, the stick) on 390 x 844: the whole fight by flicks alone at 11:12, 14:12 (snow), Dec 29 18:36 (night, rain, bare street), with and without mind, alone and together with all the other cards (ball, sheet, mind, ship); both endings; the sled at 13:36 and 16:06, "Again!" and "Get up"; the next day and the day after; New Year's Eve (nothing starts); a door in the middle of the fight; far away in the middle of it; a new game; slow swipe, tap on somebody, a packed one, looking sideways (no throw). 0 page errors in the last round. On a visit on which the big ball or the guest sheet come first, the fight does not come by itself, he has to flick. Every flick arrived (40 of 40).
Not tried: a real phone, a real thumb, sound by ear, battery and frame rate, two devices, puddles in the rain by eye, the fight inside parks and on the pier.
