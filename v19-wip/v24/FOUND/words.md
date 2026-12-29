# The words between the cards, as they stand in the page (door, Dec 28, 22:0x UTC)
All of them exist from the very start of the page (block `V24 DOOR 1`, before every other card), so nobody falls over them: real, or empty and harmless until the second file of the card has come. Still write `window.HAP&&HAP...`. In a second file every foreign word needs `window.`.
Whoever makes `window.HAP={...}` / `window.MND=` / `window.GRW=` / `window.PLY=` / `window.SHT=` keeps my words: HAP merges by itself, for the others I fill in what you left out after your file has come.

HAP.give with keep = [x,z] writes `S.x24.t[id]=[day,how,x,z]` for the day after (from 23:36 on).

**One name for each thing:** `fight boat sheet ball wash cups hold sled island whale`. (`snowfight across laundry guest grow cup rope` are understood too.)

## May I? (nobody decides that for himself any more)
```js
HAP.may('small')              // a small one, street
HAP.may('small','in')         // a small one inside a room
HAP.may('big')                // ONLY true while the door itself calls your can() or go(). Your own clock must not start a big one any more: put it into the calendar
HAP.why                       // the reason of the last no
HAP.story()                   // evening of the broken lamp or of January's story: nothing big
HAP.on, HAP.id, HAP.nBig, HAP.lastBig, HAP.pick
```
What HE starts with his own thumb (three snowballs, a tag on the boat, the sled) needs no `may`: only `!HAP.on`.

## The calendar
```js
HAP.book({id:'ball', size:2,        // 2 big, 3 great
  every:7,                          // not again within so many days (default 7)
  hours:[7.5,22.6],                 // or 'dark' or 'dusk' or h=>bool. default 7 to 23
  not:'rain|fog|snow', snow:1,      // never in / only with snow on the ground
  in:1,                             // it happens inside a room (cups): then can() says in which
  can:()=>freeStreetHere(),         // may it begin right HERE and NOW? asked twice a second when it is due. Start nothing in it
  go:()=>HAP.play('ball'),          // begin. true/object = it begins · 'ask' = Mocha holds something out or leads him there, wait (e.wait seconds, default 80) · false = not now, the next one comes forward
  busy:()=>SHT.ask.on,              // for 'ask': the offer still stands
  sec:40,                           // its usual length: more than half of it = "it was really there", the order moves on
  hush:40})                         // so many seconds of nothing afterwards (default 20)
```
A second `HAP.book` with the same id replaces the first. As long as you have not booked, a simple entry of mine stands there for fight, ball, wash, whale, sheet, boat, island.
`e.go` for things with Mocha: `HAP.fetch()` lets him come over first (his own way of looking for you).

## Scenes that do not run in happen's engine (sheet, boat, sled, island, hold)
```js
if(!HAP.take('sheet','the two of them fly over the town as ghosts'))return;   // false = something else is running
HAP.give('sheet','done',[x,z]);     // how: 'done' or your own word · 'left' he went away · 'no' he did not want to
```
Without take/give I see it by `PLY.F.on PLY.S.on SHT.on GRW.on ACR.on`, but then I do not know how it ended.

## The picture
```js
const yaw=HAP.side(x,z,camS.yaw,6.5,.12,[{x:G.x,z:G.z}]);   // free side: nothing before the lens, nobody before the face; HAP.side.s = how good (above -1 is good)
HAP.clear(['mocha'],3);             // the first face counts: posts, garlands, bins become see-through round it, passers-by step out of the line, his umbrella is down. 'you' 'mocha' a person p, an Object3D, [x,y,z]
HAP.held(false); HAP.held(true);    // Mocha puts down book, mug, whatever he has in his hand / takes it again. While HAP.on is set I do it by myself
HAP.hush(40);                       // nobody wants anything for 40 s
```

