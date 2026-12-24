# KRAMPUS: who he is, where he lives, what he does with you

For the builder. Everything here works with any of the three bodies. Names of functions and tables were checked by grep in `S/v22/base.html`; coordinates were checked in the running game (`S/m24/test`, Dec 24 15:12 and Jul 20 11:00). What I only read and did not try is marked **(untried)**.

## 0. Read this first

**In three sentences.** He came down one December fifth to frighten the town for one night, stopped to give a small girl her lost mitten, and missed the last train home. He lives in the red caboose behind the station now, carries coal in winter and sells ice in summer, and keeps THE LIST, a heavy book of tiny crimes ("returned the shopping cart. halfway"). The back of the same book, upside down, is a second list of every kind thing he has seen, and he would rather lose a horn than have anybody read it.

**What is new against the first idea**
| First idea | Now |
|---|---|
| coal man | **coal in winter, chimneys in spring, ice in summer.** Old coal men really sold ice in July. It answers "what does Krampus do in summer" with a job, not a joke |
| missed the train once | he buys a ticket home **every January 6 and misses the train on purpose**. Rowan prints it and says "see you tomorrow" |
| the List | the List **has a back side**. The front teases you with true small things from the save, the back shows he noticed your good ones |
| secretly kind | he does it as **knock and run**, and you learn it from him |
| Mocha is not afraid | Mocha says "boo" back. It is Mocha's word. Krampus takes notes |

**Order of work for tonight**
1. **Must (Christmas Eve):** resident and body (4.1), first meeting outside the cabin (5.0), talk card with all lines (7), his place on Lantern Square, YOUR PAGE (6.2), THE BASKET (6.1), coal on your fire, map chip.
2. **Must (tomorrow, 7:00):** Christmas morning (5.2), save fields (9), smoky nights as plain walking (5.3).
3. **Should:** red caboose (2.2), knock and run (6.4), rings on horns (6.3), the Christmas Eve round (5.1), Mocha's own activities (7.6), neighbours' lines.
4. **Before Jan 6:** the train scene (5.4). **Before December:** the run (5.5). **Later:** ice cart, spring fur, letters by season.

Nothing in 1 depends on 3. Until the caboose stands, he may sleep "at the station": same door point, no house.

## 1. Who he is

**Name** Krampus. Nobody has ever asked for the rest. **Species line** "mountain spirit". **He.** Birthday June 21, the longest day of the year ("not one shadow to stand in").

**What people see first.** Horns, tongue, basket. **What they hear first.** Four bells and an uneven step: hoof, paw, hoof, paw. **What they learn last.** That the step was already swept.

**He wants** to be frightening, properly, by appointment, with good preparation. **He gets** asked to hold a baby, a ladder and the other end of a string of lights. He finds this humiliating and is always on time.

**How he talks.** Short, formal, complete sentences. **He never uses contractions** (do not, it is, i am). That one rule makes him recognizable in one line and works for a huge, a tiny and a lanky body. He counts things exactly ("eleven times", "nine of them were the same pigeon"). The pattern of his jokes: something official, then something kind slips out, then he denies it. "it is late. i will walk behind you at a frightening distance. you will be very safe." He calls people by what they are (the otter, the badger), except Mocha, Tamarack, Rowan and you. Lowercase like all neighbours. No "hmph": that belongs to Tamarack and Otis.

**What he never does.** Never threatens anybody, least of all a child. Never hits; the birch twigs are a broom ("people see horns and they think the worst"). Never takes anybody away; the basket is for firewood, lanterns and passengers. Never names the person in a crime. Never comments on how long you were away. Never explains a joke. Never says he is kind.

**Moods for the face** (`setFaceB18`, `emoteB18`): default stern; `sweat` when thanked; `!` when somebody says boo; `heart` only when he thinks nobody looks (you turned away or more than 5 m off). The tongue stays out in every mood.

**People close to him.** *Rowan* prints the ticket. *Tamarack* is his oldest friend: they met in Leavenworth, at a parade Krampus thought was for him; both grumble, both sweep. *Rosalind* also keeps a list. *Wendell* is awake at three and hears him sweep. *Mocha* is the first person who ever said it back.

**One picture that is him:** a horned shape hiding behind a lamppost that covers a tenth of him, bells ringing, watching a chimney begin to smoke.

**Versus Tamarack** (both have horns and twigs): Tamarack is a visitor, gold, brown, soft-spoken, evenings only, tin stars, gingerbread. Krampus lives here, dark, red tongue, basket, bells, all day, coal. Tamarack sweeps steps where everybody can see it. Krampus sweeps them at five and denies it.

## 2. Home, job, places

### 2.1 The job
| Part of the year | Work | What you see |
|---|---|---|
| Sep to Nov | cuts birch twigs (he asks the tree), binds brooms, first cold stoves | woods, then doors, then "lurking" on the square from 16:45 |
| **Dec 5 to Jan 6** | his big time: the run, the round, Christmas Eve, twelve smoky nights, the train | square, doors, platform |
| Jan 7 to Feb | coal round, List hours, reads at the library behind a cover that says "Tax Law" | doors, square, library |
| Mar to May | chimney sweep; sheds his coat, Wren follows with a bag, birds nest in it | doors with the broom, small dark tufts on the grass |
| Jun to Aug | ice cart on the promenade: **red, yellow, coal** (licorice); evenings with both feet in Cedar Lake | promenade 9:30 to 17:30 |

Every day has "List hours" on Lantern Square, so you can always count on finding him there once.

### 2.2 The red caboose
An old red caboose on 7 m of forgotten rail, south of the station, side door to the west, stove pipe, a cupola, **curtains with tiny bells sewn on the hem**, a stack of split wood, a doormat that says GO AWAY with a smaller WIPE FEET FIRST under it. One vertex-coloured mesh with `mergeParts` and `CHIBI_MAT`, the way `b40Boat()` and `b40Shed()` do it (1 draw, aim at 1,500 triangles, one glow point for the door lamp, no new material).

| | |
|---|---|
| Where | centre **(142.2, 25)**, long side along the rails: 2.5 wide (x), 6.2 long (z), about 3.9 high with the cupola. 2 m of lane stay free to the platform wall (x 145.1). Two steps and the side door at x 140.9, facing west |
| Door point | **(139.4, 25)** = `HOMEPT.caboose`. His yard **(138.6, 25.2)**, wood stack at about (140.3, 28.6), Mocha's soup place (138.3, 27.4) |
| Solid | `COLX.push([142.2,25,1.35,3.2])` (read at run time, so the late block may do it) |
| In the way | one round fir at **(132.5, 25.3)** stands exactly in the lens of the arrival picture: add `V21.treeNo.push([132.5,25.3,1.5]);` to any V21 block above the tree loop (a `treeNo` tree still uses up its random numbers, so no other tree moves). One low bush grows at about (139.8, 23.3), just left of the steps. It has no collider. Leave it, he waters it. If it touches the steps, move the caboose .5 m south |
| Way there | `navRoute` from Lantern Square: 207 m, no point of it in a wall or a tree, 74 s at 2.8 m/s |
| Smoke | `CHIM` entry at (142.8, 5.2, 23.1), lit before 9:00 and after 16:00, all day in winter |

A plain stand-in box of these sizes was set there in the running game (pictures `story-tools/s3/arrCab.png` in summer on this spot, `w3/arrCab.png` in snow 2.5 m further north, where the bush stood before the door; the fir branch in both pictures is the one that must go): red against snow and red against grass, readable at once.

### 2.3 Places (free ground checked with `youFree`, floor height with `navFloor`)
| Key | x, z | He faces | What | Checked |
|---|---|---|---|---|
| `krsq` | -37.6, 30.2 | 1.22 | **his place on Lantern Square**, between the Town Hall steps and the fountain; 3 m from Tamarack's nearest spot, 1.5 m clear of the bench, off the paths of the six stalls | winter and summer |
| `krmeet` | 42.9, 55.9 | -0.35 | Maple Row, across the street from your cabin door (you start at (40, 61.5)) | winter and summer |
| `krpeek` | 45.9, 55.6 | 2.98 | "behind" Mocha's mailbox (45, 54.6) | winter and summer |
| `kryard` | 138.6, 25.2 | -1.9 | the caboose yard | winter and summer |
| `krplat` | 147.6, 12 | 1.57 | the platform, floor .92 | winter and summer |
| `krice` | -53.4, 12.2 | -1.57 | promenade, ice cart in front of him at (-54.6, 12.2), 1.5 x .8; 4 m of walk stay free | winter and summer |
| `krwood` | 34, 92 | 2.4 | the birches south of Maple Row | summer |
| `lake` | 84.5, 25 | | exists already; Odalie wades there until 19:00, he comes at 19:00 | |
| ten doors | `KRD` in 3 | the door | beside the door, 1.5 m to the side. Left out because no free spot beside them: market, cinema, nursery, Mocha's own door | summer; bakery and café also in winter |
| twelve doors | `KRN12T` in 3 | the door | the smoky nights | as above |

**Arrival pictures** for `p21Go(spec,'Krampus')`, tried in the running game with a stand-in, snow and summer:
| | you | cam | look | |
|---|---|---|---|---|
| square | [-34.4, 31.8] | [-28.6, 2.8, 27.6] | [-37.6, 1.6, 30.4] | a portrait: he stands before the Town Hall door and its lamp, the market stall on the right. The best one |
| Maple Row, mailbox | [40.7, 60.2] | [39.2, 2.9, 65] | [45.9, 1.5, 55.6] | Mocha's purple house behind him. For the first meeting use look [42.9, 1.6, 55.9] (untried, 3 m to the left) |
| ice cart | [-58, 13] | [-60.4, 2.6, 16.6] | [-53.4, 1.6, 12.2] | the market behind him |
| caboose | [134.6, 23.6] | [130.3, 2.6, 21.8] | [142, 2.3, 25] | only after the fir is out |

Anywhere else: copy `fmGoMocha()`, with `TN.krampus` instead of `G` and his `ry` as the first angle. Asleep: the caboose picture and `fmSay('🔔','Krampus is asleep',KRMORE.asleep)`. Indoors: `fmGoPlace` to that house.

## 3. A year of days, ready to paste
`krDay()` writes his day in the plan language the game already has (`parsePlan`, `blockAt`); `tPlan` is wrapped the way B40 and W1 wrap it. Tested outside the game for every day from Dec 2026 to Jan 2028: every block has a place and a status text, and no day has gaps in which he would walk home.

