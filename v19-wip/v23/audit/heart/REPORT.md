# v23 look-back "heart": Mocha and the story over weeks

**In one line:** his lines are good, but nothing he says today matters tomorrow. My samples change that: a chapter built in the street over seven evenings, and a good night that leaves something hanging over the road.

How I looked: two lives by the game's own rules, four visits a day, clock pushed forward: a new game (30 days), the 14-day save (24 days); B12 only as a diary. My test player stands near him, but presses nothing. I read 730 different lines of his. (`w/log/new-*`, `s14-*`, counted by `w/an2.py`)

## What holds it back, worst first
1. **His stories happen only in text.** Eight small stories (`WSARC`), 33 steps, not one object. The red mitten, Hank's crooked shelf, the soup pot: he goes there, writes a page, the street looks the same.
2. **Nothing is open overnight.** 31 of 2,458 lines point at a later day, most like "one day soon: the beige computer". Nothing stands half finished.
3. **You leave no trace in him.** 17 of 1,530 diary pages mention the player, 8 of them "Introduced X to Y". Of his 40 questions he keeps **one** answer, the last (`S.hh.q`). He came to the cabin twice in 54 days.
4. **The big question stands still.** The small door gave clue 1 on evening 1 (old save) and day 8 (new game), then nothing for three weeks: clues 2 to 6 wait for the player's knock, wet walk or talk. Rows 7 to 12 of `DRC` are switched off.
5. **No bad day.** Mood after 216 visits: lonely 0, nervous 6, wistful 5. The lowest page is "Worried for nothing".
6. **The neighbours have no story with each other.** 20 of 1,984 lines name another neighbour, nearly all hearsay ("tell me about wendell's garden"). "Hank finished his birdhouse" was news for nine days. Best there: Krampus.
7. **His words, marked:** 28 % bookkeeping (level 4, 30 more coins, "a week ago today"), 12 % small noises, 60 % real voice. Of that, by feel, half funny, a third warm, few true. The true ones are the best ("that's my name." "but i only just moved in").

## Sample 1: The Light on the Corner
`edits.py` + `block.js` (sources `build/a-corner.js`, `b-scenes.js`; build with `mk.sh`)
The lamp between his house and the cabin (44, 63.6) goes out. "somebody might come home late." So he stands under it and is the lamp.

| evening | what stands there from then on |
|---|---|
| 1 | dark lamp, him, a warm circle on the bricks |
| 2 | Wendell's kitchen chair, note "Lamps may sit. -W" |
| 3 | cocoa, a scarf round the post, Mabel's lantern "so the lamp can read" |
| 4 | Otis's hoop; Rosalind's lantern two inches higher than Mabel's; Gus's glass float |
| 5 | a red railway lantern at the very top, one hoof print. You hang yours, in your colour |
| 6 | "nobody can see which one is me. do they still need me?" You answer |
| 7 | Otis mends the lamp. "TURN IT OFF" (Gus). A small paper ghost for him, and under the old paint a brass plate: *For whoever comes home late. 1926*, with a mitten. "that's my mitten" |
| after | the lanterns stay, two neighbours stand there every evening |

Pictures: `pics/1-seven-evenings.png`, `1b`, `2`, `2b`, `3-evening-seven.png`, `6-by-day-and-in-may.png`.
- **He decides.** One offer in `musCands` (`hrCand`); on evening 1 his chooser took it 45 times in 60. Nothing writes G.act, G.target, G.mode. `G.timer` is set once, in `arrive`, for this act he chose himself (as `wdlamp` does).
- **It waits for the player:** the next step comes the morning after he has seen the last.
- **It runs by itself.** Nothing pressed: new game Dec 28 to Jan 5, old save Jan 15 to 23. He wrote it down and told it aloud; Mabel and he talked at the post.

## Sample 2: The Line
`build/c-line.js`. After dark he leans out through the wall at his round window and blinks. You blink back. From the next day a string hangs over Maple Row, from his window to a pole at your fence (36.6, 63.8), a tin can at each end. **Every good night adds one paper.** He says one line, sometimes from what he really did that day. Every second night he asks something ("soup or toast?") and the next evening your answer comes back: "you said the rain. i watched it all day for you". By day you can read the papers. After a week Wendell's porch blinks too. No counter; a missed night leaves no gap.
Pictures: `pics/4-first-good-night.png`, `5-tenth-good-night.png`, `5b-the-line.png`, `5c-line-before-after.png`.

## Cost
Same picture with and without: gate +2 draws / +3k triangles, corner and Maple Row +5 / +11k. Programs 81 before, 81 after. Building it: 1 to 2 ms (line), 8 to 15 ms (corner), only when it changes. Whole start time not measured. Page +19 KB packed. Save: `S.hc`, `S.gn`, about 100 bytes plus 6 per good night (60 kept), with fix function and `svUnion`.

## Build list
1. **Join both samples** (M). To do: the plate as a clue in `DRC`; Wendell himself on evening 7; scarf away in spring; watch it in rain and snow.
2. **Give the eight stories their things** (M), same way (`hrParts`): mitten on the rail, shelf that leans and then stands straight, pot that travels, buttons on his sill. One story at a time, two draws.
3. **Clues 7 to 12 and the cupboard** (L). And the door comes to you: six days without a clue, and he starts one himself.
4. **One bad day in two weeks** (M). A pie burns, he misses his parents. He goes home early, his window stays dark. You may sit with him. No fixing button.
5. **He keeps your answers** (S). All 40, one number each, used weeks later in the right place.
6. **Neighbours with a line of their own** (L). Mabel and Rosalind end up sharing a shelf; Otis builds something for Juniper and will not say so; Wendell takes the ferry once more (story 12 is written). Each leaves one thing in town.
7. **One chapter per season** (M each) with this engine: spring the boat of 1951, summer a bench nobody owns.
8. **Half the bookkeeping lines** (S): move them into the diary.

## Not to do
No quest list, no "day 3 of 7", no streak, no reminder. No explaining the plate. No second chapter at the same time. No sad ending. Not more lines. No button to start or skip an evening.

## Still wrong, and not tested
- Evening 7 was filmed with the neighbours placed by script; by themselves all six stood there on Jan 4 at 20:57. Before 19:05 Otis is missing and the scene cannot start.
- When he leans out he covers his window: the blink is only a glow round him.
- On evening 1 your face next to him is still a little too yellow (`hrTick`, mLight). I turned that light down last; only `1b` shows it, the other pictures are from just before.
- In July (B12) the chapter began at once; its other evenings I did not see in summer.
- Real touches worked: blink back, good night, "soup", stand with him, sit with him, hang the lantern; the stick ends both kinds of scene.
- Starts without errors: October, July, Dec 24; the new game ran 12 days without one. A start with a new game in February never got a free browser. Not tried: real phone, sound, landscape, real-time play, an old version opening a new save, more than 60 nights.
