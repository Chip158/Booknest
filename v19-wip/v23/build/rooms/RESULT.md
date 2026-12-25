# RESULT, card `rooms`: the sun comes in
Deliver: `edits.py` with `1-light.js`, `2-rooms.js`, `3-more.js`, `light.glsl`. Pictures: `pic-*.png`. Tools: `t/` (not needed for the build).

## New against the sample
**A fault of the sample:** the mesh with sunbeams and dust hung in the street group, which is hidden indoors. In a built game nobody ever saw it. Now it shows.

1. **Evening (point 2).** Every room has its own small light picture (its floor plan, 256 x 256): one pool per lamp, painted when he comes in and when a lamp goes on or off. The shader that reads the street lamps outside reads this one inside: no draw, no program. Base light lower and blue, cool darks and warm lights as in the street, people kept bright (`tlE`), halos round bulbs, shades and fire (instances of the dust mesh). **Behind the glass** deep blue, the last red in the first hour, a lamp, two strings of bulbs, snow. 13:00 against 21:00 in snow: median of 12 rooms 27 of 255, Mocha's house 28 (without my card 2.5 between the two hours in my first measurement).
2. **Mocha's house (point 3), three kinds.** *Empty:* window, tent and strings together in the first picture (view 11 % further back, tent not moved). *Furnished by himself (B12):* what stood in the place of the seat or of the small green door is drawn a step further, his painting hangs above the small door, the radio stands on the sill. *Old furnished house:* walls full, so seat and window stay out; bulbs, sofa lamp, sun from the street. Nothing is written into the save. Mocha's floor grid knows the seat. From `S.gn.n>=3` a framed photograph stands on the sill (that room has no mantel).
3. **First view** decided once for 23 rooms (`X.hero`), kept until he has walked 1.6. Only the old rule "somebody stands before him" may turn it.
4. **Decision 8e:** tags of goods wait until he has walked 1.3; all other tags until .6 or 3.4 s.
5. **Keepers** stand at the counter facing the door when he comes in; heads turn (`BDY.hey`).
6. **Closed shops:** street light, one lamp left on, other shades grey.
7. **Fogwell roof, more than asked:** he stands in the real town: sky, neon sign from behind, water tower, downtown, Needle. 64 to 130 draws, 101 to 263k. Snow on the deck. Upper floors have lamps.
8. **Passers** are the real ones (`PX.P`), the sweep is the real tram. An unseen passer only after 12 s of empty street.
9. **Cabin:** fire, lamp, own lens for the wing chair, Wendell's three boxes (`S.you.bx1`) until unpacked, more light in Decorate.
10. **Lights that walk:** looked at eleven views at 19:30 with and without. The lantern was too wide and made blue snow mauve; its pool is smaller now (`tlM[1].w` 1.2, Mocha .62).
11. `LKX.down`: 3.5 window picture slower, 5.5 off.

## Numbers (joined)
Draws in a room 17 to 77, Mocha's house 59 to 64, with him 75 to 85, B12 with him 100 to 104 (108 with the sample). Programs 78, winter 80 to 81, B12 82. Start: my block costs .8 ms; a room up to 41 ms on first entrance, behind the dissolve. Streets Dec 24: +0 to +15 draws, inside the usual swing. Page +about 28 KB gzip.

## Tested
All dates of 4.5 plus Nov 10 rain and Jul 20 21:12 on a build of the last hour: 0 errors; the street's light is given back every time. Five dates again on the final build. Power cut, battery saver, Decorate, chair, boxes, stairs, lift. Diary GONE 0. Real touches in real time: into Mocha's house, about in it, lift to the roof, about on the roof.

## Weak or left out
- B12 with Mocha is over 80 draws.
- Fogwell flats: light, but nobody at home. Keepers look, they do not nod.
- He himself is a little darker in a closed shop than before.
- Shadows of real passers are drawn (counted), but in the picture I could not name them as people.
- No phone, no Safari, no long run.

**For the lead, not from my card:** `base.html` has 17 lines with a real first name as a fallback for the player's name (search `S.you.name)||`). The repo is public.
