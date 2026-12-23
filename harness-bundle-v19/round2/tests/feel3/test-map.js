// Accept (map): every known place has a name, no label covers another by more than 3 px, none is cut; a tap on empty ground does not move him;
// "Take me there" (real taps on the place, then on the button) lands within 6 units of the right door for all known places, never in water or a wall; F2 chips; redraw cost.
// node test-map.js index.html [save.json|-] [hour] [w] [h]
const run=require('./runlib');
run(async(p,o,c,ok)=>{const vw=await p.evaluate(()=>innerWidth),vh=await p.evaluate(()=>innerHeight),tag=vw+'x'+vh+(process.argv[3]&&process.argv[3]!=='-'?' (two-week save)':' (day one)');
  const open=async()=>{await p.evaluate(()=>{const b=document.querySelector('#closePanel');if(b&&!document.querySelector('#panel').classList.contains('hidden'))b.click();const w=document.querySelector('#mapWrap');if(!__mocha.fm.state().map||w.classList.contains('hidden'))__mocha.toggleMap(true)});await p.waitForTimeout(500)};
  await open();const m=await p.evaluate(()=>__mocha.fm.map());
  const kn=m.places.filter(q=>q.kn),lab=new Map(m.labels.map(l=>[l.id,l]));const miss=kn.filter(q=>!lab.has(q.id)||!lab.get(q.id).t);
  ok(miss.length===0,`${tag}: every known place has a name (${kn.length} known, ${m.labels.length} labels${miss.length?'; missing '+miss.map(q=>q.id).join(','):''})`);
  const small=await p.evaluate(()=>__mocha.fm.map().fs);ok(small>=10.5,`${tag}: labels are ${small} px (10.5 or more)`);
  const bad=m.ov.filter(x=>x[2]>3);ok(bad.length===0,`${tag}: no label covers another by more than 3 px (overlaps ${JSON.stringify(m.ov)})`);
  ok(m.cut.length===0,`${tag}: no label is cut (${m.cut.join(',')||'none'})`);
  // a real tap on empty ground: nothing moves, the map stays open
  const empty=await p.evaluate(()=>{const m=__mocha.fm.map();for(let y=20;y<m.H-20;y+=9)for(let x=20;x<m.W-20;x+=9){if(m.places.some(q=>Math.hypot(q.x-x,q.y-y)<44))continue;if(m.labels.some(l=>x>l.r[0]-6&&x<l.r[0]+l.r[2]+6&&y>l.r[1]-6&&y<l.r[1]+l.r[3]+6))continue;return[m.rect[0]+x,m.rect[1]+y]}return null});
  const y0=await p.evaluate(()=>[__mocha.YOU?__mocha.YOU.x:__mocha.you().x,__mocha.YOU?__mocha.YOU.z:__mocha.you().z]);
  if(empty)await p.mouse.click(empty[0],empty[1]);await p.waitForTimeout(300);
  const y1=await p.evaluate(()=>({x:__mocha.YOU?__mocha.YOU.x:__mocha.you().x,z:__mocha.YOU?__mocha.YOU.z:__mocha.you().z,open:!!document.querySelector('#mapWrap.fmOn'),sel:__mocha.fm.state().sel}));
  ok(!!empty&&Math.hypot(y1.x-y0[0],y1.z-y0[1])<.01&&y1.open&&!y1.sel,`${tag}: a tap on empty ground does not move him (tap at ${empty}, moved ${Math.hypot(y1.x-y0[0],y1.z-y0[1]).toFixed(2)}, map open ${y1.open})`);
  // every known place: tap its drawing, then "Take me there"
  const far=[],wet=[],res=[];let n=0;
  for(const q of kn){await open();const mm=await p.evaluate(()=>__mocha.fm.map());const g=mm.places.find(x=>x.id===q.id);await p.mouse.click(mm.rect[0]+g.x,mm.rect[1]+g.y);await p.waitForTimeout(120);
    const sel=await p.evaluate(()=>__mocha.fm.state().sel);if(sel!==q.id){const who=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.id||e.className||e.nodeName)+'@'+(e.parentElement&&(e.parentElement.id||e.parentElement.className)):'none'},[mm.rect[0]+g.x,mm.rect[1]+g.y]);far.push(q.id+'(picked '+sel+', under the tap: '+who+')');continue}
    const gb=await p.evaluate(()=>{const b=document.querySelector('#fmMap .fmCd .go');const r=b.getBoundingClientRect();return b.hidden?null:[r.left+r.width/2,r.top+r.height/2,r.height]});if(!gb){far.push(q.id+'(no button)');continue}
    await p.mouse.click(gb[0],gb[1]);await p.waitForTimeout(250);
    const r=await p.evaluate(id=>{const M=__mocha,Y=M.YOU||M.you();return{x:Y.x,z:Y.z,map:!!document.querySelector('#mapWrap.fmOn'),free:M.walkable?null:null}},q.id);
    const f=await p.evaluate(([x,z])=>{try{return{land:__mocha.fm.go?null:null}}catch(e){return{}}},[r.x,r.z]);void f;
    const chk=await p.evaluate(()=>{const s=__mocha.fm.state().went;return s});
    const d=Math.hypot(r.x-q.door[0],r.z-q.door[1]);res.push([q.id,+d.toFixed(2)]);n++;if(d>6)far.push(q.id+' '+d.toFixed(1));if(r.map)far.push(q.id+'(map still open)');
    const lw=await p.evaluate(()=>__mocha.fm.landCheck());if(!lw.land||!lw.free)wet.push(q.id+(lw.land?' wall':' water'))}
  ok(far.length===0&&n===kn.length,`${tag}: "Take me there" lands within 6 units of the right door for all ${n} known places (max ${Math.max(...res.map(x=>x[1]))}${far.length?'; far: '+far.join(', '):''})`);
  ok(wet.length===0,`${tag}: never in water or a wall (${wet.join(', ')||'all clear'})`);
  // F2: the chips fit one row without scrolling, at least 44 px, above the map (not on it)
  await open();const ch=await p.evaluate(()=>{const row=document.querySelector('#fmMap .fmCh'),B=[...row.querySelectorAll('button')].map(b=>b.getBoundingClientRect()),cv=document.querySelector('#fmMap .fmCv').getBoundingClientRect();return{n:B.length,minH:Math.min(...B.map(b=>b.height)),minW:Math.min(...B.map(b=>b.width)),rows:new Set(B.map(b=>Math.round(b.top))).size,scroll:row.scrollWidth>row.clientWidth+1,cover:B.some(b=>b.bottom>cv.top+1&&b.top<cv.bottom&&b.right>cv.left&&b.left<cv.right),ids:__mocha.fm.state().chips,dbg:JSON.stringify({wrap:document.querySelector('#mapWrap').className,B:B.map(b=>[Math.round(b.left),Math.round(b.width)])})}});console.log('  chips',ch.dbg);
  ok(ch.n>=3&&ch.n<=5&&ch.minH>=44&&ch.minW>=44&&!ch.scroll&&!ch.cover&&(vw>=700||ch.rows===1),`${tag}: F2 one-tap places: ${ch.n} chips (${ch.ids.join(', ')}), ${Math.round(ch.minW)}x${Math.round(ch.minH)} px or more, ${ch.rows} row(s), no scrolling, not on the map`);
  // a chip goes there (the map closes and he is on his way)
  const cb=await p.evaluate(()=>{const b=document.querySelector('#fmMap .fmCh [data-fmgo="home"]').getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]});await p.mouse.click(cb[0],cb[1]);await p.waitForTimeout(300);
  const hc=await p.evaluate(()=>{const Y=__mocha.YOU||__mocha.you();return{d:Math.hypot(Y.x-40,Y.z-51),map:!!document.querySelector('#mapWrap.fmOn')}});ok(hc.d<6&&!hc.map,`${tag}: the "His house" chip takes you to his door (${hc.d.toFixed(1)} units) and closes the map`);
  // redraw cost at 4 Hz, and 0 draws / 0 programs
  await open();await p.waitForTimeout(1500);const rd=await p.evaluate(()=>__mocha.fm.redraw(40)),gd=await p.evaluate(()=>__mocha.fm.ground()),st=await p.evaluate(()=>__mocha.fm.state());
  ok(rd.med<4&&st.msN>3,`${tag}: map redraw (pins) ${rd.med} ms median, ${rd.max} ms max over 40 (under 4 ms); ${st.msN} live 4 Hz redraws so far; the ground (once per open) ${gd} ms`);
  await c.shot('map-'+vw+'x'+vh+(process.argv[3]&&process.argv[3]!=='-'?'-14':'-d1')+'.png')});
