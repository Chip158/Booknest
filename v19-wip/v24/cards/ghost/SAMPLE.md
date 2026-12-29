(The sample of the afternoon. What the card is now stands in RESULT.md.)

# Card ghost: for one minute he is a ghost (sample, runs in the real game)

Mocha has a second sheet. "it is the guest sheet. it is ironed." Files: `1-cloth.js` (the sheet), `2-fly.js` (thumb, lens, walls), `3-secrets.js` (six rooms), `4-see.js` (what only ghosts see), `4b-line.js` (washing line), `5-tale.js` (throw, holes, lesson, boo, hooks), `6-day.js` (the clock, the fall, what stays, when he offers it). No old line of the game is changed; everything is one block before `BOOT.done()`.

## What he sees, second by second (Dec 28, 18:31, played by touch from the offer to the end)
| time | picture |
|---|---|
| 0:00 | Right after his hello Mocha turns round and has something white and folded in front of him. It has two holes, so there are two faces looking at you. "i have a second sheet." ... "it is the guest sheet. it is ironed." Tag **Put it on**. |
| 0:08 | He throws it. It opens in the air like a big slow bird, turns, hangs over your head, you look up too late, *flump*. Something waves its arms under it. |
| 0:12 | **You are under it.** The whole screen is white cloth. "other way round." The two holes come round the corner, too far, back again, and through them you see Mocha, very near, looking in. "there. hello." You blink (the holes blink). |
| 0:17 | The two of you side by side. "two ghosts. nobody will notice." ... "...the shoes." |
| 0:21 | The thumb is yours. Push, and you hop: "that is hopping." "you hold on to the floor. let go." You let go of the ring, and you go UP. The boots kick, then they forget. |
| 0:25 | While you rise you look at Mocha's dark house. His round window goes pale blue, somebody comes up behind the glass, puts his head on one side and waves. Mocha is beside you. "that is not me. i am here." Nobody ever says a word about it again. |
| 0:30 | Free. The town from over the roofs, two ghosts, the wheel, the red market sign. Glowing footprints on the street lead somewhere. A pale cat sits on the ridge of the yellow house: "you see her too? good. i never knew." Something is written on a wall that only ghosts can read. Whoever you brush past in the street sways: "that was you. you are weather now." |
| 0:36 | A washing line on the Corner Green: "hang still. let go." Four white sheets in a row, two of them have eyes. Bea comes with her basket and counts. "one. two." "three. ...four?" "this one is warm." "must be the good soap." Boo, and the basket flies. "you TWO!" "i nearly folded you." |
| 0:50 to 1:50 | You push into a wall and are inside; the front of the house is simply not there any more, like a doll's house. **Wendell dances with his broom.** ("i was sweeping." "with music." "...she leads.") **Pippin reads the dough a good-night story**, chapter four; you say boo and it RISES ("two hours of reading. one boo."). **The mayor practises saying no** ("NO!" "...i said it. did you hear?" "can we have a lake?" "of course! ...oh."). **Mabel, who tells everybody not to run, rides the ladder** along the shelves ("WHOOOOO!"). **Basil is a famous drummer** and does not hear boo one and two ("boo goes on the FOUR."). **Juniper paints Mocha's face in foam**, twelve cups; the good one lands on her head. You leave by letting go: up through the ceiling, out of the roof. |
| about 1:55 | "one more. the clock." The two in front of the lit face of the Town Hall clock. "it is very old. do not touch the..." A wind. **The sheet goes up without you** and sinks over the golden ghost on the roof. You stand in the air, in your coat. You are happy. You look down. You run. You catch the big hand of the clock. It goes down with you, slowly. "now it is twenty past." |
| 2:05 | You fall, head first, into a heap of snow. Silence. Two boots stick out. From inside, very small: "boo". "ten out of ten. the shoes helped." You come up with a hat of snow. Behind you, high up, the golden ghost has your sheet on. "look. it fits him." |

What is still there: tonight the sheet stays on the tower (seen across the square) and the Town Hall clock is wrong, exactly by as much as you pulled it. Tomorrow whoever you saw says something ("there was a draft last night. with boots."), and Mocha: "i do not know any tall ghosts."

