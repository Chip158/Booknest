# FEEL: camera, walking, touch, screen

Played with real touches at 390x844: old game (`t0`) and my sample (`t1`), 14-day save plus a new game, dates Dec 22, 23, 24 (19:30), Oct 20, Apr 20, Jul 20. The clock is stopped and stepped at 1/30 s, so film strips are true even on slow graphics.
Pictures: `pics/`. Sample: `src/v22feel.js` (one block, 21 KB, before `BOOT.done();`), town `town.html`, playable with the new people `t1/index.html`.

**In one sentence:** the town is lovely, but the camera shows the pavement and hides the town.

## What holds it back, worst first

1. **You never see the landmarks.** Facing the Needle from (6,-48) you see a tree and a grey base. At the market corner (-43.5,3.6) the neon sign is cut; at Lantern Square the Town Hall is not in the picture at all. Cause: fixed aim, pitch `.36`, he stands in the exact middle, half the glass is floor. `pics/2`, `pics/8`.
2. **Walking sideways is walking blind.** `LENS.fs=46` is the upright angle; on a phone the sideways angle is only 22 degrees. At his depth you see 2.0 units to the side: 0.4 s ahead when walking, 0.22 s when running. The camera never turns by itself (`SET.camFollow` is off), so every corner needs the second thumb. Same touches in both games: the old one ends staring at a blank wall, the sample at the Lantern Square gate. `pics/1`.
   The owner said in November: swiping the camera is hard, the buttons are terrible. The buttons went, the swiping stayed.
3. **Ten things lie on the picture:** status pill, clock, speaker, stick base, plus, minus, smiley, satchel, ghost chip with his line, context button. With one notice that is 19 percent of the glass. Mocha alone is there three times (pill, chip, dots). The clock is the phone's own clock.
4. **Every door is a black screen** of 0.78 s (`inStart`, `#inFade`), with the "Enter ..." button and "+2" floating on the black. `pics/3`.
5. **You hunt for a button instead of touching the thing.** A tap on Mocha farther than 10 units away throws you out of your walk into watching mode (`tap()`). A tap on a person opens the card from 10 units away, nobody walks up.
6. **Sitting is a cut.** `youSit` moves him 1.4 units and 36 degrees in one frame, `youStand` 1.1 units. A turn round also flips his speed in one frame (`flGo`). `pics/9`.
7. **Standing still gives nothing.** "Sit a while" (F9) is a beautiful idea, but only on benches. On the street the buttons simply stay.
8. **His back fills the lens** when a wall or tree is behind him: distance 10 drops to 3 (`flCam`, lower limit 3). Lantern Square is the worst, with stalls and the town tree (-23.6,38.9), which is not in the camera's list of obstacles, so it can hide him completely.
9. **Rooms look down on boards:** pitch .68 to .8, distance 15 to 17. Half the picture is floor, in the cabin the rest above the wall is black.

## What I tried (runs in `t1`)

| Sample | What you see | Pictures |
|---|---|---|
| **The eye** (`eyTurn`, `eyLift`, wrapped `flCam`, `ctlTick`, `flHoldIn`, `voTarget`) | Lens 53, pitch .21, he stands lower on the glass, roofs and sky above. The aim runs up to 1.5 units ahead (0.77 s of sight instead of 0.4). While he walks the view swings after him at 35 to 45 degrees a second and lines up with the street. A looking finger wins for 2.2 s; walking towards you nothing turns. Facing something tall, the camera sinks and looks up | 1, 2, 7, 8 |
| **The calm screen** (`tagTick`, `pillTick`, css `v22c`) | Only the satchel and one small ghost: 1.3 percent of the glass. The stick appears under the thumb. What you can do hangs as a paper tag on the thing itself (door, bench, person), up to three. Smiley and sound moved into the satchel, pinch replaces plus and minus. His line shows for 4 s when he starts something new | 1, 4, 12 |
| **Touch the thing** (`talkTap`, `eyGo`) | Tap a person up to 32 units away: he walks over and the talk opens. Tap yourself: your moods | 6 |
| **Through the door** (`dorSnap`, `dorDraw`) | The last picture of the street stays, its doorway fills with warm light, opens and grows; the room is already behind it. No black, thumb stays on the stick | 4 |
| **The living postcard** (`eyRest`, `eyPick`) | Hands off for 11 s outdoors: everything on the glass fades, the camera finds a frame with a landmark in it and him at the side, drifts, and after 22 s glides to the next. One touch and you walk on | 5 |
| **Sitting glides** | A third of a second, with a small dip | 10 |

