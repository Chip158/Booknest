// ==== V24 EARS, second file, 2 ==== which sound for what, how loud, and what lies under it. Loudness: measured with the loudspeaker of a phone in mind (nothing under 300 Hz counts), small things -45 to -38, a hit -36 to -31, the big ones -28 to -22 LUFS in their loudest 0.4 s, at g=1 and close by. Nothing is twice the same: another one of its kind each time, a little higher or lower, a little softer
const E=window.EARS,R=Math.random,pn=()=>performance.now(),rr=(a,b)=>a+R()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,B=E.B,last={};
const one=k=>{const L=B[k];if(!L||!L.length)return null;let i=R()*L.length|0;if(L.length>1&&i===last[k])i=(i+1)%L.length;last[k]=i;return L[i]};
// v('hit',.4,{r:1.1,lp:2000}) = one of its kind, in another mood each time
const v=(k,g,o)=>{const b=one(k);if(!b)return null;return Object.assign({b,g:g*Math.pow(10,rr(-1.6,1.2)/20)},o,{r:(o&&o.r||1)*rr(.93,1.075)})};
const S=(k,g,o)=>()=>{const p=v(k,1,typeof o==='function'?o():o);return p&&[[p],g]},P=(g,...L)=>{const q=L.filter(x=>x);return q.length?[q,g]:null};
Object.assign(E.R,{
 // snow
 plhit:o=>P(o.b?.43:.30,v('hit',1,{lp:o.b?3600:rr(1900,3000)}),o.b&&v('thud',.34)),plpat:S('pat',.105,()=>({lp:rr(1700,2600)})),plbig:()=>P(.62,v('big',1,{lp:4200})),
 plthr:()=>[[ANZ(rr(520,760),.20,.15,{f2:rr(1150,1500),a:.07,q:1.1})],1.7],plgrow:()=>P(.054,v('pat',1),v('pat',.8,{at:.24}),v('pat',.9,{at:.5})),
 plha:o=>{const p=(o.p||1)*rr(.93,1.08),n=3+(R()*3|0),L=[],up=R()<.3;for(let i=0;i<n;i++){const f=(300-i*(up?-6:11)+rr(-6,6))*p,at=i*rr(.115,.135);L.push(AO(f,.09,.05,{w:'triangle',f2:f*.82,at,a:.018}),AO(f*2.98,.07,.017,{f2:f*2.5,at,a:.02}),ANZ(1150*p,.06,.012,{at,a:.02,q:1}))}return[L,1.25]},
 hapglomp:S('glomp',.235),hapthud:S('thud',.375),puff:S('hit',.112,()=>({r:.72,lp:1300})),
 hapsplash:()=>[[ANZ(620,1.7,.20,{ft:'lowpass',f2:250,a:.05}),ANZ(1500,1.3,.055,{f2:800,q:.7,a:.12,at:.07}),AO(190,.5,.13,{f2:88,a:.02}),AO(380,.4,.05,{f2:190,a:.02})],1],
 /* his own steps in the snow, and those of the others: a creak and a crunch, never twice the same; on stone and wood everything stays as he knows it */ft:o=>o.f==='snow'?P(.115,v('pat',1,{r:.80,lp:rr(1900,2700)}),v('hit',.30,{r:.86,lp:760})):o.f==='grass'?[[ANZ(rr(760,1080),.08,.13,{q:.9,a:.02,f2:560}),ANZ(420,.05,.16,{ft:'lowpass'})],1]:null,ft2:o=>o.f==='snow'?P(.10,v('pat',1,{r:.86,lp:rr(1500,2200)}),v('hit',.26,{r:.92,lp:700})):null,
 // cloth and wind
 hapflap:()=>P(.14,v('cloth',1,{off:rr(0,3.6),d:rr(.30,.42),a:.03,lp:1900})),hapwind:S('gust',.165,{lp:2400}),
 /* what the cards of this wave brought along: the same family */nxpff:S('glomp',.20),nxflap:()=>P(.13,v('cloth',1,{off:rr(0,3.6),d:rr(.24,.34),a:.02,lp:1900})),nxwings:()=>P(.10,v('wing',1,{r:.8,lp:2000}),v('wing',.7,{r:.7,at:rr(.3,.4),lp:1700})),nxclap:()=>[[ANZ(rr(900,1400),.045,.12,{q:.7,a:.003}),AO(rr(210,270),.06,.10,{w:'triangle',f2:130}),AO(rr(500,600),.04,.05,{f2:300})],1.7],nxhop:o=>P(.30*cl(o.b||1,.5,1.6),v('thud',1,{at:.16})),nxpage:S('paper',.055,{lp:2800}),nxout:S('gust',.09,{lp:1800}),happurr:S('purr',.22),
 // small things
 hapbang:()=>[[ANZ(1300,.08,.42,{ft:'lowpass',f2:420,a:.003}),AO(310*rr(.95,1.05),.10,.20,{f2:125,a:.003}),AO(640,.05,.07,{f2:260,a:.003})],1.35],
 haptok:o=>{const f=(o.f||300)*rr(.97,1.03);return[[ANZ(820,.03,.09),AO(f,.075,.14,{w:'triangle',f2:f*.8}),AO(f*2.76,.05,.035),window.HAP&&window.HAP.id==='moth'&&B.wing?v('wing',.05,{at:.05}):null].filter(x=>x),1]},
 hapdrip:()=>{const f=rr(560,700);return[[AO(f,.05,.08,{f2:f*1.55}),AO(f*1.36,.05,.045,{f2:f*2,at:rr(.07,.11)})],1]},
 happop:o=>(o.f||420)>=900?P(.16,v('peep',1,{r:o.f/1150})):null,
 // wood, for the boat
 gwThud:S('wood',.225),gwTock:()=>{const k=rr(.96,1.05);return[[ANZ(700,.03,.08),AO(185*k,.07,.12,{w:'triangle'}),AO(545*k,.045,.06,{a:.003})],2.3/* one has to hear the knocks: they are the riddle */]},gwTick:()=>{const k=rr(.94,1.07);return[[ANZ(1100,.02,.05),AO(290*k,.05,.08,{w:'triangle'}),AO(790*k,.035,.032,{a:.003})],2.5]},
 gwPaper:S('paper',.08,{lp:3400}),gwHoo:()=>{const k=rr(.985,1.015);return[[AO(196*k,.75,.075,{a:.08,v:[4.6,.006]}),AO(294*k,.65,.045,{at:.05,a:.08}),AO(392*k,.70,.034,{a:.10,v:[4.6,.006]}),AO(588*k,.55,.015,{at:.05,a:.10}),ANZ(480,.55,.02,{a:.12})],1.1]},
 gwSnore:()=>[[AO(104,1.1,.03,{a:.35}),AO(208,1.1,.018,{a:.38}),AO(312,1.0,.014,{a:.40}),ANZ(420,1.05,.03,{a:.45,f2:300,q:.9})],.9],gwCreak:()=>{const k=rr(.9,1.12);return[[AO(92*k,.5,.05,{w:'sawtooth',ff:760,a:.06,f2:104*k,v:[9,.03]}),ANZ(420*k,.4,.03,{at:.05,a:.08,q:2})],1]},
 // cups
 incup:o=>P(.145,v('cup',1,{r:cl((o.f||1750)/1750,.6,1.5)})),incrash:()=>P(.53,v('crash',1,{lp:5200})),inclap:S('clap',.074,{lp:3000}),
 // the island
 acput:()=>P(.13,v('thud',1,{d:.22,a:.006}))/* the little motor: short, else six of them lie on each other */,aclap:S('gust',.046,{r:1.5,lp:1600}),acheart:S('heart',.36),accall:S('isle',.28),acpurr:S('purr',.34),
 acnote:o=>{const f=[196,220,246.9,293.7,329.6,392,440,493.9,587.3,659.3,784,880][cl(o.i|0,0,11)]*rr(.997,1.003);return[[AO(f,1.5,.16,{w:'triangle',a:.05,v:[4.5,.006]}),AO(f*2.005,1.1,.055,{a:.03}),AO(f*3.01,.6,.018,{a:.02}),AO(f*.5,1.6,.07,{a:.09})],.9]},
 acwater:()=>[[ANZ(rr(560,700),1.8,.16,{f2:270,q:.7,a:.35}),ANZ(rr(1350,1650),1.1,.045,{f2:850,a:.2,q:.8})],1],acwhoo:S('gust',.095,{r:1.35,lp:2400}),acsplash:()=>[[ANZ(rr(760,900),.9,.24,{f2:300,q:.6,a:.02,ft:'lowpass'}),ANZ(1500,.5,.05,{f2:800,a:.03}),AO(170,.2,.16,{f2:78,a:.012}),AO(340,.14,.06,{f2:170,a:.012})],1],
 // she
 hapwhale:o=>P(.215,v('whale',1,{r:cl((o.f||104)/104,.7,1.3)})),hapwhale2:o=>P(.19,(()=>{const b=B.whale&&B.whale[1];return b&&{b,g:1,r:rr(.95,1.06)*cl((o.f||150)/150,.7,1.3)}})()),
 // wings
 plwing:()=>P(.14,v('wing',1,{r:.66,lp:1800}),v('wing',.7,{r:.58,at:rr(.1,.22),lp:1500}))
});
// ---------- things that go on: the ball down the street, the last cup, the sled
const TWN=/^(grind|tamp|pour|steam|clink|sizzle|kettle|typing|chop|scrib|brush|page|stepN|ft2|raillk|train|crossing|ferry|foghorn|bell|creak|creakG|close|clack|slide|sign|door|gull|crow|robin|chickadee|hummer|flicker|buoy|pier|tink|clock|bikebell|freewheel|kf|mhum|shutter|coin|mail|buy|textIn|textOut)$/;
Object.assign(E.H,{
 /* a hit is heard over the whole little square, not only at his feet; the big one down the street */plhit:o=>o.x==null?o:Object.assign({ref:5,max:26},o),plbig:o=>o.x==null?o:Object.assign({ref:9,max:60},o),plha:o=>o.x==null?o:Object.assign({ref:5,max:22},o),plthr:o=>o.x==null?o:Object.assign({ref:4,max:16},o),
 haprum:o=>{const g=cl(o.g||.5,.1,1);E.loop('ball',{b:'deep',x:o.x,z:o.z,ref:11,max:62,g:.50*g,r:1.15-.35*g,s:1.15,o:.9,k:.35,lp:900});E.loop('ball2',{b:'snow',x:o.x,z:o.z,ref:9,max:50,g:.34*g,r:1.05-.4*g,s:1.15,o:.7,k:.35,lp:2200});return B.deep?null:o},
 inroll:o=>{const k=o.k||1;if(k<.7){/* a moose that snores under a hat */audShot('acpurr',Object.assign({},o,{k:.82,g:(o.g||.5)*.8}));return B.purr?null:o}if(k>1.3||!B.roll)return o;/* one cup, round and round: the quicker the higher; and each time its handle comes round it knocks */const q=cl(((o.g||.3)-.25)/.3,0,1);E.loop('cup',{b:'roll',x:o.x,z:o.z,ref:6,max:22,g:.042+.115*q,r:.62+.5*q,s:.25+.5*(1-q),o:.25,k:.06,lp:3200});return Object.assign({},o,{n:1,g:.10+.16*q})},
 // the cup is out of the tower, and nothing falls. This is the moment the whole café stops: no tune, no rain, no spoon. It stays so until long after the crash
 inrim:o=>{const g=o.g||0;if(g>.6&&HI()==='cups')E.hush('cups',{m:0,a:0,i:.22,s:g<.8?24:4.5/* (the one that settles by itself, later: they were listening already) */,o:5});return o},
 inclick:o=>{if(HI()==='cups')E.hush('cups',{m:0,a:0,s:3.4,o:6});return o},
 /* he says boo under his sheet: a breath and a round u, bigger when he means it. (The flight asks for a pop the first time and for a wind after that, both with .34) */pop:o=>SFLY()&&o.g===.34?Object.assign({},o,{boo:1,g:.8}):o,whoosh:o=>SFLY()&&o.g===.34?Object.assign({},o,{boo:2,g:1}):o,
 /* the boat opens its eyes: after 'It is a sheet.' nobody says anything, and then it is no pop but two notes and a light on top */gwPop:o=>E.Q.eyes?Object.assign({},o,{eyes:1,g:.8}):o,
 plsg:o=>{const M=window.MND;return M&&M.wk?Object.assign({},o,{g:(o.g||.34)*2.7}):o},
 /* he hangs on the hand of the clock: ten times the same creak was a machine */creakG:o=>SFLY()?Object.assign({},o,{k:(o.k||1)*rr(.84,1.18),g:(o.g||1)*rr(.55,1.05)}):o,
 snroll:o=>S_on()?B.snow?null:o:o,
 /* a heart as big as a room, fifty times in two minutes: it is loud when it is new or when something changes, then it sinks under the water, and only every second one is heard (one still sees all of them). Her three knocks stay as they are */acheart:o=>{const t=pn(),g=o.g||0;if(g>=.28)return o;if(t-hT>3e4||Math.abs(g-hG)>.03){hN=0;hG=g}hT=t;const k=++hN<5?1:hN<11?.66:.42;return hN>7&&hN%2?null:Object.assign({},o,{g:g*k})},
 /* and the little motor: first one hears it, then one hears the sea */acput:o=>{const t=pn();if(t-mT>5e3)mN=0;mT=t;mN++;return Object.assign({},o,{g:(o.g||.7)*(mN<12?1:mN<30?.72:.5)})}
});
let hT=-1e9,hG=0,hN=0,mT=-1e9,mN=0;const boo=(n)=>{const f=(n>1?rr(196,222):rr(262,290)),l=n>1?.62:.34;return[[AO(f*.86,l,.055,{w:'triangle',f2:f*(n>1?.80:1.02),a:.045,v:[5.6,.012]}),AO(f*1.72,l*.95,.034,{f2:f*(n>1?1.6:2.04),a:.05,v:[5.6,.012]}),AO(f*3.44,l*.6,.007,{f2:f*3.2,a:.05}),ANZ(620,l*.8,.05,{f2:380,a:.03,q:.8})],1.5]};
E.R.pop=o=>o.boo?boo(1):null;E.R.whoosh=o=>o.boo?boo(2):P(.05,v('gust',1,{r:2.1,off:rr(.24,.40),d:rr(.52,.70),a:.2,lp:1900}));/* (when he hurries by: the same soft air as before, without the hiss) */
E.R.gwPop=o=>o.eyes?[[AO(262,1.2,.05,{w:'triangle',a:.03}),AO(393,1.2,.036,{w:'triangle',a:.05,at:.07}),AO(660,1.0,.018,{a:.06,at:.15}),AO(1320,.6,.005,{a:.06,at:.18})],1.3]:null;
E.R.inroll=o=>(o.k||1)>1.3?null:P(.16,v('cup',1,{r:.74,lp:1700}));
const SFLY=()=>window.SHT&&window.SHT.on;
const HI=()=>{const H=window.HAP;return H&&H.on?H.id:''},S_on=()=>{const Y=window.PLY;return Y&&Y.S&&Y.S.on?Y.S:null},deaf=n=>E.a<.2&&TWN.test(n);
// what stands round the big moments is quiet, too: no coffee grinder in a silence
/* the sentence after which a whole square holds its breath */{const f=babble;babble=function(id,t){if(t==='It is a sheet.')E.hush('eyes',{m:0,a:.05,i:.6,s:6.5,o:5});else if(/^listen\. you can hear/.test(t)&&HI()==='cups')E.hush('cups',{m:0,a:0,i:1.6,s:8,o:5});return f.apply(this,arguments)}}
{const f=audShot;audShot=function(n,o){if(E.on&&deaf(n))return null;return f.call(this,n,o)}}
// ---------- the great moments, looked at ten times a second
let fs0='',gu=0,gs=false,sh=0;E.W.push(()=>{const Y=window.PLY,F=Y&&Y.F,H=HI();
 // the end of the fight. Two eyes, nobody breathes; then the snow of the whole street comes to him, louder and louder; it falls, and for half a second there is nothing at all; then the big soft door; then the ears are full of snow, and somebody begins to laugh
 if(F&&F.on&&F.fin){const s=F.st;if(s==='poof')E.hush('heap',{m:0,a:.04,i:.35,s:1,o:4});else if(s==='rise'){const r=cl((F.ball&&F.ball.r||0)/2.1,0,1);E.hush('heap',{m:0,a:.04,s:1,o:4});E.loop('up',{b:'snow',g:.015+.16*r*r,r:.8+.35*r,lp:900+2300*r,s:.3,o:.12,k:.15});E.loop('up2',{b:'deep',g:.01+.24*r*r,r:.62+.5*r,lp:900,s:.3,o:.12,k:.15})}else if(s!=='out')E.hush('heap',{m:0,a:.04,s:1.2,o:5});
  if(s==='white'&&fs0!=='white')E.muffle(520,.9,2.2);fs0=s}else fs0='';
 if(H==='cups'){/* she carries forty cups through the room: the tune draws back with every step, until there is only china to be heard. It had played on under it as if nothing were going to happen */const c=window.HAP.cur,t=c&&c.t||0;if(t>5)E.hush('cupsT',{m:cl(.36-(t-5)*.022,.05,.36),a:cl(.9-(t-5)*.03,.35,.9),i:2.5,o:6,s:.7})}else if(E.Q.cups)E.hush('cups',0);
 // while something big goes on the tune steps back by half, for a small one a little. The sounds of the street are the tune then
 {const c=window.HAP&&window.HAP.cur,z=c&&c.d?c.d.size||1:0;if(z>1||F&&F.on||window.GRW&&window.GRW.on)E.hush('big',{m:.36,a:.8,i:1.5,o:4,s:.8});else if(z)E.hush('small',{m:.6,a:.9,i:1.5,o:3,s:.8})}
 // she swims over the roofs: the street holds its breath
 if(H==='whale')E.hush('whale',{m:.03,a:.22,i:2,o:5,s:.6});
 // a night without lamps, and hiccups in a library: both live from what one does not hear
 if(H==='star')E.hush('star',{m:.06,a:.30,i:2.5,o:5,s:.6});else if(H==='hic')E.hush('hic',{m:.10,a:.30,i:1.5,o:4,s:.6});
 // his first own sentence: the street is dark, and so it is quiet
 const M=window.MND;if(M&&(M.wk||M.wh))E.hush('mind',M.wk?{m:0,a:.10,i:.8,o:6,s:6.5}/* and it stays quiet until he has said it */:{m:.18,a:.35,i:2,o:3,s:.5});
 if(window.ACR&&window.ACR.on)E.hush('isle',{m:.30,a:.8,i:2,o:4,s:.6});
 // the sheets of the street: wind that comes in gusts, and cloth
 if(H==='wash'&&!IN.on){gu+=.1;/* it comes, blows for eight seconds and lets go: between two gusts one hears the people */const s=Math.sin(gu*.38),w=s>0?Math.sqrt(s)*(.78+.22*Math.sin(gu*2.1)):0;if(w>.02)E.loop('wash',{b:'cloth',g:.13*w*w,r:.8+.24*w,lp:1100+1100*w,s:.4,o:.9,k:.35});if(s>0&&!gs)audShot('hapwind',{g:.7});gs=s>0}
 // two sheets in the air: the quicker, the more they flutter
 const Q=window.SHT;if(Q&&Q.on){const s=cl(Math.hypot(Q.vx||0,Q.vz||0)/9,0,1);E.hush('fly',{m:.6,a:.7,i:1.5,o:3,s:.6});if(!Q.in&&!Q.hide&&Q.ph!=='learn'||sh>0)E.loop('fly',{b:'cloth',g:.02+.075*s,r:.8+.35*s,lp:900+900*s,s:.4,o:.8,k:.3})}
 // the sled: snow under it, wind in the ears, nothing at all while it flies, and in the tunnel the walls come close
 const L=S_on();if(L){const q=cl((L.v||0)/17,0,1),go=L.st==='go';if(go&&!L.air){E.loop('sled',{b:'snow',g:.05+.17*q,r:.95+.5*q,lp:1300+1500*q,s:.13,o:.10,k:.05})}if(go)E.loop('sledw',{b:'cloth',g:(.015+.05*q*q)*(L.air?.6:1),r:1.1+.4*q,lp:1000+900*q,s:.3,o:.4,k:.2});E.hush('sled',{m:.3,a:.4,i:1,o:3,s:.6})}
});
// ---------- a room answers, a street in snow does not: the echo is as large as the place
let tn=0;E.W.push(()=>{const A=AUD,n=A.rn&&A.rn[2];if(!n||A.roomT!=='hall')return;const L=S_on();if(!L)tn=0;else if(L.tn&&!tn)tn=pn();const tun=tn&&pn()-tn<1100,sn=typeof SNOWU==='object'&&SNOWU?SNOWU.value:0,w=tun?3.2:AP.pid?1.35:E.L.up||fs0?.9:.75-.4*cl(sn,0,1);if(Math.abs(w-(E.rv||0))>.02){E.rv=w;n.gain.setTargetAtTime(w,A.c.currentTime,.25)}});
// ---------- they are worked out now, one after the other, the snow first
let t0=0;const br=()=>pn()-t0<3?0:new Promise(g=>setTimeout(()=>{t0=pn();g()},14));
const bake=async()=>{const L=MK(R,br),low=audTier()==='LOW';for(const k of ['hit','pat','thud','glomp','big','cup','cloth','snow','deep','wood','gust','crash','roll','wing','peep','paper','clap','whale','isle','heart','purr']){if(low&&/snow|deep|cloth|clap/.test(k))continue;t0=pn();for(let i=0;i<L[k][0];i++){let d=await L[k][1](i),b,q=d.sr;try{b=AUD.c.createBuffer(1,d.length,q)}catch(e){/* an older phone takes no list below 22 kHz: every number twice as often */const o=new Float32Array(d.length*2);for(let j=0;j<d.length;j++){o[2*j]=d[j];o[2*j+1]=(d[j]+(d[j+1]||0))/2}d=o;q*=2;b=AUD.c.createBuffer(1,d.length,q)}if(b.copyToChannel)b.copyToChannel(d,0);else b.getChannelData(0).set(d);(B[k]=B[k]||[]).push(b);await br()}}E.done=1};
E.bake=bake;bake().catch(e=>{E.err=E.err||'bake '+e.message});
return{};
