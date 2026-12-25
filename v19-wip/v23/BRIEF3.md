# v23 THIRD ROUND (Dec 25, 21:40 UTC): the last round before the owner gets the link. Read this, then `V/BRIEF2.md` (how we work, tools), the Laws in `S/v22/BRIEF.md`, the lead's decisions at the top of `V/PLAN.md`.
S = /tmp/claude-0/s/506499491324/scratchpad · V = S/v23

## Where we are
Everything of the second round is finished and joined: **`V/j3/{test,site,pack,town.html}`** (dup "done 1", tdz the same four lines). I measured it on a quiet machine: December first picture 6.0 s as in the old version, everything built 12.9 s (old 14.0); eleven views in snow and on Dec 24 evening all inside the limits (west 126/176 and 132/217, square 134/229 and 142/251), 81 programs, 0 errors. Reports of the second round: `V/build/wave2.json` (keys corner, speed, nye, winter, flow, town, air; read `still_wrong`, `not_proven`, `for_the_lead`).
**This round adds nothing new.** It finds what is still silly, broken, confusing or ugly, and cures it. After it the game goes to the owner's phone. He plays portrait 390 x 844, evenings, Pacific time, about ten minutes at a time. His save is weeks old and full.
The owner's words: "keep going", "10 times better", "look for all the other flaws". He sees flaws that builders explain away: something half cut off, something before a face, something floating, a colour that is off, a button that lies on another.

## Rules
- Sources: `V/two/<card>/`. In this round only the REPAIRERS named below change them; reviewers change nothing (except `safe`, who owns the new layer `V/two/safe/`). Build: `bash V/with24.sh OUT card=folder ...` (15 s); OUT = `/dev/shm/<you>/...`, delete old builds.
- Before you change the files of a card remove its READY; put it back only when a joined build with your final files starts without errors on Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20 and Jul 20 new game, `node S/v22/join/fix2/break/w/dup.js OUT/town.html` prints only "done 1", `tdz.js` the same four lines. Append to the card's RESULT.md what you changed (short).
- **Page size: the lead raises the limit to 2.88 MB packed (now 2.83).** Repairs only, no new content.
- The mailbox card, the replay of missed hours and other things hide from robots (`navigator.webdriver`). **Set `navigator.webdriver` to false in every play** (`addInitScript`), or you see another game than he does. Tests that switch the opening off: `__LMP.arrEnd(1)` before `__LMP.arr=3`, and remove the body class `lmpon`.
- Six browser places for all. Close yours. No command over 110 s in the foreground. `node`-programs that you start you also stop, by their process id, never with pkill by name.
- Mocha is autonomous (law 1): no repair writes G.act, G.target, G.mode. He keeps his face, his white sheet, his proportions.
- The test save B12 shows a real first name in bubbles: no pictures from it into any report folder. No personal details in files.
- A claim without a picture you looked at does not count. Look at phone size and once enlarged. Say what you did not prove.

## What I saw myself in the pictures of the second round
A. **Loose frost twigs.** White twigs hang in the sky without a tree: over the PUBLIC MARKET sign by day (`V/two/body/f/tour-snow.jpg`, picture 3), two streaks in the evening sky through the whole snow-person scene (`V/two/flow/t/p/y28_sheet3.jpg`, pictures 37 to 61), a whole bundle after the print (`V/two/winter/best/snow-yard-day-last-build.jpg`, last picture). Same cause most likely: the trunk folds away, its frost or its far form stays (or the other way round). (winter)
B. Same day film, picture 6: a fir as big as the screen before the lens when the second ball hops up. (winter)
C. Evening snow person: the snow person and the ball are beige-brown in the lantern light, like clay. Snow by lantern light is warm white with blue shade. Mocha beside it is right. (winter)
D. Same film, pictures 44 to 61: Mocha walks off while the snow person is being dressed. He stays (as weighted candidate, or by length of his stay as `flow` already does) until "He's done" and the picture. (winter with flow's words)
E. Midnight on the promenade: from number 3 on the bench and the rail stand before Mocha and him, and the bench is half dissolved with a soft edge that looks broken. Nothing stands between the lens and the two of them in the most important minute: bench, rail, bin and crate before them away for the scene. (nye)
F. Same film, upper left: the market sign from behind is a dark red slab with black struts, the ugliest thing in the picture for ten seconds. Turn the lens a little away from it, or give the back a clean face and thin struts. (nye)
G. Mocha's sheet at night is lavender when he is not right in lamp light: evening seven (`V/two/corner/pics/3-evening-seven.jpg`), rain at the lamp, snow evenings. The owner's rule: white. A soft own light so that he reads as WHITE, a little warm, in every night picture, without glowing like a bulb and without bleaching his face. One place in the code for all, checked in snow, rain, fog, at the water, in the plane at night, in rooms. (nye)
H. Lamp in rain (`V/two/lamp/pics/5-short-evening-final-files.jpg`, pictures 6 and 7): a small round letter button lies ON the ring of the thumb stick; and "A package from Mom & Dad just came for Mocha!" stands over the last picture of the ritual. No small button ever lies on the ring, on the bag or on another button; no message within 20 s after the ritual. (nye, flow's gate)
I. Evening seven, first picture: his back and a bubble cover Mocha's eyes; later Wendell's head covers Mocha's mouth. In a scene with words the face of whoever speaks is free. (nye owns corner in this round)
J. Talks in the evening (`V/two/body/f/talk-8-evening.jpg`, upper row): a dark navy bar lies between the picture and the bottom edge behind the talk card, the world ends there. The picture must go to the edge. In Marigold's talk a bench dissolves in dots in front of him, in Jot's talk one sees only her back. (town)
K. Ghostlight marquee in the alley: a dark green garland or bow lies over the letters THE GHOSTLIGHT, so it reads "THE STLIGHT". (town)
L. Garlands over Main Street seen from right below are flat green zigzag strips as wide as the picture (tour picture 2, top). Near the lens they need body or they fade out. (town)

## Known from the reports, still open
- winter: promenade fir at (-54.8, 21.1) stands two to three seconds in the picture; pink blossoms are big flat pieces right before the lens in April; the print of the snow person was black in the test tool (must be seen right once, with the normal clock); shore pine at the lighthouse a black lump; thin black stalks at the cafe back yard at night; draws of the west side by day.
- nye: wires of the WATERFRONT sign stay in the sky on a very young page; Pixel Pier's neon never goes dark; two black wedges in the snow at (49.2, 64.3) from `yldeco`; the chapter's post covers a corner of Mocha's face on evening one; the finale waits when a trip is under way.
- flow: evenings when Mocha is away score 6; the camera inside a dark wall on the small side dock while he holds out his hand; passers-by before Mocha in the invitation picture.
- town: a paper lantern right before the lens is a pale yellow pane; a dark green panel at the market corner in July (seen once); his jacket too light near two strong lamps.
- air: Mocha talks a lot in the first twenty seconds; in the start picture a strut covers part of his face; Main Street entered too far south lifts him over the roofs.
- once: "Computed radius is NaN" after skating in a long run (cause unknown).
