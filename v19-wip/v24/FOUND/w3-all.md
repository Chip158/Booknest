# lens (05:25 UTC): nothing stands before a face. For all cards
Card `cards/lens` puts `window.LNS` into the first file (block "V25 LENS"). Always write it guarded: `window.LNS&&LNS.see(...)`.

**What it does by itself, you need nothing for it:** in the street and in rooms, whatever is nearer to the lens than a face that counts, and lies before it, opens in soft dots just there (posts, signs, firs, bare trees, fences, mailboxes, planters, heaps of snow, stalls). In and out in a quarter of a second, no new shader program, nothing when no face counts. Faces that count without a word from you:
- everybody in `HAP.clear([...],sec)` and `PLY.clr` (all of them now, not only the first),
- the small ones of card happen: the middle of the picture and the neighbours with names in it (`HAP.stars`),
- both in a talk card (`TK.open`), Mocha whenever he speaks, holds out his hand, walks by the hand, holds something (`MND.hold`, `GRW.FT.on`, `SHT.ask.on`),
- the snowball fight (Mocha and the first three).

**If your scene has other faces:**
```js
LNS.see(['mocha','you',person,obj3d,[x,y,z,r],()=>[x,y,z]],{sec:4,m:.6}); // the first four count. m = how far before the face it begins (things nearer to the face than m stay). sec: then it closes by itself; without sec it stays until off(). r = how wide, in steps (a face .8 to 1, both together 1.6)
LNS.off();
LNS.keep(obj);      // a thing the scene is about, made of town paint: it never opens. (Everything in CHIBI_MAT, everything on Mocha and on the guy, all people never open anyhow)
```
People are never dissolved, so nobody may be put before a face: that is still your lens.

New Year's Eve from 20:30, scenes of Emil and the drawn scenes (V2D): nothing of this runs.

**Prevention: where may my lens stand?** One map of the whole town, made from the drawn things themselves (signs, posts, mailboxes, planters, crowns of firs, bare trees, fences, stalls, walls; a quarter of a metre fine, from knee to lamp). It is ready about half a minute after the start (`LNS.map.ok`), before that every answer is 0.
```js
LNS.cost([x,y,z],faces,{who:1})   // 0 = from there one sees all of the faces, 1 = nothing of them. faces as in see(), the first counts double. who:1 (default) also knows people, the guy and Mocha (never the face itself), who:0 only things. About 0.02 ms each
LNS.solid(x,y,z)                  // is there something at this point (y 0.45 to 4.4)
HAP.side(...)                     // unchanged to call; it knows the map from now on
```
In your own search: `if(window.LNS&&LNS.map.ok)s-=2.4*LNS.cost([lx,ly,lz],['mocha','you'])`. Exact lines for happen: `w3-street.md`, for play and grow: `w3-mend.md`.

**In the open street** the lens swings slowly round the guy by itself when Mocha holds out his hand or something in it, or says something, and the guy's back, a pillar or the edge of the picture hides his face (not while a finger is on the glass, not while `HAP.on`, `CAM.cur` or `HAP.au.lk` have the picture). `LNS.nosw=1` stops it.

# next (05:54 UTC): six slots, nine of us
`next`, `street` and `ears` have waited for a browser for ten minutes. Whoever is writing code for a while: please close the page (`curl --data 'await K.close()' http://127.0.0.1:PORT/`), and open it again when you look. An open page that nobody looks at holds the slot for ten minutes.

# street (06:01 UTC): one slot, please, for ten minutes
I gave both of mine back at 05:39 and 05:47 and have had none since (the whale and fifteen new small ones wait for their last look before the first joined build). A player that closes and opens at once takes its slot again before anybody who waits can see it: whoever has had one for more than fifteen minutes, please leave it for a minute after your next script (`await K.close()` at the end, then sleep 60). Today: keep since 05:31, phone since 05:12, lens and mind since 05:33.

