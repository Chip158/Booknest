# v22 audit "play": things to do, reasons to come back

**Files.** `sample.html` = base.html + my three samples (clean, old people; give it to swapkit). `t2/` = the same with the new people and the test door. Parts: `src/` (shape, skate, ladder, arcade, latte, latteb), joined by `build.js`. Pictures in `pics/`: **BA-skate.png, BA-arcade.png, BA-latte.png** (first picture = today, the rest = sample), s2, s3, s15, s16.

**How I played.** New game Dec 22 9:12, 14-day save Dec 22 19:18, Dec 23 14:12 / 16:00 / 18:24, Dec 24 17:12; fall and summer runs of the sample. By hand: shifts (café, Gus), fishing, gum wall, salmon, arcade, cinema, a town event, lake, lookout. To save time I placed the walker, opened the shifts and gum wall and called the fish by script; the salmon's catch was not finished (too slow here). Only read in code: council, train, crab pot, wishes, stamps. Decorating, wardrobe, records, rides: judged from the v21 audit and results. The machine draws a few pictures a second, so nobody has judged the feel at 60 pictures a second yet.

## What there is, honestly
| Fun longer than a minute | Once, then done | A button with a text |
|---|---|---|
| gum wall (the best toy in town), decorating, wardrobe | salmon throw (one tap, three a visit), wheel, Needle, ferry, telescope, photo | fishing, all shifts, wish coin, Penny, stamps, council, every town event, cinema, arcade |

## What holds the game back, worst first
1. **Nothing can be got better at.** No best score, no record, no skill that grows. A shift done with score 0 still pays 8 coins and a star.
2. **The town's week is a poster.** `TOWN_EVENTS` has one event a day. The game itself told me "Café Trivia at the Drizzle & Bean patio, until 8:30pm"; I went: no people, no button (`s15.png`, left). Film Night's hall offers "Go outside" (right).
3. **The jobs are brown screens** (`s2.png`): `mgLatte/mgShelf/mgStack/mgWrap`, flat shapes and emoji. Gus the fishmonger drops apples. This is the ugliest minute in the game, and the main way to earn.
4. **The arcade cannot be played.** Four cabinets, air hockey, claw machine: "Shop / Go outside" at each of them. Yet the town keeps talking about BOB, who holds the high score.
5. **The season is only looked at.** December has a lake with an ice rim and nobody on it.
6. **Fishing has no rod, line or fish** (`s3.png`): red dot, grey smears over the railing, emoji card, button at the top of the screen.
7. **A 20-minute evening runs dry at about minute 8** (my estimate): Today card, one shop, one talk, one shift, ten fish of the same ring.
   - Day 2: the same four shift games, new shop goods.
   - Day 7: a chapter to read (lovely), seven events you could not join.
   - Day 30: the jar. Five cabin upgrades cost 6,700 coins; three best shifts a day give 60.

## Three samples that run

### 1. Cedar Lake freezes over (`skate.js` + `shape.js`, 25 KB)
Push the stick towards the lake: you glide, with weight, edges, hockey stops and snow puffs. A little thumb = slow and neat, full = fast. **Your blade cuts a real line that stays until 5 am and glows softly after dark.** Close a loop and the lake knows it: heart, figure eight, circle, snowman, mountain, "A very good Kansas". Stand still: "See it from above" lifts the camera and prints a photo. Spin: tap again when you see his face to keep turning; best is kept. Up to five neighbours skate from 3 pm (umbrellas in the rain, "sorry! no brakes!"), ten paper lanterns, ducks keep a pool. Mocha has it as one more act he may choose (weight 1.1); his picture glides, G is never written.
This is the picture he will send to friends (`BA-skate`, third to fifth).

