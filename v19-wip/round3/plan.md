> **OWNER'S DECISION (Dec 23, 08:40 UTC): "I like the taller more grown up proportions".** All characters except Mocha get direction C's proportions. Read `look/char/OWNER-DECISION.md`; it overrides older briefs.

# Mocha's Ghost Town: the "ten times better" build plan (Dec 23)

Owner's words: "Okay keep going make it as best as you can add stuff I could even of thought of initially improve any issues or mistakes make graphics better make the overall game better 10 fold"

Four builders work at the same time on four copies: LOOK, LIFE, FEEL, WONDER. Each has three steps, done in order. The copies are then merged three ways.

What the owner should notice, in order: the first frame has a sky, mountains, water and snow with form; Mocha looks solid, holds things and stays in view; walking and doors stop fighting him; the map and buttons read at a glance; then the town does things he never asked for (the hours he missed, the night the lights go out, drawing on a fogged window with Mocha, dreams above the bed).

---
## 0. Read this first (all builders)

### 0.1 Which file
- Base = `scratchpad/base/index.html` (17,149 lines). It is v19 plus the 13 finished features (F5, F6, F8 to F13, F16 to F18, A4, E4). Do NOT start from `v19/index.html`: that would drop them. If the coordinator hands you a newer base, use that one.
- All line numbers below are v19 lines, because the findings use them. To get the base line: v19 1-15337 = same line; 15338-15413 = +254; 15414-15974 = +643; 15975 and up = +1080. Always search by function name first; the number is a hint.
- `scratchpad` = /tmp/claude-0/s/506499491324/scratchpad. Read-only for you: `v19/`, `base/` and the inspectors' files in `look/` and `shots/`. Work only in your own copy, and keep your scripts and pictures in your own new folder.

### 0.2 Fixes already under way: the gate rule
When this plan was written, three other builders had just started on copies of the same base: `b/perf`, `b/save`, `b/sys` (test folders `look/build-perf`, `look/build-save`, `look/build-sys`). I could see their names and first test scripts, not their task text; none had changed its copy yet. They seem to cover the speed wins, save safety and the life bugs. So every item marked GATE below works like this:
1. Run its acceptance check on the base you were given.
2. If it passes, write "already in base" in your progress file and move on. Do not build it twice.
3. If it fails, build it as written here.

### 0.3 Merge rules
- One marked block per step: `// ==== LOOK-1 (v20): title ====` ... `// ==== LOOK-1 END ====`. Everything new goes in it. Existing lines change only where this plan names them, by the smallest possible edit inside the line. Never reformat, re-wrap or move a line: long lines are merged by character range.
- Insertion point for the block of each track (four different places, so the merge never sees two inserts at one spot):
  - LOOK: directly BEFORE the line `// W3-END` (last wrapper wins, after the winter ground patch).
  - WONDER: directly AFTER the line `// ==== P19-END ====`.
  - FEEL: directly BEFORE the line that starts `// ==== POL2 UI:` (base 16288). It must sit there: the last `inTarget` and `inEnter` wrappers are just above it, and `INX` does not exist earlier.
  - LIFE: directly AFTER the line `// ==== R-END (v19) ====` (base 15591). This loads before the rooms code, so touch `INX` and other later names only at run time, inside functions.
  Code that must run before the town is built (room recipes, materials, shapes) goes inline next to the function it extends, again as one marked block.
- New top-level names start with your prefix so nothing collides: LOOK `px`, LIFE `mo`, FEEL `fl`, WONDER `wd`. (Checked: none of these prefixes followed by a capital letter is used today.)
- Prefer wrapping a hoisted function (`{const f0=fn;fn=function(){const r=f0.apply(this,arguments);try{...}catch(e){}return r}}`) over editing it. Every hook is guarded with try/catch.
- Shared values between tracks live on ONE object that any track may create: `const pxX=STYLE.sx||(STYLE.sx={po:1,vt:0,hold:0})` (use your own prefix for the const).
  - `po` 1 = power on, 0 = blackout. WONDER writes, LOOK reads.
  - `vt` = virtual time in ms, 0 = none. WONDER writes, LOOK reads for its sky maths: `hourAt(pxX.vt||Date.now())`.
  - `hold` 1 = the opening replay is running. WONDER writes, FEEL's camera solver rests while it is 1.
- Functions one track offers another are called only behind a check: `typeof lifeBeat==='function'&&lifeBeat('sip')`.

### 0.4 House rules (from the owner)
Phone first (390x844), then 844x390, then desktop. No camera rotate buttons. His character is a guy; no girl-coded options. Mocha is autonomous: player input may only nudge him through `userBias`; never write `G.act`, `G.target` or `G.mode` from input or from a camera, drawing or story feature. Sounds are subtle, near-only and fading, through the existing `sfx`. The three.js loader and the split `#err` texts stay. Never lose or reset a save: new save fields are short, capped, and filled by a `fix` function (copy `f1Fix`, 1692). No new network calls. The look is original, warm "Drizzle & Ember" storybook toon, never a copy of another game's characters, art or look. Targets at least 44 px, text at least 12.5 px, respect safe areas and `prefers-reduced-motion`.
- The dry FALL DAY look is approved by the owner. LOOK may add sky, ridges, water and the wall-foot shade there; the light stays as it is.
- Nothing here is published or sent anywhere by a builder.

### 0.5 Phone budget for the whole plan (PHONE tier)
| | now | after all four tracks |
|---|---|---|
| Draws, follow view outdoors (main + shadow, average per frame) | 460-560 | 380 or fewer |
| Triangles outdoors | 278k-328k | 330k or fewer |
| Draws in a room | 36-65 | 80 or fewer |
| Shader programs after prewarm | 69-70 | 84 or fewer, and 0 new ones during play |
| Extra texture memory | 71 MB today | +6 MB at most |
| New three.js lights | | 0 |
| Save growth after 60 simulated days | | +12 KB at most |
No per-frame allocation in new code. Timers go through `LIFE.every` or `GOV.every`. Every new material goes into `PREWARM.add(name, fn)` with a REAL geometry of the kind it will be used on.

### 0.6 How to check
- `node h/shot.js <dir> <out.png> <hour> <w> <h> "<js>" [waitMs]`, or `require('/tmp/claude-0/s/506499491324/scratchpad/h/lib')` in your own script. At most 3 browsers run at once: always `close()`. Slow frames on this machine are not a finding; judge by counts.
- To reach code inside the closure, make a test copy with one extra line, `window.__ev=x=>eval(x)`, before the `STYLE.hooks` call (as in `look/ideas/proto`). Never ship that line.
- Useful existing scripts: `look/camera/*.js` + `page.js` (5-ray visibility test, trips, doors, trees), `look/code/yaws.js`, `wins*.js` (draw counts), `look/world/lum.py` (brightness), `look/life/run2.js`, `chain.sh`, `an.py`, `rep.py` (34-day simulation), `look/build-perf/prelude.html` + `run.js` (seeded clock for pixel-exact comparison).
- End of every step: `node h/smoke.js <dir> 13` at hours 1, 9, 15 and 21 with zero page errors; one shot each at 390x844, 844x390 and 1280x760; load `look/menus/save14a.json` and `look/life/B8.save.json` and confirm nothing is lost.
- Write one line per finished step in `PROGRESS-<TRACK>.md` beside your copy. If a check cannot be met, say so there with the number you got; do not lower the check quietly.

