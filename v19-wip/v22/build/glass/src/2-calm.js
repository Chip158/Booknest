// ==== GLASS 2: THE CALM SCREEN (phones) ==== the satchel and one small ghost at the edge. The stick appears under the thumb; for his first three walks a faint ring shows where. The red number on the satchel is the only thing that counts.
const GLC={pT:'',pU:0,wd:0,wx:0,wz:0,wg:0,n:-1,dt:0,bx:'',ck:0,on:0},glOn=()=>F2U.on>0;
{const st=document.createElement('style');st.id='v22css';const C='html.touch body.flcalm.walk.v22c',N=':not(.v22rest,.r9calm,.krcine,.ylxon,.ylxw,.sktop)',dk='rgba(42,28,22,.92)';st.textContent=`
html.touch body.flcalm.v22c #zoom{opacity:0!important;pointer-events:none!important}/* two fingers do that */
${C} :is(#zoom,#emoteBtn,.spk,.npChip,#mochaPill,#sky){opacity:0!important;pointer-events:none!important;transition:opacity .5s}
${C}.v22t${N} :is(#mochaPill,#sky){opacity:1!important}${C}.v22t${N} #mochaPill{pointer-events:auto!important}
${C} #joy:not(.float){opacity:0!important;pointer-events:none!important;transition:opacity .5s}${C}.v22g${N}:not(.flfan,.hhon,.lf5busy,.skon) #joy:not(.float){opacity:1!important;background:rgba(255,250,242,.10)!important;box-shadow:inset 0 0 0 2px rgba(255,250,242,.55),0 0 0 1px rgba(42,28,22,.12)!important;backdrop-filter:none!important}${C}.v22g #joy:not(.float) #knob{font-size:0!important;width:44px!important;height:44px!important;background:rgba(255,250,242,.5)!important;box-shadow:none!important}
${C} #joy.float{background:rgba(255,250,242,.14)!important;box-shadow:inset 0 0 0 1.5px rgba(255,250,242,.55),0 0 0 1px rgba(42,28,22,.10)!important;backdrop-filter:none!important}${C} #joy.float #knob{font-size:0!important;width:46px!important;height:46px!important;background:rgba(255,250,242,.82)!important;box-shadow:0 1px 4px rgba(42,28,22,.25)!important}
${C} .lbl{opacity:0!important}body.v22dr :is(#ptag,.lbl,.v22tag){opacity:0!important;transition:none!important;pointer-events:none!important}
${C} #ptag{border-radius:10px;padding:7px 13px 7px 21px;background:radial-gradient(circle at 10.5px 50%,#8A6A4C 0 2px,#E6CFA8 2.5px 3.8px,transparent 4.3px),#FFF8EC;box-shadow:inset 0 0 0 1px rgba(201,160,106,.45),0 2px 0 rgba(58,36,32,.2),0 5px 14px rgba(40,24,16,.24)}
${C} #near{opacity:0!important;pointer-events:none!important}
${C} :is(#b35chip,#knockBtn){visibility:hidden!important;pointer-events:none!important}
${C} #flSat{width:54px!important;height:54px!important;background-size:37px!important;transition:opacity .5s,transform .16s!important}${C}${N}:not(.flfan,.v22t) #flSat:not(:has(em.on)){opacity:.78}${C} #flSat s{display:none!important}
${C} #edge{width:40px;height:40px;margin:-20px 0 0 -20px;box-shadow:0 0 0 1.5px rgba(227,162,74,.9),0 2px 6px rgba(58,36,32,.2)}${C} #edge .flGh{width:26px;height:26px}${C} #edge::before{content:'';position:absolute;inset:-8px}${C} #edge .edT{display:none!important}
${C} #flDots{display:none!important}
.v22tag{position:fixed;left:0;top:0;z-index:3;display:none;border:0;margin:0;padding:8px 14px 8px 21px;min-height:40px;max-width:236px;box-sizing:border-box;border-radius:11px;background:radial-gradient(circle at 10.5px 50%,#8A6A4C 0 2.2px,#E6CFA8 2.7px 4.1px,transparent 4.6px),#FFF8EC;color:#3A2420;font:800 14.5px/24px ui-rounded,"SF Pro Rounded","Nunito",system-ui,sans-serif;box-shadow:inset 0 0 0 1px rgba(201,160,106,.45),0 2px 0 rgba(58,36,32,.2),0 5px 14px rgba(40,24,16,.24);white-space:nowrap;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .2s;will-change:transform}
.v22tag span{display:inline-block;max-width:182px;overflow:hidden;text-overflow:ellipsis;vertical-align:top}.v22tag i{font-style:normal;margin-right:6px;font-size:16px}.v22tag.tgS i{margin:0}
.v22tag::after{content:'';position:absolute;width:15px;height:8px;background:#FFF8EC;display:none}
.v22tag.tgU::after{display:block;left:calc(50% + var(--px,0px));top:-7px;margin-left:-7px;clip-path:polygon(50% 0,100% 100%,0 100%)}.v22tag.tgD::after{display:block;left:calc(50% + var(--px,0px));bottom:-7px;margin-left:-7px;clip-path:polygon(0 0,100% 0,50% 100%)}
.v22tag.tgL::after,.v22tag.tgR::after{display:block;width:8px;height:14px;top:50%;margin-top:-7px}.v22tag.tgL::after{left:-7px;clip-path:polygon(100% 0,100% 100%,0 50%)}.v22tag.tgR::after{right:-7px;clip-path:polygon(0 0,0 100%,100% 50%)}
.v22tag::before{content:'';position:absolute;inset:-9px}.v22tag.on{opacity:1}.v22tag:active{background-color:#FCEBD0}
.v22tag.tgS{background:#FFF8EC;padding:0;width:38px;min-height:38px;height:38px;border-radius:19px;text-align:center;line-height:38px}.v22tag.tgS i{font-size:18px}.v22tag.tgS:active{background:#FCEBD0}.v22tag.tgS.on{opacity:.95}.v22tag.tgS::after{display:none!important}
.v22tag:focus-visible{outline:3px solid #B4482E;outline-offset:2px}
body:is(.r9calm,.hhon,.skon,.sktop,.krcine,.ylxon,.ylxw,.v22rest,.b35fishing) .v22tag{opacity:0!important;pointer-events:none!important}
${C} .nc{background:none!important;box-shadow:none!important;border:0!important;color:#FFFAF2!important}
${C} .nc :is(.ncT,.ncS){color:#FFFAF2!important;opacity:1;text-shadow:1px 1px 0 ${dk},-1px 1px 0 ${dk},1px -1px 0 ${dk},-1px -1px 0 ${dk},0 1.4px 0 ${dk},0 -1.4px 0 ${dk},1.4px 0 0 ${dk},-1.4px 0 0 ${dk},0 2px 5px rgba(42,28,22,.75),0 0 14px rgba(42,28,22,.5)}${C} .nc .ncT{font-size:21px}${C} .nc .ncT:after{display:none}
${C} .nc.v22x .ncT{display:none}
${C} .nc.v22h .ncT{font:800 13.5px/1.3 ui-rounded,"SF Pro Rounded",system-ui,sans-serif;letter-spacing:0}
${C} #toast{top:var(--v22tt,calc(72px + env(safe-area-inset-top)))!important}
${C}.flfan #dock{grid-template-columns:repeat(3,96px)!important}
#v22wave,#v22snd,#v22pho{display:none}${C} #dock>:is(#v22wave,#v22snd,#v22pho){display:block}
${C}.v22fan #emoteFan.on{transform-origin:50% 0;animation:flFan .2s cubic-bezier(.2,1.2,.4,1)}
@media (orientation:landscape) and (max-height:520px){${C}.flfan #dock{grid-template-columns:repeat(5,84px)!important}${C}.flfan #dock>button{width:84px!important;height:74px!important;background-size:34px;background-position:center 8px}${C} #toast{top:var(--v22tt,calc(56px + env(safe-area-inset-top)))!important}}
@media (prefers-reduced-motion:reduce){.v22tag{transition:none}${C}.v22fan #emoteFan.on{animation:none}}`;document.head.appendChild(st);
 const D=$('#dock'),ft=D.querySelector('.flF'),add=(id,l,im,fn)=>{const b=document.createElement('button');b.id=id;b.type='button';b.className='round';b.dataset.fl=l;b.setAttribute('aria-label',l);b.style.backgroundImage=im;b.onclick=e=>{e.stopPropagation();flFan(0);fn()};D.insertBefore(b,ft);return b};
 add('v22wave','Wave',F2I.smile,()=>{try{glMood()}catch(e){}});F2I.cam=F2I.smile.slice(0,F2I.smile.indexOf('%3Ccircle'))+encodeURIComponent(`<path fill='#4F6B9A' d='M17 13l2.6-4.5h8.8L31 13h7a4.5 4.5 0 0 1 4.5 4.5v17A4.5 4.5 0 0 1 38 39H10a4.5 4.5 0 0 1-4.5-4.5v-17A4.5 4.5 0 0 1 10 13z'/><path fill='#F7EBD3' stroke='none' d='M7 19h34v4.5H7z'/><circle fill='#FFFDF8' cx='24' cy='26' r='9'/><circle fill='#9CC3CF' cx='24' cy='26' r='5'/><circle fill='#E3A24A' stroke='none' cx='36' cy='17' r='1.7'/></svg>`)+'")';
 add('v22pho','Photo',F2I.cam,()=>{try{youEmote('photo')}catch(e){}});const sb=add('v22snd','Sound',F2I.on,()=>{const s=document.querySelector('.spk');if(s)s.click()});
 {const f=spkDraw,ic=()=>{const m=SET.snd.mode;sb.style.backgroundImage=F2I[m==='muted'?'muted':m==='quiet'?'quiet':'on']};spkDraw=function(){const r=f.apply(this,arguments);try{ic()}catch(e){}return r};ic()}}
