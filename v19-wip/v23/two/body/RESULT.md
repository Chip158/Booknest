# RESULT, card `body`, second round
Files: `edits.py`, `src/` (`body.js` layer, `game.js`, `hands.js`, `say.js`, new `seen.js`, new `town.js`). Test bench `t/lab.js` (one browser, clock by hand, `boot()` loads a new build without losing the slot), pictures `f/`.

## Changed
1. **Jacket near lamps.** The cause was not the lamp light but the soft halos: a halo that hangs between the lens and him lay over him like fog. The points' shader now knows two places (him, and the one he talks with) and fades such halos; any halo also fades right before the lens. After dark people are lit at most as bright as by day (`CAP` in `edits.py`). His own lantern glow a little weaker.
2. **Both in the picture in every talk.** `BDY.two`: the shot is chosen as before, then the lens slides sideways and, only if needed, up to 2.4 back until both heads have room. A talk that places him looks for a free place all round (in number eleven he stood in the counter). When something stands before a face from every place of the lens, eighteen more places are tried: at Honey's stall a post hid half of her, now she is seen from the side (`f/talk-8-evening.jpg`).
3. **No flips, no flicks.** Measured on 30 to 38 people for 70 s: some turned by up to .65 rad in one picture (30 a second), heads by .5. After it the same measurement shows .2 to .3 at most for those near the lens, apart from moments when my test itself had moved him. Walkers now turn at 6 rad/s, residents 6.5, and what the town still snaps is caught before the picture (`BDY.late`, `al.yo`). Heads: a quick look instead of a flick. What is cut short fades with a soft spring.
4. **Keepers** nod once (`hinod`), eyes happy. Card `rooms` calls it.
5. Who works behind a shop window no longer shivers there while he is outside.
6. Behind a bench: .74 instead of .56 away, the hand still reaches.
7. `LKX.down`: `BDY.eco` comes back, `f.at=5`.
8. The logs of the market fire lay under the feet of a guest: moved, and they are solid now.
9. **A child skips** beside its parent (both feet off the ground once a step), for a while, then walks.

## Old town (exact replacements)
A fir stood in a chair of the cafe's back yard: moved 2 units. The troll under the bridge was a black hill at night: three lanterns, light on his face (one draw, no program). The ticket hut on the pier stood as a pale pane in the picture: hardly seen now.

## Seen (joined game, my last or second to last builds)
About 300 single pictures on 40 sheets: 24 doors by day in rain, twelve street views each on Apr 20, Jul 20 evening, Oct 20, Dec 22 snow, Dec 24 night, Jan 6 rain; twelve far places at night; all rooms at 21:00, six in a July evening; 32 seats tried, 22 of them sat in (the others were taken or he stood wrong); about 25 residents close by lamp light; 16 neighbours and Mocha in a talk, eight of them with an answer tapped by touch (the talks themselves were opened by the test, not by touching the person); rail, fire, windows, bench. By real touch in real time: inside the cabin, out of the door, to the gate, and at the fire, where he warms his hands (`f/fire-by-touch.jpg`; I set him near the market by hand).

## Melting walls
All six places of the list in 8 directions: five clean now, (-31,23.5) up to 9 % and (11,80.5) up to 10 % for a moment (a house front, a tree). (-32.5,-33.5) cannot be reached on foot. 60 random places: none over 4.5 %. Leaving the cabin: only the picture of the dissolve itself is soft.

## Numbers
All of 4.5's dates I ran (Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20 17:30, Jul 20 14:00 new game, Jan 12 with B12, Oct 20 11:00; Oct 20 one edit before the final files): 0 errors, FL.err 0, layer 0. Programs 77 to 82, none new. `dup.js` done 1, `tdz.js` the four known lines. Both cards together +6.1 KB packed against the first wave. Save: nothing. Eleven views (`meas5.js`, on the build before the last two small edits), draws / thousand triangles, snow Dec 22 13:00: west 101/118, east 113/170, corner 100/171, cafe 84/110, fog 97/101, gate 94/92, square 154/245, promenade 67/82, needle 52/79, alley 89/163, lookout 132/164. Dec 24 19:30: west 141/236, east 123/202, corner 103/166, cafe 90/121, fog 123/142, gate 88/99, square 160/256, promenade 75/86, needle 58/86, alley 92/166, lookout 137/168. All inside the limits. (West, promenade and lookout looked another way than asked in one or two of them: the lens turns by itself.)

## Still wrong, not proven
- His jacket near two lamps is no longer white, but still a lighter blue than in the street.
- Jot is seen from behind when he stands with his back to a wall.
- A paper lantern that hangs right before the lens is seen as a pale yellow pane while it fades.
- Children: one child filmed, put there by hand; not met by chance.
- No phone, no Safari. Skating residents with the new soft turning were not watched.
- Walking people were looked at in the street pictures and measured, only one (the child) filmed close.
- After joining with `speed` and `look` the shapes on the chip were 822 to 1015 after a walk through five places and five rooms (before 622 to 812 for the same walk). Not from this card.