**The living postcard is the one to show friends.** It is a small window into Rain City to stand on a desk at work. With lights at night and people in the streets it becomes the best picture of the game.

**Cost, measured**, Dec 22, same places, draws/thousand triangles, old then new: Main west 215/280, 220/303. Main east 205/242, 211/248. Corner 174/323, 177/321. Cafe 193/286, 185/279. Fog 178/242, 186/242. Gate 216/250, 239/274. Square among the stalls 258/301, 286/344. Promenade 144/230, 127/174. Needle, alley, lookout: equal. Square and corner were over the plan's limit before. Shader programs: 80, before 81. Block at start: 0.7 ms, per frame under 0.01 ms (this computer). `v20/tour.js` (one small camera edit before the last build) and all runs: 0 errors. The heaviest postcards reach 346 draws / 390k (square) and 281 / 497k (market corner) in winter: cap them (see 3).

**Known faults of the sample:** street name boards at the Main Street corners swim through the lower lens; the "visitors welcome" sign on your cabin's porch still covers his face; he can still vanish inside the town tree; switching from watching to walking still goes through black; name cards sit on signs in the cafe; the postcard once framed a low garden wall from (24,4); a stick held sideways walks a wide circle (normal, but let the owner feel it); not tried on a real phone, in landscape or on a computer.

## What to build

1. **The eye. L.** Take the sample. Add: the town tree, street name boards and that porch sign to `V21.box`, or hide boards nearer than 4 units like `q.blade`; retune `V21.arrive` and `V21.hold`; keep the lookout's own view (`LM.V`, done); landscape and desktop; `prefers-reduced-motion`. In Settings turn "Camera follows behind you" into "The view follows me", on by default.
2. **The calm screen and paper tags. M.** Give every `V21.act` entry an `at` (x, y, z) so its tag hangs on the right thing; today some hang over his head. First three walks: the stick base stays visible. Unread text = the satchel's red number, nothing else.
3. **The living postcard. M.** Join it with F9 (`r9Enter`: quieter music, small happenings) so benches and streets are one thing. Skip frames over 300k triangles, 30 pictures a second at most. Prefer frames with people and lit windows. One tap on a small camera keeps the picture in the album. Mocha may drift in by himself if he is near; never call him.
4. **Through the door. M.** Take the sample, both ways, also for Mocha's house and the cabin. Hold coins and name cards until it is over.
5. **Touch the thing. S.** Take the sample; add counters, mailbox, wheel, fountain.
6. **Rooms from eye height. M.** `inCam`: pitch about .45, lens 53, he in the lower third; a ceiling edge or beams instead of black.
7. **A body with weight. M.** Sit and stand (sample), a pivot step on turning round, one settling step on stopping, a hand to the door, slower and shorter steps on stairs.
8. **One hand. S.** A setting: the stick may start anywhere, two fingers look. With the eye it works while the other hand holds a coffee.

Order: 1 and 2 together (same lines), then 4 and 5, then 3, then 6 and 7.

## What not to do

- No rotate buttons, no look stick, no mini map, no arrows on the ground.
- Never turn the view against a finger, or while he walks towards you.
- Do not go wider than 58 while walking: faces bend. Up to 69 only when looking up at a tower.
- No shaking, no bobbing, no tilt by moving the phone.
- No sound for a tag, no buzz longer than 10 ms. iPhones ignore `navigator.vibrate`, so nothing may depend on it.
- Do not fade Mocha to clear the view, and never write `G.act`, `G.target`, `G.mode` for a prettier picture (the sample does not).
- Hide nothing for good: all stays one tap away in the satchel.
