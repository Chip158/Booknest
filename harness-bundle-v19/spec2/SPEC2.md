# Second round for the second machine: LIFE-3 (rooms) and FEEL-3 (map, book, words, settings)

Base for both: `ghost-town/index.html` of commit fa24af7 (your own finished features build). Two builders in parallel, one copy each, then one fresh critic per copy who plays, looks at pictures, and fixes. Do NOT merge the two copies into each other: deliver two files.

Being built elsewhere at the same time (do not touch): outdoor light, sky, weather, shadows and draw-call merging; Mocha's body, hands, moods and furniture use; every character's look (chibiParts, youParts, faces); camera, walking, HUD of the walk screen; saves, backup, start over; Moving Day step memory; half-typed messages; glows on room floors (people-6); the four surprise moments; his diary variety.

Differences from the plan text below:
- Block positions: LIFE-3's block goes directly AFTER the line that ends the Q19 block (`Q19 BLOCK END`), prefix `rm`. FEEL-3's block goes directly AFTER the `INT19-END` line, prefix `fm`. Room recipes that must run before the town is built go inline next to `RS`, as one marked block.
- FEEL-3 includes F2 and the settings, text-size, calm-motion and decorate-wording parts of F15 (file extra-F.md). F4 and the walk-screen buttons are built elsewhere.
- LIFE-3: skip item 2. Item 1 (floating trim) stays with you. Keep room draws at 80 or fewer.
- Line numbers in the text are of an older copy; find code by name.
- Pictures matter as much as checks: make before/after sheets, look at them at full size, and keep going until you would be proud to show them.

Deliver on branch `ghost-town-v19-features`: `harness-bundle-v19/round2/life3.html`, `round2/feel3.html`, tests, before/after sheets, and `round2/RESULT.md`. No publishing, nothing on branch `ghost-town`.

---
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


---
### LIFE-3. Rooms you want to stay in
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
### FEEL-3. Paper you want to read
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