## The thumb
One thumb, one button. **Push = you glide there. Sideways = the lens goes round with you. Pull = you sink. Let go = you rise** ("you are a kite now"). He never starts at once and never stops at once. Pushed towards the house Mocha leads to, you come down by yourself. In a room letting go means: hang still beside the one you watch, sway, look; only when Mocha says "we leave through the top. let go." it goes up through the ceiling. The button says **boo**; the first one comes out as "boo?" ("that was a question."), the second as "boo." ("that was a full stop."), from the third on it is one. A tap anywhere is a boo too.
The lens: in flight behind and above, you small on the left, the town on the right; every ten seconds you look back over your shoulder with both holes. In a secret it stands where the fourth wall was: the neighbour in the middle, you left, Mocha right, all faces seen. On a boo in the street it jumps for one and a half seconds to the face of whoever got the fright. Whoever would walk through a scene is not drawn for that picture.

## How it works
- **The sheet** is one skin (32 x 18) in every state: flat in the air, over his head, slipping off, on the tower. Every ring hangs a little later than the one above it, so it trails, opens when he falls, billows when he is fast. Material: Mocha's own (no program). Two holes, one a little bigger, "guest" stitched into the hem behind. Mocha himself is never touched.
- **Under the sheet**: a small 2D picture (195 px wide) over the real one, lens at his eyes, four and a half seconds only.
- **Walls**: the game's own rooms at their real place. The change street/room is one picture long with the lens where it was, and the game's own rule hides the wall between.
- **Secrets**: the real body of the neighbour is borrowed for the scene (his own `drive`/`post` in CHARLOD is replaced and given back). His plan goes on.
- **Mocha is autonomous**: nothing here writes `G.act`, `G.target`, `G.mode`. He offers when he stands near, outside, and nothing else is on; while he holds the sheet out his own stay is not ended (`G.timer`), and he stands still. As with the plane he is drawn where he flies and put down beside you at the end.
- **When**: the first time right after his hello or instead of "come with me?". Later about every second visit at the first chance, at the latest at one of the next ones, at most once a day; never New Year's Eve from 20:30, never when `HAP.on`; asks `HAP.may('big')`. In a talk he can propose it (`MNDQ`). What stays in his memory goes to `MND.mem`.
- **Save**: `S.x24.sh = {n,d,c,w,t}` (times, day, day the clock is wrong, who was seen, day somebody talked), about 80 bytes, with fix and union.
- Words for others: `SHT.on`, `SHT.ph`, `SHT.go()` (at once), `SHT.offer()` (he takes it out), `SHT.ask.on`, `SHT.boo()`, `SHT.clr(x,z,w,keep)` (nobody through this picture for the next moment), `SHT.cloth(...)`.

## Only sketched
- Six rooms have a secret, the other fifteen say one line ("nobody home. even the chairs are asleep."). With people in them a boo works (they jump, the lens goes to the face, they laugh).
- "How to be wind": snow whirls up behind him in the street and whoever he brushes past sways and looks up. Hats do not fly yet, lamps do not swing.
- One ending at the clock, one anywhere else (the sheet flies off, he stands in the air, falls into a heap of snow, leaves or straw by season). The bath is not built.
- What only ghosts see: footprints, a cat, three walls with writing, the one in the window. Always the same ones.
- Tomorrow: the guest sheet hangs on the washing line on the Corner Green with its two holes, neighbours who were seen say one line each (two per person), Mocha answers.
- The mind: he remembers it (`MND.mem`) and may propose it. His lines during the minute are the written ones.

## The full version, most valuable first
1. **Twelve more secrets**, one for every room and hour (what Gus does at six in the morning is not what he does at ten at night), three per flight, never the same one twice in two weeks. After the sixth the neighbours start to wait for the tall ghost: a cup of tea on the window sill with "for whoever it is".
2. **Endings by place**: into Hank's apple barrel, into somebody's bath ("occupied."), onto the wheel (one round, bare, waving), onto the tram's roof, into the market's fish throw. He never knows which.
3. **Wind for real**: hats fly and people run after them, washing goes round, the tram bell rings, leaves write a word on the square.
4. **Two ghosts, one trick**: Mocha and he do something together with one touch each: carry a snowman three streets on, hang all the lanterns of the square upside down, stand left and right of a talk and lift the hat between them. It is there the next morning.
5. **The one in the window** gets four more nights. Never explained. On the last one there are two.
6. **A guest book**: "the tall one: 7 visits. landed twice on his feet." on the inside of the folded sheet, in Mocha's hand.
7. The mind writes what a neighbour says when nobody looks (one line per secret, with what really happened to them that day), and Mocha tells the evening the next morning in his own words.
8. Hallowe'en, first snow, full moon: the sheet comes by itself; on Hallowe'en everybody has one and nobody finds anybody.
9. Second file (the loader of `across`): only the offer (4 KB) stays in the first.

