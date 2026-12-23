// ==== JOIN (v20): one thing at a time when the game opens. The replay of the missed hours first, then a look at the town with him in it, then at most one card. ====
const JN={q:0,tap:-1e9,seen:0,hid:0,r16:0};// q: quiet half seconds in which the town was really on the screen
for(const ev of['pointerdown','click','keydown'])addEventListener(ev,()=>{JN.tap=performance.now()},true);
LIFE.on('jn',v=>{if(v)JN.q=0});
LIFE.every(()=>{try{if(wdL.on||wdL.arm===1||wdL.hide||R16.on||document.hidden||GOV.fr<20){JN.q=0;return}}catch(e){}JN.q++;if(JN.r16)JN.r16--},500);
// the Dispatch opens only when somebody asked for it (a tap); the Today card carries its headline and a link to it
{const d0=dispatch;dispatch=function(){const el=$('#b29dsp'),was=el&&!el.classList.contains('hidden'),r=d0.apply(this,arguments);try{if(!was&&el&&performance.now()-JN.tap>900){el.classList.add('hidden');JN.hid++}}catch(e){}return r}}
// Today waits for the replay, for the first card of a new game and for ten quiet seconds in town
{const b0=f6Busy;f6Busy=function(){if(F6.auto||F6.pend){if(JN.q<20||JN.r16>0)return true}return b0.apply(this,arguments)}}
{const r0=r16Done;r16Done=function(){const r=r0.apply(this,arguments);if(r)JN.r16=180;return r}}
// the first card of a new game waits until he has been in the picture for a moment (at most 12 s)
{const s0=r16Show;r16Show=function(){try{const n=performance.now();if(!R16.on&&!R16.shown){if(!JN.f)JN.f=n;if(n-JN.f<12e3){let ok=false;if(mocha.visible){const v=new THREE.Vector3(G.x,mocha.position.y+.8,G.z).project(camera);ok=v.z<1&&Math.abs(v.x)<.75&&v.y>-.35&&v.y<.7}
  if(!ok){JN.seen=0;return false}if(!JN.seen)JN.seen=n;if(n-JN.seen<2200)return false}}}catch(e){}return s0.apply(this,arguments)}}
try{window.__mocha.join=()=>JN}catch(e){}
// ==== JOIN END ====
