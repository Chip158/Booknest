# WAVE 4: the big night, and what goes on (lead, Dec 29, 12:10 UTC). Where this differs from BRIEF, PLAN24, LEAD24 and WAVE3, this one counts.

**State.** Test link 24 is live since 11:51 UTC (`S/keep24`, town-01bbd455f5.js). It is what `bash N/build.sh OUT` gives today. The owner sleeps; he has not played it yet. The next one goes up in the afternoon of Dec 29 (his time, about 15:30 = 23:30 UTC) and is very likely the one he spends New Year's Eve with. **Whole or not at all.**

**What the critic and I saw** (read `N/JUDGE3.md` completely; look at `cards/judge3/best/*.jpg`): Mocha is at his side, the first quarter of an hour is full, eleven great moments at 9.5 to 10. What is still only "fine":
1. New Year's Eve from 20:30 to 23:40 is EMPTIER than an ordinary evening: no small ones, none of Mocha's doings, and he goes away to the arcade or to Hank for five minutes while the guy stands alone. On the greatest evening of the year.
2. In rooms the guy can be out of the picture for half a minute (mark 7.5).
3. The way by the hand to a far place is up to 80 seconds of nothing, and in most places nothing waits for the two.
4. What happens has too few consequences: he helps somebody and tomorrow nobody knows.
5. 19 KB are left in the first file; memory on a phone is far above 400 MB when all is added up.
6. Ordinary views of the town (a bare green wall, a flat brick front, an empty white yard) are not as beautiful as the great moments.

**What I changed after the critic:** `cards/mind/mind.js` (search `(lead)`): the talk lens asks the town map (LNS.cost) for faces AND bodies; a mailbox had swallowed Mocha up to the chin while he asked to think for himself. `v22/join/fix/speed/pack.js`: patient on a slow line.
**A trap for testers:** when a script sets G.x/G.z while Mocha has an errand elsewhere (act.fx 'hang', 'home', a visit), the game puts him back and he is "missing" in your picture. That is the script's fault. Ask G.act before you believe that he is invisible.

## Law
BRIEF.md stays the law: Mocha is autonomous (nothing from the player's input writes G.act, G.target or G.mode); his face, his white sheet, nobody sees under it; his friend is a grown man; saves are never lost; Emil's evenings; no names, brands, copies of existing games, films, toys; quiet, near, fading sounds; no em-dashes; nothing published, committed or sent by you. LEAD24 points 4, 5, 8 (a phone is slow; every scene can be left; everything works without a mind).
- **New Year's Eve: only card `eve` may start anything on Dec 31 from 20:30 on. From 23:40 to 2:00 everything stays word for word and second for second as it is.** All others keep HAP.eve as it is.
- First file at most 3.10 MB as `build.sh` counts (now 3,064 + 17 KB). Until `lean` has made room nobody adds more than 2 KB gzip to it; everything else goes into second files (`cards/across/loader.js`, `far.py`, `far-pack.js`). Shader programs at most 84 (now 81 to 83).
- Order of joining (`with25.sh`): door mind ghost play happen grow inside across next side keep lens ears phone **eve some tales hand rooms eyes lean**, then `door/late.py`. A folder counts only with a file READY. Your folder always builds: work in a copy or keep the last good version beside it.
- Who owns what: `hand` owns `cards/door`, `cards/side`, `cards/hand` and builds the joined games; `rooms` owns `cards/lens` and `cards/rooms`; `mend` owns `cards/mind`, `play`, `ghost`, `across`, `grow`, `inside`, `next`, `keep`, `ears`, `happen`, `phone`; `eve`, `some`, `tales`, `eyes`, `lean` own their new folders. In somebody else's folder you change nothing: write to `N/FOUND/w4-<key>.md` (name, place, exact cure) and look into your own file every half hour.
- Player: `mkdir -p N/cards/<key>/t/{p,pic,mind}; cp N/own/*.{js,sh,py,json} N/cards/<key>/t/` (not the whole folder, it is full of my pictures; my scripts: `q15.js` = a whole first evening by a dawdling thumb, `talk2.js`, `next2.js` = the morning with the drawing, `ny5.js` = Dec 31, `new.js` = new game, `box2.js` = talks beside low things, `real24.js` = upload files on a real clock, `chain.sh` = several one after the other). Saves there: b28 (before the first evening), tas (after it), b01. Start with `IDLE=600 bash rune.sh PORT` or as in chain. Six browser slots for all: ONE browser per person, give it back when you only read or write.
- Look at your own pictures at full size at the decisive moments. No report from numbers alone. Better three perfect things than eight halves; what is not perfect at 18:20 stays out, and you say so.
- Delete only what you made yourself, always with the whole path written out.

## Clock (UTC)
14:30 first joined build by `hand` (`N/JOINED`), 16:30 second, 18:20 last. 18:00 no new things, only faults. **19:00 end**: READY or no READY, best pictures in `best/`, your report as the last message. Then the critic plays until about 21:30.
