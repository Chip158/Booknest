# happen: the street

## What he sees without doing anything
- **In every visit, usually within the first minute,** something small happens before him to a neighbour he knows by name. It takes 12 to 30 seconds, then the street belongs to him again. Eighteen of them. None comes twice before all that fit the hour, the weather and the season have been. In the visits I let run by the clock it was one to four in four minutes.
- **A snowball as big as a house** comes down the street with his neighbours in it, and Mocha says hi once per turn. If it catches him, he rides along with open arms. On Maple Row it stops for seven ducks. He gives it a face (three noses), and it stands there the next day.
- **Laundry day.** The wind puts the bed linen on everybody. Wendell is not taking part. Under one of the sheets there is nobody.
- **The whale**, only when it is dark. An eye like a door, and in it the two of them, very small. "hi." Hold up your hand and nothing weighs anything any more. Thumb up, and she follows him over the roofs into the bay.
- **The day after:** the neighbour to whom it happened says one sentence about it when he stands near ("it was deeper than it looked."). Once a visit at most.

| | who | when | what one sees | his thumb |
|---|---|---|---|---|
| queue | Pearl, Pippin and four more | day, dry | they stand in line behind a coat stand | |
| fish | Gus, Hank | day | a salmon carries the man who sells it | |
| sneeze | Monty and four | dry | everybody waits for the big one; then the duckling | |
| puddle | Monty | rain | only a puddle. Then only antlers and an umbrella | walk in: he sinks too |
| balloon | Pippin | day, dry | a hedgehog and three balloons | |
| cloud | Wendell | dry | a small cloud of his own comes in under his umbrella | "Say hello to it": it comes along with him for half a minute |
| roof | Wendell | snow lies | "lovely weath" | "Dust him off" |
| glass | Dale, Birch, Mocha | dry | "careful." "CAREFUL." "is there no glass in it?" | |
| scarf | Wren, a duck, Mocha | cold months | somebody sits on the end of a very long scarf | |
| tower | Jot | day | eleven parcels, "fragile". It is socks | walk into him |
| ducks | Gus | any | one leg up, "after you.", seven ducks, and the last one takes its time | |
| kite | Mabel | day, evening | the umbrella flies her. "i am FINE." | |
| hat | Bea | dry | a hat that likes him more | "Pick it up" |
| fruit | Hank | day | oranges. "please walk ON them." | with his feet |
| moth | Luma | dark, also lamp evenings | she has a new lamp, and she is a moth | "Dim the lamp" |
| shadow | Gus | dark, only at a lamp | he goes home, his shadow does not | |
| moon | a child | late, lamp evenings | the moon cannot sleep, so they walk | "Say good night" |
| sleep | Otis | late | a sleepwalker orders two lemons | "Turn him round" |

On an evening of the lamp or of January only moth, shadow, moon, sleep, and the puddle when it rains. On New Year's Eve nothing.

## What is done
- **The stage for everything small.** It looks for a place where nothing stands before the lens (posts, firs, tram, him, Mocha), in front of him or, when he has a wall before his nose, behind him. The neighbours are the real ones from the town and go home again. Mocha makes room, passers-by stop and watch, the tram waits. The thumb always wins: as soon as he pushes, the picture is his, and whoever walks away is not fetched back.
- **Ball, laundry, whale** as in point 6 of LEAD24. Ball: white snow with crumbs, shade below, a trail, neighbours with names on it, he rides along with a laughing face, three noses; the next day he can walk round it and sees himself through a round window in the snow. Laundry: one large picture at the start, Wendell, the eighth sheet, the end with Mocha alone. Whale: new eye with skin, warm white, two lights and the two of them in it; thumb up is enough to lead her home.
- A round × on each of the three, over within half a second, without a sad word; it comes back another day.
- What happens (`HAP.on`), Mocha's part (`HAP.part`) and one memory at the end go to the mind. Everything runs without it.
- Low quality and saver: fewer people, coarser cloth, no moving shade.

## Tested in the joined build
Times from the moment the window opens.

| visit by the clock, I only light the lamp | what came by itself | page errors |
|---|---|---|
| **Dec 29 18:42, his next evening, in the join of card door (g1), last version** | lamp, puddle 0:52, snowball fight 1:24, fish 3:32 | 0 |
| Dec 30 7:42, old save, mind switched on | queue 0:40, snowball fight 1:12 | 0 |
| Dec 30 22:12 | moth 0:28, moon 1:44, the ball 2:24 | 0 |
| Dec 31 23:57 to 0:02 | nothing of mine | 0 |
| Jan 1 10:24, rain | puddle 0:32, fish 1:48, ducks 2:40 | 0 |
| Jan 6 17:36, evening of the lamp, rain | puddle 0:28, shadow 1:24, moth 2:40, moon 3:52 | 0 |
| Jan 14 17:30, January story | moth 0:32, moon 1:36 | 0 |
| Apr 14 11:18, no snow | queue 0:40, laundry 3:16 | 0 |
| new game, Dec 29 10:12 | nothing of mine, he is in the cabin | 0 |
| one save through three days: Jan 2 12:12, Jan 3 16:24, Jan 5 21:12 | fish 0:32, snowball fight 1:04, sneeze 3:16; queue 1:04; moth 0:44 | 0 |