### 0.7 Who owns what
| Track | Owns (function, v19 line) | Must not edit |
|---|---|---|
| LOOK | `PAL.grass.winter` 440 and `SEASONS.winter` dots 2170 (those tokens only); renderer wrapper after 2184; `tierDrop` 2391, shadow clock 2398-2459; `skyMat` 2537-2541; `post` 2544-2560 and the grade hook 6416-6418; window patch `PATCHI.w` 2715-2716; `waterMat` 2731-2732; `roadMat` 2735; the lake mesh in `park()` 3874; `POOLS` use 4040-4047; `autWalkM` 4094; `autHerrM/autSlabM/autSett2M` 4156; `autSkyMerge` 4318-4330; `polTreeCols` 4582; skyline and cones 4951-4957; `Batcher.addM` 4964; `vegM` 4979; tree loop and drifts 4990-5004; stars, moon, clouds, rain 5307-5317; `updateSky` 6220-6236 EXCEPT its first statement; `b41Sky` 6431-6435; `b41TierTick` 6567; `fsAdapt` 8559-8567; `fsWater/fsClouds/fsRain/fsBend` 8576-8583; winter ground patch 15986-15998 | camera (`camS`, `CAM`, `placeCam`, `CTL`, `b41VO`), Mocha, people, rooms, interface, saves, `updateMocha` |
| LIFE | ghost build 5325-5342; `mGlow/mLight` 5360-5361; `updateMocha` 6857-6880 (pose, arms, blink, glow); face extras and `b29Frame` 8793-8815; home spots 473, `LAYOUTS` 3387-3660; `chibiParts`, face atlases, `FACE_C`, `chibiAnim` 7172-7356; `EMO_TEX` 7277-7290; the `YMAT` line 7555; `lod1Geo` 9335; `b19Frame` first line 9392; `TPROP/PROPV` 9472-9486; `innerMerge` 2912, `rs*` and `RS` 2941-3110; glow shader room test 4032 and 2601; `dollhouse` 3888-3990; `nestApply` 10095; cabin chinking 11928; void colour 15787 | `updateMocha` 6881-6893 (FEEL), `inTarget/inCam/inLeave` (FEEL), `ACTS` text and timers (WONDER), anything outdoors |
| FEEL | `camS/CAM/ZM` 7113-7150; `b41VO` 6554; `updateMocha` 6881-6893 (what fades); `cinema()` marquee 4001-4005; `setCamMode` 7572-7573; `youMove/youStep/updateYou/seatCam/youSpawn` 7807-7936; `placeCam` 7940-7951; pointer code, `STICK`, `CTL` 7977-8100; map 8124-8146 and 5073-5077; `statusText`, `hud` 8147-8154; `renderMe/renderYou/renderCal` markup 8161-8220; `TABS` 8350-8366; pill click 8395; `localReply` fallback 8413-8427 and the same fallback in `txLocalReply`; auto-send 8433, 8434, 8501, 9660; `resize` 8555; HUD slots 8660-8661; `f1Badge` 8891; `whyCard` 8989; `lookOpen/lookClose` 9250-9254; `tkShot` 9634; pop-ups 9884-9990; Moving Day 12928-12956; `inSwap/inLeave/inTick/inTarget/polRoomDist` 15525-15645; page CSS 8-390 and markup 391-415 | the diary tab, Today, chapters, doodle, notes, postcard camera and sit-a-while blocks (all `f5` `f6` `f8` `f9` `f10` `f11` `f12` `f13` `f17` `f18` code), save code, shaders |
| WONDER | saves 2118-2145, 2160-2164, 1067, 1514-1530, 8525-8552; photo calls 7565, 10518, 12916; `ACTS` lines 551-629; `gearScore` 911; `HANGOUTS` 1163-1230; Wendell 1337-1360; bonds 1545-1556; moods 1618-1630; `consolidate` 1669; catch-up 1706-1716 and 6190-6199; wants and nest 1753-2096; market door 4868; `bumpInterest` 5958; `localOutcome` 5991-6014; `arrive/finishAct/thoughtEntry` 6795-6810; `travelWatch` 6822; `W_LINES` 6963; return lines 8532, 8658, 8847; Dispatch 8968; `tChatStart` 9493; lights-as-story 10186-10275; `musCallIn` 13357; council 14292-14301; and ONE token of `updateSky`: its first `new Date()` | shaders, camera, interface layout, meshes of Mocha and people |

---
## TRACK LOOK

### LOOK-1. Make room, then fix the light
**Goal:** cut the drawing work by about a third, then make winter noon, rainy evenings and lit windows look right.

**A. Speed first (all GATE).** Get a pixel baseline before you start, using `look/build-perf`.
1. *One shadow draw per object* (code-7). After line 2184: wrap `renderer.renderBufferDirect`. When `scene===null` and a group is passed, draw the whole geometry once per object and skip its other groups:
```js
const rbd=renderer.renderBufferDirect;let pxLast=null;
renderer.renderBufferDirect=function(c,s,g,m,o,gr){if(s===null&&gr&&pxWhole(o)){if(pxLast===o)return;pxLast=o;return rbd.call(this,c,null,g,m,o,null)}pxLast=null;return rbd.call(this,c,s,g,m,o,gr)};
```
   `pxWhole(o)` is true only when `o.material` is an array and none of its materials is hidden, transparent, or `opacity<1`. Cut-open walls keep today's path.
2. *Calmer shadow clock* (code-8). In `shcPose` drop `body.rotation.z` and `body.scale.y`. For Mocha in `shcOne` ignore height changes under .25. In `shcTick` use `hz = steering ? 20 : 10` in place of `30 : 15`, but 20 when his speed is over 5.
3. *Merge still pieces* (code-9). `pxMerge(root, skip)`: group visible plain meshes by material + castShadow + attribute list, bake them relative to root, remove the originals. Run once after the build for the home exterior, `petstore.inner` and `nursery.inner`. Never merge: `p.shell, p.roofShell, p.tower, p.hideW, p.walls, p.fadeX, screenGlow, h.rp, spkObj, petstore.display`, doors, anything animated or tapped, or anything with `userData.uv/you/castId`. Small indoor goods get `castShadow=false`.
4. *One sign mesh* (code-10). In `Batcher.addM` line 4964: `const k=key==='sign'?'sign|0':key+'|'+...`. Leave the separate market sign mesh alone. Check `w1Chunk`.
5. *Whole shop walls* (code-11). For each shop build one mesh per material from its 4 wall boxes (4 meshes instead of 15 draws) as `p.whole`. Swap without touching the wall code: once per frame, before the render, a shop is "whole" when `op>=.999`, `occH===0`, it is not `IN.P`, and all wall boxes are `visible`. Whole: show `p.whole`, put the wall boxes on layer 1 (`layers.set(1)`), and let the raycasters that need walls enable layer 1. Not whole: hide `p.whole`, boxes back to layer 0 in the same frame. Same materials, so no new program.
6. *Prewarm the finds for real* (code-13). `PREWARM.add('b35:finds')` must hand over a real `b35find` geometry (attributes position, normal, uv, ao, color; instanced with instance colour; `receiveShadow` false).
7. *A way back from the blur* (code-12). In `fsAdapt`: when the last 20 s ran at 95% or more of the cap and `GOV.p95` is under 60% of the frame time, raise the pixel ratio by .25 up to `tierPR(TIER.n)`, at most twice a session, then rest 60 s if a new drop follows. Do not count the first 15 s after boot or 4 s after a mode or room change (`adaptRest`). `b41TierTick` must not move Auto to LOW until two drops have happened AFTER the 15 s boot rest, and a successful raise subtracts one drop.

