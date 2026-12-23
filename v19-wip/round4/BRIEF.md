# Round 4 (second machine): three jobs on the full game

**Base for all three:** `v19-wip/round4/base4.html`. This is the whole game in one file: ground work, rooms (both passes), paper map and book, catalog pictures, graphics, Mocha, camera and calm screen, surprises, the new cast (39 people and the guy, taller), the one-card-at-a-time start (JOIN block), and your WONDER-3. Read `house-brief.md` first (house rules, budgets, tools, known seams). Paths in it that start with S/ belong to the first machine; the tools you need are copied into this folder (`lib.js` is the harness; fix the require paths).

On the first machine seven people are playing and fixing the same game right now, each on a copy WITHOUT WONDER-3: first hour, outdoors picture, rooms picture, camera and walking, life and saves, speed, menus. So keep your edits small and local, in your own block or in the places named below. Everything is merged line by line with base4.html as ancestor.

Same way of working: one builder per job on its own copy, then a fresh critic. Results to `ghost-town-v19-features`, `harness-bundle-v19/round4/`, message when each job is up.

## Job D: his days in the full game
WONDER-3 was balanced without the rest. Now measure it with everything in: three fresh ghosts over 34 days, one once-a-day owner at 19:00 for 21 days, one owner who comes three times a day, one save from the old game.
- Wendell under 45% of overheard lines for the once-a-day owner too: vary WHO comes by in the evening (his real friends take turns; Wendell stays the most frequent), and let some evenings be quiet.
- Second friend by day 20; coins within 25% of the ground-work build (check what the new stay pay does when the page is hidden: he should not lose pay because the owner looked away).
- Stories, blackout, replay of missed hours, dreams, holidays and petitions in one life: do they get in each other's way? Does the diary tell them in the right order? The replay picks its moments from the diary: does it pick story beats?
- Read two full weeks of everything he and others say, as a reader. Fix what is flat, wrong or repeated.
Edit only your ws block and the numbers it owns; anything else goes in the report.

## Job E: two new surprises (`ideas-notes.md`, numbers 5 and 8)
- **The snow tells on everyone (5):** prints and trails in fresh snow: Mocha's soft drag line, boots, paws, bird feet, bike lines; they fill in while it snows and fade over the day; you can follow one to somebody. The street is .155 high now, pavement .14, lawn 0, square .058 (`groundTop`), and snow lies on lawns and roofs (LOOK-3 and LOOK-4). One draw, no new light, at most one new program, prewarmed; off on Battery saver.
- **Mocha in the pictures (8):** as in the notes. It must use the new bodies.
Prefix `wx`, one block before `// ==== JOIN (v20)`. Mocha stays his own. Nothing here announces itself: the player finds it.

## Job F: a sound check
Nobody has listened to the new sounds, and the owner cares: subtle, only near, fading, never sudden, never two of the same on top of each other.
- Find every sound the game can make (sfx table, beds, music, voices, radio, the new ones: power-down and lights back, landing chime of the replay, dream chime, finger on glass, footsteps on new grounds, rain and wind, fire, doors, paper, story sounds).
- Render them off-line (OfflineAudioContext or a recorded destination) and measure: peak, loudness, length, attack, brightness, silence before, clicks at start and end. Compare with v18's sounds, which are approved. List what is louder, sharper or longer than the approved ones and tame it.
- Play whole scenes and record the mix: rain at night by the fire, winter market with everybody there, blackout, café, train, sleeping Mocha. No clipping, nothing masks the quiet things, everything fades with distance and through doors, background tab silent, sound switches and sliders do what they say, iPhone unlock on first touch works by reading the code.
- Footsteps and doors for 39 walkers: only the nearest few sound.
Edit only sound code and the numbers it owns.

Do not publish anything. Do not touch branch `ghost-town`. This repo is public: no personal details in files.