Besides: each of the eighteen, the ball in two streets and at night, the laundry and the whale one by one, looked at picture by picture; the thumb pushed in the middle of queue, fish and ball; × in the middle of ball and laundry; Low quality.

## Numbers
- First file of the joined build 3.041 MB gzip, page 16.7 KB. My part of it 36 KB before packing. My second file 172 KB, **67 KB gzip** (the plan said 38: eighteen small ones instead of eight). It starts in 1 to 2 ms.
- Script of my part per picture (last version, machine half busy): at rest 0.02 to 0.06 ms. Small ones 0.12 to 0.25 on average, the worst single picture 3 to 9, the sleepwalker 13. Ball 0.36 (worst 20), laundry 1.12 (worst 14), whale 0.50 (worst 12). The average is far below the 2 ms that were wished; the worst pictures of the three big ones and of the sleepwalker, always at the start when things are built, are above the 8.
- Draws: resting view 206 to 265, small ones 98 to 171, ball 238, laundry 144, whale 219. Programs 80 to 81.
- Save: at most 149 bytes for the order of the small ones, about 80 for what has been seen, about 110 for the traces. 340 in all, everything optional. The save of the three days carried 236 bytes for the whole of `x24`.

## What is not proven
- Nobody has laughed yet. I have only seen still pictures one second apart and never heard the sounds.
- A real phone: heat, the 67 KB over a slow net, whether the short jerks at the start of a scene can be felt.
- With a real mind: only the switch was on, no answer came from outside.
- Three weeks in a row. I have run single days, not twenty.
- The day after (one sentence by the neighbour) I have seen once, with Jot, and in the three days of the chain not at all: he has to stand near by chance.

## What I do not like
- The shadow that does not go home needs a lamp with a free pavement; in the middle of Main Street there is none, so it comes more rarely than the others.
- The cloud takes half a minute; the first third is him stepping aside, and that is slow in still pictures.
- When he stands in the middle of the tram rails, the tram waits for him, and the small one has to go to the pavement.
- The first small one comes 28 to 40 s after the window opens. The door decides that; I would like it at ten.
- The ball on Maple Row stands so close to him after the face that it fills the picture.

- Now and then something still stands in the first two seconds of a small one before the lens: a fence post, a letter box, the heap that is left over from the snowball fight.

## The sentences on the screen
queue: one moment. / is this the line? / i believe so. / he is very calm. / excuse me. / finally. · fish: fresh. very fresh. / ...it insisted. / we are out of salmon. · sneeze: ah... / aah... / AAAH... / ...it went away. / tchi. / peep. · puddle: only a puddle. / peep. / hm. · scarf: it is getting cold. / hello? is somebody ON it? / no. / it was the best seat in town. · balloon: for me? / nobody move. / wait. / it stays. · cloud: we have an understanding. / he likes you. i am a little hurt. · roof: lovely weath / ...er. / er. as I said. lovely. · glass: careful. / CAREFUL. / hello. / is there no glass in it? / there was this morning. · tower: excuse me! coming through! i think! / is this number eleven? / ...they were labelled "fragile". / it is socks. · ducks: after you. / take your time. / peep. · kite: oh no. / i am FINE. / i can see the ferry. / again. · hat: my hat. / it likes you more. · fruit: the last good ones. / ow. / please walk ON them. / thank you. that was the best one. · moth: my new one. very bright. / it is fine. / evening, Luma. / evening. / i can stop whenever i like. / oh. ...good evening. / ...no. · shadow: are you coming? / one more lamp. come on. / it was a long day for him, too. · moon: he can't sleep. so we walk. / ...it worked. / ...there. / until tomorrow. · sleep: zzz... two lemons, please. / ...thank you, mother. / good night, wardrobe. / you saw nothing.

The day after: he sends his regards. the salmon. / they still stand there. i put out a chair. / it was deeper than it looked. / it is longer again. / it is still up. i sleep sitting. / he stayed at home today. he has a cold. / i only look at it from far away now. / today he walked in front. / it never came back. i keep a hand free. / nobody has noticed yet. / number eleven was number one. / i can see my own roof from up there. / i look up first now. lovely weather. / my other leg says hello. / it asks about you. / they taste a little of shoe. very good. / who put two lemons on my step?

## Left out
The bench, the seesaw, a loaf that rolls away, plays inside rooms (card inside has them), and Mocha in a nightcap in the fight at night (left to card play). They would have been half.