### 2. FISH LADDER (`ladder.js` + `arcade.js`, 23 KB)
An own game in the arcade's own room. One button: hold, let go, the salmon leaps up the locks, the river, the creek, home (step 63). Rules in five seconds, hard to master: the landing mark leaves you after step 8, pools swing, the heron pecks if you wait, three clean landings give a free leap. **The ladder is new every day and the same for everybody.** Little flags stand where MOCHA, CHIP and KIP got to today, and BOB is a few steps ahead of all of them. Pass him: Chip pays 12 coins. When nobody plays, the machine plays by itself.

### 3. Real latte art (`latte.js` + `latteb.js`, 24 KB)
Replaces the brown café shift, and there is a button at the counter ("Pour some cups"). Hold to pour, a quick stroke pulls. The milk is truly pushed and dragged, so hearts, ferns, tulips and roses happen the way they do in a real cup. A neighbour orders, sees something in it ("is that Ohio? i love it"), and 27 of them have a secret favourite. Three cups, then Juniper pays by the stars.

### Cost (base against sample, Dec 23 17:36)
| View | Draws | Triangles |
|---|---|---|
| lake south | 106 to 108 | 173 to 176k |
| lake west (skaters near) | 81 to 91 | 77 to 108k |
| square | 97 to 97 | no change |
| arcade | 26 to 33 | 40 to 47k |
| café | 35 to 34 | no change |

Programs 81 (base 82). Start +26 ms on the busy machine, 20 of them the arcade cabinet (move it to a late step). No errors in winter, fall, summer. Save: `S.you.ice` (up to 1.2 KB), `arc`, `cup` (under 1 KB), all optional.
Edits of old lines: one in the lake-ice shader (the glow), two loops `i<4` to `i<3` (the fourth cabinet makes room).

### Still rough
Mocha's shadow stays on the bank while he glides. In my test I put him into that act by hand; his free choice was not measured. He and the skaters are not on the ice for "talk". Skater pop when their hour ends. The milk needs 3 to 7 ms a step and 10 to 30 ms a repaint on this busy machine: time it on a phone, lower `N` if needed. First painting of the ice was not timed. Sounds never heard.

## What to build
1. **Finish the three samples** (M). Then the claw machine at (4.6, 1.6) in the arcade with plush neighbours (M). In summer the lake gives skipping stones: same shore, same thumb (S).
2. **Seven evenings** (L): every event gets three to six neighbours at its place and one small thing to do. Tue: trivia made from Mocha's own diary ("where was I on Friday?"), endless and personal. Thu: paint with a finger, it hangs in the studio. Fri: the film really runs. Sat: salmon contest, five throws. Sun: tap along at the open mic. Start with Tuesday, Thursday and Sunday.
3. **The other three jobs in their rooms** (L), same rule as the cups: hands on the real thing. Gus: catch and wrap (`thrYou` exists). Books: find the gap. Gifts: fold and tie.
4. **Fishing with a rod** (M): cast by a flick, bobber in the 3D water, five fish shapes, he holds it up. Keep `fishRule` and the facts.
5. **A page "Bests" and one reason in the Today card** (S): "BOB got to 19 last night. Nobody saw him." "Wren wants a rose."
6. **BOB at three in the morning** (S): the arcade is shut, the light flickers, the button goes down by itself. Never explained.
7. **Pictures to keep** (S): the print stays until you tap it, hold it to save. Lake, cup, wheel.
8. **Cups on the café wall** (S): each favourite found hangs there with the pattern you poured (44 x 44 dots are already saved).

## What NOT to do
- No streaks that punish, no waiting timers, no second currency, no scores shown as a grade. Coins stay small: a good evening pays in pictures and talk.
- No more full-screen flat games. The room, the thing and a face must be in the picture.
- Do not turn the neighbours' tease about BOB into a quest with a marker.
- Nothing here may steer Mocha; he can only have more things he might like.
- **Trap for all builders:** the page is not strict code. A `function frame(){}` inside a `{ }` block replaces the game's own `frame` and the town stays black without any error. Wrap new blocks in `(()=>{ ... })()`.
