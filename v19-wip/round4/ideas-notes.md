# Ideas the owner would not have thought of: full notes (key: ideas)

All line numbers are v19/index.html. Prototype pictures and scripts are in this folder:
`proto/index.html` = v19 plus one line (`window.__ev=x=>eval(x)` before the STYLE.hooks call), so a script can reach the closure.
`run.js <hour> <out.png> <script.js> [wait1] [wait2] [date] [q]` runs one script in it and takes a picture.
Pictures: `p_out.png` (power cut), `p_dream.png` (dream over his bed), `p_track.png` (snow tracks), `p_glass.png` (fogged glass),
`p_fog.png` (the floating hat), `lapse_*.png` (the missing hours). `all_prototypes.png` shows eight of them together.
`wx.js` prints the real weather almanac for the next 370 days (TZ=America/Los_Angeles node wx.js).

## Shared rules every idea below follows
- Mocha stays autonomous: no idea writes G.act, G.target or G.mode. Where he does something it is a weighted candidate through the
  `holCands` wrap (5868) with an outcome in LOFX (1376), like his other acts. The owner's part is at most one additive `ubAdd` term.
- Saves: each idea adds one small capped field with a "fix" function that fills defaults (copy f1Fix, 1692). Nothing is renamed or removed.
- No network. No new THREE light (LX.n0 / lightsLint check the count). New materials go into PREWARM so nothing compiles mid-play.
- Sounds go through audShot (10758) with small ref/max, so they are near-only and fade.

## What already exists (so nothing here repeats it)
Diary, texts, feed, selfies, letters from Mom and Dad, trips and postcards, paintings, workshop builds, wants and dreams (goals), day plan,
moods, hangouts and traditions with Wendell, visits and guestbook, records and "our song", cast of ~39 with full-day plans, news that spreads,
council and shops, jobs, fishing and field notes, crow gifts, holidays, winter market, snow, rainbow, aurora, meteors, orcas, moon phases.

## The 24 raw ideas
KEPT
1. The night the lights went out. Windy winter nights cut the power; Mocha is the only light in town and walks people home.
2. What he is dreaming. The black space above his little room fills with tonight's dream while he sleeps.
3. The hours you missed, in eight seconds. Opening the app plays the missed sky, weather, windows and Mocha's own glow, then lands on now.
4. The fogged glass. On cold wet days the phone screen fogs like his window; wipe it, draw on it, and sometimes he draws back.
5. The snow tells on everyone. Trails in the snow are the true record of who went where last night.
6. White ghost, white fog. On foggy mornings only his hat, scarf and mug are visible.
7. The far light that talks. Mom and Dad's lighthouse blinks real Morse; he answers with his porch lanterns; you can learn to read it.
8. Mocha in the pictures. The cinema and the late-show TVs play a silent film cut from his real week.
9. One cat, five names. The shop cats in town are the same cat, and everybody thinks she is theirs.
10. Somebody moved into the bike basket. A hummingbird nests in his bike; he walks for a month; eggs run on the real calendar.
GOOD, HELD BACK (in order)
11. The train that is not on the board: on new-moon nights at 12:13 a pale train passes without stopping. (TRAIN 6672, trainAt 6059, moonPhase 6390.)
    Held: needs the owner awake near midnight; the first sighting may take months.
12. His umbrella over your bench: you doze on a bench in the rain; he leaves his umbrella over you and goes home wet; you give it back next day.
13. Rain in tune: he puts pots on his porch when it rains and the drips play in the town's current key (SONG.key), over weeks a tune.
14. Hiccups: once a month a ghost with the hiccups; every hic makes lamps blink and small things hop; every neighbour has a cure; "boo" works.
15. The telephone game: a fact you told one neighbour comes back wrong from the fifth (spreadNews 787 would garble a word per hop).
16. Violet glass in the sidewalk: old Seattle prisms with a light moving under them, leading to where the ghost friends live by day.
17. Wrong number: "Kevin's mom" texts Mocha by mistake and will not stop; he starts wearing a coat because she said so.
18. Two hats on the wall: he measures himself on the door frame each month; he never grows; he measures you too.
THROWN AWAY (ordinary, or too close to what exists or is planned)
19. Time capsule (close to "on this day", 1685). 20. A tree that grows with your friendship (every game has it).
21. Constellations of your memories (a menu in the sky). 22. A treasure map (chores). 23. Town photo contest (scores).
24. A visitor who needs help each week (close to favours and the planned story chapters).

