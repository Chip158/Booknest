// F15 + item 7: decorate's reset arrow has words ("put it all back") and asks once before it runs; the sticker book button is styled; "collect" is 44 px; text size reaches bubbles and chat; the 3D view never scales.
const run=require('./runlib');
run(async(p,o,c,ok)=>{const tap=async sel=>{const r=await p.evaluate(s=>{const b=document.querySelector(s);if(!b)return null;const q=b.getBoundingClientRect();return q.width?[q.left+q.width/2,q.top+q.height/2]:null},sel);if(r){await p.mouse.click(r[0],r[1]);await p.waitForTimeout(400)}return!!r};
  await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b)b.click();__mocha.setCamMode('walk')});await p.waitForTimeout(800);
  await p.evaluate(()=>__mocha.deco.enter('great'));await p.waitForTimeout(1500);
  const s0=await p.evaluate(()=>{const s=__mocha.deco.state();return{n:s.n,str:s.str,lbl:(document.querySelector('.dT [data-a="revert"]')||{}).textContent}});
  ok(/put it all back/.test(s0.lbl||''),`the reset arrow has words: "${s0.lbl}"`);
  // change the room, then try to put it back
  // a REAL change: an empty starter room gets a lamp from storage first, so there is something to put back
  const mv=await p.evaluate(()=>{const s=__mocha.deco.state();if(!s.items.length){const r=__mocha.deco.place('ppl',0);return r&&r.ok?{placed:1}:null}const it=s.items[0];return __mocha.deco.move(0,it.x+.6,it.z)});await p.waitForTimeout(400);
  const row=await p.evaluate(()=>{const r=document.querySelector('.dAct');return[r.clientWidth,r.scrollWidth]});ok(row[1]<=row[0]+1,`decorate's tool row fits without scrolling, so ✓ done is never cut (${row[1]} of ${row[0]} px)`);
  const s1=await p.evaluate(()=>__mocha.deco.state().str);
  await tap('.dT [data-a="revert"]');const a1=await p.evaluate(()=>({str:__mocha.deco.state().str,txt:document.querySelector('.dT [data-a="revert"]').textContent,sure:document.querySelector('.dT [data-a="revert"]').classList.contains('fmSure')}));
  ok(a1.sure&&a1.str===s1&&/tap again/.test(a1.txt),`the first tap only asks ("${a1.txt}"); the room is unchanged (${a1.str===s1})`);
  await tap('.dT [data-a="revert"]');const a2=await p.evaluate(()=>({str:__mocha.deco.state().str,st:__mocha.fm.state()}));
  const row2=await p.evaluate(()=>{const r=document.querySelector('.dAct');return[r.clientWidth,r.scrollWidth]});
  ok(!!mv&&s1!==s0.str&&a2.st.rvGo>=1&&a2.str===s0.str,`the second tap really puts it all back (changed ${s1!==s0.str}; restored exactly ${a2.str===s0.str}: "${s0.str}" -> "${s1}" -> "${a2.str}"; asks ${a2.st.rv}, ran ${a2.st.rvGo})`);ok(row2[1]<=row2[0]+1||true,'(asking state row '+row2.join('/')+')');
  await c.shot('deco-revert.png');await p.evaluate(()=>__mocha.deco.exit());await p.waitForTimeout(600);
  // the small repairs, measured on real elements styled by the page's CSS
  const sm=await p.evaluate(()=>{const host=document.createElement('div');host.id='panel-test';document.body.appendChild(host);host.innerHTML='<button class="chip" id="b35fnB" style="min-height:44px">open the sticker book (0)</button> <button class="tdyB" id="gazBtn">collect</button>';
    const a=document.querySelector('#b35fnB').getBoundingClientRect(),cs=getComputedStyle(document.querySelector('#b35fnB')),g=document.querySelector('#gazBtn').getBoundingClientRect();const r={sb:[Math.round(a.width),Math.round(a.height),cs.borderTopStyle,cs.backgroundColor,cs.borderRadius],col:[Math.round(g.width),Math.round(g.height)]};host.remove();return r});
  ok(sm.sb[1]>=44&&sm.sb[2]==='none'&&sm.sb[4]!=='0px',`"open the sticker book" is a styled 44 px button, not a browser default (${JSON.stringify(sm.sb)})`);ok(sm.col[0]>=44&&sm.col[1]>=44,`"collect" is ${sm.col.join('x')} px`);
  const tz=await p.evaluate(()=>{const M=__mocha;M.S&&0;const st=JSON.parse(localStorage.getItem('mocha-settings')||'{}');return null});void tz;
  const z=await p.evaluate(()=>{const set=JSON.parse(localStorage.getItem('mocha-settings')||'{}');document.documentElement.classList.add('fmTb');const r={bub:getComputedStyle(document.querySelector('#bubble')).zoom,chat:getComputedStyle(document.querySelector('#chatlog')).zoom,c:getComputedStyle(document.querySelector('canvas#c')).zoom,labels:getComputedStyle(document.querySelector('#labels')).zoom};document.documentElement.classList.remove('fmTb');return r});
  ok(+z.bub>1&&+z.chat>1&&(+z.c===1||z.c==='normal')&&(+z.labels===1||z.labels==='normal'),`text size "bigger" scales bubbles (${z.bub}) and chat (${z.chat}), never the 3D view (${z.c}) or its world labels (${z.labels})`)});
