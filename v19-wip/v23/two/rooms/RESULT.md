# RESULT, card `rooms`, second round
Files: `edits.py`, `1-light.js`, `2-rooms.js`, `3-more.js`, new `4-home.js`, `light.glsl`. Pictures `f/`.

## Changed
1. **Faces after dark** a third brighter, closed shops a little lighter: his face is clear in every shop at 21:00 (`f/faces-21h.jpg`).
2. **Keepers** look up and nod once, about 1.7 s after he has come in.
3. **Fogwell: somebody is at home.** A doorway with a curtain in every flat. Who is in and awake moves behind it as a shadow with his own ears or horns (reads, dances, stretches, stirs at supper time, walks past); who sleeps has a small night light; is a whole floor out, a cat waits behind one curtain. One picture for three flats, one draw, no program. Flats with somebody in have more light.
   The plate of the lift moved to his right thumb: it lay over the best corner.
4. **Roof:** the water tower steps aside when it stands between lens and him. The little house over the stairs was open towards the lens and looked like a black table: it has a wall and a snow roof.
5. **Price tags** never lie over him or Mocha: they hang above the head (note from `flow`).
6. **Town hall:** two rugs and the doormat lay over each other: one runner now.
7. **Fewer draws:** pieces with the same material become one mesh (`fuse`). B12 without Mocha 73 -> 63 draws, with him 100 to 104 -> 96. **Still over the limit of 80**: Mocha with his winter clothes alone is about 27 pieces, and those are not mine.
8. The old glass wedges and their dust are taken out (dead since the first wave).

## For the joiner
`X.look` sets `X.hk` (keeper) and `X.nod`. `__rdh.st(floor,i)` says who is at home. `FLX` entry `lens:tank` is ticked by this card (`lamp:1`).

## Tested
On the final files (joined with `speed` and `look`, which were READY by then): Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20 17:30, Jul 20 14:00 new game, Jan 12 19:00 B12: 0 errors, three to five rooms each, programs 78 to 81. Rooms 28 to 77 draws, B12 96. `dup.js` done 1, `tdz.js` four known lines.

## Still wrong, not proven
- B12 with Mocha is over 80 draws.
- The upper fifth of the picture on the Fogwell floors is dark ceiling.
- A dancing, stretching or cooking shadow was not caught in a picture: standing, reading, walking off and the cat were.
- The tank on the roof steps aside in one third of a second: seen before and after, not filmed.
- No phone, no Safari.

---
# Third round (repairs only)
File changed: `3-more.js`.
1. **Lamps before letters:** a table `LH` moves twelve hanging lamps of eight rooms aside, up or down, once, when the room is entered (with their halo). Bakery, nursery, station, town hall, tailor, phones, Evergreen, arcade. Pictures `V/two/body/f/r3-before-after.jpg` (6, 7).
2. **Price tags** go after seven seconds of standing; a step or a finger brings them back.
Not looked at again: the other rooms' lamps from every corner (only the first picture after coming in, by day in all nine, at 20:00 in three).

---
# Fifth round (Dec 26, key town)
New `5-lens.js`: `__rml` fits distance and angle of the room lens (owners `room`, `floor`, portrait only) so that the wall reaches the upper edge; two fingers keep their factor (`__rml.z`), and it goes back up to 1.6 units when he and Mocha would not both be whole (`two`, only when that is enough) · warm light on the roof boards (own copy of BAKEMI, no program) · "Decorate" lies in a table (`dTable`, one mesh, one draw, only while he decorates).
`1-light.js`: night pattern on the wall weaker under burning lamps, a tram that stands gives none. `edits.py`: `flVerify` for him from one blocked look of three. The last word on where the lens looks in a room is in `safe/block.js` (after flow).

---
# Sixth round (Dec 26, key town)
`edits.py`: `PIECE.wstand`, the thing in every shop window that carries what is for sale, is a small wooden crate (it was the white box in the cafe). Words under a film in two or three short lines. The projector hangs under the ceiling. "Decorate": a true sentence when storage is empty. `1-light.js`: no sun on the wall while it rains, snows or is foggy.

## Seventh round (Dec 26, town)
- 6-cine.js (new, joined inside inCine): cinema: pleated curtain with a red border from the screen to the ceiling; a wall with the double door, lamps and "MIND THE STEP", its faces look inwards only (from the usual lens it does not exist).
- edits.py: the light of the projector comes from the projector, 40 sides, and fades away when one looks along it. "Decorate": the empty line says what one can do.

## Eighth round (Dec 26, town), only edits.py
The sofa of the bookshop (channel back, three cushions, rolled arms, pillow, blanket, feet), every counter (frame and panels, posts, brass rail, round top), record bins as crates, the claw machine (posts, roof, panel), the window seat of the cabin (chest with a frame, three cushions). Two windows side by side share one picture: one moon.