## Builder notes for the ten

### 1. The night the lights went out  (p_out.png)
When: pure function outageOn(dayKey): months 11, 12, 1, 2, 3; wet spell at 19:00 (WX.at) and WX.forDate(d).wind >= .28; at least 21 days since the last;
never Dec 24, 25, 31. The almanac gives Dec 23 2026 wind .37 with drizzle all evening, so the first one can land the first windy evening after release.
Starts between 19:10 and 20:20, lasts 50-90 minutes. State: S.sky.po = [dayKey,t0,t1,walked[]] (inside the existing S.sky object, b41Fix 6392).
Lights off: one flag PO.k (1 lit, 0 dark). wltEval (10208): when PO.k<1 return s.tl=0 except slots with a hearth or candle (fl 2/3) at .5;
lampTick (10254): want=0 and run lampWave(-1) once (it already sweeps out from Lantern Square, so the dark visibly rolls down the street);
porchFrame (10194): force pattern 'candle' at .35; b41Pat10: multiply strands by PO.k; GLOWPTS night group: one shared uniform multiply.
Mocha: after updateMocha line 6878 raise mLight (already in the fixed rig, L0) from .9 to 2.8, distance 10 -> 17, colour to '#ffd9a0', ghostMat.emissiveIntensity to 1.05.
Do it in b16Frame after rigFrame, lerped over 2 s. Prototype values, they look right at PHONE.
His act: holCands wrap adds {fx:'walkhome',who,p:destination,at:[x,z],hw:3.2} for up to 4 neighbours who are outside (AG / TN) or at a closed shop. While he travels, a
follow list (max 3) gives each townsperson navTo(point 1.6 behind the one in front). LOFX.walkhome: bondAdd, one diary line, next stop. All data-only in catchUp.
Also: his transistor radio still plays (it has batteries), the town music does not (musTown source silent); Gus grills on the square; Puget Pantry gives away ice cream.
End: lampWave(1), everybody cheers once ('town cheer' = 3 short babble voices near the camera), Wendell flicks his porch (FLK).
You: if your cabin fire is lit it is a second warm window on the street; if you walk near him with your lantern the walker's own light already works.

### 2. What he is dreaming  (p_dream.png)
Seam: b29Frame line 8814 (`if(sl&&S.heart.dream...`), LF1 room 'home' is up, the outside is hidden (52 draws), and the top half of a phone screen is empty void.
Content: dreamFor(night) maps S.heart.dream (consolidate 1680) + the day's S.days log + weather to one of 8 scenes:
orcas (sea day), the ferry full of cats, the lighthouse beam sweeping with moths, a train that floats, Wendell's bottle caps as moons, his bike with wings, soup pots like planets,
the two of you on the bench very small under a huge moon. No match = a plain slow star field.
Meshes: ONE dream material (translucent, rim light + star flecks; see the shader in p_dream.js), used on geometry that already exists:
SEA.R.orca/calf buffers, makeBike merged once, a train car, the lighthouse, chibi parts. Max 2 meshes + 1 Points. scene.add + INX.keep.add (else inKeep 15494 hides them).
Camera: CAM.push('dream',{prio:1,...ease:1}) after 20 s without input while he sleeps: distance ~21, target 5 above the bed. Any touch pops it.
Memory: keep the last 30 dream keys in S.heart.dl; the morning diary line is what you SAW, and if you watched for 20 s he says "you were in it, i think".
Rare: 1 night in 40 a dream you have never seen (the unknown one: a city underwater with one lit window).

