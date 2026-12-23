// Accept (answers and words): the six questions get their own answer 5 times out of 5 (in person and by text), with a TRUE suggestion;
// a search of all tabs (two-week save) finds no "1 chats", "1 texts", "-> home", "kept 0" or 24-hour times; helpers; the status pill in words on two lines, never cut.
const run=require('./runlib');
run(async(p,o,c,ok)=>{const Q=[['how do i play','play'],['help','play'],["i'm bored",'bored'],['who are you','who'],['where am i','where'],['where are you','whereu']];
  const FILL=/^(mhm! tell me more|that's so interesting|\*nods ghostily|hehe, you're funny|ooh, noted|hehe i like that|good to know)/;
  for(const [q,k] of Q){let n=0,ex='';for(let i=0;i<5;i++){const r=await p.evaluate(q=>__mocha.fm.answer(q),q);if(r.k===k&&r.a&&!FILL.test(r.a))n++;ex=r.a}ok(n===5,`"${q}" gets its own answer ${n}/5 in person ("${ex}")`)}
  for(const [q,k] of Q){let n=0,ex='';for(let i=0;i<5;i++){const r=await p.evaluate(q=>__mocha.fm.text(q),q);if((r.k===k||(k==='whereu'&&r.a&&!FILL.test(r.a)))&&r.a&&!FILL.test(r.a))n++;ex=r.a}ok(n===5,`"${q}" gets its own answer ${n}/5 by text ("${ex}")`)}
  // the suggestion is true: a named place in it is open right now
  let tru=0,tot=0;for(let i=0;i<12;i++){const r=await p.evaluate(()=>{const a=__mocha.fm.answer("i'm bored").a,P=Object.values(__mocha.byId).find(p=>a.startsWith(p.name+' is open'));return{a,ok:!P||(__mocha.fm.isOpen(P.id))}});tot++;if(r.ok)tru++}
  ok(tru===tot,`the bored suggestion is true every time (${tru}/${tot})`);
  const h=await p.evaluate(()=>[__mocha.fm.pl(1,'chat'),__mocha.fm.pl(3,'chat'),__mocha.fm.pl(1,'story'),__mocha.fm.pl(2,'story'),__mocha.fm.a('teal headphones'),__mocha.fm.a('glasses'),__mocha.fm.a('antlers'),__mocha.fm.a('red scarf'),__mocha.fm.words('a teal headphones at 22:30, open 18-23h · kept 0'),__mocha.fm.words('→ home')]);
  ok(h[0]==='1 chat'&&h[1]==='3 chats'&&h[3]==='2 stories'&&h[4]==='a pair of teal headphones'&&h[5]==='a pair of glasses'&&h[6]==='a pair of antlers'&&h[7]==='a red scarf',`flPl and flA: ${JSON.stringify(h.slice(0,8))}`);
  ok(h[8]==='a pair of teal headphones at 10:30pm, open 6pm to 11pm · hasn\'t happened yet'&&h[9]==='on his way home',`display words: "${h[8]}" / "${h[9]}"`);
  // search every page of the book
  const leaves=['diary','me','notes','feed','cal','letters','people','week','tnews','biz','you','set'];const BAD=[[/\b1 chats\b/,'1 chats'],[/\b1 texts\b/,'1 texts'],[/->\s?home|→ ?home/,'-> home'],[/\bkept 0\b/,'kept 0'],[/\b(?:1[3-9]|2[0-3]|00):[0-5]\d\b/,'24-hour time']];const hits=[];
  for(const l of leaves){const t=await p.evaluate(l=>{if(__mocha.openTab(l)===false)return'';const b=document.querySelector('#panel');if(b.classList.contains('hidden'))document.querySelector('#bookBtn').click();return new Promise(r=>setTimeout(()=>{const s=document.querySelector('#panel').innerText;r(s)},500))},l);
    for(const [re,n] of BAD){const m=t.match(re);if(m)hits.push(l+': '+n+' ("'+t.slice(Math.max(0,m.index-30),m.index+30).replace(/\n/g,' ')+'")')}}
  // and the cards that open from the book: the why card, the plan, the status pill
  const extra=await p.evaluate(()=>{try{__mocha.whyCard('why')}catch(e){}const s=(document.querySelector('#b29card')||{}).innerText||'';document.querySelector('#b29card').classList.add('hidden');return s+'\n'+document.querySelector('#status').textContent});for(const [re,n] of BAD){const m=extra.match(re);if(m)hits.push('cards: '+n+' ("'+extra.slice(Math.max(0,m.index-30),m.index+30)+'")')}
  ok(hits.length===0,`a search of all tabs finds no "1 chats", "1 texts", "-> home", "kept 0" or 24-hour times${hits.length?': '+hits.join(' | '):''}`);
  // why-reasons are full sentences
  const why=await p.evaluate(()=>{__mocha.whyCard('why');const L=[...document.querySelectorAll('#b29card li')].map(li=>li.textContent);document.querySelector('#b29card').classList.add('hidden');return L});
  ok(why.length>0&&why.every(t=>/^[A-Z]/.test(t)&&/[.!?]$/.test(t)),`each why-reason is a full sentence (${JSON.stringify(why.slice(0,4))})`);
  // the pill: words, two lines at most, never cut
  const pill=await p.evaluate(()=>{const s=document.querySelector('#status'),cs=getComputedStyle(s);return{t:s.textContent,ws:cs.whiteSpace,cut:s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1,lines:Math.round(s.getBoundingClientRect().height/parseFloat(cs.lineHeight||16))}});
  ok(!/→|->/.test(pill.t)&&pill.ws!=='nowrap'&&!pill.cut,`status pill in words, wraps instead of cutting ("${pill.t}", ${pill.ws}, cut ${pill.cut})`);
  const lng=await p.evaluate(()=>{const s=document.querySelector('#status');const t0=s.textContent;s.textContent='💭 having tea on the moving boxes with Wendell';const cs=getComputedStyle(s),r={h:s.getBoundingClientRect().height,lh:parseFloat(cs.lineHeight),cut:s.scrollWidth>s.clientWidth+1};s.textContent=t0;return r});
  ok(!lng.cut&&lng.h<=lng.lh*2+8,`a long status uses two lines, never a cut (height ${Math.round(lng.h)} px, line ${lng.lh} px)`);
  // "your name" hides when he knows it
  const yn=await p.evaluate(()=>{__mocha.S.mem.userName=__mocha.S.mem.userName||'Sam';__mocha.openTab('you');return[...document.querySelectorAll('#tab-you h4')].some(h=>/^\s*your name\s*$/i.test(h.textContent))});ok(!yn,'"your name" is hidden once he knows it')});