```js
// his places, in the TSP shape [x,z,axis,name] and the way he faces there
const KRSP={krsq:[-37.6,30.2,'Lantern Square',1.22],kryard:[138.6,25.2,'the red caboose',-1.9],krice:[-53.4,12.2,'the promenade',-1.57],krplat:[147.6,12,'the platform',1.57],
 krwood:[34,92,'the birches behind Maple Row',2.4],krmeet:[42.9,55.9,'Maple Row',-.35],krpeek:[45.9,55.6,"Mocha's mailbox",2.98]};
// ten doors with a stove behind them: [place id, x, z, the way he faces, how he says it]. The spot is beside the door, never in front of it
const KRD=[['bakery',-19.9,33.5,1.57,'the bakery'],['cafe',-28.5,7.1,0,'the caf\u00e9'],['bookstore',13.5,8.1,0,'the bookshop'],['thrift',-22.5,-42.4,0,'the thrift shop'],['library',24.5,-12.8,3.14,'the library'],
 ['neighbor',14.5,46.9,3.14,"Wendell's house"],['evergreen',47.5,-9.1,3.14,'the furniture shop'],['studio',47.5,-42.9,0,'the studio'],['station',133.1,-1.5,1.57,'the station'],['willa',121.6,60.5,1.57,"Willa's cottage"]];
// the twelve smoky nights, Dec 25 .. Jan 5
const KRN12T=[['home',42.4,55.9,3.14,"Mocha's gate"],['neighbor',14.5,46.9,3.14,"Wendell's door"],['pink',18,64,0,'the pink house'],['blue',80,52,3.14,'the blue house'],['willa',121.6,60.5,1.57,"Willa's cottage"],['station',133.1,-1.5,1.57,'the station'],
 ['fogwell',28.5,-53.1,3.14,'the Fogwell'],['cafe',-28.5,7.1,0,'the caf\u00e9'],['library',24.5,-12.8,3.14,'the library'],['market',-37,2,3.14,'the market corner'],['townhall',-39.8,34.6,-1.57,'the Town Hall'],['cabin',41.5,62.1,0,'your cabin']];
function krSeason(t){return['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][new Date(t).getMonth()]}
// he waits on Maple Row until you two have met: three days at most, and never in the first six hours of a new game
function krWaits(t){const K=S&&S.kr;return!!K&&!K.met&&K.w0>0&&t-K.w0<3*864e5&&t-(+S.born||0)>6*36e5}
function krRound(dk,h0,len,n,v){const R=seeded(wxHash('krd'+dk+h0)),A=KRD.map((_,i)=>i),o=[];for(let k=0;k<n&&A.length;k++){const i=A.splice(Math.floor(R()*A.length),1)[0];o.push(`${hm4(h0+k*len)}-${hm4(h0+(k+1)*len)} krd${i} ${v}`)}return o.join(';')}
// one day in the small plan language of parsePlan(). A later block wins (blockAt). No gaps between the blocks of a day: a gap is sleep in the caboose, and he would walk home for it
function krDay(t){const D=new Date(t),md=(D.getMonth()+1)*100+D.getDate(),dk=dkey(t),b='0000-2400 caboose.home rest;',r=(h,l,n,v)=>krRound(dk,h,l,n,v);
 if(krWaits(t))return b+'0700-2359 krmeet krmeet';
 if(md===1205)return b+'0600-0930 kryard krsplit;0930-1715 krsq krlist;1715-1810 krplat krwait;1810-1915 krsq krrun;1915-2200 krsq krcake';
 if(md===1206)return b+'0800-1030 krsq krsweep;1030-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-2100 krsq krlurk';
 if(md===1224)return b+'0700-0930 kryard krsplit;0930-2100 krsq krlist;'+r(21,.75,3,'krcoal')+';2315-2359 krpeek krpeek';
 if(md===1225)return b+'0600-1200 krpeek krpeek;1200-1730 krsq krlist;1730-1945 krn0 krsmoke;1945-2130 krsq krlurk';
 if(md===106)return b+'0800-1000 kryard krsplit;1000-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-1735 krsq krlurk;1735-1845 krplat krwait;1845-2100 krsq krcake';
 const sm=md>=1226?md-1225:md<=105?D.getDate()+6:0;// 1..11: tonight's door of the twelve
 const s=krSeason(t),q=s==='winter'?'0600-0730 kryard krsplit;'+r(7.5,.875,4,'krcoal')+';1100-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;1345-1545 library.table krread;1545-2115 krsq krlurk'
  :s==='spring'?r(7.5,1.5,3,'krsweep')+';1200-1245 cafe.seat6 krcocoa;'+r(12.75,1.5,2,'krsweep')+';1545-1830 krsq krlist;1830-2100 kryard krmend'
  :s==='summer'?'0600-0930 kryard krsplit;0930-1730 krice krice;1730-1900 krsq krlist;1900-2045 lake krlake;2045-2230 kryard krsit'
  :'0700-1000 krwood krwood;1000-1300 krsq krlist;1300-1345 cafe.seat6 krcocoa;'+r(13.75,1,3,'krcoal')+';1645-2100 krsq krlurk';
 return b+q+(sm?`;1730-1945 krn${sm} krsmoke`:'')}
{const p0=tPlan;tPlan=function(id,date=Date.now()){const v=p0.apply(this,arguments);if(id!=='krampus'||v.kr)return v;v.kr=1;v.length=0;for(const x of parsePlan(krDay(+date)))v.push(x);return v}}
TXC.krampus='1100-1300 krsq krlist;1600-2100 krsq krlurk';// only so that townInit() adopts him; the wrapper above writes the real day
TSPD.krampus=2.8;// caboose to the square is 207 m = 74 s; townTick() snaps anybody after 90 s
for(const k in KRSP)TSP[k]=[KRSP[k][0],KRSP[k][1],0,KRSP[k][2]];KRD.forEach((q,i)=>{TSP['krd'+i]=[q[1],q[2],0,q[4]]});KRN12T.forEach((q,i)=>{TSP['krn'+i]=[q[1],q[2],0,q[4]]});
{const w0=tWhere;tWhere=function(T,b){const o=w0.apply(this,arguments);if(T.c.id==='krampus'&&b){const k=b[3],q=KRSP[k]?KRSP[k][3]:/^krd/.test(k)?KRD[+k.slice(3)][3]:/^krn/.test(k)?KRN12T[+k.slice(3)][3]:null;if(q!=null)o.ry=q}return o}}
Object.assign(THV,{krlist:'read',krread:'read',krsplit:'wipe',krcoal:'carry',krsweep:'sweep',krice:'reach',krwood:'reach',krsmoke:'carry',krcake:'stir',krcocoa:'sit',krmend:'wipe',krlurk:null,krwait:null,krrun:null,krpeek:null,krmeet:'read',krlake:null,krsit:null});
Object.assign(VDESC,{krlist:'keeping the List on Lantern Square',krread:'reading at the library, behind a cover that says Tax Law',krsplit:'splitting kindling at the red caboose',krcoal:'carrying warm coal to a cold stove',krsweep:'sweeping a chimney',
 krice:'selling ice on the promenade',krwood:'asking a birch tree for twigs',krsmoke:'walking the smoke past a door',krcake:'having cake by the fountain',krcocoa:'having cocoa with his back to the window',krmend:'mending his basket',krlurk:'lurking on Lantern Square',
 krwait:'waiting for a train. so he says',krrun:'running after everybody',krpeek:'hiding behind a mailbox',krmeet:'standing on Maple Row with a big book',krlake:'standing in Cedar Lake up to the knees',krsit:'sitting on his step with the door open'});
```

Three details that will bite otherwise:
- `tPlan` remembers a day in `TPC`. After the first meeting call `TPC.delete('krampus'+dkey(now))` and set `TN.krampus.key=null`, or he stands on Maple Row all day.
- `tProps()` gives an umbrella to the four nearest people in the rain. Not to him: the horns ("we tried. the umbrella lost"). Skip `T.c.id==='krampus'` in that filter (one small shared edit).
- The verb `read` puts the shared red book `TPROP.book` in the hand of the nearest reader. For him that is the List. Nice for free; if the chosen body already holds a book, hide the prop for him.

## 4. Where to hook him in

One block, placed directly before `BOOT.done();` (last line before `})();`). `townInit()` runs on the first frame, after the whole page is built, so a resident added there is adopted like everybody else.

### 4.1 Resident and body
```js
const KRC={id:'krampus',name:'Krampus',species:'mountain spirit',pr:'he',kind:'cast',role:'keeper of the List (coal in winter, ice in summer)',home:'caboose',
 likes:['licorice','firewood','warm mittens','paper and ink','black coffee'],dislikes:['glitter','fireworks','being thanked'],
 look:{fur:'#3b3150',light:'#8272a0',body:'#5a2230',ears:'none',snout:'short',sc:1},spot:[-37.6,30.2,1.22]};
HOMEPT.caboose={x:139.4,z:25,name:'the red caboose',ids:['krampus'],win:'caboose'};TSP.caboose=[139.4,25,0,'the red caboose'];
const g=castBuild(KRC);g.position.set(-37.6,floorAt(-37.6,30.2),30.2);g.visible=false;scene.add(g);   // finds WKIT.FOLKB.krampus when the body is swapped in; a small ghost stands in until then
const r=castReg(KRC,g);r.y0=g.position.y;r.drive=cDrive;r.post=cPost;CAST.push(KRC);CASTB.krampus=KRC;NBI=null;
```
- `NBI=null` matters: `nBit()` numbers the people once, long before this block (Tamarack has -1 today, so nobody can tell him news). Krampus goes to the END of `CAST`, so nobody else's number moves.
- Body files: `krampus/a`, `b` and `c` all register `FOLKB.krampus`. Heights 2.5, 1.54 and 2.3. So take every height from the body: `r.obj.userData.top`, `userData.wk.R.grip`, never a number.
- A `HOMEPT` entry gives home, sleep, "at home at the red caboose" on the People page and `homeWho()` for nothing. `c.home` has no `byId` place: all readers I found check for that (`tkMochaNews`, `tkRef`, `wdHomeOf`).