// what lies invisible on the glass takes no room from the speech bubbles
{const f=HUD.bands;HUD.bands=function(){const o=f.apply(this,arguments);if(!glOn()||camS.mode!=='walk')return o;const t=document.body.classList.contains('v22t');return o.filter(b=>!(b.id==='speaker'||b.id==='emote'||b.id==='nowPlaying'||b.id==='b35chip'||b.id==='knock'||b.id==='zoom'||b.id==='near'||b.id==='joy'||!t&&(b.id==='status'||b.id==='sky')))}}
{const f=HUD.vis;HUD.vis=function(s){if(F2U.on&&camS.mode==='walk'&&s.id==='nowPlaying')return false;return f.call(this,s)}}
// the red number: unread texts, and one more when he has a story to tell
{const f=flTick;flTick=function(now){f.apply(this,arguments);if(!glOn()||camS.mode!=='walk')return;if(now<GLC.ck)return;GLC.ck=now+260;const U=F2U,e=U.sat&&U.sat.querySelector('em');if(!e)return;const n=(U.un|0)+(U.st>0?1:0),t=n>9?'9+':n?String(n):'';if(e.textContent!==t){e.textContent=t;e.classList.toggle('on',n>0)}}}
// a notice lies under the name card, never on it, and never half way down the picture
{const f=ntcPlace;ntcPlace=function(){const r=f.apply(this,arguments);try{const e=$('#toast');let t='';if(glOn()&&camS.mode==='walk'&&POP.nc.on&&BAN.el){const b=BAN.el.getBoundingClientRect();if(b.height)t=Math.round(Math.max(b.bottom+8,56))+'px'}if(t)e.style.setProperty('--v22tt',t);else e.style.removeProperty('--v22tt')}catch(e){}return r}}
// his line at the top shows itself for four seconds when he starts something new, or when you tap the ghost at the edge
function glPill(now,ms){GLC.pU=now+(ms||4000)}
function calmTick(dt,now){const c=document.body.classList,on=glOn();if(on!==!!GLC.on){GLC.on=on?1:0;c.toggle('v22c',on)}if(!on)return;const w=camS.mode==='walk';
  const t=$('#mochaPill .status').textContent;if(t!==GLC.pT){if(GLC.pT&&w&&G.mode!=='trip')glPill(now);GLC.pT=t}
  const p=w&&(now<GLC.pU&&!POP.nc.on&&!POP.ntc.cur&&!DOR.on&&!TK.open||F2U.fan>0);if(p!==GLC.p){GLC.p=p;c.toggle('v22t',!!p)}
  // the board itself has come into the picture: the name on the card is no longer needed
  if(w&&POP.nc.on&&POP.nc.s&&now>(GLC.nt||0)){GLC.nt=now+240;const p=byId[POP.nc.key];if(p&&BAN.el&&!BAN.el.classList.contains('v22x')&&glSign(p,1))BAN.el.classList.add('v22x')}
  // his first three walks: a walk counts after 25 steps with the stick, one for every time he goes out
  const g=(SET.gw|0)<3;if(g!==GLC.g){GLC.g=g;c.toggle('v22g',g)}
  if(!w){GLC.wd=0;GLC.wc=0;return}if(STICK.id!==null){const d=Math.hypot(YOU.x-GLC.wx,YOU.z-GLC.wz);if(d<2)GLC.wd+=d;if(!GLC.wc&&g&&GLC.wd>25){GLC.wc=1;GLC.wd=0;SET.gw=(SET.gw|0)+1;saveSet()}}GLC.wx=YOU.x;GLC.wz=YOU.z}
