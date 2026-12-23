# Notes of the kit owner (k1..k9, integrate.js, test scripts)
Status log, newest last.
- 11:17 folder, join (with last good copies), viewer, README, READY.
- 11:45 KIT2: builds, levels, IK stance, prop / jaw / foot / lap / own joints, arm release, sit, walk, gestures, garment defaults (WDEF in k4). k9.js = acting, light, the walker, who gets a body.
- 12:00 integrate.js rewritten (24 text replacements), tested on the base and on the four snapshot files of the other tracks. g.js = any question to the real game, rows.js = line-up in the real game.
- 12:00 fast.js (sketch viewer without a browser), nk.js (kit in plain node). Seats with laps, toes reach the floor from a high bench, verbs solved by IK, umbrella hand, one-leg stand, foot lift.

- 12:10 posecheck.js, farcheck.js, cnt.js without a browser. Crowd of 6 x 4 in k6. Parcel / pot carried with both arms, lying in bed, faint, birthday hat, umbrella in the hand.
- 12:20 the height of the ground (see below), real chairs for the townsfolk (seatTop), keeper fade tested, light rule tested.

## What the game had wrong around the bodies (all fixed by text replacements in integrate.js)
1. HEIGHT. floorAt said .12 for everything outdoors. Real tops (measured by rays at 900 random places and all walking points): road .30, pavement and door paths .14, promenade .12, square .06, sea wall .50, lawn 0. People stood 18 cm deep in the road and hovered 12 cm over the lawn. `groundTop(x,z)` knows the slabs and climbs a kerb over 25 cm; navFloor, Mocha's float height, the tap ring, shadows and drops all use it, so they follow. Mocha's shadow disc was fixed at y .12 (under the road, over the lawn): now it lies on the ground under him. There are no cars in the town.
2. CHAIRS. Townsfolk were seated with the hip 34 cm above the floor, whatever the chair: `seatTop` measures the chair once per place by a ray and remembers it; Wendell's own seats stand on .3 (he is lifted by .3 when he sits), so his floor is -.3.
3. The very first game code (fsKeepers, updateW) still swings arms and legs every frame: it now leaves new bodies alone (they move at 5 Hz far away and would flicker).
4. The walker hopped 7 cm up and down while walking on top of his own walk cycle: off for the new body.

## Why the walker once came out darker (found, fixed)
His own material was refreshed only when the night amount changed by more than .02, inside `if(Math.abs(na-Y18.night)>.02)`, but the same line also dimmed him to .84 when he stood in a room. Walk into a room while the night changes, walk out by day: the room's dim value stayed until the next dusk. Now `wkLight(night, room)` (k9) sets both people materials from scratch, four times a second, from one rule: by day outdoors both are exactly 1,1,1 with no glow; in a room both are .94; at night he gets the same lift as the others and is 5 % warmer. (His old orange night cast, NW, made the new skin lemon yellow under a lamp; seen at 21:00, fixed.) Copies in use (fading keepers, night ghosts) are in WKX and follow.

## Mocha's quiet craft on the version of the life track (k8, option --mocha, off by default)
`node integrate.js --base <a file that has "const moL="> --mocha` lays it on: (1) two more profile rings are added above his hem rows (indices 0..2 stay the hem rows), SEG 40 -> 56; (2) `wkGhostCraft(ghostGeo,P,SEG)` right after the lathe and BEFORE hemBase and the vertex colours: soft folds, at most .022 at the hem, nothing above y .45, plus cloth uv; (3) `map:wkGhostCloth()` on his material: 512 x 512, white ground without tint (his colours stay the vertex colours, his ramp and edge shade stay), fold shade at half strength, hem stitch, one blue-check patch low on his left, a tiny darn at the back; (4) his arms get a plain spot of the cloth as uv. The outline hull uses the same geometry, so it follows by itself. If his lower half looks lilac, lower .5 in `o.plain?.5:1` (k8). Eyes, cheeks, mouth, size, movement: untouched.

## State at 12:40: step 1 of the brief is done
Tested in the real game (base, 13:00, 21:00, room light) and on the snapshot files of the other tracks (anchors and syntax on all, a run on life-1): road, bench at the square and on the sea wall, umbrella, broom / book / mug, birthday hat, bed, cafe chairs, town hall chair, talk camera, keeper fade, every slot of the look array (saved array unchanged), hood and lantern flags, 24 people crowd, 1,120 steps through a day at 7 hours: no page errors, no broken joints. 45 people move in .13 ms a frame here. Street with 24 people around: 209 draws, 232k triangles (most of them still old bodies).
### For the merger
- `node integrate.js --base <newest game> --out <folder>` lists every anchor that is missing or double and then writes nothing. The five likely to move: shadowBlob, the updateW line (Wendell), tProps, youTick seat line, floorAt's last return.
- A merged version that has its own shadow disc for the ghost (life track, line with f+.035) keeps working: it asks navFloor, which is right now.
- Y18, NW, YMAT and the old face sheets stay until nobody uses the old kit; NW is no longer used for the new walker.
- Remove at the very end (brief 10.8): chibiParts for people, faceAtlas, faceAtlasGuy, lod1Geo, castParts, tamBuild's old part, makeYou / youParts (the outfit wall in Drizzle Threads still draws its jackets with youParts: owParts).
### Interfaces other files can use
- walker: p-guy.js sets `wkYou.tab=(look array,{hood,lit})=>look table`. It is called again whenever the array, the hood or the lantern changes (at most every 150 ms, about 20 ms a build here). `L.lamp=[x,y,z]` = where the lantern glows. Rain boots are already swapped in the array (youWear). `wkMat(c,t,{lit:.9})` shines by itself.
- crowd: `FOLKB.crowd` (k6). st flags for the acting: pose, mv, run, pace, seat, fl, lie, umb, box, look.
### Left
- nothing measured on a phone. People of the study in k6 (six) are on their old numbers: whoever owns them should move them to builds. Rosalind and Wendell are a little over 7,000 near, the walker 10,100 (p-guy).
- the pose change is eased over .26 s; during that time soles may dip up to 4 cm.
- townhall: the council chairs stand on a dais, people are placed at .3; seatTop finds the chair, the feet hang behind the desk.
### Written but NOT yet seen in the running game (only by numbers or in the sketch viewer)
- the tilt of the umbrella away from the face and the longer broom (changed after their pictures were taken); umbrellas of the townsfolk in rain; parcel and flower pot in both arms; the faint in a talk; the heron's one-leg stand.
- Tamarack through FOLKB.tamarack (tamBuild asks the kit first), own builders of the little ghosts through b40GhostInit, Pepper's own movement for more than the 45 s start test.
- the hem stitch of the ghost craft on the life version after its last correction (before it, the stitch sat on the very edge).
- the day soak, the draw count and the look slots ran before the last two small changes (night colour of the walker, light from inside); a 45 s start test at 18:00 ran after them without errors.