### 4.2 Table of hooks
| What | Extend | How |
|---|---|---|
| his day | `TXC`, `TSPD`, `TSP`, `tPlan`, `tWhere`, `THV`, `VDESC` | 3 |
| clock | `V21.tick.push(krFrame)` (every frame: walking sounds, scenes, rides) and `LIFE.every(krTick,1000)` | `krTick`: first load ever writes the diary page `KRFIRST` and the news `KRNEWS.first` (bit 1 of `S.kr.fl`); the letters and notes of 7.5 on their day, never more than one a day, never for days before `S.kr.w0`; the smoky night, the train; mirrors `ab` and `sp` (9) |
| his own words | `P21W.krampus`, wrapper of `npcReply` | 7.1. The P21 wrapper then does `first about story howareyou weather mocha pal new`; your wrapper outside it does `hi bye rec help hug scary kind boo joke thanks compliment name` and the answer for a date |
| typed words | `tkIntent(id,text)` | wrap it; for `krampus` first test `KRX.ask`, then `/\bhug/`, `/scary\|spooky\|afraid\|monster\|frighten/`, `/cute\|sweet\|kind\|nice\|softie/` |
| talk buttons | `npcChips(id)` | wrap it, outside the P21 one; pages in 4.3 |
| "What do you think of ..." | `tkPal(id)` | wrap it: for him one name a day out of `P21W.krampus.n` (seed `dkey`), otherwise he only ever talks about Tamarack |
| voice sound | `VOX.krampus` | big body `['sawtooth',118,2,7,'heh',800]`, small `['sawtooth',250,4,14,'heh',1500]`, lanky `['triangle',150,3,8,'heh',1100]` |
| topic, emoji | `TKTOP.krampus=['leavenworth']`, `SPEMO['mountain spirit']='🔔'` | |
| voice pass | `tkVoice` | nothing to do, the default only adds the full stop |
| AI voice | `BIBLE.krampus[0]` and `[1]` | `tkAI()` puts them into "Voice:" and "Hobby:". The text in 7.7 is written for that |
| friendship | `Q5G.krampus`, `NICK`, `HAND`, `ASKQ`, `WEEKLY` | 7.7. Friend and close-friend gifts then work alone (`q5Gift`) |
| gifts to him | wrapper of `giveTo` | after the original: if `id==='krampus'&&r.ok`, `r.say` = a line of `KRX.gift[r.r]`; code `krc` always `gift.coal`; keep the name in `S.kr.g`. Also `GIFT_LK.krampus='candle lantern knit wool carved wood rustic winter baking'` |
| small talk | `PALS.push`, `PALB` | 7.4. The first name of the pair speaks first |
| neighbours about him | `P21W[id].d.push(line)` | same as the block `['jot',["wrong address...` |
| Tamarack about him | `TAML.new`, `TAML.about` | 7.4 |
| Mocha about him | `P21W.krampus.who` (chat: "who is Krampus"), `KRMO` bubbles | `p21Who()` finds him by name |
| Mocha's activities | `KRACT` into `ACTS` and `I5.acts`, outcomes in `LOFX` | exactly like `TAMACT`, `tamOk`, `tamLofx`. 7.6 |
| greeting when you pass | `npcSay('krampus',lzBag('kr',KRX.pass),3)` | as in `tamStep`: 1.2 to 6 m, 75 s apart, not with `TK.open` |
| Today card | wrapper of `f6Cands(now,R)` | push `{k:'kr:'+x,sp:.95,so:1,e:'🔔',x:...,b:...,go}` on Dec 5, 24, 25 and Jan 6 |
| map | wrapper of `fmChips()` | adds `<button data-fmgo="krampus"><i>🔔</i><span>Krampus</span></button>`. The click handler calls `fmGoPlace(byId[id])`, which is empty for him: wrap `fmBuild()` and listen on `.fmCh` in the capture phase |
| arrivals | `p21Go(spec,name)` | specs in 2.3, tried in the game |
| buttons in the street | `V21.act.push({id,near,label,run})` | `krride`, `krring`, `krcoal`, `krice`, `krsmoke`. Return 0 from `near` while he walks, sleeps or a game is open |
| news | `newsPush(kind,text,place,t,['krampus'],true)` | the Dispatch, the Town news page and gossip read it by themselves |
| diary | `addEntry('Note'\|'Town',text,place,t,big)` | |
| letters to Mocha | `S.mail.unshift({...})`, max 40, `calDot()` | 7.5. **Always with `reply` filled in**: `mailUnanswered()` skips only `me` and `Wendell`, so Mocha would answer an open letter with "Dear Mom and Dad" (this can happen with Tamarack's goodbye letter today) |
| notes to you | `b36Note(t,text)`, 140 letters | signed `-Krampus`, so `q5From` and `HAND.krampus` find him |
| coal on your fire | item `YOUX.krc`; hearth `S.you.home.hf` | 5.1. `cabSetHearth(1)` lights it for 4 hours, set `hf` to 8:00 next morning instead |
| chimney smoke | `CHIM`, `p.hearthLit`, `HEARTHBY` | a warm stove = the chimney of that house is lit for 20 minutes: wrap `hearthLit(H,h)` and look at `KR.warm[p.id]>Date.now()`. For the caboose `CHIM.push({p:{id:'caboose',hearthLit:h=>h<9\|\|h>=16},x,y,z,lit:false})` |
| test door | `Object.assign(window.__mocha,{kr:o=>...})` | like `tam:o=>`: `{force,place,day,met,ride,page,toss,coal,run,miss}` |

### 4.3 His talk card (max. five buttons and Bye)
- **Page 1:** `Read me my page` · `Climb in the basket` · `What's new?` · `More...` · `Say something...`
- **Page 2 (`TK.page=1`):** `Tell me a story` (then `P21W.krampus.sq`) · `Throw rings on your horns` · `Any cold stoves?` (Jun to Aug `Any hot steps?`) · `Hug him` · `More...`
- **Page 3 (`TK.page=2`):** `About you...` · `What do you think of X?` · `How's Mocha?` · `Give...` · `Back`. Take these four by their label from what the old `npcChips` returns, so their wording keeps growing with the friendship
- Dec 24 from 16:00 the first button is `The last round` (5.1), Dec 25 it is `Merry Christmas`, Jan 6 it is `Have a good trip`.
- `Hug him` is a real thing: card closes, you step to .8 m, `youGesture('wave')`, he goes stiff for 1.5 s, then the bells ring (`krbell`), then `KRX.hug`. Third time in a day: `hugAgain`.

**Card order of what he says when you open it:** first time = 5.0. Else his question (`ASKQ`, second visit). Else 45 % the line of the day if there is one (`KRX.hol`), 20 % the weather, 15 % morning, evening or night, 20 % `KRX.hi`. Use `p21Pick`, it remembers what was said today.

## 5. The big days, second by second

Rules for all scenes: nothing starts while `popBusy()`, `p21Busy()`, `IN.on` or a talk card is on. The player can always walk away; then the scene stops with one line and no complaint. `wdCalm()` = no shaking, no bobbing. Nothing here writes `G.act`, `G.target`, `G.mode`.

### 5.0 The first meeting (any day of the year; today it is Christmas Eve)
For every save with `S.kr.met===0` that is older than six hours. He waits on **Maple Row, across from your cabin** from 7:00 to midnight, for at most three days, then he simply lives here and you meet him by chance (same lines, no scene). A new game meets him after its first six hours.

| Second | What happens |
|---|---|
| after start: his hello, the Today card, the replay go first. Then 9 s of quiet | `p21AskCard('Somebody with horns is standing outside your cabin. He has a very big book.','Go and look','Later',...)`. Once a day |
| 0.0 | *Go and look*: walk mode, arrival picture `krmeet` (2.3). You in front, he on the other side of the street, reading, back half turned. `bell` once, soft |
| 1.6 | he looks up. Closes the book. Emote `!` |
| 2.4 | arms up, tongue, bubble **BOO.** `boo` with `k:.6`, all bells (`krbell`) |
| 4.0 | nothing. He holds the pose. One bell falls silent late |
| 5.2 | arms come down. bubble 2: "...that was it. that was the whole thing. i practised it on the train." |
| 9.0 | bubble 3: "you are still standing there. most people are home by now, telling somebody." |
| 12.0 | the button says `Talk to Krampus` (or you tapped earlier: every tap jumps to the next bubble) |
| card | `KRX.meet[3]`, three answers from `KRX.meetQ`, each ends with **a lump of coal in your pocket** (`putItem('krc',0)`; full pockets: `KRMORE.full`) |
| after | `S.kr.met=now`; tomorrow the note `KRNOTE.met` and Mocha's letter `hello`. He picks up his basket and walks to Lantern Square. On Dec 24 he adds `KRMORE.eveWhere`: "i am at the big tree until nine. i am not looking at it. i am only standing where it is" |

If the player says *Later*, he keeps standing there. Passing him on foot within 7 m starts the scene at 1.6.

**Coal.** `YOUX.krc={name:'lump of good coal',e:'🪨',price:3,cat:'find',tags:['coal','cozy','winter']}`. In the cabin the action `fire` gets a second choice while you own one: **🪨 put Krampus's coal on the fire**. The hearth then burns until 8:00 (`S.you.home.hf`), the smoke stands over the cabin all night, and Mocha may write `KRMORE.smoke`.

### 5.1 Christmas Eve, from 16:00: THE LAST ROUND (about two and a half minutes)
He stands on Lantern Square until 21:00 with three lumps left. Button: `The last round`. It is the basket ride (6.1) with three short stops; if there is no time, build only the ride home with stop three.

| Time | |
|---|---|
| 0 s | "it is the last evening. i have three lumps left and three cold steps. i can carry the coal or i can carry you. ...i can carry both." Button *Climb in* |
| 0 to 8 | hop into the basket, once round the fountain and the big tree, all bells |
| 8 to 30 | to the café step. He slows to a walk 6 m before: on tiptoe. A hoof on tiptoe goes *tok*. Big button **Drop it**: a lump with a red bow falls from the basket rim to the step (0.5 s arc, `tok`, a little snow). Any moment in the 4 m before the step is right; too late he walks two steps back: "...now. ...you were right, that was better" |
| 30 | he knocks with a horn (`knock`), and runs. `boo` and giggle behind you: the door opens, light on the snow, "hello? ...oh. oh, it's still warm!" |
| 35 to 60 | the bakery the same way, quieter |
| 60 to 110 | Drizzle Alley, Main Street, Maple Row. No talking from him for 20 s: the lights, the bells, the snow. Then "the lights look better from up there. do not tell me about it. ...tell me about it" |
| 110 | stop three is **your own cabin**. "third. ...this is your own house. do not look at me. somebody wrote it down. it is on the List." *Drop it* |
| 118 | he bends down, you hop off. He gives you the last lump by hand: "this one is for you. it is only coal. put it on your fire tonight. do not open it. it is coal. why would you open coal" (`YOUX.krx`, 'a lump of coal with a red bow') |
| 126 | "go inside. it is cold. i will stand here until the light goes on. for no reason." He really does: he stands on Maple Row until you are inside or 90 s are over, then goes to his plan |

`S.kr.ev.eve=2026` so it happens once a year. News next morning `KRNEWS.eve`. If the round is not taken, he does it alone in his plan (21:00 to 23:15) and leaves the lump with the bow at your door anyway: `putItem('krx',0)` at the first load of Dec 25 with the note `KRNOTE.lump`. (`KRNOTE.eve` is a small one for the afternoon of the 24th.) Nobody loses Christmas for not playing on the 24th.

### 5.2 Christmas morning, Dec 25, 6:00 to 12:00
1. **He hides behind Mocha's mailbox** (`krpeek`). The mailbox is as wide as one of his horns. Arrival picture and a Today line: "Two very long horns are sticking out behind Mocha's mailbox." / *go and look*.
2. Walk up (within 5 m): "i was only passing." / he looks at his feet / "i was passing slowly." Then his card, first line `KRX.hol.christmas`, first button `Merry Christmas`: "yes. that. ...you too. that was loud. forget it" (`KRMORE.merry`)
3. **The coal opens.** On Dec 25 the lump `krx` in your pocket or on the fire turns into a **small brass bell with a red thread** (`YOUX.krb`, tag `keep`, price 1): cabin action or pocket tap *Look at the coal*: `crackle`, `krbell`, card: "the last lump has burned down. something is lying in the ashes: a small brass bell with a red thread". Next talk: "a bell fell out of the coal? strange. coal is full of things. ...it is a small one. so that i can hear you coming."
4. From then on, once per walk, when you come within 12 m of him, your bell rings very softly and his answers. That is all it does. Forever.
5. **Mocha's present:** at 7:30 the diary gets `KRXMAS`, his letter `eve` lies in the mail with "a lump of coal with a red bow".
6. He keeps a small Christmas sock on his left horn until Jan 6 if the body allows a hat slot, and says why (`KRDAY.morn.mocha`).

### 5.3 The twelve smoky nights, Dec 25 to Jan 5, 17:30 to 19:45
An old custom: you walk a pan of smoking fir and juniper through the house so that the old year goes out. One door a night (`KRN12T`), he stands beside it with the pan, four soft grey puffs every 3 s (`p21Puffs`, only within 25 m of the camera, off in saver), the door lamp a little warmer (`poolSet`).
- Button **Wave the smoke in**: three swipes of the thumb across the lower half (or three taps), each sends a puff to the door; after the third the window beside it glows for a minute and he says one of `KRDAY.smoke.done`. 12 s in all. Bit in `S.kr.sm`.
- Tonight's door is on the Today card: "Krampus is at the library tonight with a pan of smoke. It smells like oranges."
- Jan 5 is your own cabin: "twelve. that is all of them. the year is out of the house." No reward counter is shown and missed nights are never mentioned.

### 5.4 January 6: how to miss a train
Tamarack's season gives the real minute: `tamSeason(now).td` (first train at or after 18:25; doors close `TRN.dwell`=40 s later).

| Time | |
|---|---|
| all day | "i have a ticket. Rowan printed it. this year i am really going." |
| 17:35 | he stands on the platform (`krplat`) with the basket, very straight. Card: `KRDAY.train.before` |
| td minus 2 min | he pats all pockets, walks back to the caboose door "for the curtains" |
| td + 8 s | Tamarack is aboard and leans out. Krampus comes running round the station, all bells, 5 m/s |
| td + 26 s | 3 m before the open door he stops. Looks at his hoof. Bends down and ties a shoe. He has no shoes |
| td + 40 s | doors close, the train leaves (`train`). Tamarack from the window: "every year. hmph. see you in december, you big fool" |
| td + 46 s | "oh no." |
| td + 50 s | "the doors closed so fast. for a slow train." then soup at the fountain until 21:00 |

If you were there: photo by itself (`youPhoto`, like `p21Shot`), diary note 5, next day the letter `jan7` and the note "the train was early. that is my statement." If nobody watched, only news and letter.

### 5.5 December 5: the run, 18:30 to 19:15
17:15 he meets Tamarack's train on the platform. They stand side by side and say nothing; then both ring. 18:30 on Lantern Square: 10 people of `B40PAR` with pots and torches run round the fountain on a ring of radius 4.7 around (-30,33) (free all the way round in the December market, 24 of 24 points), Krampus last, arms up. Build `krRun()` on `b40Parade()`: same loop, circle instead of rectangle, 2.6 m/s, plan verb `krrun`. Ten torches = one `InstancedMesh`, glow points allocated once. Stand on the ring for three seconds and you are part of it: "🔥 you are being chased by Krampus". After 45 s he is out of breath, and everybody has cake. `KRDAY.run`.

### 5.6 Small dates
Valentine: a paper heart is framed on the caboose. April 1 to 30: dark tufts on the grass near him, Wren's line. June 21: birthday hat by `BIBLE` date (works alone); check that it sits between the horns. July 4 from 21:45: he crouches beside a bench. Halloween: he stands in the parade and wins third prize (`KRNEWS.prize`). Nov 1 and 2: he writes nothing down, no List on these two days (`KRMORE.noList`).

## 6. Four things to do together

Common: own state object `KR.on={k,t}` with wrappers of `fsBend` (camera), `updateYou`, `popBusy`, `fmTele`, `tap`, copied from the pattern of `P21R`. **Do not reuse `p21RideEnd`:** for an unknown ride it writes "stood at the rail of the ferry" into the diary. The exit button looks like `#p21ride` and says `Let me down` or `Enough`. During a game `townHold('krampus',99)`; at the end `n.pin=0;n.key=null` and `townTick()` sends him back to his day.

### 6.1 THE BASKET (25 to 60 s, all year, any weather)
Start: card button or street button `🧺 Climb in the basket` within 2.6 m of him, outdoors.

| Second | Picture and hand | Sound |
|---|---|---|
| 0.0 | card closes, he turns his back and goes down on one knee (body -0.25 m, lean 0.12). "mind the twigs. hold the rim. not the ears" | `creakG` .4 |
| 0.6 | you hop: 0.8 s arc into the basket, sitting (`youGesture('seat',0)`; **untried**; `Y18.g=null` at the end). Only head, shoulders and hands show above the rim | `rustle` |
| 1.4 | he stands up. Four chips at the thumb: `The water` · `The station` · `My cabin` · `Surprise me`. After 4 s without a tap: surprise | `krbell` |
| 2.0 | "one time round the fountain first. it is tradition. i started it tuesday" (only from the square: one lap of the ring, 30 m, 7 s) | bells every 2nd step |
| from 9 | route by `navRoute(x,z,bx,bz,null)`, 4.4 m/s, corners rounded over 2 m. Lengths from the square: the water 52 m, cabin 106 m, station 200 m (12, 24, 46 s) | hoof `tok`, paw `step`, only the near ones |
| always | **camera** behind and above: 4.6 m back, 3.0 up, looking 6 m ahead at 1.4 m; turns follow at 2.2 per second; a thumb drag looks round up to 70 degrees and comes back. Bounce .07 m at 2.6 Hz, none with `wdCalm()` | |
| always | round button **🔔** at the right thumb: he rings and shouts one of `KRRIDE.shout`; whoever is within 9 m turns, waves and answers `KRRIDE.folk`. At most one voice at a time | `krbell` |
| near Mocha | within 10 m Mocha turns and waves (`p21Body('wave')`) and says "FASTER". Nothing else about him changes | |
| 45 % of the way | one photo by itself (fountain, Main Street or Maple Row) | `shutter` |
| arrival | brakes with the hoof, kneels, you hop off to a free point (`youFree`) 1.3 m beside him. "we have arrived. i was not running. i was walking loudly" | `swish` |

Any time: `Let me down`, or push the stick hard for .3 s. No route, or route under 18 m: he says `KRRIDE.busy`. After 75 s the ride ends where it is. Works for the small body too: your feet nearly touch the ground, he carries you anyway, very red in the face. `S.kr.rd++`, `youRelAdd('krampus',3)`, once a day Mocha's diary if he was within 30 m: `KRMORE.rideSaw`.

### 6.2 YOUR PAGE (about 40 s, once a day a fresh page)
A paper card from below, 58 % of the height, typewriter face `Q5F.type`, red margin line, his page number (yours is always 40).

| Second | |
|---|---|
| 0.0 | he opens the book, licks one finger. The tongue needs no effort. "your page. one moment. ...M. K. J. ...somebody has drawn a ghost in here". `page` twice |
| 1.8 | the card slides up: **THE LIST, volume nine. Page 40.** Your name, underlined twice |
| 2.6 | three lines write themselves, 24 letters a second, `scrib` g .25, .8 s between them. They come from `krFront()`: only things that are true in this save (table below) |
| 9 to 14 | red stamp, 4 degrees crooked: one of `KRPAGE.stamp`. `spot` and a soft `tok`. The card shakes once |
| then | two buttons: `Fair enough` / `I can explain` |
| *I can explain* | "everyone can explain. go on." and three excuses (`KRPAGE.ex`). His answer; one line gets crossed out by hand |
| 3 s later | the lower corner of the page folds up by itself a little, once. **Tap or drag it: the page turns over.** Small round handwriting, no red: two or three lines of `krBack()`, the last one always "came over to say hello. people usually cross the street" |
| 4 s | he sees it. "give me that. that page is private. it is not finished". The book snaps shut, card gone, he looks at a lamp. First time ever: bit in `S.kr.fl`, and one lump of licorice (`KRMORE.caught`) |

From the second week, a second button `Read me Mocha's page` (his own true things: `S.visits`, `S.items.length`, `S.paintings.length`, "says 'boo' without a licence", "is not afraid of me. ongoing"). `Read me the List` reads three of the forty in the bubble way: "page twelve. somebody held a door for somebody very far away. made them run. ...both parties were tired". After fifteen read ones, once: `KRSELF`, his own page.

**What the page may use** (all fields exist in `S/v22/base.html`):
| Key | True when | Number |
|---|---|---|
| doors | `S.you.doors.length>=3` | length |
| folk | keys of `S.you.rel` with met flag `[6]&1`, 5 or more | count |
| gum | `S.you.gum.length>=1` | length |
| salmon | `S.you.sal&&S.you.sal.n>=1` | n |
| nature | `S.you.fn.split(',').filter(Boolean).length>=3` | length |
| photos | `S.you.album.length>=3` | length |
| coins | `S.you.coins>=300` | coins |
| wish, crow | `S.you.wf>0`, `S.you.crow.d>0` | none |
| cabin | `S.you.home.lv>=2` | none |
| rings, ride | `S.kr.rh>0`, `S.kr.rd>0` | value |
| said | `S.you.facts` has key `crime` | the words |
| back: gifts | `S.gifts.n>=1` | n |
| back: shifts | sum of `S.you.shc[k][2]>=1` | sum |
| back: mocha | `S.mem.chats>=5` | chats |
| back: jar | `S.you.home.jar>0` | none |
| back: coal, kr, hug | `S.kr.cn>0`, `S.kr.g`, `S.kr.hg>0` | value, gift name |

Read every one of them through a small `try` that returns 0. The seed is `dkey`, so the page is the same all day and different tomorrow. **Never use:** time away, days not played, messages not answered, coins spent, anything about the player's body or feelings.

### 6.3 RINGS ON HORNS (30 to 40 s)
Rings by season: small fir wreaths (Dec to Feb), willow rings with one flower (spring), swim rings (summer), rope rings from Barnaby (autumn). One torus geometry, four colours, `CHIBI_MAT`.

| | |
|---|---|
| 0 s | he looks for a free lane: eight directions from him, the first with 4.6 m free ground (`COL.hit`, `youFree`, same floor height). He stands in it, closes his eyes. "five rings, two horns. i will stand very still. i am not helping" |
| camera | low behind your shoulder: 1.6 m back, 1.7 up, his head at 40 % of the height, `CAM.push('krring',...)` |
| throw | **flick up from the lower half.** Direction = side of the flick (max 12 degrees), length = distance; 60 to 190 px is the good range. The ring flies .75 s in an arc and turns |
| help | if it would miss by less than .35 m he leans his head there in the last .2 s. He helps. He will never say so |
| hit | ring drops over a horn, spins down, stays there. `clink` + `krbell`, one of `KRTOSS.hit` |
| tongue | a throw that is low and exactly in the middle hangs on the tongue: counts twice |
| miss | lands in snow or on the basket. `KRTOSS.miss`. Nobody loses |
| after five | he opens one eye, looks up at himself. `full`, `some` or `none`. Three or more: one licorice. First full house: news `KRMORE.toss` |

He wears the rings for ten minutes (up to five small meshes on the head bone, then gone). `S.kr.rt` best, `S.kr.rh` hits in all. Mocha within 12 m may clap (emote `sparkle`), no more.

### 6.4 KNOCK AND RUN (60 to 90 s)
The heart of him: good deeds as a prank.

| | |
|---|---|
| 0 s | "the stove at the bakery is cold. i cannot go. they would thank me." He puts a warm lump with a bow into your hands (`krc`, held in front of you) |
| the way | **you walk yourself.** A house 14 to 60 m away whose chimney is dark now and that was not today's (`KRD`), a warm light ring on its step (`poolSet`), the name and steps on the button: "the bakery, 40 steps". Krampus follows 6 m behind you from lamppost to lamppost. You hear him all the way |
| at the step (2.2 m) | "put it on the step. knock. then run. do not be kind slowly". Button `Put it down` (`tok`), then the same button says `Knock` |
| Knock | `knock`. He shouts in a whisper "RUN". A ring round the button empties in 6 s. No countdown sound |
| run | be 7 m away, or have a tree, lamp, stall or corner between you and the door. Krampus stands behind a lamppost in full view: "behind the lamp! nobody can see me behind the lamp" |
| 6 s | the door opens (`DOORS` entry: `dr.req=Date.now()+4000`), warm light, somebody says a line of `KRCOAL.door`; it is the keeper if in, else a voice from inside |
| 8 s | over the roof the chimney starts to smoke (20 minutes, see 4.2). Six houses have a smoking chimney today (`CHIM`: home, Wendell, bakery, Evergreen, Willa, your cabin); for café, bookshop, thrift, library, studio and station add one `CHIM` entry each at the roof, `y=p.h+1.5`, with `hearthLit:()=>KR.warm[id]>Date.now()`. At most three chimneys smoke in one view, the game sorts that out. Camera lifts to it for 1.5 s. This is the reward; leave it quiet. `crackle` far away |
| end | `KRCOAL.good`, or if you were too close `KRCOAL.seen`: not a failure, everything counts the same |

`S.kr.cn++`, bit of the house in `S.kr.cr`, `youRelAdd` 4 for him and 2 for the house, news `KRNEWS.coal` at most once a day. All ten houses: `KRCOAL.ten` and the bell `krb`; if you already have the one from Christmas he says `KRMORE.bellTwo`. **June to August** the same game with a block of ice that melts: 40 s to the step, the drip is the clock, too slow = a very small ice cube and the same thanks.

## 7. His words

All finished. {n} in `P21W` lines is the player's name (filled by `p21Pick`), {wx} the weather word (`p21Wx`), {me} the player's name in `KRX`, {g} a gift, {place} a place. Three dots are three full stops: a pause, not a dash. Tested by a script: no long dashes, no contraction in any line he speaks, no line twice, every note under 140 letters, every diary page under 500, no spoken line over 165.

**Count:** 372 things he says or writes, among them forty crimes with their margin notes; 119 lines of others about him, letters, diary pages and news.

### 7.1 Who he is, small talk, his long story, about each neighbour
```js
// ---- goes into P21W (same shape as every neighbour, so chips, voice and "tell me a story" work by themselves) ----
P21W.krampus={
 who:"he has horns and four bells and two different feet and a tongue that doesn't fit. he wrote me in his big book. he drew a heart next to me and said it was a smudge",
 h:["good day. i am Krampus. you may scream now. ...no? take your time",
    "BOO. ...you are still here. people are usually three streets away by now. i am Krampus",
    "you are {n}. i am Krampus. i have a page about you. it is a short page. so far"],
 a:["i am Krampus. from the old mountains, across the sea. one night a year i come down and frighten people. by appointment",
    "i came for one night. then i missed the last train. i live in the red caboose now. i have curtains",
    "between us. every january i have a ticket home, and every january i run for the train. i am very fast. i slow down at the end"],
 d:["i wrote down eleven things today. nine of them were the same pigeon",
    "my tongue is out. i know. it does not fit",
    "i tried to sneak up on the baker. i wear four bells. it went how you think",
    "a goat and a bear went for a walk. that is what my footprints say. it is only me",
    "somebody left soup on my step. i have opened an investigation. it was leek",
    "there is a cat asleep in my basket. i am not allowed to move until four",
    "a child asked if my horns are real. i said yes. then she asked if i am. i had to sit down",
    "i practised my growl this morning. a dog answered. we had a nice talk",
    "somebody held a door open for me today. i did not know which book to write it in",
    "i told a man to beware. he said 'of what'. i had not prepared a second half"],
 w:["{wx}. i have filed it",
    "{wx} today. the bells sound different in it. better, i think. more doom",
    "people look up when there is {wx}. nobody looks behind them. my best days"],
 m:["i jumped out at Mocha with both arms up. he jumped out back. his was better",
    "he asked if the tongue is cold in winter. nobody has ever asked me that. it is",
    "his page says 'ate a cloud'. i have not been able to prove it",
    "i told him i am very frightening. he took my hand and said 'i know'"],
 n:[['tamarack',"Tamarack and i met in Leavenworth. there was a parade. i thought it was for me. he let me think so for two streets"],
    ['rowan',"Rowan sells me one ticket home every january. he does not even look up when he says 'see you tomorrow'"],
    ['rosalind',"the librarian keeps a list of late books. in alphabetical order. with colors. i was quiet for a long time"],
    ['wendell',"the raccoon went through my bins. then he came back and sorted them. i do not have a page for that"],
    ['juniper',"the otter draws my face in the milk foam. i have drunk myself eleven times"],
    ['gus',"the bear threw a salmon at me. i caught it with a horn. people clapped. now i have to do it on fridays"],
    ['mabel',"the owl said 'whooo'. i thought she was asking. i introduced myself four times"],
    ['willa',"the young witch asked if i am a curse. i said no, a civil servant"],
    ['pippin',"the baker makes a gingerbread me in december. the tongue is cherry. i always eat the horns first"],
    ['barnaby',"the captain once saw a sea monster with horns. i asked where. it was me. i was swimming"],
    ['otis',"the badger mended my basket. no charge. he said 'hmph'. i said nothing. we are very close"],
    ['odalie',"the mayor asked if the List is legal. i showed her her own page. she laughed for a long time. it is legal"],
    ['marigold',"i filled in form eleven, 'being frightening in public'. it was approved. there is a stamp"],
    ['jot',"the crow brings me letters for my colleague with the white beard. 'same trade', he says. i answer the short ones"],
    ['morel',"the mushroom man says nothing for an hour. then he says 'spores'. best company in town"],
    ['wren',"in april i shed. the sheep walks behind me with a bag. by october i am a blanket"],
    ['basil',"the fox recorded my bells. i am in a song now. second verse. i do not talk about it. second verse"],
    ['chip',"there is a machine with a claw in the arcade. it never catches anybody. i understand it completely"],
    ['monty',"the moose asked me to play the monster in his film. i cried at the end. he used that"],
    ['kip',"the goat with the bicycles asked if we are related. we compared feet. one matches"],
    ['bea',"i showed the beagle all my teeth. she looked at every one and said 'good brushing'"],
    ['hollis',"the scarecrow and i compared notes. neither of us has ever scared anybody. we had pumpkin soup"],
    ['clem',"the skeleton has no skin and i have too much fur. we shared a bench and it came out even"],
    ['luma',"the moth keeps one lamp lit until my bells have gone by. she says it is for the moths"],
    ['vesper',"the bat works nights too. we nod. it is a very good nod"]],
 s:["it was late, on december fifth. i had frightened four people and a mailbox. a good night's work",
    "then i found a mitten on the platform. blue. left hand. about this big",
    "she was four years old and already up the stairs. so i ran. i have one hoof and one paw. it was very loud",
    "she put it on and said 'thank you, big goat'. behind me, the train left",
    "Rowan let me sleep in the old red caboose. for one night, he said. then somebody brought me curtains"],
 sq:['A mitten?','Did you find her?','And the train?','Where did you sleep?']};
```

### 7.2 Lines that belong to a moment
Meeting, hello, morning, evening, night, each weather, each part of the year, each holiday, goodbye, hug, scary, cute, boo, gifts, passing by, to Mocha, Mocha about him.
```js
// ---- everything that depends on the moment. {me} = youName(), {g} = the gift's name, {place} = a place name ----
const KRX={
 // the very first meeting, one bubble after the other (section 5.0); the last one is the talk card
 meet:["BOO.","...that was it. that was the whole thing. i practised it on the train.","you are still standing there. most people are home by now, telling somebody.",
  "i am Krampus. i came down on december fifth to frighten this town. it went badly. i live here now."],
 meetQ:[['Hello, Krampus','good. manners. i will write that in the other book. here. coal. it is warm. put it on your fire tonight.'],
  ['Are you a goat?','half. the other half is a private matter. here. coal. for not running. put it on your fire.'],
  ['Nice tongue','thank you. it does not go back in. i have stopped trying. here. coal. it is the good kind.']],
 hi:["ah. {me}. i did not hear you coming. you should get bells",
  "you again. excellent. i mean: beware",
  "there you are. i was not waiting. i was standing here with two cups",
  "do not mind me. i am lurking. how are you?",
  "{me}. page forty. good"],
 morning:["good morning. i have been up since five. frightening takes preparation",
  "mornings are not scary. i have tried. the birds ruin it",
  "good morning. the snow on the old raccoon's path is already gone. how strange. it must have been somebody with a broom"],// the third only when snow lies (WEATHER.kind==='snow' or WMK.on)
 evening:["good evening. this is my hour. please look over your shoulder. thank you",
  "the lamps are on. i stand just outside the light. somebody always brings me cocoa there",
  "it is getting dark. be careful. i mean the curb"],
 night:["it is late. i will walk behind you at a frightening distance. you will be very safe",
  "nobody is awake now but us and the raccoon. he is listening for the mail"],
 wx:{rain:["it is raining on the List. every crime is a small blue cloud now","wet fur weighs twenty pounds. please do not say i look smaller","i do not use an umbrella. the horns. ...we tried. the umbrella lost"],
  snow:["snow. finally. everybody is polite in snow. they have to look at their feet","that snow angel was already there. with horns. i know nothing about it","i walked three times around the big tree at dawn. let them wonder"],
  fog:["good fog. i walked out of it slowly, with my arms up. a man said 'morning, Krampus'","i cannot see my own feet. for once they match"],
  storm:["thunder. i have decided to look at the underside of this bench. for a while"],
  hot:["i am wearing a winter coat. i cannot take it off. i am the coat","it is july and i sell ice. some of it reaches the customers","please do not hug me today. we would never come apart"],
  sun:["bright sun. i look like a rug. a proud one"]},
 // what he talks about in each part of the year (his job)
 sea:{winter:["i carry coal to the cold stoves. it is good coal. the bad coal is licorice. the bad coal is better",
   "somebody has to be out in january. it may as well be the one with the coat"],
  spring:["chimney season. i go up clean and i come down the same color. nobody can prove a thing",
   "i am shedding. if you find a small dark animal in the street, it is my left shoulder",
   "the birds line their nests with me. there are nine eggs in this town asleep in my winter coat"],
  summer:["ice. three flavors. red, yellow and coal","in the evening i sit with both feet in the lake. the ducks have stopped asking",
   "the tongue? cherry ice. ...it was always red. but now i have an excuse"],
  autumn:["i cut birch twigs in october. i ask the tree first. it always says the same thing","the evenings are mine again. i have started lurking. half past five, by the bakery. it smells best there"]},
 // holidays, by the ids of holidaysFor(); dec5, dec6, smoky, jan6 are his own days
 hol:{newyear:["happy new year. the List is empty. look at it. so white. ...somebody just slammed a door"],
  lunar:["a lion danced at me today. drums, fur, a very big mouth. finally, a colleague"],
  valentine:["somebody put a paper heart in my letterbox. unsigned. i have dusted it for fingerprints. i have also framed it"],
  stpat:["everybody is wearing green. i have one green sock. you may not see it"],
  easter:["a rabbit hides eggs all over town and nobody writes it down. i found nine. i put them back. in easier places"],
  earth:["i picked up eleven bottle caps today. ten went to the raccoon. one is mine. it is shiny"],
  mothers:["i wrote to my mother. she says i am too thin and not frightening enough. she knitted that opinion into a sock"],
  fathers:["my father has longer horns than me. he never mentions it. he just goes through doors very slowly"],
  summer_sol:["it is my birthday. i was born at noon on the longest day of the year. not one shadow to stand in. it has been uphill since"],
  july4:["i am under this bench to check the screws. it has nothing to do with the fireworks"],
  fall_eq:["the nights are longer again. i can feel my eyebrows getting darker"],
  halloween:["this is not a costume. i have been saying so all day. i won third prize","seven small witches asked me who my tailor is"],
  muertos:["people put out candles tonight for the ones they miss. i do not write anything down today"],
  thanksgiving:["they went round the table and asked what i am thankful for. i said 'next, please'. it was the soup. it was all of them"],
  dec5:["TONIGHT. bells at half past six, by the fountain. bring a pot and a spoon. you may run away from me if you have time",
   "Krampus night. i frighten the town and the town gives me cake. it is an old arrangement"],
  dec6:["yesterday i was terrifying. today i am sweeping up after it. nobody tells you about the sixth"],
  winter_sol:["the longest night. i have waited all year for it. it is five o'clock and i am already sleepy"],
  xmaseve:["it is the twenty-fourth. i have one evening left to find somebody naughty. i found the fox. he hummed. i let him go",
   "my colleague does the roofs tonight. i do the steps. somebody has to test the railings",
   "the presents are his. the coal is mine. in the morning, only one of them is still warm"],
  christmas:["good morning. i was only passing. i have been passing since six","is it warm? the coal. do not tell me. ...is it?",
   "somebody gave me a present. i do not get presents. i am standing here until i know what to do with my face"],
  smoky:["we carry the smoke past every door, and the old year goes out by the window. that is all it is. it takes twelve nights",
   "fir, juniper and a little orange peel. old worries hate orange peel",
   "stand still. there. that was a whole tuesday from march. you did not need it"],
  nye:["at midnight they make noise to frighten the old year. amateurs. but such enthusiasm"],
  jan6:["i have a ticket. Rowan printed it. this year i am really going","oh no. i missed it. what a pity. ...is there soup?"]},
 bye:["goodbye. do not be too good. i need the work","mind the step. that was not a threat. it is a bad step","go on. i will look frightening until you are round the corner"],
 rec:["the bakery, before noon. two rolls are hidden under the cloth. you did not hear it from the List",
  "stand on the platform when the evening train leaves. it is very pretty. i have seen it leave many times"],
 help:["yes. carry warm things to people and do not let them see you. it is harder than frightening"],
 // typed or asked about by name: [the words, the answer]
 ask:[[/twig|broom|birch|switch/,"it is a broom. it was always a broom. people see horns and they think the worst"],
  [/basket/,"it is for firewood. and lanterns. and for you, if you ask nicely. or if you do not ask nicely. you may just get in"],
  [/\bbells?\b/,"the bells are so that people hear me coming and have time to put the kettle on"],
  [/tongue/,"it is as long as it is. we do not discuss it. ...it can touch my chin. do you want to see"],
  [/\bfeet\b|\bfoot\b|hoof|\bpaw/,"one hoof, one paw. i buy one boot at a time and it is always the wrong one"],
  [/santa|nicholas|\bnick\b|reindeer/,"we used to share a route. he did the presents, i did the doorsteps. he is very good. he is always late"],
  [/coal/,"there is good coal and there is bad coal. the bad coal is licorice. be a little bit bad"],
  [/mitten|glove/,"blue. left hand. about this big. i still look at everybody's hands in winter"]],
 hug:["why are your arms like that. oh. oh no. ...oh. you may stop in one minute",
  "this is an attack. a slow one. i am losing","careful of the bells. if they ring, people will look. ...let them look"],
 hugAgain:["again. i have started a page for these. it is not a bad page"],
 scary:["thank you. ...really? say it again. slower","scary how. in the knees? please describe it. i am writing this down",
  "you are very kind. nobody has said that since october"],
 kind:["i am not sweet. lower your voice. i have a reputation and it lives on this street",
  "cute. CUTE. i have been called many things. i will need a week for that one","you saw nothing. that path was already swept. by itself. at five in the morning"],
 boo:["...oh. that was good. in the stomach. do it again, i want to see where it comes from"],
 joke:["why did the pigeon cross the road. i know why. it is on page twelve"],
 thanks:["do not thank me. thank the coal"],
 name:["i know your name. it is on the spine of the book"],
 give:["for me. no. ...for me?"],
 // giveTo('krampus', ...): replaces the generic r.say
 gift:{treasured:["i do not get presents. i give out coal. this is the wrong direction. ...a {g}. please turn around for a moment","a {g}. this goes on the shelf. i will have to build a shelf"],
  liked:["a {g}. i accept it as evidence","a {g}. thank you. suspicious. generous. i have written down both"],
  polite:["a {g}. i have never wanted one until now. how does it work?"],
  coal:["you are giving ME coal. nobody has ever. ...excuse me. i have to go and look at a wall"],
  today:["one present a day. there are rules. i did not make them. ...i made them"]},
 // bubbles when you walk past (npcSay, at most one in 75 s, never with the card open)
 pass:["beware. ...hello","i see you. nice boots","psst. there is a loose stone there","i am lurking. it is going well","*jingle* ...ignore that",
  "keep walking. slower. that is ice","i have no comment about who swept this","grrr. sorry. i had a crumb"],
 // bubbles to Mocha when he is within 6 m of him
 toMo:["BOO. ...he waved. why does he wave","little sheet. you are on my List. ...he wants to draw on it","do not laugh. i was in the middle of a growl",
  "that is my word. ...you may borrow it","he floats. no footprints. the perfect criminal. his only crime is one biscuit","it is windy. hold on to a horn. this is not affection. it is safety"]};
// Mocha answers (say(), only when he is within 6 m of Krampus and nothing else is in his bubble)
const KRMO=["krampus!! your tongue is out again","he said boo. that's MY word","he has two different feet. i have none. on average we're normal","i can hear his bells. he thinks he's sneaking. i'm not going to tell him",
 "he let me hold the big book. i drew a heart. he said it's evidence","is he scary? i forgot to check","he smells like chimneys and oranges","i asked if i'm naughty. he looked for a long time. he said 'pending'"];
```

### 7.3 THE LIST, and 7.4 neighbours about him
```js
// ---- THE LIST: forty tiny crimes. He reads them aloud as "page {n}. somebody {crime}" and then the margin note. Nobody is ever named. ----
const KRLIST=[
 ["returned the shopping cart. halfway","under review. the second half is still out there"],
 ["held a door for somebody very far away. made them run","both parties were tired"],
 ["said 'after you' at a door. so did the other one","they are still there"],
 ["said 'five minutes'. it was nineteen","i waited. it was a nice nineteen"],
 ["took the last biscuit. asked 'does anybody want this?' afterwards","with a full mouth. bold"],
 ["said 'i am nearly there' from the bathtub","i could hear the duck"],
 ["pressed the elevator button again. it was already lit","it did not come faster. it never has"],
 ["waved back at somebody who was waving at somebody else. then looked at a watch. there was no watch","pardoned. i have done this with a horse"],
 ["read the last page first. told the whole bench who did it","it was the gardener. now you know too"],
 ["put the empty milk bottle back in the fridge","the bottle was so hopeful"],
 ["hummed one song for six days","now it is on my page as well"],
 ["cut the pie so that one piece was bigger. looked surprised to get it","good acting. small bow"],
 ["borrowed an umbrella in march","it has a new family now. i let it be"],
 ["walked past a crooked picture. saw it. kept walking","i went back at night. it is straight"],
 ["told a cat it was the best cat. then told another cat","the cats have compared notes"],
 ["ate the marzipan off a cake that was for sunday","the cake is on thursday now"],
 ["read the whole menu, front and back. ordered the soup","always the soup"],
 ["stepped over the same sock on four different days","the sock has been picked up. do not ask"],
 ["opened a present at one corner, looked, and closed it again","the tape remembers"],
 ["knocked over a snowman. built a better one. told nobody","moved to the other book"],
 ["clapped before the song was over","twice. on the third time everybody joined. it is a tradition now"],
 ["said 'no trouble at all'","it was some trouble"],
 ["put a wet spoon in the sugar","the sugar has formed a government"],
 ["told the dentist 'every day'","the dentist also has a list"],
 ["hid the good scissors and helped to look for them","for an hour. very thorough"],
 ["fed the same duck twice","the other duck saw. the other duck told me"],
 ["gave directions with great confidence. to the wrong lake","they liked the lake. they moved there"],
 ["fell asleep in the film. called it 'very moving'","the snoring was in time with the music"],
 ["licked the stamp, then the envelope and then, for no reason, the table","the table is fine"],
 ["rang a bicycle bell at a statue","the statue has not moved. the matter is open"],
 ["wore a sweater inside out until four. knew it at nine","that is seven hours of courage"],
 ["counted the stairs. got a different number. blamed the stairs","i counted too. it is the stairs"],
 ["took a photo of lunch while somebody else's lunch got cold","it was a good photo"],
 ["forgot to water a plant. apologized to a different plant","word got around. the first one is blooming"],
 ["laughed at a joke two days later. in the library","shushed. worth it"],
 ["bought a gym bag. keeps potatoes in it","the potatoes look strong"],
 ["signed a card 'love from all of us'. it was one person and a fern","the fern did mean it"],
 ["told a secret to exactly one person. eleven times","it was a nice secret"],
 ["took a short cut across the grass. now there is a path","people like the path. undecided"],
 ["lay awake over something said in 1998","nobody else remembers it. pardoned. please sleep"]];
// the last page of the book, shown once, after the reader has heard fifteen: his own
const KRSELF=["Krampus. sold ice. ate the stock","Krampus. ran for a train. slowed down. on purpose","Krampus. told a small girl he was a goat","pardoned. by several people. without being asked"];
// ---- neighbours about him: one line each, pushed into P21W[id].d (their daily lines) exactly like the block at "['jot',[" does ----
const KRNB={
 rowan:"i print Krampus a ticket home every january. one way. he frames them",
 wendell:"somebody cleared my path before dawn. one hoofprint, one pawprint, all the way to the gate. a complete mystery",
 juniper:"Krampus drinks his cocoa outside so nobody sees him enjoy it. it's a window. we can all see him",
 gus:'Krampus caught my salmon with one horn! i offered him a job on the spot',
 pippin:'every december i bake a gingerbread Krampus. he buys six and says they are evidence',
 rosalind:'fun fact: Krampus returned a book four days early and begged me not to tell anyone',
 mabel:"Krampus buys love stories. he says it's research. into crime",
 willa:"my cat sleeps in Krampus's basket. he hasn't moved since lunch. she has him very well trained",
 otis:"Krampus. good fellow. sturdy. don't tell him i said it",
 barnaby:'Krampus came to scare me off my bench. i told him a story. he stayed for nine more',
 odalie:'Krampus reports one crime a week to the town hall. last week it was a crooked doormat. it has been dealt with',
 marigold:"Krampus stamps his own forms. with the hoof. it isn't regulation. it is very neat",
 jot:"half the letters i carry to Krampus say 'thank you'. he sends them back marked 'wrong address'. i bring them again",
 wren:"i have two bags of Krampus from the spring. softest wool in town. he mustn't know",
 luma:"i asked Krampus if he's afraid of the dark. he said no. we both left our lamps on",
 chip:'i asked Krampus for his scariest face. i laughed so hard i dropped a token. he asked if that was the fear',
 hollis:"Krampus asked me how i scare crows. i said i don't. he said 'oh, thank goodness'",
 bea:"i checked Krampus's teeth. all of them. no cavities, and a very brave boy",
 kip:"i put a little red light on Krampus's basket. he says it ruins the lurking. he turns it on every night",
 morel:'the horned one picked a mushroom. looked at it. put it back. good man'};
// Tamarack: TAML.new.push(...) and TAML.about.push(...)
const KRTAM={new:["Krampus stomps up every step i sweep. then he wipes his feet. one hoof, one paw. it takes a while"],
 about:["i met Krampus in Leavenworth. he roared at the whole parade. somebody gave him a balloon. he still has it"]};
// PALS.push(['krampus','tamarack','horns'],['krampus','rowan','ticket'],['krampus','rosalind','ledger']) ; first line = Krampus
Object.assign(PALB,{horns:['your bells are very small.','your bells are very loud.','you swept this step.','twice.','i walked on it. for you.','...cocoa?','cocoa.'],
 ticket:['one ticket. one way. home.','window or aisle?','window.','see you tomorrow, then.','...yes. see you tomorrow.'],
 ledger:['how do you sort yours?','by author. yours?','by guilt.','oh, that is good.','thank you. nobody ever asks.']});
```

### 7.5 The four things to do, the big days, news, letters, notes
```js
// ---- 1 THE BASKET ----
const KRRIDE={up:["mind the twigs. hold the rim. not the ears","you weigh two sacks of coal and an opinion"],
 go:["one time round the fountain first. it is tradition. i started it tuesday","hold on. cobblestones"],
 shout:["OUT OF THE WAY. ...please","i am carrying him off. he asked twice","this is very frightening. look frightened"],
 mid:["the lights look better from up there. do not tell me about it. ...tell me about it","people used to run away from this basket. now there is a waiting list","do not ring the bell. ...you may ring the bell"],
 end:["here. you may tell people it was terrible","we have arrived. i was not running. i was walking loudly"],
 busy:"the basket is full of kindling right now. ask me in a little while",
 folk:["is that Krampus? is that YOU?","next time me! me!","he never goes that fast when i ask","hold on to your hat!"],mocha:["FASTER","can i be next?? i weigh nothing!"]};
// ---- 2 YOUR PAGE ----
const KRPAGE={open:["your page. one moment. ...M. K. J. ...somebody has drawn a ghost in here","stand still. i read better when people look nervous"],
 stamp:["VERDICT: one licorice","VERDICT: ongoing","VERDICT: suspiciously nice","VERDICT: see again on friday"],
 ex:[['It was raining','it is always raining. that is on the weather\'s page'],['I was in a hurry','you were. i saw your face. you were very serious. pardoned'],['I would do it again','...good. honest. crossed out. do not tell the others that this works']],
 back:["...what are you doing. do not turn that over","give me that. that page is private. it is not finished","that is not my handwriting. that is exactly my handwriting. go away. ...thank you"],
 mochaBack:'the back of Mocha\'s page is full. i had to sew in more paper'};
// [when it counts (S), the crime on the front]. {n} = the real number. Only what really happened; if fewer than three are true, KRNOW fills up
const KRFRONT=[
 ['doors',"opened {n} different doors in this town. was let in every time. suspicious"],
 ['folk',"knows {n} people here by name. can no longer buy bread in under an hour"],
 ['gum',"stuck gum on a public wall. {n} times. it is the gum wall. i checked. i am leaving it in anyway"],
 ['salmon',"caught a flying salmon. {n} so far. looked pleased"],
 ['nature',"stared at {n} kinds of leaf, fish and stone. made them nervous"],
 ['photos',"took {n} photographs of this town without telling it to comb its hair"],
 ['coins',"walks around with {n} coins. jingles. that is MY thing"],
 ['wish',"threw money into a fountain. when asked, said 'a wish'"],
 ['crow',"paid a crow in peanuts. this is how empires start"],
 ['cabin',"built a small cabin. then did not stop"],
 ['rings',"threw {n} rings at an official"],
 ['ride',"was carried through town in a basket. by choice. {n} times"],
 ['said',"confessed. '{v}'. i had not even asked properly"]];
const KRNOW=["is talking to a stranger with horns. did not run. not even a little","looked at my tongue. four times. i counted","said 'my page?' with a small smile. i saw it",
 "is out after ten at night. i am nocturnal. what is your excuse","is standing in the rain without complaining. it upsets people"];// the last two only when true (hourAt >= 22, WEATHER.kind rain or drizzle)
// the back of the page: what he keeps for himself. Shown in his small handwriting
const KRBACK=[
 ['gifts',"gave away {n} presents. told nobody the number. i know the number"],
 ['shifts',"worked {n} shifts for other people. swept up afterwards"],
 ['mocha',"stopped {n} times to talk to a small ghost. he counts too"],
 ['jar',"puts coins in a jar so that a small house gets warmer"],
 ['coal',"left warm coal on {n} steps and ran away"],
 ['kr',"gave me a present. ME. the {g}. it is on the shelf. i built the shelf"],
 ['hug',"see separate page"]];
const KRBACK0="came over to say hello. people usually cross the street";// always true, always the last line
// ---- 3 RINGS ON HORNS ----
const KRTOSS={start:["five rings, two horns. i will stand very still. i am not helping"],hit:["that was the wind","the left one is the lucky one","clink. ...i did not say clink","i felt that. it was nice"],
 miss:["that one was for the lamppost. it says thank you","so close. i leaned. i did not lean","a good throw. at something else"],tongue:["the tongue does not count. ...fine. it counts twice"],
 full:["five of five. i look like a hat stand. i have never felt so festive"],some:["{n}. a good number. i will wear them home"],none:["none. they were scared of me. that is the nicest thing you could have done"]};
// ---- 4 KNOCK AND RUN ----
const KRCOAL={brief:["the stove at {place} is cold. i cannot go. they would thank me","{place}. no smoke since noon. here. it is still warm. go"],
 how:"put it on the step. knock. then run. do not be kind slowly",
 hide:["behind the lamp! nobody can see me behind the lamp","down! ...that was my bell. that was not my bell"],
 door:["hello? ...oh. oh, it's still warm!","there's a bow on it. who puts a bow on coal?","that's the third one this winter. bless whoever it is","i know it's you, Krampus. thank you. good night"],
 good:["nobody saw. look at that chimney. ...look at it","we were never here. well done. walk normally"],
 seen:["you were seen being kind. it happens to beginners","they saw your boots. they are smiling. this is terrible"],
 iceBrief:["the step at {place} is hot enough for eggs. take the ice. it is already leaving"],iceDoor:["oh! ice! who... oh, it's running down my arm. lovely"],
 ten:"ten steps. ten chimneys. i have nothing left to teach you. here. it is only a bell. ...it is my second best bell"};
// ---- Christmas Eve, Christmas morning, the run, the smoky nights, the train ----
const KRDAY={
 eve:{ask:"it is the last evening. i have three lumps left and three cold steps. i can carry the coal or i can carry you. ...i can carry both",
  steps:["first one. drop it when i say. ...now. ...you were right, that was better","second. the bakery. quiet now. the baker gets up when i go to bed"],
  third:"third. ...this is your own house. do not look at me. somebody wrote it down. it is on the List",
  gift:"this one is for you. it is only coal. put it on your fire tonight. do not open it. it is coal. why would you open coal",
  bye:"go inside. it is cold. i will stand here until the light goes on. for no reason"},
 morn:{peek:["i was only passing","you are behind a mailbox, Krampus. ...he says i am behind a mailbox","i was passing slowly"],
  bell:"a bell fell out of the coal? strange. coal is full of things. ...it is a small one. so that i can hear you coming",
  open:"the last lump has burned down. something is lying in the ashes: a small brass bell with a red thread",
  mocha:"he put a sock over my left horn. he says it is a stocking. i am leaving it there until it falls off. it may be years"},
 run:{call:"TONIGHT we run. i roar, you run, i run after you, everybody gets cake. are there questions",
  go:["RAAA. ...please watch the children's feet","run! ...no, that way! the fountain is wet!","louder with the pots! i cannot hear my own terror!"],
  end:"that was the best one. nobody was scared. it was perfect. ...where is the cake",folk:["AAAH! ...evening, Krampus!","he's right behind us! hooray!","mind the pot!","faster, he's getting tired!"]},
 smoke:{ask:"tonight it is {place}. walk in front if you like. wave your hat at the smoke",done:["there. empty corners","that corner had a whole argument in it. from august","good. now it smells like a new one"],last:"twelve. that is all of them. the year is out of the house"},
 train:{before:["this is my train. goodbye. goodbye. ...goodbye. does my basket look straight","window seat. i will wave. you do not have to wait. ...you may wait"],
  gone:"oh no",after:["the doors closed so fast. for a slow train","i will have to stay another year. it cannot be helped. is that soup"],tam:"every year. hmph. see you in december, you big fool"}};// tam: Tamarack says this one from the train window
// ---- newspaper: newsPush(kind,text,place,t,[ids],true), at most 140 letters each ----
const KRNEWS={first:"Somebody with horns has been living in the red caboose behind the station. Rowan says he is very polite",
 run:"The Krampus run is tonight at half past six, round the fountain. Bring a pot. Cake afterwards",ran:"Forty-one people were chased round the fountain last night. All forty-one would like to do it again",
 coal:"Warm coal was found on the step at {place}, with a bow on it. Nobody saw who. There were bells",
 eve:"Three more steps had coal on them this morning. Mayor Stillwater asks whoever it is to please stop hiding behind the lamp",
 miss:"Krampus missed his train home. Again. Rowan has already printed next year's ticket",ice:"Krampus is selling ice on the promenade. Three flavors. The third one is coal. It is licorice. It is very good",
 moult:"It is April. The dark fluff in the street is only Krampus. Wren is collecting it",smoke:"The twelve smoky nights begin. If your house smells like fir and oranges, somebody has been past",
 prize:"Third prize in the costume contest went to Krampus, who says he was not in it",bday:"It is Krampus's birthday. He would like it to be known that he does not want a cake. Three flavors were suggested"};
// ---- his letters to Mocha: S.mail.unshift({id:'kr-'+k+'-'+Y,h:'krampus',k:'kr-'+k+'-'+Y,t,from:'Krampus',text,gift,reply,seen:0}); keep 40 ----
// reply is ALWAYS filled in at once (Mocha's own answer): mailUnanswered() only skips 'me' and 'Wendell', so an empty reply would make him thank Mom and Dad for it
const KRMAIL={
 hello:["Dear small sheet. We met. You did not run. I have written this down and underlined it. If you see me behind a lamppost, please act as if you did not. There are two black lumps in this envelope. One is licorice. One is coal. Krampus.",
  "Dear Krampus, I tasted the wrong one first. It was fine. I will not see you behind the lamppost. I will wave so you know that I am not seeing you. Love, Mocha","a lump of licorice (the other one was coal)"],
 dec1:["Dear small sheet. On the fifth we run. I roar. You may say your word as well, there is room for two. Please bring the pot without the lid. We have enough lids. Krampus.",
  "Dear Krampus, I practised my word all morning. A spoon fell down. I think I am ready. Love, Mocha",""],
 jan7:["Dear small sheet. There was a misunderstanding with a train. I am still here. I have unpacked. It took four minutes, because I had not packed. Krampus.",
  "Dear Krampus, I heard the train leave, and then I heard your bells not leave. That was my favorite sound this year. Love, Mocha",""],
 apr:["Dear small sheet. It is April and I am coming off. If there is a dark animal on your porch and it does not breathe, it is my shoulder. Please put it by the hedge. The chickadees need it for the eggs. Krampus.",
  "Dear Krampus, I put your shoulder by the hedge. I said good morning to it first, to be safe. Love, Mocha",""],
 june:["Dear small sheet. Today is my birthday. I am telling you because you are bad at secrets. Krampus.","Dear Krampus, I told everyone. Love, Mocha",""],
 july:["Dear small sheet. It is very hot. Yesterday I sold fourteen ices and ate nine. Come before noon. After noon I am mostly a puddle with horns. Krampus.",
  "Dear Krampus, I will come before noon. I would like the yellow one, please. I want to see what my face does. Love, Mocha",""],
 oct31:["Dear small sheet. Tonight everybody in town looks a little like us. I find it moving. I will be by the fountain from six. I am not wearing a costume. Please tell people. Krampus.",
  "Dear Krampus, I told nine people. They all said 'sure'. I am coming as a ghost. Love, Mocha",""],
 eve:["This is coal. It is not a present. It has a bow on it because the bow was in the way. K.","Dear K., I put it by my tree. It is the warmest present I have. I mean coal. Love, Mocha","a lump of coal with a red bow"]};
// ---- his notes to the player: b36Note(t,text) puts them in the cabin mailbox (at most 140 letters, signed -Krampus, so q5From finds him) ----
const KRNOTE={
 met:"you left yesterday without screaming. i have looked it up. this is allowed. -Krampus",
 ride:"somebody left a mitten in my basket. it is not mine. i have one hoof and one paw. -Krampus",
 path:"your path was icy. it is not icy now. this is not a confession. -Krampus",
 apr:"if you find fur on your porch, that is good. it means i have paid my rent. -Krampus",
 july:"i put two ices in the shade by your door. there is no shade by your door. i am sorry. -Krampus",
 oct:"the third prize was a ham. nobody can finish a ham alone. this is not an invitation. sunday. -Krampus",
 eve:"leave one lamp on tonight. not for me. my colleague has trouble with your street. -Krampus",
 lump:"a lump of coal fell on your step. the bow was already on it. look at it by daylight. it is only coal. -Krampus",
 jan7:"the train was early. that is my statement. -Krampus"};
// ---- small things the scenes need ----
const KRMORE={full:"your pockets are full. i will carry it for you. behind you. at a distance",
 eveWhere:"i am at the big tree until nine. i am not looking at it. i am only standing where it is",
 explain:"everyone can explain. go on",caught:"you did not see that. ...here. licorice. for not having seen it",
 merry:"yes. that. ...you too. that was loud. forget it",trip:"thank you. it is a long way. i have packed one sock",
 bellTwo:"you have my best one already. take licorice",noList:"not today. today the book stays shut",
 asleep:"the curtains of the red caboose are closed. something inside is snoring in four bells",
 toss:"Five rings on two horns. It is a town record. It is also the first time anybody tried",
 // Mocha's diary, only when it really happened
 rideSaw:"Krampus ran past with {name} in his basket. {name} was laughing. Krampus said it was a serious transport.",
 smoke:"There was smoke over {name}'s cabin all night. It smelled a little like oranges.",
 page:"Krampus read {name} a page out of the big book today. {name} came back smiling. I think that is the wrong way round, but I didn't tell Krampus."};
```

### 7.6 Mocha's field notes and what he does with him
Mocha decides alone. These are weighted candidates like `TAMACT`; two a day at most, so that Krampus does not take over his diary. Outcome lines are true for the clock (they only run when Krampus really is there by his plan).
```js
// ---- Mocha's own field notes: addEntry('Note',text,place,t,true), each once ever (S.kr.fn bits 1 2 4 8 16) ----
const KRFN=[
 ["Field notes: Krampus. Two long curly horns. Dark shaggy fur, the kind you could lose a button in. A red tongue that is always out, because it does not fit. One hoof and one bear foot. Four bells. He says they are for frightening. They go jing when he waves. He roared at me. I said boo. Then we both thought about that for a while. He smells like chimneys and oranges. Not scary. I have not told him."],
 ["Field notes: Krampus tracks. Hoof, paw, hoof, paw, from Wendell's gate all the way to the station. Wendell's path was swept clean next to them. I followed them to a red caboose and knocked. A voice said nobody was home. Then it asked if I wanted soup."],
 ["Field notes: the big book. The front is all the naughty things, and they are very small. The back is upside down and full of nice things, in tiny writing, with the dates. He shut it fast. I only saw one line. It said: 'Mocha. Said boo. Meant hello.'"],
 ["Field notes: Krampus in April. He comes off in big soft pieces. The chickadees carry him away and put him in the hedges. I counted three nests made of Krampus. He says he has not noticed. He walks past every one of them on tiptoe. That is hard with a hoof."],
 ["Field notes: how Krampus misses a train. He runs very fast. Then he sees the train. Then he stops to tie his shoe. He does not have shoes."]];
// ---- what Mocha decides to do with him: KRACT, the shape and the rules of TAMACT (weights only, never pushed). at = where he floats to ----
const KRACTL={
 krboo:["Snuck up on Krampus in Lantern Square and said boo. He jumped so high that all four bells rang. Then he shook my hand and asked me how I did it.",
  "Krampus hid behind a lamppost to scare me. It is a thin lamppost. He has very wide horns. I acted so surprised that he had to sit down, he was that happy."],
 krlist:["Krampus let me hold the List while he got cocoa. It is as heavy as a cat. Page twelve is all about one pigeon.",
  "Asked Krampus if I am naughty. He looked through the whole book. He wrote 'pending'. Then he gave me licorice, so I think it went well."],
 krcoal:["Helped Krampus leave warm coal on a cold step. The trick is to knock and run. I can't run, so I floated very fast and went straight through a lamppost. He wrote that down as 'advanced'.",
  "Krampus and I did a knock-and-run. We hid behind the hedge and watched the chimney start to smoke. He said it was the wind in his eyes. There was no wind."],
 krsoup:["Had soup at the red caboose. He has curtains. He says they came with it. They have tiny bells sewn on the hem. I didn't say anything."],
 krice:["Went to Krampus's ice cart. I can't eat ice, so I held a red one until it was a drink. He said that was a waste. Then he made me another one.",
  "Krampus sells ice with both feet in a bucket. The third flavor is called coal. It turned my whole sheet gray for a minute. I felt very mysterious."],
 krhorn:["Hung a little wreath on Krampus's left horn. He said 'take that off'. He wore it all day."],
 krrun:["The Krampus run! He roared and everybody screamed and we all ran round the fountain. I was in front of him. Then I was behind him. Then he was running away from me. Best night."],
 krsmoke:["Walked with the smoke pan. It smells like fir and oranges. The smoke goes round me like a scarf. Krampus says it carries the old year out of the corners. I said thank you to it as it went. You have to."],
 krtrain:["Went to the station to say goodbye to Krampus. He ran for his train and he was winning. Then he stopped to look at a pigeon until the doors were shut. 'What a pity,' he said. I have never seen anybody so happy about a train."]};
// Christmas morning, once a year, 7:30: Mocha's step
const KRXMAS="There was a lump of coal on my step this morning, with a red bow. I looked all around. Behind my mailbox there were two very long horns. I said 'thank you, nobody'. The mailbox said 'do not mention it'.";
// diary when he first appears, in any season, for an old save and for a new one
const KRFIRST="There is somebody new on Maple Row. He has horns and bells and a basket on his back, and he said BOO to a mailbox and then apologized to it. Rowan says he has been living in the red caboose behind the station. He came down for one night, one December fifth, and missed his train.";
// when = the verbs of his day at which it can happen (pure: the clock and his plan decide, so the hours you were away count too)
const KRWHEN={krboo:['krlurk','krlist'],krlist:['krlist'],krcoal:['krcoal'],krsoup:['krsplit','krmend','krsit'],krice:['krice'],krhorn:['krlurk'],krrun:['krrun'],krsmoke:['krsmoke'],krtrain:['krwait']};
function krOk(fx){return t=>{try{const K=S.kr;if(!K||!K.met&&fx!=='krboo')return false;const d=dkey(t),rk=K.rk;if(rk[fx]===d||Object.values(rk).filter(x=>x===d).length>=2)return false;// two things with him a day at most
  const b=blockAt(tPlan('krampus',t),hourAt(t));if(!b||!KRWHEN[fx].includes(b[5]))return false;const md=d%1e4;if(fx==='krhorn'&&!(md>=1207||md<=106)||fx==='krtrain'&&md!==106)return false;
  const p=TSP[b[3]],a=KRACT.find(x=>x.fx===fx);if(p&&a&&/^(krcoal|krsmoke)$/.test(fx))a.at=[p[0]+(fx==='krcoal'?1.7:-1.7),p[1]+1.2];return true}catch(e){return false}}}
const KRACT=[
 {p:'square',at:[-35.3,31.4],doing:'sneaking up on Krampus to say boo',tags:['people','cozy'],need:{fun:20,social:10},fx:'krboo',hw:1.1},
 {p:'square',at:[-36.2,28.8],doing:'holding the big book for Krampus',tags:['people','reading'],need:{curious:20,social:10},fx:'krlist',hw:.9},
 {p:'square',at:[-36,30],doing:'carrying coal with Krampus',tags:['people','helping'],need:{social:20,fun:15},fx:'krcoal',hw:1},
 {p:'station',at:[138.3,27.4],doing:'having soup at the red caboose',tags:['people','cozy'],need:{social:20,snack:15},fx:'krsoup',hw:.7},
 {p:'promenade',at:[-55.6,13.8],doing:"choosing a color at Krampus's ice cart",tags:['people','ocean'],need:{fun:20,snack:5},fx:'krice',hw:1},
 {p:'square',at:[-36,31.8],doing:'hanging a wreath on Krampus',tags:['people','cozy'],need:{fun:15,social:10},fx:'krhorn',hw:.9},
 {p:'square',at:[-34.7,33],doing:'running away from Krampus with everybody',tags:['people'],need:{fun:40,social:25},fx:'krrun',hw:3},
 {p:'square',at:[-36,31],doing:'walking with the smoke pan',tags:['people','cozy'],need:{social:20,curious:10},fx:'krsmoke',hw:1.4},
 {p:'station',s:'platform',doing:'saying goodbye to Krampus, just in case',tags:['trains','people'],need:{social:20},fx:'krtrain',hw:3}];
KRACT.forEach(a=>{a.ok=krOk(a.fx);ACTS.push(a);I5.acts.push(a);LOFX[a.fx]=krLofx});
function krLofx(act,t,live){i5Base(act,t,act.p,act.p+'.'+act.fx);S.kr.rk[act.fx]=dkey(t);const first=krMeetMo(t);try{bondAdd('krampus',2,'visit',t)}catch(e){}
 addEntry('Town',pick(KRACTL[act.fx]),act.p==='station'?'Rain City Station':act.p==='promenade'?'Waterfront Promenade':'Lantern Square',t+1);if(live&&act.fx==='krboo')npcSay('krampus','...oh. that was good',3);return{fx:act.fx,first}}
// the first time Mocha is within 10 m of him (or his first activity with him): field note 1, once ever
function krMeetMo(t){const K=S.kr;if(K.mm)return false;K.mm=t;K.fn|=1;addEntry('Note',KRFN[0][0],'Lantern Square',t,true);return true}
```
Field note 2 comes on the first morning with snow or rain, two days or more after note 1; note 3 after his fourth `krlist`; note 4 in April; note 5 with `krtrain`.

### 7.7 Friendship, handwriting, the voice for the AI
```js
// ---- friendship: Q5G.krampus (tier 2 and tier 4), NICK, HAND (typed, like a form), ASKQ (the question he asks), BIBLE (voice for the AI and the People page) ----
Q5G.krampus=[['cdb','a black candelabra',"for reading frightening things at night. or menus. it drips a little. so do i in april. it is yours."],
 ['','a train ticket home, never used',"january sixth. one way. i have a drawer full of these. please keep one. do not use it."]];
NICK.krampus='page forty';
HAND.krampus=['type','#5a2230','lined',0,''];
ASKQ.krampus=['crime','one question, for the book. what is the smallest thing you ever did wrong?',['took the last cookie','said "i am fine"','pressed the button twice','i am innocent'],
 v=>`${youName()} confessed to Krampus: ${v}`,v=>v==='i am innocent'?'innocent. i see. that is the most serious entry on the whole page':'thank you. it is very small. it is the best one i have had all week'];
BIBLE.krampus=['short, formal sentences. never uses contractions. takes tiny crimes very seriously. is secretly very kind and embarrassed when somebody notices. dry humor. never threatens anybody, never talks about punishment, children being bad, or religion',
 'keeping the List of tiny crimes, carrying coal in winter and ice in summer','06-21',
 ['missed the last train home because he ran after a girl who had lost a mitten','keeps a second List in the back of the book, upside down, with all the kind things in it','buys a ticket home every january and slows down on purpose']];
WEEKLY.krampus=['the List, volume nine',['4 small crimes','9 small crimes','15 small crimes','21 small crimes','30. sunday was busy']];
```

## 8. Sounds
Quiet, near, never a loop. New ones in the style of `SFXR.mkbong`:
```js
SFXR.krbell=()=>[AO(392,.5,.16,{w:'triangle'}),AO(587,.35,.08),AO(1046,.12,.04),AO(392,.4,.07,{at:.17})];SFXN.krbell=.32;ARL.krbell=.3; // a small cow bell, lower and rounder than Tamarack's (he uses 'bell' with k 1.9) (untried)
```
| When | Sound | How often |
|---|---|---|
| he walks within 9 m of you | hoof `tok` (g .16, k .7), paw `step` (g .4), in turns. You learn to know him by it | every step, but at most 12 s in a row, then 20 s silence |
| bells | `krbell` `{x,z,ref:3,max:14}` | when he starts, stops, bows, is hugged; walking: at most one in 6 s; on the ride only on the button and in corners |
| BOO | `boo` k .6 | first meeting, run, when Mocha says it back |
| the book | `page`, `scrib` g .25, stamp `spot` + `tok` | only during the page |
| coal | `tok` on stone, `crackle` when it burns | |
| basket | `creakG` in, `rustle` out, `swish` at the end | |
| knock and run | `knock`, door as in the game, far `crackle` | |
| rings | `whoosh` g .3, `clink` + `krbell` on a hit, `tok` in the snow | |
| train | `train` as in the game | |
| sleeping | nothing. Only the smoke | |

His talking sound comes from `VOX.krampus` (4.2).

## 9. What the save keeps
```js
// S.kr: everything Krampus knows. About 300 bytes, every field optional, damaged or missing fields become 0
function krFix(s){s=s||S;if(!s||typeof s!=='object')return s;const K=s.kr&&typeof s.kr==='object'&&!Array.isArray(s.kr)?s.kr:{},I=(v,b)=>{v=Math.floor(+v);return v>0&&isFinite(v)?Math.min(b,v):0},T=v=>I(v,9e12),o={
 w0:T(K.w0),   // when he started to wait on Maple Row (first load with him)
 met:T(K.met), // you two met
 mm:T(K.mm),   // Mocha met him
 g:typeof K.g==='string'?K.g.slice(0,24):'', // the last thing you gave him
 rd:I(K.rd,9999),rt:I(K.rt,9),rh:I(K.rh,9999),cn:I(K.cn,9999),hg:I(K.hg,9999), // rides, best toss, hits, steps with coal, hugs
 cr:I(K.cr,1023),sm:I(K.sm,4095),fl:I(K.fl,1023),fn:I(K.fn,31), // bits: ten houses, twelve nights, once-ever things, field notes
 ab:I(K.ab,9),sp:I(K.sp,9),rl:I(K.rl,99), // how far "about you" and "a story" have come, tiny crimes heard
 ev:{},rk:{}}; // {eve:2026,morn:2026,run:2026,miss:2027,...} years; {krboo:20261224,...} days
 for(const [k,re,m] of [['ev',/^[a-z]\w{1,7}$/,99999999],['rk',/^kr[a-z]{2,8}$/,99999999]]){const q=K[k];if(q&&typeof q==='object'&&!Array.isArray(q))for(const x of Object.keys(q).slice(0,24))if(re.test(x)&&I(q[x],m))o[k][x]=I(q[x],m)}
 s.kr=o;return s}
krFix(S);if(!S.kr.w0){S.kr.w0=Date.now()}
// p21Fix(S) runs before CASTB knows him and throws his two counters away: S.kr keeps them
try{const P=p21S();P.ab.krampus=S.kr.ab;P.sp.krampus=S.kr.sp}catch(e){}   // and once a second in krTick: S.kr.ab=P.ab.krampus|0;S.kr.sp=P.sp.krampus|0
// two devices: nothing of either is lost
{const u=svUnion;svUnion=function(a,b){const r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&b.kr){krFix(a);const x=a.kr,y=krFix({kr:b.kr}).kr;for(const k in y){if(k==='g')x.g=x.g||y.g;else if(k==='ev'||k==='rk')for(const q in y[k])x[k][q]=Math.max(x[k][q]||0,y[k][q]);
   else if(/^(cr|sm|fl|fn)$/.test(k))x[k]|=y[k];else if(/^(w0|met|mm)$/.test(k))x[k]=x[k]&&y[k]?Math.min(x[k],y[k]):x[k]||y[k];else x[k]=Math.max(x[k],y[k])}}}catch(e){}return r}}
```
Tried with damaged input (undefined, null, number, text, list, wrong types, far future dates): always the same clean object, and running it twice changes nothing. An older version of the game leaves `S.kr` alone (`svShape` only looks at the keys it knows). His friendship points live in `S.you.rel.krampus` and `S.bonds.krampus` as for everybody. New pocket things `krc krx krb` are `YOUX` entries; `YOUX.b40d` shows the way.
**Watch out:** `krx` must survive the night in the pocket, in the storage and on the fire. Turning it into the bell is done when it is *looked at*, never by the clock, so nobody loses it.

## 10. Test list
Make `__mocha.kr({...})` first. Dates with `S/h/lib.js`. After each: `FL.err` 0, no console errors, a picture you looked at.

**Is he here?**
1. `save14.json`, Dec 24 12:00, 18:00 and 22:30, first load: the card "Somebody with horns..." within 25 s, *Go and look*, scene complete, coal in the pocket. Then reload: no second scene, he is on the square within 90 s.
2. Same on Jul 20 11:00, Oct 20 17:50, Apr 20 10:00. *Later* three times, then day four: no card, he lives normally.
3. New game: no Krampus card in the first 6 hours. With an old v18 save and with one that already has `S.kr`.
4. `krDay` positions at 24 hours x 12 dates: never in a wall, never on a stall, never two people on one spot (`lzTaken` style check), floor height right (platform .92).
5. Walk square to caboose with the camera beside him: arrives, does not snap, does not cross the fountain or a tree.
6. People page, map chip, Town news, search for "krampus" in the chat with Mocha ("who is krampus").

**Does he talk right?**
7. All buttons on three pages, twice each. "i am the keeper of..." must never appear (`p21Clean` cuts it).
8. Type: hi, are you scary, you are cute, hug, boo, what are the twigs for, tell me a joke, where is Mocha, thanks, bye. AI on: five free questions, no contraction in three of five answers is good enough, never a threat.
9. Walk past him ten times in ten minutes: at most eight bubbles, none twice in a row.
10. Give him: coal, a mug, a scarf. Second gift the same day.
11. Bond 15, 45, 100 set by hand (`youRel`, `bondAdd`): gifts and notes arrive once, `wsFriendAt` and the evening walk home do not stumble over his home.

**Do the four things work?**
12. Basket from the square, the caboose, the promenade, a doorstep; each target; let me down at 3 s, 15 s and in the air; stick; phone turned sideways; rain at night; card open before; Mocha on the way. Ends always on free ground (`youFree`). The body of the player is whole afterwards (pose, visible, speed).
13. Page: on `save14.json` (nearly empty: `folk`, `doors` false) three lines from `KRNOW`; on the 14 day save with fields filled by hand every key once. Not one false statement. Turn the page over, close at every second.
14. Rings: five flicks up, sideways, down, very long, two fingers. In snow, on the promenade, in the caboose yard.
15. Knock and run at all ten doors, at 8:00, 14:00 and 23:00; keeper in, keeper out; standing still at the door; walking home in the middle.

**The big days**
16. Dec 24 16:00 the last round; Dec 24 23:50 not played; Dec 25 07:00 with `krx` in the pocket, in the storage, on the fire, not there at all. Dec 25 13:00 first load of the day: bell and note are there.
17. Dec 25 to Jan 5 at 18:00: twelve doors, smoke, one press each. Jan 6 17:30 to 18:40 in real time, watching and not watching; Tamarack still boards his train, his own goodbye scene is unchanged.
18. Dec 5 17:00 to 19:20 with Tamarack's arrival; the player joins, leaves, sits down.

**Laws**
19. `grep` the block for `G.act=`, `G.target=`, `G.mode=`: nothing. Mocha's activities for 14 days with `catchUpDays`: at most two Krampus lines a day, his other places keep at least nine tenths of their visits.
20. Programs not above 84 in winter; draws and triangles at the market corner, main west, main east, square: within the table. The caboose view under 150 draws. `S/m7/dl2.js` GONE 0. Start time +40 ms at most: build the caboose, the ice cart and the ledger card late.
21. At 70 px beside Tamarack, Gus and Monty, at 13:00 and 20:00: name him in one second.

## 11. Costs and risks
- **Costs:** him 1 draw (body kit), caboose 1, ice cart 1 (only Jun to Aug), rings 1 to 5 small ones for ten minutes, smoke through `moWisp` (0 new), torches 1 on one evening. No new light, no new material, no new font.
- **The basket** needs a point on each body. Ask the artist for `userData.seat=[x,y,z]` in body space (bottom of the basket). Fallback: `[0,top*.42,-.38*top/2.3]`.
- **Three bodies, one voice:** every line was read for the huge, the little and the lanky one. "wet fur weighs twenty pounds" and "i am the coat" need fur; if the lanky one wears a coat on top, skip `hot[0]`.
- **Two horned friends on one square:** Tamarack is there from 16:00 to 22:00 in his season. Their spots are at least 3 m apart ((-37.6,30.2) against (-35,28.6)); pals talk when they come within 3 m, which is wanted.
- **Quiet:** he has many lines. The budget for bubbles is his whole charm: one in 75 seconds.