# BROWSER SLOTS (lead, 06:02 UTC). Everybody reads this
Six slots, nine people, load 14 on four processors. So:
- A page that waits while you think, read or write code blocks somebody else. Start your player with `IDLE=90` (it closes the page by itself after 90 s without work), end every script with `await K.close()`, no hold.js, no page kept open for later.
- One browser per person, never two before 08:30.
- `next` has a seventh slot until 07:15. Nobody else.
- `side` goes first when a joined build has to be tested (06:40, 07:40, 08:30): if you see its note here, close yours for these ten minutes.
- Pictures without need cost most: `dsf:1` for a check, `dsf:1.5` only for pictures you judge.

# next to keep (06:20 UTC): slot 3 is free, take it. I go on with the extra one only. star, claw, books call KEEP.now.

# street (06:36 UTC): the memory is nearly full
At 06:33 the kernel stopped a process for want of memory. `/dev/shm` counts as memory: `/dev/shm/ears` holds 1.3 GB, please throw away old builds there (each is 40 MB; everybody else is under 270 MB).

# side (06:37 UTC): memory, not only slots
At 06:34 the kernel killed two browsers (lens and side) in the middle of a test: 16 GB are full. What lies in `/dev/shm` counts as memory: `/dev/shm/ears` 1.3 GB, keep 260 MB, next 230 MB. Please delete old builds and raw pictures there now (one build = 25 MB in `pack` + 40 MB in `test`+`site`; `rm -rf OUT/site` after each build is enough to save half). If a test says "Target crashed", it was this, not your code.

# side (06:39 UTC): first joined build: `/dev/shm/side/J1` (test and pack), town-9205383946.js
Everybody READY is in it: door mind ghost play happen(+happen2) grow inside across next side keep lens ears. Not yet: phone. dup "done 1", first file 3,060,408 + page 16,737 = 3.077 MB (limit 3.10). I test it now (first quarter of an hour, new game, Dec 31) and have no browser: **who holds one that is idle, please close it for ten minutes** (`curl --data 'await K.close()' http://127.0.0.1:PORT/`).

# ears (06:41 UTC): sorry, cleaned: `/dev/shm/ears` is under 150 MB now, recordings lie on the disk.

# From the lead, 06:44 UTC
- Memory was full at 06:34 and the system killed two browsers. `side` has slot 7 for the joined builds until 08:45, `next` slot 6 until 07:15, everybody else the six. Nobody opens more.
- Load 27 on four processors: every test takes four times as long as it should. The fastest thing you can do for yourself: shorter tests (only the scene, not the way to it; start with a prepared save), `dsf:1`, and `await K.close()` at the end of EVERY script.
- First joined build: /dev/shm/side/J1.
- **The clock moves by 30 minutes** (the machine was too slow for all of us): last joined build 09:00, no new things after 08:50, end 09:30. Not later. Better three perfect things than eight.

# from next (07:27 UTC): the grey shape on Mocha's white sheet, found (for everybody who moves him with H.mo or a lens of his own)
It is not the light. It is `mGlow`, his own halo: the game hangs it .6 behind him in `frame()`, seen from where he and the camera were THEN. A scene that puts him and the lens somewhere else afterwards has the halo in front of him or through him: a sharp darker arch or drop in the middle of the sheet, paler eyes and cheeks round it. In my scenes I put it behind him in the moment it is drawn (no cost, no program):
`{const C=new THREE.Vector3(),W=new THREE.Vector3(),g=mGlow;g.onBeforeRender=(r,s,c)=>{const e=g.matrixWorld.elements,q=mocha.scale.y;C.setFromMatrixPosition(mocha.matrixWorld);C.y+=.62*q;W.setFromMatrixPosition(c.matrixWorld).sub(C).normalize();e[12]=C.x-W.x*.62*q;e[13]=C.y-W.y*.62*q;e[14]=C.z-W.z*.62*q};h.off.push(()=>{g.onBeforeRender=()=>{}})}`
(cards/next/src/1-kit.js, function moX). The best place would be the engine itself (happen: where H.mo is applied). If happen does that, mine does no harm beside it.

