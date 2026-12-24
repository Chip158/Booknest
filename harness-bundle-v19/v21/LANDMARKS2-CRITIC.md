# landmarks2 CRITIC (fresh eyes, fixed in place)

| # | Weight | Found | Now |
|---|---|---|---|
| 1 | high | **Two ticket huts stood inside each other on the ferry dock.** The old red-roofed one (LOOK-4 block, owned here by PLAN 9) was never removed when the hut moved. Mocha waits exactly there, so he stood inside its walls. | Old hut removed (one edit in `apply.py`). In follow view at the hut the camera looks from the open side. **Not on the approved list: please confirm.** |
| 2 | high | Fogwell drawn in full everywhere, also behind Mocha's house, where nobody can see it. Its cost was split over two town cells. | Three late parts: body (about 4 k), street dressing, dressing of the other three sides. Dressings only within 74 to 80 units, or from the lookout (`LM.fogTick`). |
| 3 | high | Landscape postcard: Needle 78 % high with the mast at the edge, 347 k. | Lens 58, Needle about 66 % high and in the left part, the big wheel now closes the picture on the right. 280 to 301 k in four lights. |
| 4 | medium | Roof sign unreadable: Needle legs over its end, parapet over the feet of the letters. | Letters redrawn, raised 1.15, a little shorter; view shifted so the Needle stands at 32 % of the width. FOGWELL reads whole. |
| 5 | medium | Standing up from the bench swung the camera about 130 degrees away from the view. | It keeps the bench's view. |
| 6 | medium | The first look came again each time you stepped off and on the terrace. | Once a visit; again only after you were more than 34 units away, or by "Take me there". |
| 7 | medium | A finger during the turn was fought: the camera went on to its goal. | The turn stops where the finger takes it. With calm motion it cuts instead of swinging. |
| 8 | medium | "Take me there" while already on the terrace did not show the view. | It does. |
| 9 | medium | On landing, the camera hung close to the hull while Mocha sank through the deck. | The pier camera also watches him come out of the tunnel. |
| 10 | medium | Promenade rail blue beside the market's green, a post in front of the player (asked later by the integrator). | The market's `#3F5F52`; the post at z -3.7 is gone, the wall stays solid. I used the green on the whole sea-wall rail, also north of the market, so that it does not change colour half way. |
| 11 | low | Code +16.5 KB, boot +46 ms. | See RESULT.md. |

## Settled
- `save-v18` `wants 5>3`: **normal daily play.** Three runs each of `before` and `index` never showed it, but the wish list itself changes by chance on every load of that old save. In `before.html` one run ended with 4 of 5 wishes, and saved wishes (`it:lbd`, `it:rtb`) disappeared there too. `wantDrop` and `wantDecay` do this. I did not reproduce a 3.
- `play`: test merge has 0 conflicts. Arriving on the hill hands over without a jump (camera moves 1.4 units at the end, same lens and angle). Arriving at the ferry is fine too.
- Joined town snapshot (ancestor `before.html`): 0 conflicts, loads without errors.

## Still weak
- The Fogwell is built just after the town shows, not during boot, and has no stand-in. It is first in the queue, but whoever starts in front of it may see it appear.
- Its dressing switches at about 77 units. I looked at pictures on both sides, not at the moment of switching.
- Going up from car deck to sun deck is still a jump: for about a second Mocha is hardly seen.
- The name over the door stays dim at night.
- In landscape the mountain is partly behind the Needle's legs, and a few far tree tips and one sliver of a house on the skyline are left out.
- Mocha's gate is still over 225 k, as it was before this job.
- At the bottom of the wheel, cabins and legs can cover Mocha for a few seconds.
- The Fogwell's longest late slice took 7 to 11 ms in two runs (goal 4 ms), once per part; I think it is the joining of the finished part, not measured further.