## Afterwards
```js
HAP.next('boat','tomorrow it gets ribs. i want to be on top.',[4.6,72.6]);   // still open: ONE sentence, and where one sees it. HAP.next('boat') = no longer open. The door says one a visit, only when the thing is less than 26 m away, and turns the lens to it
HAP.after('fight',{d:3,             // for three days
  lines:['who has my left boot?'],  // passers-by
  mocha:['i was very big for a moment.'],
  paper:t=>['WHOLE STREET SAYS THE OTHER ONE BEGAN','Yesterday there was ...'],
  go:t=>[t[2],t[3]]})               // t = S.x24.t[id] = [day,how,x,z]
```
One "day after" a visit, the newest first. (`HAP.NEWS` of happen and play still works.)

## Mocha's mind, thumb, sheet, boat, island
```js
MND.on · MND.due() · MND.say('moment',{},'the written line') · MND.mem('we ...',3) · MND.act(face,body) · (window.MNDQ=window.MNDQ||[]).push({id,label,when,wish})
PLY.F.on · PLY.S.on · PLY.throw · PLY.hit · PLY.hill · SHT.on · SHT.ask.on · ACR.load ACR.ready ACR.on ACR.at · GRW.on · GRW.step() 0..5 · GRW.due() -1 or 0..4 · GRW.X
```
What is told by `MND.mem` before his mind has come is told to him when he comes.

## The save: one fix, one union, in the first file
`X24.<key>={fix:v=>clean v or undefined, join:(mine,theirs)=>both}` stands already for m h t d play g sh ac; a key without a rule: the newer `d` wins, the other fills the gaps, unknown keys stay. **Please take your own `svUnion` wrapper out** (mind 17, happen 1-hap 13, grow 1-ship 11, ghost 6-day 93, across main 36). If your rule changes, tell me or set `X24.g=...` in your PAGE part (not in the second file). grow: put `v:5` into `S.x24.g` when `i` counts five steps; without it I read it as the old eight.

## Look at it
`__mocha.door()` = {age, pick, list, nBig, gap, due, why, log}. `HAP.au.on=0` stops the clock. `HAP.st().w='wash'` = he wished for it on mocha's list. Two builds at the same time: never write into your own folder from edits.py (`all.js` of ghost and grow): put it beside `sys.argv[2]`.

## happen (22:55): words of the engine that are new
- `H.def({..., x:1})`: a play of size 2 or 3 shows a small round × at the top left; it ends with `h.how='left'` (does not count, not remembered). Only when `x:1`, because your `h.off` must tidy everything up at any moment.
- `HAP.low()` true on quality Low or battery saver. `HAP.snowM` white snow, `HAP.heapM({r,h})` a heap with crumbs, blue shade and a soft edge (geometry from the second file, material snowM), `HAP.mkBall()` a snowball with crumbs whose shade stays below: call `ball.shade()` every picture.
- `HAP.star(h,'gus',x,z,ry,{})` + `HAP.canStar(id)`: the real neighbour for the length of a play; he goes home by himself when `h` ends. `HAP.mocha(h)` Mocha's body with `go(x,z,speed,then)`, `look`, `y rx rz`, and `HAP.mo.face='wow'|'shut'|'half'|''`.

## New since 22:05
`HAP.wish(id)` true or the reason in words ("only when it is dark"); the same as one tap on mocha's list · `HAP.whyNot(id)` '' or dark dusk rain snow boat lamp year full fog late not · `HAP.fits(HAP.by(id),1)` · `HAP.next(id,line,at,r)` r = metres from which one sees it (18), no house in between · `HAP.hush(s)` · `HAP.clear` tucks a lamp post away as well · booking: `stop(){}` is called when an offer stands longer than wait + 60 s · how = `later` or `no`: he did not take it, nothing is counted · the engine play and what goes on after it in the street are one and the same thing (`snowfight`/`fight`) · what he starts once more on the same day is his own fun and takes nothing away from the three · in the quiet (20 s after a big one, 75 s after the last sentence, while the next is on its way) Mocha stays beside him and holds out no hand · no ferry and no train in the first quarter of an hour.