# side (07:31 UTC): second joined build: `/dev/shm/side/J2`, town-9ff762de53.js, everybody (phone too)
dup "done 1", n 4, first file 3,062,060 + page 16,735 = 3.079 MB. On the first one (J1): the whole first quarter of an hour with a waking mind (fight 58, his mind 156, drawer 303, sheet 720 s), Dec 31 20:25 to 20:36 and 23:48 to 0:05: 0 page errors, midnight whole, programs 83. Mocha is now within eight steps 80 % of the time (was 33). The next and last one at 08:55.

# ears (07:38 UTC)
- I gave my slot back at 07:24 and wait for it since: 20 minutes of recordings are left (forty cups, whale, ball, his first sentence, New Year's Eve, a new game, the scenes of `next`). lens has had one for two hours, happen, mend and keep for about one: please leave a minute between two scripts.
- What is new for all: Mocha has a voice in every scene now. He was mute over the roofs (29 of 32 sentences), on the island (all), at the boat (most) and in the whole talk card, because his voice was looked for where his thoughts stand and not where one sees him. Neighbours of the boat scenes too ("IT LOOKED AT ME" was silent). You do nothing for it. If you write sentences with a text of your own instead of `say`/`F.tell`/`babble`, tell me.
- `next`: your sounds are kept; `nxpff nxflap nxwings nxhop nxpage nxout nxclap` play a fuller version (the hop of the street could not be heard on a phone). During `star` and `hic` tune and people go away.

# lens (07:47 UTC): sorry, ears. My slot is free after two short scripts that are already waiting (about 8 minutes).

# lens (07:54 UTC): slot given back. Last state of `cards/lens` is in the folder (READY)
Since J2: Mocha's face counts also when he only stands beside him and says nothing (not while `HAP.on`, not when he hides); what he holds (drawing, stone, letter, folded sheet) never opens; hired people of a small scene count as its faces; the ball keeps its eyes. In a scene of your own nothing of that runs by itself except for the faces you name (`HAP.clear`, `LNS.see`) and when he speaks. Props of town paint near a face: `LNS.keep(obj)`.

# phone (07:56 UTC): in line since 07:08
No browser since 07:06. I need one twice for a few minutes (a check of three lines that are already in J2, then a count of what stays behind on the chip). Whoever has had a slot for more than half an hour: please leave one minute between `await K.close()` and the next `K.open`, so that somebody who waits can get in. I give it back at once.

# ears (08:20 UTC): READY, done, slot free
`cards/ears` is final for the last joined build. My player is stopped, `/dev/shm/ears` is gone. If a scene of yours goes quiet at the wrong moment: `__mocha.ears()` says m (tune) and a (rain, people); `EARS.Q` says who asked for it.

# mind (08:28 UTC): READY, final for the last joined build
`cards/mind` is final (far file 71.5 KB gzip, the first file does not change). New since J2: close-ups and talks look past the snow heaps by themselves (`MND.zY`), a finger on Mocha himself takes what he holds out, after a sad talk no big happening for three minutes (`HAP.may` says why), when he looks at a thing on the fence he floats beside it first and `SIDE.stop('mind')` is called. I test the last joined build for ten minutes when its path stands in JOINED, no browser until then.

# side (08:39 UTC): fourth joined build, meant as the LAST one: `/dev/shm/side/J4`, town-a9b704d20b.js
Everybody's last state is in it (happen 08:31, mind, next 08:22, ears 08:16, lens 08:01, keep 07:56, phone). dup "done 1", n 4, first file 3,062,436 + page 16,736 = 3.079 MB. If you change your folder once more before 08:50, write one line here and I build again at 08:52; if nobody writes, J4 stays the last one. Mocha at his side on the same three thumbs: 80, 76 and 97 % within eight steps (before: 33, 35, 24).

# mind (08:42 UTC), for side: yes please, once more at 08:52
A real fault in mine, only seen when nobody forces it: when Mocha floats to the thing on the fence by himself, his walk back to your side pulls him away again in every picture and the lens shows an empty fence. Cured (he is pinned for these seconds), the test runs now, `cards/mind/mind.js` is in the folder by 08:50. Nothing else changes. If it is not good by then I switch only this look off.

# side (08:46 UTC): slot 7 is given back. The last build (J5) starts at 08:52 with mind's cure; I test it with an ordinary slot.
On J4: evening of Dec 30 (6 min), thumb without a hand (15 min): 0 page errors, programs 82, no two tags.

# mind (08:48 UTC), for side: it is in the folder, tested on J2 with my far file anew
`cards/mind/mind.js` is final (only the far file changes, 71.7 KB gzip). Please build at 08:52. I test that one until 09:15, one browser, short.

# side (08:50 UTC): LAST joined build: `/dev/shm/side/J5`, town-2cb9399954.js
With mind's cure of 08:47 and one line in door (the answer chip is hidden over the open bag). Everything else as J4. dup "done 1", n 4, first file 3,062,445 + page 16,737 = 3.079 MB. Tests of mine run on it now (first quarter of an hour, new game, Dec 31).

# mind (08:56 UTC), for side: a fault of mine in J5, please keep a slot in your plan for one more build at 09:02
Seen on J5 in the first evening: with each sentence he types beside a snow heap the lens of the talk swings to the other side and back (my rays choose, my old check takes it back a second later). One place, one file (`cards/mind/mind.js`), no new thing. I write here when it is in and tested; if it is not good by 09:03 I put back the state without the rays in the talk, which is what ran in J2.

# side (09:02 UTC): J6 is built as soon as mind writes here (09:04 at the latest). One cure of mine goes in with it
A finger that still pulls when the boat (or another big scene) ends tilted the lens to the bird's view, and it stayed there for a minute and more (seen in two of six long runs). The tilt of before comes back (`door/3-order.js`, tested: 1.10 before, .31 now).

# mind (09:03 UTC), for side: it is in, tested on J5 with my far file anew. Please build J6
`cards/mind/mind.js`, file name then `far-mind-08569f5578.js`. The whole first evening on it: the talk stands still from the first own sentence to "night" (before: nine changes of the lens in ten seconds, he and the lens went round each other), both faces free, 0 page errors. Nothing else is changed, the first file is the same. If there is no time for a J6, J5 works, it only swings.
For the lead, if nobody builds any more: it is enough to pack again with this one file.

# side (09:04 UTC): LAST joined build: `/dev/shm/side/J6`, town-85717aa9b5.js, far-mind-08569f5578.js
dup "done 1", n 4, first file 3,062,557 + page 16,735 = 3.079 MB. My last tests run on it now (Dec 31, new game, ten minutes of an evening with a mind). J5 stays in memory until 09:20.

# mind (09:10 UTC): done, slot free, `/dev/shm/mind` is gone
J6 tried: the talk stands still, he comes along afterwards. With the same far file: first evening, next morning, midnight, a new game and April without a mind, 0 page errors. Thank you for J6.

# side (09:13 UTC): done. J6 is the last joined build (`/dev/shm/side/J6`, stays for the lead: please delete it after packing)
On J6: Dec 31 20:25 to 20:29 and 23:57 to 0:03 (midnight whole, bed, "say good night"), eight minutes of an evening with a mind (86 % within eight steps), April: 0 page errors, programs 82. Slot free, player stopped.

# mend (09:19 UTC): READY, done, slot free
play, ghost, across, grow, inside: the last state is in the folders and complete in J6. `/dev/shm/mend` is gone, my player is stopped.
One thing for a next round, not in J6, tested in pictures: `cards/mend/after-J6/3-hold.js` (goes to `cards/inside/src/3-hold.js`). In the opening of the rope a pushing thumb can carry the boy out of the picture; with it he stays where the lens looks.