### 3. The hours you missed  (lapse_15.6 / 16.6 / 19.5 .png: the same camera at three virtual times)
Seam: updateSky (6220) starts with `const d=new Date()`; wltTick (10226) and b16Frame (10265) do the same. Replace with skyNow() that returns new Date(LAPSE.t||Date.now()).
Weather for the virtual time: WX.at(t). Stars, moon, lamps, windows, roofs, clouds all follow with no further work: that is what the prototype pictures show.
Player: b41Glide(false) call at 6479 -> if away >= 1 h (awayMs, 6191) lapseStart(from=max(lastSeen, now-24h), to=now) for 6-8 s, then b41Glide. Also from LIFE.on visible after 1 h.
Mocha's part: S.diary rows with k ('place.spot') and t inside the window -> spotWorld() -> a warm glow (1 GLOWPT + mGlow) sliding along navRoute between them,
with a 0.6 s stop and a tiny icon of what he did at each. If he slept, his window goes dark and a Z drifts up.
Keep: INX closed (hold inEnter until it ends), labels and bubbles hidden, sun shadow off during the lapse then one shcDirty('lapse') at the end.
Skip on any touch, for prefers-reduced-motion, and at most once per hour.

### 4. The fogged glass  (p_glass.png)
One 2D canvas (screen/2, max 256 px wide) above the 3D canvas and below every control; pointer-events none.
Shows when: follow view, Mocha inside a room (IN.on), outside temperature season Oct-Mar, WEATHER wet or fog. Fog creeps in from the edges over 20 s, never above .6 in the centre.
Touch: in cv's pointerdown (7977) a drag that STARTS where fog alpha > .55 draws with destination-out and does not orbit; elsewhere it orbits as today. HUD sits above, untouched.
Drips: 1 in 6 strokes grows a drip; everything refogs in about 90 s.
His answer: after your drawing rests for 3-8 s, chance = sociability * mood (cozy, warm, cheerful up; asleep never), once per 10 min. He keeps his act; only a pose overlay (f1Pose) turns him to the glass.
The answer is drawn from HIS side: 12 small stroke lists (ghost, heart, mug, orca, umbrella, your name mirrored because he writes from inside, a tic-tac-toe grid if you drew #).
Memory: keep the picture as a 64x64 1-bit string in S.mem.gl (cap 6). He may redraw yours a week later: "i practised".

### 5. The snow tells on everyone  (p_track.png)
Snow cover already exists: SNOWG (15984) is 1 through the December market window and after real snow.
Data: tracksFor(dayKey) is pure: Mocha from S.diary k/t rows since the last snowfall or midnight (navRoute between places), Wendell from planFor (the 1 am snack raid, 1 night in 3, line 1138),
Jot from the mail route MAILR (706), the ghost friends' ring (they leave only a circle), Tamarack's hooves, the crow at your peanut dish, your own boots (last 80 points, kept live only).
Draw: 2 InstancedMesh of flat quads (one 512 px atlas: hem ribbon, paw, hoof, boot, bird, sled; 1 material, multiply lavender #5C5680 at .55), 240 instances, rebuilt when the nearest 60 m cell changes.
His trail must be one continuous ribbon mesh (the prototype's separate quads overlap at corners).
Fade: new snow (WEATHER.kind snow) covers them over 20 min; rain melts them. Tap a trail: one line in Field Notes voice, "one ghost, going to your door. coming back slower."

### 6. White ghost, white fog  (p_fog.png)
The almanac gives fog on 4 of the next 10 days (Dec 24 until 10:56, Dec 26 until 7:14, Dec 28 until 10:29, Dec 29 until 3:23) and about 80 days a year.
ghostMat is already transparent (.96, line 5329). FOGK (0..1) = WEATHER.kind==='fog' && outdoors, eased 6 s: ghostMat.opacity .96 -> .12, arms share it, b29Hull opacity .55 -> .06,
shell.castShadow false, shadowBlob off, scene.fog 20/140 -> 12/70 (6225; today's "foggy" picture shows almost no fog). Eyes, blush, hat, scarf, mug, phone stay solid.
Lines: keepers greet the hat ("morning, hat"), Wendell talks to the wrong spot, he wears more clothes on foggy days (closetChange weight), and he rings a bicycle bell.
Safety: his glow (mGlow) rises a little so the owner never loses him; never below .12; off in walk mode within 3 m.

### 7. The far light that talks
morse(text) -> on/off list at 0.24 s a dot. One GLOWPT at the far south-west horizon (x -215, z 78, y 7); visible from the promenade, piers, hill, Needle, and from follow view when he is there.
Clear nights only (WX clear at 21:00), 21:10 for about 40 s. Text = one of 60 short lines by season and by what he last wrote home (writeBack 5803): "EAT SOMETHING", "WEAR THE SCARF", "GOODNIGHT MOCHA".
His answer: his own candidate at home (like FLICK_ACT 976): PORCH pattern 'morse' in porchFrame (10194) blinks the real letters: "I ATE", "NIGHT MOM".
Discovery ladder: (1) he just blinks and hums; (2) Rosalind's library card shows the alphabet (Field Notes page); (3) the owner decodes one himself; (4) long/short tap on YOUR porch lantern sends one word;
if it says HI or GOODNIGHT, next clear night the far light says "HI JESSE" and Mom's next letter mentions "your friend with the lantern".
Nothing in the UI ever says it is Morse. He only says "they're chatty tonight".

### 8. Mocha in the pictures
FILMS entry made at run time: mochaReel(week) -> {title,year,by:'Rain City Newsreel',theme:'mocha',scenes:[5 title cards],me:1} from S.days (top line, log), S.town.news and S.core.
drawFilm (3984) gets one more theme branch 'mocha': black cut-out town, a small white ghost, and for each scene the prop of that place (train, soup pot, boat, book stack, goat).
Card writer: turn 'I' into 'our hero' (tkPara 9736 already turns first person into third). Comic, big: "OUR HERO MEETS A SANDWICH."
Shows: Saturdays 20:00 at the cinema (setMarquee 4006), then on Wendell's late-show TV (TV.film 3765) and your cabin TV (12069) all Sunday.
Mocha: a candidate 'watching himself at the pictures' (fx movie with a.film); he hides behind his popcorn in the scene about you. On Dec 31: the year in 12 scenes.

### 9. One cat, five names
In the code the bookstore cat (storeCat 3410) and Pepper in the nursery window (3568) are the same model, makePet('cat'), both black, both always there at once. The dutch-door cat (4792) is a third; Juniper talks about "her cat".
Make it true: one cat, one place at a time. catPlan(day): nursery 9-11 "Pepper", bookstore 11-14 "Duchess", grocery 14-16 "Product", records 16-18 "B-Side", Wendell's porch 18-20 "Kevin", then Mocha's roof.
Show/hide the existing meshes by plan; between stops the CAST pepper rig (makePepper 9349) walks via navTo.
Each keeper claims her (npcReply 9743, intent 'topic'/'mocha' side lines). Five dinners a day: scale.x grows 1.00 -> 1.18 by December.
Mocha notices the third name, keeps the secret, then has to choose (his own candidate, weighted by honesty/curiosity): tell nobody, or tell Marigold.
If he tells: the council gets a real agenda item, "the matter of the cat" (B38), and the town votes a shared collar with five tags.
Field Notes gets a page that fills one name at a time.

### 10. Somebody moved into the bike basket
Anna's hummingbirds nest in Seattle from late winter; the game already has the bird (khum, FN 12260) and its sound (hummer, 10733).
Start: one year-seeded day in Feb 8-20 if he has a bike; else your porch lantern, else a workshop build. S.nestB={y,d0,where,st}.
Real calendar: 6 days building (a walnut-half cup of moss and spider silk), 2 eggs, 16 days to hatch, 23 days to fly. (Truth check before shipping: Anna's incubation is about 14-19 days, fledging about 18-28.)
Consequence: wouldBike (8821) returns false, bike acts filtered (6042); he walks everywhere, late, and leaves a sign on the bike: OCCUPIED. Kip offers him a loaner; he says no.
Draw: 1 small merged nest + 2 birds sharing one 2-frame wing quad, only within 40 m. The mother hovers at his face when he comes too close; he backs away bowing.
After they fly: the empty nest stays on his shelf (S.mine), and next February one comes back to the same bike.
