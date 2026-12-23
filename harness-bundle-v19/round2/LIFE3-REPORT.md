# LIFE-3 "Rooms you want to stay in": report (builder, then critic pass; see CRITIC.md)

**Critic pass (final file):**
- Dressed bead, plank and dado rooms now get real upper colours (cream, sage, putty, oat, plum) with a darker band above the rail.
- Hanging lamps in RS rooms use the unscaled RMW.litM, so they read lit; the home's study lamp is now in p.pend.
- Side-wall RS halos hide with their rmWall group.
- The record-shop roof disc hides from inside the shop.
- The pet shop basket moved off the cat tree, and the pet light and whites were toned down.
- The numbers below are from the final run.

Built items 1, 3, 4 and 5. Item 2 was skipped as asked (it is built elsewhere).
Working copy: /tmp/r2/life/index.html. The code is in two marked blocks, built by work/build.py from before.html:
- `// ==== LIFE-3 RS (v20) ... ==== / // ==== LIFE-3 RS END ====`, inline right after the `RS.bakery=` line, because it must run before the town is built:
  - innerMerge and rsLitMerge wrappers (they call the original), the dressing kit, and the RS recipes for grocery, petstore, records, nursery, studio, arcade, evergreen and lantern.
- `// ==== LIFE-3 (v20) ... // ==== LIFE-3 END ====`, right after `// ==== Q19 BLOCK END ====`:
  - living-window canvas, floor patches, Mocha's window planes, void dome, cabin hearth, a 6 Hz GOV.every job, and the test hooks `__mocha.life3`.
- The one in-line edit the spec names: cabin chinking `#3a2e26` changed to `#CDB79A` in the chink line.
- Shared object: `rmX = STYLE.sx`. Prefix `rm` throughout.

## What was built
1. **Floating trim.**
   - rmPrep runs before innerMerge. It puts the side-wall kit into one group per side wall (`rmWallL` / `rmWallR`), merged, `keep`, pushed as `[group,'x',±1]` onto p.walls. This happens after rsWalls has run.
   - The kit covered: wainscot and crown pieces, frames, sconces, picture lights, arch windows, cased openings, lamp walls, pegboards, my wall shelves, tool wall and neon, and thin high art or posters.
   - Each side group costs 1 draw: the sconce LIT parts on a side wall become bright toon parts.
   - Each hanging lamp (at most 6 per room) gets its own merged mesh, 1 draw, in `p.pend=[{o,x,y,z}]` (world coords).
2. Skipped (built elsewhere).
3. **Living windows.**
   - One shared 128x192 canvas (`RMW`). It is redrawn at 6 Hz only while a room is on, 1 Hz on Battery saver.
   - It draws: sky by hour and sun times, ridge, roofs with lit windows at night, firs, then the real WEATHER.kind (12 rain streaks + 6 sliding drops, slow snow with snow caps, moon and stars, fog bands).
   - The LIT batch's window parts become one merged `rmGlass` mesh per room, with UVs taken from each pane's own outline.
   - Mocha's two window planes are re-shaped as arches on the same texture, with muntins and a sill. They are taken out of the starter-home hide set, so the empty house has windows too.
   - Each room gets one soft four-pane additive floor patch (`rmPatch`), leaning away from its window wall. Strength is .12 to .25: warm at sunset, pale grey in rain or fog, `INT.moonShaft` at night.
4. **Dressed rooms.**
   - Walls and floors:
     - New wall surfaces: bead (grocery, petstore, nursery, studio), walnut (records), plank (evergreen), plum dado (arcade, lantern).
     - The wall textures are shared 32x256 textures, scaled by UV.
     - Honey plank floor in grocery, petstore (tinted darker), records and nursery. Starry carpet in the arcade.
   - Fixtures:
     - Wainscot and crown in the dressed rooms.
     - Grocery: an fxGlobe3 row, with a produce-crate hero and a chalkboard on the door axis.
     - Petstore: an arch window, hanging baskets, the pets lit, and a darker rug.
     - Records: two fxCone, gig-poster frames, and a listening corner (gramophone, tufted chair, rug, banker lamp).
     - Nursery: an arch window with sill pots, baskets and planter shelves.
     - Studio: a north window, an fxBulb row and pinned sketches.
     - Arcade: neon strips in the LIT batch and posters.
     - Evergreen: a tool wall, one rug and frames.
     - Lantern: a fairy-light strand with many small glows.
   - Grocery fridge glow toned down (own material clone).
   - Cabin: the chinking colour, and a hearth with stacked logs and a faint ember. Flames show 17:00 to 23:00.