## Costs
- **Page +38 KB gzip in all (town file 2995 to 3034 KB, last state, alone on j0; the block by itself with its comments 43 KB).** Too much for the first file: must go into the second one. Nothing of it is needed in the first seconds but the offer.
- Programs: 77 to 82 in all runs, none written new. Late pieces: made when first needed.
- Draws: rooms 57 to 75 with the three of them; over the town at night 162 to 197 (the far rule of the plane is on). The sheet is 5 draws, a secret 2 to 8, footprints 1, line 3.
- Per picture: 600 points of cloth and their normals, not measured on a phone.
- Save about 80 bytes.

## Tested (stopped clock, real touches on the page)
- Whole, from the offer to the snow: Dec 28 18:30 seven times (two of them with a mind, `mind:1`), Jul 20 14:00 new game, Oct 20 17:12 rain, Jan 14 08:12 (offer came by itself after 54 s). `SHT.err` empty in all of them. Page errors were 0 in the runs whose last lines I kept (Jul, Oct, Jan, the last three of Dec 28); of the two with a mind I did not see that line.
- The last whole run (20:44, with `across` joined) was before the two last small changes: nobody walks between the holes and Mocha, and the button "Put it on" reaches 9 units instead of 5.2 (before, he could stand across the street with the sheet and there was no button). Both were run at 20:50 from the offer to the lesson, my card alone, 0 errors; that a passer-by can not come between any more I did not see at the same place.
- With `across`, `grow` and `happen` joined (20:49) no sheet was offered in 110 s: the whale had the evening, `HAP.may('big')` said no. As agreed, but then it needs another evening.
- In Jul and Oct my script could push Mocha nearer after 45 s if no offer had come; there the offer is not proven to come by itself.
- Set into place by hand, then touched: all six rooms, washing line with and without boo, the fall away from the clock, boo at passers-by, eight views out of four roofs.
- Dec 29 10:30: the guest sheet with its two holes hangs on the line. Dec 31 21:30: no offer in 40 s.
- `dup.js` "done 1", `tdz.js` the four old lines. The last state built alone on j0 at 20:50 and with across and grow at 20:48, both clean.
## Not tested
- Never on a phone, never in Safari: the feel of the thumb is judged from pictures and numbers only. No sound heard (wind in cloth, two soft notes, *flump*).
- Landscape, battery saver, the lowest quality, `prefers-reduced-motion`, a mind that is slow or refuses.
- Joined with mind, play, happen and grow it was played only by `him` (19:12 and 19:35, older files).
- Page put away in the middle of the minute: he stands in the street again at the next start, the day is not used up (from the code, not tried).
- The same evening later: the sheet on the tower and the wrong clock are set in the state of the page, not seen in a picture. The gossip was heard once (Mabel, through the wall of her shop); the wall is cured, and since then I have not met anybody who says it in the street or in his shop.
- The washing line gives way as soon as `grow` builds on the green (`S.x24.g.i>0`): from the code, not tried together.

## What I do not like
- It is called one minute and lasts nearly two (107 to 110 s from the first hop to the snow).
- The offer can begin while Mocha is at the edge of the picture; then for some seconds one sees only his little arrow (seen in one Dec 28 run).
- The two ghosts are big in the rooms; small neighbours (Juniper, Pippin) stand between two white walls.
- Low between houses the lens still comes too near once in a while: a lamp post with a garland right before it while he hops, trees, eaves.
- What Mocha had in his hand before (a red book, a mug) stays there during the whole flight.
- In an empty room the boo button is there and nobody is.
- The mayor's crest and her thin body are hard to read at arm's length, the bench stands before her legs.
- The writing on the walls: Mocha talks about it, but in no picture of mine can one read it.
- Six secrets are six evenings. Without more of them it is a trick, not a world.

## Pictures (`best/`)
`00` over the town, two ghosts and the footprints. `01` the offer and the throw. `02` under it, the two holes, the shoes. `03` "that is not me. i am here." and the first flight. `04` the washing line. `05` the six secrets. `06` the clock. `07` boots in the snow, "look. it fits him." `08` the same on a summer afternoon (July 20).
`08` is from an earlier build of this evening (before the seam of the sheet was cured and Mocha moved to the right side). All others are from 20:32 or later.
