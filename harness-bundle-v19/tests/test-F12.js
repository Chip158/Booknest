// F12: pay on the chip, help-wanted chalk, first-day welcome with the way there, field-notes hints; a new player with 0 coins reaches a paying shift < 2 min
const {open}=require('/home/user/Booknest/ghost-town/tools/test/lib.js');const dir=process.argv[2];
(async()=>{const o=await open({dir,hour:11});const p=o.p,ok=[];const A=(c,m)=>{ok.push((c?'PASS ':'FAIL ')+m)};try{
await p.waitForFunction(()=>window.__mocha&&__mocha.S,null,{timeout:120000});const t0=Date.now();
const s0=await p.evaluate(()=>({coins:__mocha.S.you.coins,shc:Object.keys(__mocha.S.you.shc||{}).length,near:__mocha.q12Near3(),chalk:__mocha.q12Near3().map(x=>__mocha.chalkLine(x)),chips:__mocha.chips('juniper')}));
console.log(JSON.stringify(s0));A(s0.shc===0,'new player has no shifts');A(s0.chalk.every(c=>/help wanted! 8 to 20 coins/.test(c)),'chalk boards near the cabin say help wanted + pay');
A(s0.chips.some(l=>/^Need a hand\? 8–20 🪙$/.test(l)),'talk chip shows the pay before starting');
await p.evaluate(()=>{__mocha.S.you.coins=0;const g=document.querySelector('.r16go');if(g)g.click()});// merged build: tap through track R's opening card first
// welcome note: keep the page "present" with a tiny input every few seconds
let card=null;for(let i=0;i<20&&!card;i++){await p.mouse.move(5+i,5);await p.waitForTimeout(3000);await p.evaluate(()=>{const g=document.querySelector('#r16.on .r16go,.r16go');if(g&&g.offsetParent)g.click()});card=await p.evaluate(()=>{const c=document.querySelector('#q5w.on .q5c');return c?{t:c.querySelector('.q5t').textContent,fs:parseFloat(getComputedStyle(c.querySelector('.q5t')).fontSize),btn:[...c.querySelectorAll('button')].map(b=>b.textContent)}:null})}
console.log('card',JSON.stringify(card),'after',Date.now()-t0);A(card&&/8 to 20 coins/.test(card.t),'welcome note names the pay');A(card&&card.fs>=15,'note text >=15px ('+(card&&card.fs)+')');A(card&&card.btn.includes('show me the way'),'welcome has a way-there button');
await p.screenshot({path:'/tmp/v19/trackQ/f12-welcome.png'});
await p.evaluate(()=>{[...document.querySelectorAll('#q5w button')].find(b=>b.textContent==='show me the way').click()});
const shop=await p.evaluate(()=>{const n=__mocha.q12Near3();return n});let arr=null,last=null;const tw=Date.now();
for(let i=0;i<40&&!arr;i++){await p.waitForTimeout(3000);await p.mouse.move(50+i,50);last=await p.evaluate(()=>{const w=__mocha.walker();let best=null;for(const pid of ['cafe','records','bookstore','library','market','thrift','grocery','petstore','cinema','studio','phones','bikes','station','arcade','bakery','threads','nursery','evergreen','lantern']){const d=__mocha.doorOf(pid);if(d){const k=Math.hypot(d.x-w.x,d.z-w.z);if(!best||k<best[1])best=[pid,k]}}return{w,best}});if(last.best&&last.best[1]<3.5&&!last.w.tg)arr=last}
console.log('walk',JSON.stringify(last),'secs',(Date.now()-tw)/1000);const total=(Date.now()-t0)/1000;A(arr&&total<120,'reached a shop door with a paying shift in '+total.toFixed(0)+' s (real time incl. boot)');
// field notes hint
const fn=await p.evaluate(()=>{__mocha.fnOpen?__mocha.fnOpen():null;const c=document.querySelector('.b35card');return c?c.textContent.slice(0,2000):''});A(/where to look/.test(fn)&&/Pearl/.test(fn),'field notes show where to look and who buys');
}catch(e){console.log('ERR',e)}console.log(ok.join('\n'));console.log('errs',o.errs);await o.close()})();