**B. Light (world-1).** Values from `look/world/patch.py` section D, slightly calmer at night so the lamps stay the heroes (the owner's market picture is few warm lights on deep darks).
- `PAL.grass.winter` `#EEF3F9` to `#D3DAEA`; winter dots to `['176,190,222','226,234,250']`.
- New post uniform `pxK`, one line after the `gkL` line: `float pY=max(dot(col,vec3(.299,.587,.114)),.002);col*=(1.+pxK)/(1.+pxK*pY);col=mix(col,vec3(1.),max(0.,max(col.r,max(col.g,col.b))-1.)*.5);`
- `pxK = IN.on ? 0 : .55*night + .25*wet*night + .22*wet*day + (winter ? .10*day : 0)`.
- Night fill, in a sky hook that runs after `b41Sky`: `hemi.color.lerp('#8FA0EE',.55*night)`, `hemi.groundColor.lerp('#4A3E58',.5*night)`, `hemi.intensity*=1+.12*night`. Winter day: `hemi.intensity*=1.10`, `sun.intensity*=.86`.
- `b41Sky` road darkening `.22` to `.10`.
- If the darks band on the phone tier, turn on the existing `dith` uniform.

**C. Windows that glow honey, and light on the pavement (world-6).** Patch section E: in `PATCHI.w` compute `we=wl.rgb*wid.g*winOn*variant; wk=clamp(max(we)*1.25,0.,1.); diffuseColor.rgb*=1.-.88*wk; we*=1.55/(1.+.62*max(we));` darken the rim by `vec3(1.08,.80,.50)`; `totalEmissiveRadiance*=2.*we`. Section L: two stretched pools per shop front through `poolAddM` (colour `#FF9A48`, scale `w*.27` by 2.7, 1.9 in front of the wall), set once a second to `.62*night` while the shop is open, times `STYLE.sx.po`. Stop at `POOLS.N-6`.

**D. Two plain mistakes.**
- Green lawns in snow (world-10): new uniform `gsW=SEASON.snowy?1:0` in the winter ground patch, `gsC=(gsA<-.5?max(gsK,gsW):gsK)*gm*...`, lawn colour `vec3(.83,.85,.92)`, and call `w3VcFlag()` whenever `SEASON.snowy`. Check the for-sale lots as well.
- Autumn trees in July (world-11): first line of `polTreeCols`: `if(SEASON_KEY!=='fall')return 0;`

**Settles:** world-1, world-6, world-10, world-11, code-7, code-8, code-9, code-10, code-11, code-12, code-13.

**Accept**
- Main draws averaged over the nine spots of `look/code/yaws.js` are at least 25% lower than base; shadow draws per redraw at least 45% lower. While Mocha travels, the shadow map redraws in at most 1 of 2 drawn frames at 30 fps; while he stands, at most 1 of 3.
- With only part A in, seeded shots of 6 spots differ from base by more than 16 levels in fewer than 0.5% of pixels. A shop fades, cuts open and closes with no flicker frame (20 consecutive frames saved).
- Interface hidden, 390x844, Dec 22 13:00 clear: under 5% of park pixels at 250 or more (now 38%), under 8% at the station (now 46%).
- Rain 18:12 at Mocha's house: median brightness 48 or more (now 32), at most 30% of pixels under 40 (now 56%). Clear 21:00 street: median 62 to 82 (now 45), brightest 0.5% still 225 or more.
- Station at 17:00 and 21:00: under 2% of shop-window pixels have all three channels at 245 or more; at 13:00 the panes match base within 3 levels.
- `#fall`, 13:00, dry: average difference from base 2 levels or less.
- Dec 22 and Jan 20 at (55,-5): under 2% green pixels on the lawn. July 10 in the square: no orange crown.
- 0 programs compile after prewarm on the first walk.

**Phone budget:** draws go down by 100 or more; +0 triangles; +0 programs (existing ones change); memory +0.3 MB.
**Risks:** a merged piece that later moves or hides (skip list, then test the home cut-away, tower hide, decorating and pet-shop taps). HIGH and ULTRA copy the post shader at run time: check both show `pxK`.

### LOOK-2. A sky, a far shore and living water
**Goal:** every street ends in lit clouds, layered snowy mountains and water that carries the sunset.

**Build** (sections A, B, C, K of `patch.py`, with one change: clouds are painted, not noise. In the prototype the noise bank formed one odd blob, see `shots/world-pJ-street-clear-17.png`.)
1. *Bent horizon.* In a wrapper of `fsBend` (runs after the camera is placed, so `placeCam` stays untouched): `h=max(1.5,camera.y), b=BEND.x, f=BEND.y, D=sqrt(f*f+h/b), an=(h+b*(D-f)^2)/D`. Pass `sH=-an` to the sky. All sky art is measured upward from it.
2. *Sky shader, still one draw.* Replace the fragment shader of `skyMat`: vertical gradient; a warm glow at the sun or moon direction (`pow 5` and `pow 40`, plus a small disc); clouds from ONE baked 1024x256 texture (red = shape, green = lit side, blue = thin high streaks); stars from a hash, fading in from .06 rad above the horizon. At most 4 texture reads, no loops, no noise functions.
   - Bake at boot with `seeded(4107)`: 9 separate cumulus around the full circle, each 60 to 150 px wide, flat base, 7 to 13 round puffs in a dome, lit side = the same puffs moved up-left by .2 radius and shrunk to .86. Leave clear sky between them; the widest may cover at most 40% of a phone's width. Draw at x-1024, x and x+1024 so there is no seam.
   - Two scrolling layers: near bank .06 to .17 rad above the horizon (that is what a phone frame shows), far bank at half size .03 to .09. High streaks .22 to .60 so looking up is good too. Overcast weather blends toward a soft even layer.
   - Colours: lit `mix(sky bottom, #FFFFFF, .72)` by day, peach `#FFB46A` at sunset, `#8C90C8` at night; shade from the sky top. Use `hourAt(STYLE.sx.vt||Date.now())` for the hour, not `B41.h`.
   - `skyDome.renderOrder=6`, ridges 5, so only visible sky pixels cost anything. Hide the old cloud mesh and the old stars. Keep the moon mesh with its phase, but place it 560 units from the camera, .18 rad above the bent horizon, toward (-.86, -.42), scale .9, lit cream `#FFF1D0`.
3. *Ridges, one ring mesh, one small shader.* Radius 600, three layers: the Olympics (tallest toward the west, snow facets with a zig-zag lit and shaded side), a mid ridge, a near ridge with fir teeth. Haze fades each foot. Each frame: position = camera, `y=camera.y-an*600-2.5`. Snow turns peach at sunset. At night 30 to 50 tiny warm dots on the near ridge (hash on azimuth), times `STYLE.sx.po`, so the far shore looks lived in. Hide the nine cones and `autSkyMerge`'s cone meshes. Colour the northern skyline from the mid ridge lerped .42 to the fog. Keep Rainier (`p_mtn`) as it is.
4. *Water.* `PATCH.push({id:'sea',...})` on `waterMat` and on Cedar Lake: fresnel `pow(1-V.y,2.2)`, deep teal to sky reflection, two scrolling dash bands that fade out by 90 units, foam only where `-.6 < (-63.1-w.x) < 9`, a glitter path toward the sun. It shares the sky's uniform objects. In snowy seasons the lake is ice instead: a 256 px painted map (pale blue, soft white blooms, 13 crack lines), no `sea` patch.

**Settles:** world-2, world-3, world-4.

**Accept**
- Default walk camera, 16 directions, 13:00 clear: clouds cover 12 to 45% of the visible sky on average, and no single connected cloud is wider than 60% of the frame. At 21:00 clear at least 25 stars are visible in a west-facing frame.
- Waterfront at 17:00: average hue of the water within 35 degrees of the sky just above the horizon (now a hard blue under pink). Dec 22 lake: no pixel with blue saturation above .45.
- No gap between ridge foot and ground at camera heights 1.6, 4, 10 and 20 in 16 directions. No floating triangle anywhere.
- Six before/after pairs at 13:00, 17:00, 21:00 on phone and 1280x720, viewed by eye. Also `#fall`, `#spring`, `#summer`.
- Draws at Main Street noon at most +3 against LOOK-1; +3 programs, all prewarmed; +7k triangles; +1.4 MB texture.

**Risks:** very wide desktop views show more sky: check 1280x720 for repeats. Alpenglow lines and postcards use `p_mtn` and `p_snow`: keep those lists alive.

### LOOK-3. Rain you can feel, fog that hides, trees that carry snow
**Goal:** weather changes the whole picture, winter trees look like trees, and buildings stand on the ground.

**Build**
1. *Rain* (world-8, section I). Same 1600 points, spawn box +-15 by 18 high (wrap 18 in `fsRain`), 32x64 texture with a 2 px streak, size 2.1, and in the vertex shader `gl_PointSize=min(size,140.)*smoothstep(1.5,5.,depth)`. Snow keeps its own size and the wide box. Keep the room clip flag `rclip`.
2. *Wet streets* (section N). `PATCH 'wr'` on `roadMat, autWalkM, autHerrM, autSlabM, autSett2M`: `mix(color*(1.-.18*wet), mix(skyBot,skyTop,.35), wet*clamp(.05+.62*fr+puddle*(.16+.3*fr),0.,.85))`. Off in snow and indoors.
3. *Real fog.* A sky hook eases one amount over about 6 s: fog 1, rain .28, snow .34, otherwise 0. Near to `4+.75*effDist`, far to `62+1.1*effDist`. Pull sky, cloud and ridge colours to `#D3DBE2` by day and `#4A4F78` at night. (The ridges ignore three.js fog, so they must be pulled by hand.)
4. *Firs with snow on them* (world-7, section F): caps `y+H*.37`, radius `R*.87`, height `H*.70`, `#E9EEF8`. Same triangles.
5. *Bare maples*: 5 main branches with 2 twigs each through `TB.addM`. Snow lies ALONG the branches: long thin caps (`smallPuffG` scaled `.42*length, .10, .16`, turned to the branch, resting .07 above it, from 30% to 90% of its length). No round discs at the tips: in the prototype those read as mushrooms (`shots/world-pC-fol-station.png`). Use a NEW `seeded(7351)` for every extra random call; the prototype reused `RT()` and turned firs into maples.
6. *Drifts*: the 90 flat ellipses become low mounds (`smallPuffG`, height .22 to .5, `#D9E0F0`), kept 9 units off roads.
7. *Standing on the ground* (world-12, section G). `PATCH 'k'` on toon materials, steep faces only: `vec3(.66,.62,.76)` at the ground, 1 at 1.9 units, `vec3(1.10,1.07,1.02)` near the eaves. Skip anything with `userData.rim`, the ghost, and water. Check upstairs rooms.
8. *See-through window for thin things only* (world-12, section J): `PATCH 'p'` on `vegM` and `PBM.sign`. FEEL's new camera handles buildings and tree trunks, so do not flag `PBM.vc` or `PBM.win`. 4x4 ordered dots, radius 1.9 units, fading from 45%. Off indoors and on LOW.
9. *Snow sparkle*: in the winter ground patch, `step(.997, hash(floor(xz*14.)))` times a view-angle flicker, by day and under lamps.

**Settles:** world-7, world-8, world-12.

**Accept**
- Street at 18:00 in rain: rain on against rain off changes 0.6 to 4% of pixels by more than 12 levels; no streak taller than 140 px; none inside an open room.
- Wet road at 17:00: far road is at least 1.25 times as bright as the road at his feet; dry road unchanged within 2 levels.
- Fog at 15:12: the peaks differ from the sky by less than 6 levels; contrast of a building 60 units away is at least 40% lower than in clear weather; Mocha and the walker stay crisp.
- Fir close-up: 25 to 55% of crown pixels are snow, and no speckle over 10 frames of a slow orbit. Tree positions, kinds and `NAV` are identical to base (dump `trees` and compare).
- Bare maple at 5 units: the outline shows at least 8 separate branch tips.
- First shower, first fog and first snow of a session compile 0 programs.
- +0 draws, at most +25k triangles in snowy seasons, +4 programs, all prewarmed.

**Risks:** `discard` costs phones: two materials only. The `k` patch touches the approved fall look: show a fall before/after sheet and halve its strength if the walls look dirty.

---
## TRACK LIFE

### LIFE-1. Mocha comes alive
**Goal:** the star of the game has a solid little body, uses his hands, sits, sleeps and bathes for real, and moves like the best-animated thing in town.

**Build** (prototypes: `look/people/proto.js`, `proto2.js`; pictures `shots/people-q-sheet.png`, `people-z-sheet.png`)
1. *Body* (people-2 and world-5 are one job; use this recipe only).
   - Vertex colours on `ghostGeo`: y -.5 `#CFD2F0`, y .12 `#F1EFFA`, y .62 and up `#FFFDF8`. Material colour `#EFEDF6`, `vertexColors:true`. Arms get a constant .97 colour attribute (a missing one draws black).
   - `transparent:false, opacity:1` outside fog.
   - `PATCH.push({id:'gh', test:m=>!!m.userData.ghost})`: `gf=1.-abs(dot(normal,view)); light=min(light,1.); light*=mix(vec3(1.),vec3(.78,.78,.93),smoothstep(.42,.98,gf)*.7);` back faces times `vec3(.66,.66,.86)`.
   - All brightness numbers in one table so they can be tuned after the merge: `const moL={day:.12,night:.30,inDay:.24,inNight:.30,ptDay:.04,ptNight:.80}`. Emissive outdoors `day+night*nightAmt`, own light `ptDay+ptNight*nightAmt`; indoors keep his light at `.3+.6*nightAmt`.
   - Arm outlines (same sphere, back side, `#3A3350` at .55, scale 1.13). Eyes: z .53 to .475, `rotation.y=side*.36`, inner scale z .42.
2. *Cheeks and mood signs* (people-14). Remove `b29Bl`; the two base cheeks share one material with opacity `.55+.4*bl` and scale times `1+.18*bl`. Keep writing `B29V.bl`. Replace the emoji sprite by the hand-drawn bubbles: `emoteB18(mocha,id,2.5)` with heart, note, sparkle, zzz, sweat, ?.
3. *Things in his hands* (people-1). Table `moP` of `[regex on act.doing or fx, prop, left hand, right hand]`: read|book = book; latte|tea|cocoa|coffee = mug; cook|bak = pan; paint = brush and palette; writ|research|calendar = pencil and pad; arcade|computer = both hands forward, tapping; grocer|market = basket; fish = rod; plant|garden|water = watering can; music|record = swaying hands. Build each once with `mergeParts` on `CHIBI_MAT`, parented to `body`, hidden until used. Turn the book so the cream pages face him.
   - Hands: book `[-.36,.1,.6] [.36,.1,.6]`, prop `[0,.14,.74]`; mug `[-.2,.2,.62] [.2,.2,.62]`; pan right hand `[.34,.1,.62]`, prop `[.32,.12,.98]`; brush `[-.46,.1,.52] [.42,.32,.6]`. Ease with `min(1,dt*8)`.
   - Small motions: mug to the mouth every 6 s with half-closed eyes, pan flip every 5 s, page turn every 8 s, brush dabs.
   - Order when two want one hand: phone, bike, worn hand item, shift apron, then these.
   - Facing: add a yaw to the home, cafe, studio, arcade and bookstore spots; turn him three-quarters between the object and the camera, never more than 1.1 rad away from the camera.
4. *Furniture used for real* (people-7). By slot name, not position. Seat: `body.scale` to (1.1,.82,1.1), drop .12, calm hem. Bed: lie along it (`rotation.x` to -1.15, yaw = bed yaw, head on the pillow) under one quilt mesh that breathes `1+.04*sin(t*1.4)`; the same on his blanket nest. Bath: in the tub, only head and arms out, a foam disc of 12 merged balls, 3 bubbles from the wisp points. Cafe `table` to `[-1.5,2.3]`; home desk with the chair pushed back.
5. *Spring and habits* (people-9). A squash spring (kick -1.3 on start, -1.8 on stop, stretch `1+.05*speed/8`), applied in `updateMocha` before `b29Frame`. Hem trails by `.12*v` on the bottom ring and `.05` on the next. Blinks every 2.5 to 6 s, 15% double. Every 6 to 12 s when idle, picked by mood: glance left or right (eyes first, then .3 rad), a yawn, a small hop, a sway, a look at the camera with a blush. A .15 s dip before he sets off. Tune together with today's forward lean (up to .3 rad).
6. *lifeBeat(k)*, a hoisted function for WONDER: `'sip','page','look','stretch','wave','warm','hum'`, each 1 to 2.5 s, pose only.
7. *White ghost, white fog* (ideas-6). `moFog` eases over 6 s to 1 when the weather is fog and he is outdoors. Body opacity 1 to .12 (switch `transparent` on only while it is above 0), outlines to .06, no cast shadow, blob off. Eyes, cheeks, hat, scarf, mug, phone and props stay solid; `mGlow` up by .15. Full opacity within 3 units of the walker and when he is the one you talk to. Lines, at most one per foggy day each: keepers greet the hat ("morning, hat"), Wendell talks to the wrong spot and then the right one. First time, one diary line: "Nobody could find me today. I was right there."

**Settles:** people-1, people-2, people-7, people-9, people-14, world-5, ideas-6.

**Accept**
- Dec 22, 13:00 in snow, front view: under 5% of body pixels at 248 or more (now 75%); lit side median 205 to 240, shaded side 160 to 205; his outline is closed all round. Dusk, 21:00 and all 11 moods: one sheet, still clearly white, never grey or lilac.
- Profile: no eye pixel outside the outline and no arm visible through the body.
- 12 activities on one sheet: each shows the right prop, both hands within .12 of it, face within 1.1 rad of the camera.
- Bed, bath, couch, desk: no body part passes through furniture (sheet from the room camera).
- Over 60 s idle: at least 4 different habits; blink gaps vary by more than 1.5 s.
- `G.act`, `G.target`, `G.mode` are never written (search your block). `__mocha.weather('fog')` outdoors reaches opacity .12 in 6 s, indoors returns to 1; a tap on him still works.
- At most +4 draws (2 arm outlines, 1 prop, 1 quilt or foam) minus 3 removed; +1 program, prewarmed; +6k triangles.

**Risks:** `miniGhost` merges `ghostGeo` and ignores the colours: look at the cemetery ghosts once. LOOK-1 changes winter light at the same time: after the merge re-measure and tune only `moL`.

### LIFE-2. The people of the town, lighting only (CHANGED by the coordinator, Dec 23 08:20 UTC)
The owner asked for characters that are "better, more developed and detailed", so the LOOK OF EVERY CHARACTER (townsfolk and the owner's guy) is now a full redesign by a separate team in another copy (`b/char`). In this track build ONLY this:
1. *Night indoors* (people-5). `b19Frame`: `ni=nightAmt*(RSV.on?0:1), k=(RSV.on?.92:1)+.55*ni`, emissive from `ni`; `.98` in rooms without a hearth or after closing. Line 7555: when `RSV.on`, base 1.0 in place of 1.16 and a third of the warm tint.
2. *The guy's hands* (people-15, second half). On `youGesture('read')` show `TPROP.book` on his right arm; on `'photo'` a small phone box (`mergeParts`, `YMAT`).
DO NOT TOUCH: `chibiParts`, `youParts`, `faceAtlas`, `faceAtlasGuy`, `FACE_GUY`, `faceGeo`, `FPATCH`, `chibiRig`, `chibiAnim`, `lod1Geo`, `mergeParts`, `chRecolor`, `makeYou`, `makeChibi`, the look tables (KEEPERS, CAST_NEW, CAST, B38SP). Aprons, eyes, shapes, hair and clothes all belong to the other team. This step should be short.
**Settles:** people-5, people-15 (hands).
**Accept:** Wendell by his fire at 19:00: under 2% of head pixels all white (now 17%), cardigan hue within 12 degrees of its daylight hue, the guy's hair still brown. Cafe, Town Hall and lantern shop at 20:00: faces median 90 or more. +0 draws, +0 programs.

### LIFE-3. Rooms you want to stay in
> **MOVED (coordinator, Dec 23 09:35 UTC): this whole step is being built on another machine right now and will be merged later. Do NOT build it here. If this is your step: write "moved" in PROGRESS, run the smoke check of the file as it is, copy it to snaps/ and return at once.**

**Goal:** the weather comes in through the windows, the plain shops get dressed, and nothing floats.

**Build**
1. *Floating trim* (people-4). In `rsWainscot` and `rsCrown` put each side's boxes in their own group, merge each into one mesh, mark it so `innerMerge` skips it, and push `[mesh,'x',-1]` or `[mesh,'x',1]` onto `p.walls` AFTER `rsWalls` has run (it reads `p.walls.slice(0,3)`). Same for side-wall frames and sconces.
2. *Fire on the doormat* (people-6). The room test already exists in the glow shader: change `+.5` to `-.05` for both axes at 4032 and in the second shader at 2601. In `nestApply`, remember the glow numbers of the desk, table and lamp and set them to 0 while the starter home does not have those pieces.
3. *Living windows* (people-8). One shared 128x192 canvas texture, redrawn 6 times a second only while `IN.on` (once a second on Battery saver): sky by hour, fir and roof outlines, then the real weather (12 rain streaks and 6 sliding drops; slow snow; moon and stars; fog). Use it on Mocha's two window planes (keep the arch shape) and on one merged glass mesh per room in place of the flat `LIT` glass. Plus one merged, soft, four-pane light patch on the floor per room, additive, leaning away from the wall: warm at sunset, pale grey in rain, `INT.moonShaft` at night, strength .12 to .25.
4. *Dress the plain rooms* (people-10), in this order: grocery, petstore, records, nursery, studio, arcade, evergreen, lantern. Short `RS` entries from existing parts, following the owner's own room rules: three layers on every wall, one hero on the door axis, 3 to 6 lights, one cream surface, 2 or 3 small accents repeated.
   - grocery: cream bead walls, honey plank floor in place of white tile, `fxGlobe3` row, produce crates as the hero. petstore: bead walls, `rsArchWin`, hanging baskets, the pets lit. records: walnut walls, two `fxCone`, gig-poster frames, listening corner. nursery: bead walls, `rsArchWin`, planters. studio: bead walls, pinned sketches (`rsFrame`), `fxBulb` row, north window. arcade: plum dado walls, a neon strip in the LIT batch, starry carpet. evergreen: plank walls, tool wall, one rug. lantern: plum walls, many small glows.
   - No floor lighter than `#D8CBB8`. Run `layoutLint` so walk paths stay clear.
   - Cabin: chinking `#3a2e26` to `#CDB79A`; fire lit in the evening, otherwise stacked logs with a faint ember.
   - Give each hanging lamp its own merged mesh (at most 6 per room) in `p.pend=[{o,x,y,z}]`. FEEL hides any that comes closer to the camera than 40% of the camera distance.
5. *The dark above the walls* (people-12, second half). `INT.voidC` becomes a gradient, umber `#2C1F18` up to `#1A1210`, with 8 faint dust points, so it reads as shadowed rafters. Keep the middle of it plain: WONDER's dream uses that space.

**Settles:** people-4, people-6, people-8, people-10, people-12 (the void; the framing is FEEL-1).

**Accept**
- Bookstore armchair, Wendell's, cafe, library, thrift: from 5 standing spots each, no trim pixel belongs to a hidden wall (list visible meshes whose wall is hidden: 0).
- Wendell's doormat and the starter home at 19:00: no glow point drawn outside the room rectangle (use the probe near base line 16365).
- Mocha's bedroom window at 13:00 clear, 18:00 rain, 21:00 snow and 23:00 clear: four clearly different pictures, and a visible light patch on the floor in at least three.
- Grocery and pet shop at 13:00: under 4% of pixels clip in red (now 28% and 18%). Day and night sheet of all 13 rooms: no bare wall longer than 2.5 units in the first phone frame.
- Room draws 80 or fewer in every room; +1 program at most, prewarmed; +0.5 MB texture; window redraw under 1 ms.

**Risks:** pushing onto `p.walls` before `rsWalls` repaints trim as wall. `tkShot` skips `p.walls`, which is what we want.

---
## TRACK FEEL

### FEEL-1. A camera that always sees them
**Goal:** the camera never sits inside a shop, tree or roof, keeps Mocha big and in view, and leaving a shop just works.

**Build** (tested code: `look/camera/c5.js`, `a4lead.js`, `e4.js`, notes sections 1 to 10)
1. *Doors* (camera-1, code-1; one fix, not both). In `inLeave` save `const y0=camS.yaw` first. Walk branch, `q.dir==='out'`: `CTL.h=ctlN(y0);camS.yaw=CTL.h;CTL.p=camS.pitch=.36;camS.dist=7`, so the camera stays in the street looking at the shop front. In `inSwap`, before `ctlRelease`, keep the stick angle `a=atan2(JOY.x,JOY.y)`. When `IN.lock` clears and the stick is still held: `CTL.bOn=1; CTL.ba=a; CTL.lt=1; CTL.lay=CAM.cur; CTL.bas=ctlN(H-a)`, with `H=atan2(nx,nz)` when leaving and `atan2(-nx,-nz)` when entering (the door normal points outward).
2. *One boom for both views* (camera-2, camera-3). `flBoom(ox,oy,oz,dx,dy,dz,D)`: ray from the chest against every `FOOT` box (height +1.2, cabin included), every tree crown (cylinder radius `1.9*s`, maples `2.2*s`, from `1.1*s` to `8*s`), and extra boxes: market stalls, notice board, gum wall, ferry ticket booth, station canopy, fountain. Pure arithmetic, no raycaster, no allocation.
   - Distance = first hit minus .35, at least 3; in fast (12/s), out slowly (2.5/s).
   - At 5 Hz choose the cheapest of yaw 0, +-.35, +-.7, +-1 and pitch +.35 by `metres lost + 4*|yaw| + 4*pitch`. This replaces `ctlOcc`.
   - Walk view: keep the half-second pause after a look drag. Follow view: yaw eases at 1.2/s, holds until he has moved more than 3 units, and rests 6 s after any drag. It must work with `ctlTick`'s early return: call it from `placeCam`.
   - When a shop fades because it is in the way, also hide its `inner`, lamps and door wreath. Where no angle helps (station departure board, ferry queue, wheel, film seat), fade the canopy or booth roof while he is under it and show the open side of the gondola. Never move his spot or his act.
   - Rest while `STYLE.sx.hold`.
3. *Nothing left behind* (camera-13). In `cinema()`: `p.fadeX=(p.fadeX||[]).concat(mm)` plus both rows of bulbs. Then test every place with `occH=1` and add any opaque mesh above y 3 that stays visible.
4. *Look ahead* (camera-4). Follow view aims at `G + lead`; `lead` eases at 1.8/s toward velocity times .62 while he travels, else 0. Reset on mode change, room change and jumps over 8 units.
5. *Closer, lower, clear of the button* (camera-6, world-9). Default follow: distance 13, pitch .54 in portrait; distance 10 in landscape. Use the same numbers in `inLeave` and as the fallback in `setCamMode`. Save `camS.fol` from `CAM.base` when a layer is active. In `b41VO` use `.56` in place of `2/3` in portrait. If a roof is within 2 units of the camera, ease the pitch up to .68 and back.
6. *A view that breathes* (camera-15). Follow view, no layer, no input for 20 s: travel 14; settled in an activity 11 at pitch .48; bench, water or sky 15 with what he looks at in the top half; asleep 10. Ease at .6/s. When settled, a sway of +-.06 rad over 24 s (not with reduced motion). Any drag or zoom hands it back until he next changes place. Always through the boom.
7. *Rooms* (camera-9, people-12). Last wrapper of `inTarget`: `lx=s.x-(s.z-t.z)*tan(IN.yo)`, clamped to `+-(w/2-.4)`, so he stands on the centre line. Portrait: `POLR.pit.p=.8`, `polRoomDist` base 11.5. Mocha's house needs its own check: its void was still large. For the first 2.5 s after entering, if someone is inside more than 3 units to the side, shift the target up to 45% of the gap (at most 3 units) toward them, then ease back once you move. In `resize()`, with a room open, set distance, pitch and range again, then `inSnap`. Hide lamps in `P.pend` nearer than 40% of the distance, if LIFE provides them. Leave landscape numbers alone.
8. *Seats, first steps, talking.* `seatCam` starts from the composed frame of the sit-a-while block when there is one: `typeof r9Frame==='function'&&r9Frame(s)`; for the cabin's rainy nook put the camera inside the room (camera-10). First walk of a session: stand at (40,61.5), camera yaw `PI+.65`, pitch .3; on a covered porch blend toward pitch -.25 and distance 4.5 (camera-11). `tkShot`: skip Mocha only when he is the one you talk to, and add a penalty of 3 to angles where he stands within .9 of the line to a head (people-11).

**Settles:** camera-1, camera-2, camera-3, camera-4, camera-6, camera-9, camera-10, camera-11, camera-13, camera-15, code-1, people-11, people-12 (framing), world-9.

**Accept**
- Real touch, stick held 7 s at every shop door and the cabin, in and out (`look/camera/i1.js`): the place changes exactly once, and he ends more than 3 units from the door.
- 236 street views: hidden in 8 or fewer (now 28); the camera point is never inside a building.
- All 122 activity spots: hidden on 4 or more of 5 rays at no more than 4 of them (now about 15).
- Four trips of `a4.js`: off centre in at most 8% of samples (now 37 to 55%), under the button in at most 5%.
- Mocha is 68 px or taller at the default follow view in portrait (now 50). Leaving the walk view after he was indoors brings back 13, not 13.4 at the room's angle.
- Entering cafe, records, cabin, library and Wendell's: x between 165 and 225 of 390. Rotating the phone inside a room gives the same size as entering fresh, within 5%.
- No visible pumping: walking a tree row, camera distance changes direction at most once a second.
- 0 draws, 0 programs, 0 allocation per frame (heap flat over 60 s); solver under .2 ms per call here.

**Risks:** follow and walk share `camS`: test every CAM layer (talk, look, decorate, sitwhile, dream, moving) pushes and pops cleanly.

### FEEL-2. Walking feels good, and the screen is calm
**Goal:** he slides, speeds up and turns naturally; fingers do what they mean; the walk screen drops from 19 pieces to about 8.

**Build**
1. *Slide* (camera-5): replace `youMove` with the tested fan version in `look/camera/notes.md` section 5. Turn him toward the direction he really moved.
2. *Weight* (camera-12): `sp = m<.8 ? 5*m/.8 : 5+4*(m-.8)/.2`; a velocity that eases 14/s up and 18/s down, instant on turns over 120 degrees; the same in `youStep`. Runner icon on at 6.2, off at 5.4. Leg swing from real speed. Lifting the thumb must stop him within .2 s (the owner's rule: lifting always stops him).
3. *Door magnet* (camera-14): when blocked within 1.8 of an unlocked door he faces (dot over .6), slide him along the wall to within .5 of its middle at up to 5/s. A locked door says "closed, opens ..." once.
4. *Soft people* (people-15): after a step, for visible people within .75, push HIM out by `(.75-d)*.6` if `youFree`; they squash a little and look at him, at most every 3 s. Never within 1.2 of a door, and never if he has not moved for .5 s.
5. *Fingers* (camera-8, camera-7). A second finger within 350 ms of the stick finger is undecided for up to 300 ms: separation changing by more than 18 px in opposite directions (dot under -.3) makes it a pinch; otherwise stick plus look. Stick taps count up to 450 ms, long presses 600 to 2500 ms, like the right half. A drag of more than 12 px that starts on a dock button becomes a look drag. If a tap hits a button that covers Mocha or a townsperson, the person wins.
6. *Calm walk screen* (menus-4, camera-7; prototype `proto_hud.js`, `shots/menus-p2-d-walk1.png`). On phones in walk mode keep: status pill, one plain time and weather line, speaker, faint stick, ONE context button, emote button, edge ghost, one 60 px satchel. The satchel opens a 2x3 paper fan: watch him, text him, map, his book, coins, pockets. Badges for texts and stories sit on it. Keep the old elements in the page and move them into the fan, so ids, handlers and hooks still work. On screens at least 761 wide and 521 tall keep today's dock.
   - Context button order: talk, door, sit, shop, note, peanuts, decorate, Go see Mocha; a small dot when there is a second choice.
   - Follow view: `#modeBtn` becomes a 50 px round icon at the BOTTOM of the dock; words only for the first 3 uses.
   - Zoom buttons fade to 30% after 4 s without a touch. No rotate buttons, ever.
   - The radio chip shows two short lines for 4 s when the song changes, then folds into the speaker. The cabin label becomes "Enter your cabin". The first-run hint sits above the text box on one line.
7. *Notices* (menus-10): time on screen `clamp(1500+55*characters, 2500, 7500)`; tap still dismisses; pause while a finger is on it; none in the first 8 s of a session; the last 30 kept in memory and shown as "lately" in the satchel fan's footer.
8. *His pill* (menus-11). No number on the pill. When he has stories, a small paper bubble with three dots floats above his head (or on the edge ghost); tapping it calls `f1Poke`. Tapping the pill opens `whyCard`, with the needs as a small row inside and "hear a story (5 waiting)" on top. Honour a saved `mocha-meters`. Drop "lv 6" from the pill.
9. *Half-typed messages* (menus-7). In the three input listeners: voice text (`inputType` `insertDictationResult`, or 6 or more characters or a space plus a word in one event, not a paste) keeps the 2.3 s auto-send, with a ring filling around the send button and any tap in the box cancelling. Letters typed one by one never send themselves. Rename the setting to "Send when I stop talking".

**Settles:** camera-5, camera-7, camera-8, camera-12, camera-14, people-15 (push), menus-4, menus-7, menus-10, menus-11.

**Accept**
- `look/camera/b1.js` through the real `updateYou`: stuck at most 30% at trees (now 60 to 74%) and 8% at lamps (now 46 to 58%); walls no worse. Tap-to-go: 58 of 60 or more arrive.
- Speed against thumb travel rises with no step over 12% per pixel. After lifting, he moves less than .6 units.
- Every 1.8-wide door entered from .9 and 1.3 units off centre; walking along a wall past a door is not pulled in.
- Fingers at (110,560) and (290,480) pinched: zoom changes by a factor of 1.8 or more and he moves less than .5. Walk plus look with two thumbs still works. All of `test-stick` style freeze cases pass.
- Walk mode on a phone: at most 9 visible pieces (now 19), nothing within 70 px of the character except the context button, every target 44 px or more, `HUD.report()` shows no overlap at 390x844 and 844x390.
- "so i was wondering" typed letter by letter, 6 s wait: not sent. The same words in one dictation event: sent once.
- 0 draws, 0 programs.

**Risks:** other code reads the dock ids: keep them. The owner uses his keyboard's microphone: when unsure, treat it as dictation.

### FEEL-3. Paper you want to read
> **MOVED (coordinator, Dec 23 09:35 UTC): this whole step is being built on another machine right now and will be merged later. Do NOT build it here. If this is your step: write "moved" in PROGRESS, run the smoke check of the file as it is, copy it to snaps/ and return at once.**

**Goal:** a map you understand in a second, a book worth opening, and words that sound like a person.

**Build** (prototypes `look/menus/proto_map.js`, `proto_book.js`; wording tables in `look/menus/notes.md`)
1. *Colours* (menus-12), line 9: `--mut:#6b655b; --teal:#2c736e; --act:#B4482E` (behind white text: send, `.lvl`, `.lbl.home`, Bye). Keep `#e9886b` for fills without text. Smallest text 12.5 px.
2. *Map* (menus-1). Portrait: full-height paper sheet with the piecewise tables `KX/FX`, `KZ/FZ` (streets stay straight; the same table read backwards turns a tap into a world point). Each place = a small building in its own wall colour, a drawn sign and a one-word label at 10.5 px or more. Unknown places in soft circles. No lot codes, no district watermarks. A tap picks the nearest place within 26 px and fills a card: full name, "open till 7pm", who is there, and a 48 px "Take me there". Only that button moves him, by calling the existing handler body (keep the water check, `mapDoorstep`, `YS.spawn`). Ground drawn once to an offscreen canvas; pins 4 times a second. Nudge cafe -11, lantern -11, treehouse +38. Landscape and desktop: same drawings at an even scale. Handle player-made places (`mk1`...) and hidden secrets.
3. *Paper book* (menus-5, the restyle). Page `#F7EBD3`, cards `#fffaf2`, tab strip `#EAD9B8`, edge `#E7D3AF`, ink `#3A2420`, soft ink `#5E4A3C`; Georgia headings; the sheet's title is the page's name; 78% high on phones with the chat bar hidden. Bottom strip of five 54 px tabs, picture over word: Diary, Mocha, Town, You, Settings; the feed keeps its own page (leaf `feed`), opened from a photo strip on Mocha's page. Keep every leaf id (`me, notes, cal, you, set, feed`), `openTab` aliases and the anchors `#resetBtn` and `#b28fr`. Style by CSS only where the new features draw their own content (`#f8`, `#f13shelf`, `.f8*`).
   - Mocha page top: face card (drawn ghost face, mood word, one sentence why, where he is going), "He saved 5 stories for you, hear one", what he loves as chips, what he is working toward, a shelf of paintings and postcards. All empty sections fold into one line: "Still blank pages: pets, decorations, hats. His call."
4. *Letters* (menus-14). Their own leaf in Town, "Letters", as envelope cards; a tap unfolds one. Move `mark as seen` there. `calDot` counts only letters that arrived and are unread, not mail waiting in his mailbox.
5. *Moving Day* (menus-2, menus-3). In `mdClick` for `look`: `MD.next=3` before `mdClose()`; `lookClose` calls `mdOpen(3)` 400 ms later when `YL.from==='moving'`; auto-open also needs `!YL.on&&!popBusy()`; store the step in `S.you.flags.mdS`. Boxes through one helper `mdBoxAt(k)`: local x -2.2, -1.1, 2.0 at z 5.6; send him to local (-4.5,7.6); a soft glow and a bobbing arrow on closed boxes. For Your Look cast one ray to his head on open and try yaw +.5, -.5, +1; add `#mochaPill` and `#sky` to the hide list.
6. *Answers and words* (menus-6, menus-13). Before the filler lines in both reply functions: how to play, help, bored, who are you, where am I, where are you (table in the notes), with one TRUE suggestion from what is open now. Helpers `flPl(n,'chat')` and `flA(name)` ("a pair of" headphones, glasses, antlers). `statusText` in words: "on his way home", "drifting about"; the pill uses two lines, never a cut. Each why-reason gets a full sentence keyed by its id. Times as 10:30pm. "hasn't happened yet" in place of "kept 0". Hide "your name" when he knows it. Merge news lines that differ only by a name. Display only; saved text stays.
7. *Small repairs*: the unstyled "open the sticker book" button; "collect" at least 44 px.

**Settles:** menus-1, menus-2, menus-3, menus-5 (style and Mocha page), menus-6 (answers; the opening card is already in the base), menus-12, menus-13, menus-14.

**Accept**
- Map on day one and on a two-week save, 390x844: every known place has a name, no label covers another by more than 3 px, none is cut. A tap on empty ground does not move him. "Take me there" lands within 6 units of the right door for all known places, never in water or a wall. Landscape and 1280 wide too.
- Every text colour in the panel, pill, chat and cards is at least 4.5:1 (script over computed styles).
- Moving Day by script with the automation flag off: paint, customize, done goes to step 3. "Show me": all 3 boxes unblocked on 4 of 5 rays within 4 s.
- The six questions get their own answer 5 times out of 5. A search of all tabs on `save14a.json` finds no "1 chats", "1 texts", "-> home", "kept 0" or 24-hour times.
- All five tabs, all sub-pages and the diary's month tabs, search, stars and "restore a day" still work.
- 0 draws, 0 programs; map redraw under 4 ms at 4 Hz.

**Risks:** later code inserts blocks at `#resetBtn` and `#b28fr`: keep both elements even if hidden. WONDER hides `#resetBtn` and guards `#freshBtn` by a capture listener: leave those handlers alone.

---
## TRACK WONDER

### WONDER-1. Nothing is ever lost, and his life works
**Goal:** no path can wipe progress, and no bug can trap Mocha, cancel his purchases or stop his day. Every item is GATE (0.2).

**A. Saves**
1. *Two devices* (code-2). Each device keeps a random id in localStorage `mocha-dev`; the account doc becomes `{state,t,dev}`. Remember the `t` last read or written. A page that has had no real input since its last sync never pushes. Before a push, and on resume after 60 s hidden, `get()` the doc (4 s limit; on timeout do not push). If `dev` is another device and `t` is newer: no input here since then, adopt it through the existing `syncRemote` path (with `-bak` and `v2Merge`); otherwise keep the copy with the newer input as the base and union `items, owned, you.album, texts, diary` by id or time. Same doc and API as today, only read more often. Respect the restore marker `mocha-f8-restore`.
2. *Two tabs* (code-3). Tab id plus `mocha-tab {id,t}` written with each save; on a `storage` event from another tab set `save.off=1`, stop pushing, show one quiet bar "Mocha is open in another tab. Tap to use this one." (tap = reload). Clear it when the other stamp is over 20 s old. Line 2143 becomes `LIFE.every(save,8000)`.
3. *Damaged save* (code-4). If KEY exists but does not parse or has no `needs`: copy the raw text to `KEY-broken` once, then try `KEY-bak`, then today's daily snapshot store, before `fresh()`. A shape table at the top of `migrate()` forces arrays and objects and drops broken entries. Boot `migrate()` in try/catch; on a throw keep the raw text, fall back, and never push that session.
4. *Photos* (code-5, code-6). `wdPhotoUp(id)` from all four places that make a photo; after a sync upload the missing ones 2 or 3 at a time, tracked in a small list; remember ids that came back missing. When storage is full, `save()` drops the oldest unpinned, already uploaded photos and retries, up to 8 times; `savePhotos` lowers its budget to 70% after a failure.
5. *Wrong clock* (code-14). End of `migrate()`: clamp `lastSeen, tripLast, careAt, mailT, calT, lastThought` to now; entries dated more than a day ahead get now minus their index. Never touch dates meant to be ahead.
6. *Start over* (menus-8). A capture-phase click listener on `#resetBtn` and `#freshBtn` stops the old handler and opens a paper card: his face, "14 days, 74 diary pages, 2 paintings", a big "keep him", and "say goodbye" held for 2 seconds. Before wiping, `await f8Snap('undo', JSON.stringify(S))` and a second copy under the key `bye`. For 30 days Settings offers "bring back the last Mocha" with a higher `gen`. Hide `#resetBtn` on the Mocha page by CSS; keep the element. "Reset cabin" gets the same hold.

**B. Life**
1. *The market door* (life-1), line 4868: `shut?(doorCan(d,NPC0)||now-d.req<1200||AG.you&&!AG.you.gone&&placeAt(YOU.x,YOU.z)===d.pid&&Math.hypot(YOU.x-d.wx,YOU.z-d.wz)<3?OPEN_A:0)`. Safety net in `travelWatch`: the third drop in a row within 2 units puts him just outside that door.
2. *Acts with no lines* (life-2), 6010: `act.lines&&act.lines.length?act.lines:[...]`; skip the filler line when `act.nb` or `act.fx==='recbuy'`. One try per act in `catchUp`; the `away` handler resets `isQuiet` and still delivers mail, saves and greets.
3. *What he buys arrives* (life-3). In `wantBuy`, after the push: `nestOn()` and placeable, then `nestAddTok([code,v,-1,-1,0,0].join('.'))`; when not live also `arrangeHome`. Remove the double add in `nestShop`. Clothes map to a `WEAR` kind through `acquire()` and `wearItem()`. One-time backfill for paid pieces that never came (newest first, at most 48), marked `S.nest.bf=1`, so the owner gets one lovely unpacking evening.
4. *Sensible shopping* (life-4). Line break before `const hurt=` on 2066. `wantExpose` for `neighbor` and `cabin` uses `shopOf(it)` or drops the item. `wantSee` returns null for things he owns. While a basic need has weight .9 or more, no other want over 15 coins, and one trinket per 3 days. `saveGoal` prefers the first unmet rung. Aim: bed about day 6, stove about day 12, couch about day 18.
5. *Once-a-day owners* (life-11). `catchUp` v2: last slice starts at his real wake time; earlier days get a morning and an evening slice of about 3 hours; each night sets energy to 100 and writes one Rest line with the dream (check for doubles).
6. *Votes* (life-16). Townsfolk petitions gain 0 to 2 seeded signers a day up to 8; `PALS` pairs for Dale and Birch, Pippin and Hank, Marigold and Odalie; Mocha may sign one he likes.
7. *Diary order and whole sentences* (menus-9). Last wrapper of `catchUp` and once at load: stable sort of `S.diary`, newest first, then trim (archive first: `f8Queue`). In `dispatch` cut at whole sentences up to 150 characters; headline = first sentence; no Moments section when there is nothing but the headline.

**Settles:** code-2, code-3, code-4, code-5, code-6, code-14, menus-8, menus-9, life-1, life-2, life-3, life-4, life-11, life-16.

**Accept**
- `look/code/account.js`: phone 900 coins and an item, idle computer hides and wakes: both end with 900 and the item. Both sides played: the union survives. A timed-out read pushes nothing.
- `twotab.js`: 777 coins survive. `trunc.js` and all `fuzz` cases: the same Mocha comes back or the page boots; no dead screen. `quota.js`: the save goes through.
- A real old save run through the shape table is byte-identical apart from new fields.
- Two taps 180 ms apart on either reset button change nothing. Hold, wipe, bring back: diary, coins and bonds equal.
- 34-day run (`look/life/chain.sh`): 0 frozen visits (now 8 of 102), 0 thrown acts, no duplicate non-consumables, every paid furniture piece in `homeItems`, a bed by day 10. Daily 19:00 owner: entries before noon on 9 of 10 days, energy never under 15 at a visit.
- After 4 chained reopenings the diary is strictly newest first; the Dispatch has no "..." cut.
- No draws; save +2 KB at most.

**Risks:** this is the save path: keep every `-bak` write, test new, same, older and restored Mocha.

### WONDER-2. Things he never asked for
**Goal:** four moments that only this game could have, each understood within ten seconds. Build them in this order, each complete before the next; if one cannot meet its checks, leave it switched off and say so.

**1. The hours you missed** (ideas-3, life-10)
- Seam: `const wdNow=()=>new Date(STYLE.sx.vt||Date.now())`, used in exactly four places: the first statement of `updateSky`, `wltTick`, the `rigAssign` hour in `b16Frame`, and the hour in `b41Tick`. Nothing else sees it: saving, texts, trips and timers keep the real clock.
- Plays when he has been away 1 hour or more, at boot (in place of `b41Glide`, then hands over to it) and on return to the page; at most once an hour. From the later of last seen and now minus 24 h; 7 s, eased at both ends. Weather from `WX.at(vt)`, eased fast. The clock in the sky pill spins with it.
- His trail: diary rows in that window that have a place; one warm glow slides along `navRoute` between them, .6 s at each with a tiny drawn icon. If he slept, his window goes dark.
- While it plays: `STYLE.sx.hold=1`, room entry waits (wrap `inTrig`), labels, bubbles and the Today card wait (wrap `popBusy` to return true), shadows still, then one `shcDirty`. Any touch ends it on the next frame. Off for reduced motion.
- It ends on a true sentence, not a count. Replace both "i did N things" lines: take the best entry since the last visit (`b29Score`) and say its lead in his voice. 20 openers by kind (trip, Wendell, work, treasure, quiet day), never the same within 10 returns: "you're back! i went to tacoma and a robot hat made glass", "you missed it. wendell let me win", "nothing happened and it was wonderful". Then 6 s of quiet. On resume push the radio call to 25 to 90 minutes later, at most one call a day, no song twice in 5 days.

**2. The night the lights went out** (ideas-1, `look/ideas/p_out.js`)
- Pure `wdOut(dayKey)`: November to March, wet at 19:00, `WX.forDate(d).wind>=.28`, 21 days or more since the last, never Dec 24, 25 or 31. Starts 19:10 to 20:20, lasts 50 to 90 minutes. The almanac's first candidates are Dec 23 and Dec 26, 2026. State inside `S.sky`.
- `STYLE.sx.po` eases 1 to 0. `wltEval` gives 0 except hearth and candle windows at .5; `lampWave(-1)` rolls the dark down the street; porches use `candle` at .35; strands, night halos and shop pools multiply by `po`. Hemisphere light stays at half or more, so the town is dark, never black.
- Mocha's own light eases to intensity 2.8, distance 17, `#ffd9a0`; his body glow to 1.05. Do it in a wrapper after `updateMocha`.
- His choice: a `holCands` candidate `{fx:'walkhome',who,p,hw:3.2}` for up to 4 neighbours who are out. If he picks it, up to 3 follow him with `navTo`; `LOFX.walkhome` adds friendship and one diary line. If not, they go home with candles. It also runs, data only, in `catchUp`.
- Touches: his battery radio plays on while the town music stops; Puget Pantry gives away melting ice cream; one soft cheer when the lights return.

**3. The fogged glass** (ideas-4, `look/ideas/p_glass.js`)
- One 2D canvas at half screen size above the 3D view and BELOW every control, `pointer-events:none`. Shown only in follow view with Mocha in a room, October to March, in wet or foggy weather. Fog creeps in from the edges over 20 s and stays under 30% in the middle.
- Drawing: a capture-phase `pointerdown` listener on the window. If the touch starts on the canvas where the fog is thicker than .55, it takes the event (`stopImmediatePropagation`) and draws with an 18 px wipe. A touch that starts in the clear part looks around as always. One stroke in six grows a drip; it mists over in 90 s.
- His answer, 3 to 8 s after you rest: chance from sociability and mood, never asleep, at most every 10 minutes. One of 12 stroke lists draws itself: ghost, heart, mug, orca, umbrella, your name mirrored because he writes from inside, a noughts-and-crosses move if you drew a grid. He keeps doing what he was doing; only `f1Look` turns his head.
- Memory: your last 6 drawings as 64x64 one-bit strings (`S.mem.gl`). A week later he may copy one: "i practised". A switch in Settings.

**4. What he is dreaming** (ideas-2, `look/ideas/p_dream.js`)
- While he sleeps, the room is up and you watch: 8 scenes chosen by tonight's dream and the day's places: orcas, a ferry full of cats, the lighthouse beam with moths, a floating train, bottle caps as moons, his bike with wings, soup pots as planets, the two of you tiny on a bench under a huge moon. No match = slow stars. One night in 40, one that is never explained.
- One dream material (rim light and star flecks) on geometry that exists; at most 2 meshes and 1 points cloud; add to `INX.keep`; fade in over 4 s. After 20 s without a touch `CAM.push('dream',{prio:1,...})` eases back to distance 21, aiming 5 above the bed. Any touch hands the view back.
- His morning line is the dream you saw; if you watched 20 s: "you were in it, i think".

**Settles:** ideas-1, ideas-2, ideas-3, ideas-4, life-10.

**Accept**
- Hooks `__mocha.lapse({from,to})`, `.outage({on})`, `.glass({on})`, `.dream('orca')`.
- Lapse: `JSON.stringify(S)` identical before and after apart from normal timers; `Date.now()` untouched; at the end lamps, windows, weather and sky match a fresh boot at that time; a tap ends it within one frame; three stills (start, middle, end) differ in sky and windows. 30 simulated returns: no repeated opener within 10, none contains a count.
- Outage: every window slot 0 except hearth and candle ones, all lamps 0, light count unchanged, everything back on at the end or after closing the app in the middle; Mocha readable at 40 px; picture median 22 or more. His act always comes from `localChoose`.
- Glass: a drag from the edge draws and the camera yaw is unchanged; a drag from the middle turns the camera and draws nothing; no control covered at 390x844 and 844x390; never in walk mode.
- Dream: shows only asleep with the room up; gone on touch or waking; off on Battery saver.
- Lapse +1 glow point; outage +0 draws; glass one 2D canvas redrawn only on change; dream +3 draws in a room of about 50; +1 program, prewarmed.

**Risks:** the virtual clock leaking (four places only, reviewed line by line). The glass fighting drag-to-look: the start-in-thick-fog rule is strict.

### WONDER-3. Days that are really different
**Goal:** what he does, says and feels depends on the season, his taste and yesterday, and there is always a small story to follow.

**Build**
1. *He does not repeat himself* (life-5). `S.said={hash:day}` (cap 250), `wdFresh(list)`: a line unused for 14 days, else the oldest. Use it wherever `pick(act.lines)` feeds the diary, and for hobby, sleep, treasure and thought lines. When every line of an act is under 5 days old, write nothing, only count it. At least 5 lines each for the 25 most used acts (about 25 are ready in `look/life/notes.md`), some with tags `{x,wx,dark,mo,who}`. "Best part of my day." once a day at most, chosen at bedtime for the true best. `thoughtEntry` once a day; the "Day N, level N" line only when N divides by 10.
2. *Real taste* (life-7). Gains `d>0?d*(1-before/14):d`, clamp -6 to 14, times .97 nightly when unused; enjoyment uses `.25*tanh(i/5)`; three quiet loves and three mild dislikes seeded from `S.born`. Old saves once: keep the old numbers in `S.i0`, then `14*tanh(v/14)`. Lower every threshold that reads interests in the same edit (hobbies, dreams, bikes).
3. *Real ups and downs* (life-8). In `catchUp` needs fall per waking hour: snack 7, social 4, fun 5, curious 4, energy 4, floor 15. `moodCalc` measures against his own 3-day average, and giddy needs two happy sparks within 3 hours. One day in five has a soft tint (wistful, restless, sleepy). A visit or Wendell lifts him within minutes.
4. *Winter is winter* (life-9). `gearScore`: `min(1.6,I0('bikes')*.3)`, -1.5 dark, -2 rain, -1 under 5 C or snow; one ride a day outside April to October. The garden hangout runs March to October, with a winter sibling (straw, seed packets, sharpening the trowel). `w2Water` returns nothing November to March except sweeping Wendell's step once a week. Six winter acts: snow angel, breath in the lamp light, feeding birds, sledding at Lookout Hill, checking icicles, warming hands at the market brazier.
5. *He stays a while* (life-12). Sit, read, tea, window 3 to 6 minutes; browse 2 to 4; job 4 to 6; quick stops 30 to 60 s. Needs and pay scale with the length. Every 25 to 45 s one small beat from a table: `lifeBeat(...)` if present, an emote, a word, a look at the rain, a wave at whoever passes. One diary line per stay. Rides, lifts, films and shifts keep their timers.
6. *Neighbours who talk about the town* (life-14). In `tChatStart` 60% of chats start from real news one of the two has heard (12 openers, 12 replies by kind); fixed scripts start at a different line each day. Wendell: 10 lines per season and weather, some about yesterday's hangout, 40 s apart, none twice in 6 hours.
7. *More than one friend* (life-15). Odd jobs +5+e*5 to the keeper; raise the shift value where it already is (15046), so shifts are not paid twice; tradition +8, buying +2, painting given +12. Wendell full points for the first hangout of a day, then 25%. Nobody loses points.
8. *Small stories* (life-13). `S.arc={id,i,t,d,v}` and a data table `wdArcs`; one at a time, a new one 1 to 3 days after the last, none twice in 60 days. A beat is `{p,s,doing,when:[h0,h1],wx,mo,who,lines:[3+],say,npc}`, offered as a candidate with weight 4 to 6: it is his choice. Not reached in 2 days: it resolves by itself with an "ending without you" line. Eight to start, 3 to 5 beats each:
   - The One Red Mitten: found on a railing; he asks three shops; a child's snowman is wearing the other.
   - The Pigeon Who Takes The Ferry: it has a usual seat; one day it is not there; it was visiting.
   - Hank's Terrible Shelf: he pretends it is fine for two days; Hank knew.
   - A Letter For The Last Tenant: who lived at 13 Maple Row before him.
   - The Crow Who Leaves Buttons: five buttons, one coat, a thank-you.
   - The Soup That Went Around: one pot passes six houses and comes back better.
   - The Song Nobody Can Name: Basil hums it wrong, Clem hums it right.
   - The Window Seat: someone keeps his chair warm at Mabel's; it is the cat.
   `whyCard` and the Today card may show "still wondering about the mitten" through one exported function `wdArcLine()`.

**Settles:** life-5, life-7, life-8, life-9, life-12, life-13, life-14, life-15.

**Accept** (34-day run, 102 visits, plus the once-a-day owner)
- Diary lines repeating a sentence of the last 7 days: under 10% (now 29 to 37%). "Best part of my day." at most once a day. 14 or fewer lines a day on average.
- No interest at its cap on day 34; at least 2 below zero; the top three change at least twice.
- No mood over 40% of the time and at least 6 moods each week; median needs between 45 and 85; none under 15.
- December: bike rides under 4% of choices, 0 in rain after dark, 0 tomato lines.
- Live stays last 2 minutes or more for sit, read and tea; coins over 34 days within 25% of base.
- Wendell under 45% of overheard lines (now 80%); at least one chat in three mentions a real news item. A second friend by day 20.
- At least 8 stories started and finished in 40 days, every beat's place open at its hour, all also resolved by `catchUp` alone.
- An old save loads with hobbies, dreams and bonds intact. Save +8 KB at most after 60 days. No draws.

**Risks:** several of these feed each other: change one at a time and re-run the 8-day chain before the full one.

---
## Order for merging
1. The three gate copies (`b/perf`, `b/save`, `b/sys`), if they are used, become the new base first.
2. Merge LOOK, LIFE, FEEL, WONDER against that base.
3. Tune only these tables afterwards: `moL` (Mocha's brightness under the new light), `pxK` weights, follow distance.
4. Cross-checks that need all four: fog day (LOOK fog + LIFE fog ghost); blackout (WONDER + LOOK pools and ridge lights); dream (WONDER + LIFE's void + FEEL's room camera); opening replay (WONDER + LOOK sky + FEEL solver at rest); talk picture with an opaque Mocha (FEEL + LIFE).

---
## LATER (nothing dropped silently)
| What | Why not now |
|---|---|
| life-6 evening page a day | The diary just got an archive, weekly chapters and a daily doodle. See how those read with WONDER-3's quieter diary first; a third layer now would crowd it. |
| ideas-5 trails in the snow | Best of the held ideas and the first to add next. It needs flat pieces to sit cleanly on LOOK's new snow, so it should follow that work. |
| ideas-8 Mocha in the pictures | Cheap and lovely, but it reads the week's best moments, which get much better after WONDER-3. |
| ideas-7 the far light in Morse | Needs LOOK's new far shore in place, and months to be discovered. |
| ideas-9 one cat, five names | The three cats are built three different ways; care needed for a joke that pays off slowly. |
| ideas-10 the hummingbird nest | Cannot be seen before February. Check the real nesting numbers with a bird guide first. |
| Raw ideas 11 to 18 (midnight train, umbrella over your bench, rain in tune, hiccups, telephone game, violet glass, wrong number, two hats) | Good, held for a later round; notes in `look/ideas/notes.md`. |
| 22 more small stories (rest of life-13) | Eight good ones first; the table makes more easy. |
| menus-15 outfits and catalog as pictures, hints for the 46 question marks | Needs its own drawing pass; Your Look works today. |
| menus-5, second half: new Town and You pages | The new paper style covers them; their content was changed by the other features this week. |
| menus-6 "first evening" checklist | Only brand-new players would see it, and the opening card is already in. |
| Two settings named Battery saver, the unlabeled reset arrow in decorate | Small wording jobs for the next interface round. |
| Freezing still objects' matrices (code notes F) | Saves about .6 ms here; risky with many moving parts. Do it if the phone still runs warm. |
| Snow lip on roof edges | Nice extra after LOOK-3 if the snow look holds. |
| F2, F4 and F15 | They are named in the coordinator's task list, but I found no description of them on this machine, so I could not plan them. |
