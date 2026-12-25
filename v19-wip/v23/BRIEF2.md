# v23 SECOND ROUND (Dec 25, 18:30 UTC). Read this, then `V/BRIEF.md`, the Laws in `S/v22/BRIEF.md`, the lead's decisions at the top of `V/PLAN.md` and your card(s) there.
S = /tmp/claude-0/s/506499491324/scratchpad · V = S/v23

## Where we are
All eight cards of the first wave are finished and joined (`V/j2/{test,site,pack,town.html}`, twelve scripts, names clean). I looked at the pictures of all: this is the best the game has ever looked. The flight, the lamp, the snow person, the rod, the frost, the rooms, midnight: each alone would make him call somebody over. Now it must become ONE game that feels right from the first second to the good night, on a phone, with nothing silly in the picture.
Every builder's report with what is still wrong, not proven and what they tell you: `V/build/wave1.json` (list; keys key, done, left_out, numbers, still_wrong, not_proven, for_the_joiner) and `V/build/<key>/RESULT.md`. **Read the ones of your cards completely, and `for_the_joiner` of ALL.**

## How we work in this round
- Each card has exactly ONE owner now. You change the source files of your card(s) in `V/two/<card>/` (already filled with the finished first wave; `edits.py` there joins them). Nobody else touches them, and you touch no other card. If something in another card must change, write it into `V/two/NOTES/<their key>-from-<you>.md` (one short file, exact place and exact cure) and look there for notes to you: at the start, in the middle, and before you write READY.
- `bash V/with24.sh OUT card=V/two/card ...` builds the whole game with your folders (15 s). Everybody else's part comes from `V/two/` when READY, else from the first wave. OUT = your own folder `/dev/shm/<you>/...` (delete old builds; each is 30 MB).
- `V/two/<key>/READY` (empty file) only when a last joined build with your final files started without errors on Dec 28 18:00, Dec 31 23:58, Jan 6 rain, Apr 20 and Jul 20 new game, `node S/v22/join/fix2/break/w/dup.js OUT/test/index.html` prints only "done 1" (I found a name clash that broke the sound cues: a `function` inside your block with the same name as one of the game's writes over it), and `tdz.js` beside it shows the same four lines as before. Also write `V/two/<key>/RESULT.md` (short).
- Test tools of the first wave: `V/build/<card>/t`, `rt`, `tools`, `w`; copy what you use into your own folder. `V/dir/*.js` are common tools (meas5.js eleven views, start.js, open.js, fly.js, roll.js). They need the `test` folder of a build, not `pack`.
- Six browsers for seven people. Close yours. One command under 110 s, longer ones in the background. Real-time runs crawl on this machine: use the stepped clock (`__vt`) for scenes and real touches for the hand feel.
- About three hours. First what he sees most often, last the rare.
- **Budgets now measured, joined (snow Dec 22 / Dec 24 evening):** west 139/222, east 126/202, corner 107/193, café 115/151, fog 118/138, gate 86/102, square 150/247, promenade 62/96, needle 61/87, alley 91/166, lookout 136/167. All inside. Keep it so. Programs 81 to 82 (limit 84): nobody adds one. Page 2.79 MB packed (limit 2.80): **nobody adds more than 4 KB packed; whoever finds dead code in their card takes it out.** Shapes on the chip 837 to 989 (limit 950).
- **Start (quiet machine, Dec 28 13:00): first picture 6.05 → 6.8 s, everything built 14.5 → 22.4 s.** Limits +.4 and +4. That belongs to `speed`; everybody: if your card can build something later or smaller, do it.

## What I saw in the pictures (each belongs to somebody)
1. `year` film on the promenade: a "zz" bubble stands over Mocha during the biggest fireworks of the year. Nothing of that kind between -60 s and +100 s. (nye)
2. Same film, numbers 10 and 7: the street behind them is still fully lit, only the neon is seen; "part after part goes dark" must be SEEN from the place where he stands. Judge it with the finished lamp. (nye)
3. Flight film, pictures 011 and 012: a sail as big as the screen passes before the lens. (air)
4. Snow film: the lowest branches of the firs near the lens are big flat green teeth. That is the ugliest thing left in a beautiful picture, and it is there all winter. Rounded, smaller, darker, or gone near the lens. (winter)
5. Snow film: the furrows lie over each other like white straps and glow. A furrow is a soft groove: a little darker inside, a soft rim, and where they cross they melt together. (winter)
6. Snow film: at the face scene a bush stands before Mocha and hides half of him. Bushes, beds and trunks near the snow person fold away or the scene turns to the free side. He sees Mocha's whole face. (winter)
7. The card "The lump of coal in your pocket has gone warm" lies on him while he warms his hands at the fire, and over a talk. Gazette, package, coal, Today, texts from Mocha: too many voices. (flow)
8. Opening, first picture on a clear day: very good. In the evening it is very dark in the lower half; his street could have a little more warm light on the snow. (nye owns lamp)
9. After the lamp is lit: Mocha stands half out of the picture on the left behind the fence. The two of them should end in ONE picture. (nye)
10. Mocha at the lamp looks yellow-grey beside the bright glass; his sheet may stay a little whiter. (nye)
11. Rooms at night: lovely. The bookshop and the thrift shop at 21:00 are almost too dark to see his face when he turns round. (town)