5. **The dark above the walls.**
   - `rmDome` is a camera-centred sphere drawn first (no depth, no fog). It is an umber gradient from #2C1F18 to #1A1210, with 8 faint dust motes in the left and right thirds only. The middle stays plain.
   - It is visible only while a room is on.

## Accept lines (measured; scripts in tests/, results in tests/judge-result.txt)
| Accept line | Result |
|---|---|
| Trim, 5 rooms (bookstore, Wendell's, cafe, library, thrift) | **PASS.** 5 spots each × look-drag yaw 0, -.5, +.5. 20 views had a side wall hidden. Visible trim on a hidden wall: before 20 of 20 views (bookstore right wall, 66 trim-band vertices), after 0. |
| Glows outside the room rect, 19:00 | **FAIL for Wendell's: 3 points** (porch/front glows at lz 5.2 to 5.35, rect d/2 = 5), the same as before. This is the item-2 shader fix, built elsewhere. The home (starter) has 0. |
| Bedroom window at 13 clear / 18 rain / 21 snow / 23 clear | **PASS.** Smallest pairwise mean crop difference is 9.2 (others 13.3 to 53.9). The floor patch is visible in all 4 (7.3k to 8.0k pixels change when it is turned off). |
| Grocery and pet shop, red clipping at 13:00 | **PASS.** Grocery 1.12% (before 22.5%), pet shop 3.66% (before 25.9%; this varies about ±0.5 with townsfolk). |
| Bare wall, first phone frame | **PASS for the 13 named rooms:** worst 1.5 units (Wendell's back wall). Method: raycast columns every .25 at y 2.2 / 3.2 / 4.2 on the 13:00 frame. Night frames have the same geometry. The empty starter home (not one of the 13) has a 5.5-unit bare back wall, the same as before. |
| Room draws ≤ 80 | **PASS.** Medians over 3 spots: worst is the pet shop at 73; cafe 67, studio 49, lantern 50. Single frames can spike when the frozen indoor shadow refreshes, which was already true before. |
| Programs +1 at most | **PASS: +0.** 69 vs 69 after visiting every room; prewarm went 66 → 69 in both builds. The new prewarm entry is `rm.lit`, which is the same program as LIT. |
| Texture +0.5 MB | **PASS.** The estimate of reachable textures is +0.046 MB (71.777 → 71.823 MB). New textures: a 128x192 window (no mips), a 32x32 pane, four 32x256 walls, 128² honey, 64² stars. |
| Window redraw < 1 ms | **PASS.** Max 0.2 ms over 40 draws. |
| layoutLint | **PASS:** [] |

Other checks:
- Smoke at 9, 15, 21 and 1 (390x844): all `errs []`.
- save60.json and save-v18.json load with no errors and nothing lost (tests/test-saves.js).
- No new save fields, no lights, no network, no G.* writes.

## Shots (/tmp/r2/life/shots/)
- `final-day-1..3.png`, `final-night-1..3.png`, `final-window.png`: the critic's final before/after sheets (before.html | final index.html).
- `rooms-day-1..3.png` and `rooms-night-1..3.png`: before and after pairs at 390x844, 13:00 and 21:00, for all 13 rooms plus home and cabin.
- `window-4wx.png`: Mocha's bedroom window at the four weathers, before row and after row.
- `win-*.png`: the single window frames.

## Not done / not sure
- The item-2 glow leak at Wendell's is still there (built elsewhere).
- Side-wall RS halos now hide with their wall (critic). Layout-room 'r1' glow points are not tied to walls.
- Home study lamp is in p.pend (critic). The cabin has no hanging lamps by default.
- The record-shop roof disc is hidden while inside the shop (critic).
- The texture figure is an estimate (reachable textures × 4 bytes, × 4/3 with mips), not a GPU readback.
- Delivery to the branch or bundle is not done (no git, as the brief says).
