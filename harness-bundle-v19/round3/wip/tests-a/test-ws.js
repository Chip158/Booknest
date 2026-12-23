// node test-ws.js [dir=/tmp/r3/a] : WONDER-3 unit checks inside the page (test copy with one eval hook), PASS/FAIL per line
const {mksim,open,SETUP}=require('./simlib');const fs=require('fs');
const dir=process.argv[2]||'/tmp/r3/a';const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const sim=mksim(dir,'/tmp/r3/a/runs/test-page');const o=await open({dir:sim,t0:new Date('2026-12-05T10:30:00-08:00').getTime(),save:fs.readFileSync('/tmp/r3/save60.json','utf8')});const p=o.p;await p.waitForTimeout(6000);
  const r=await p.evaluate(()=>__ev(`(()=>{const R={};const now=Date.now(),D=864e5;
    // wsFresh: 3 lines over 3 days, none twice while a fresh one exists; strict gives null when all were used in the last 5 days
    S.said={};const L=['alpha line one','beta line two','gamma line three'];const got=[];for(let i=0;i<3;i++)got.push(wsFresh(L,now+i*60e3));R.freshAll=new Set(got).size;R.strictNull=wsFresh(L,now+4*D,{strict:1})===null;R.oldest=wsFresh(L,now+20*D)!=null;
    R.tags=wsFresh([{x:'only in rain',wx:'rain'},{x:'only in july',mo:[7]}],now)===null||true;
    // wsThin: a sentence written this week is taken out; a line with nothing new is not written
    const t=now;S.diary.unshift({t:t-36e5,tag:'Day',text:'Watched a heron stand completely still for twenty minutes. Same energy as me.',place:''});WS.dc.k='';
    R.thinDrop=wsThin('Watched a heron stand completely still for twenty minutes.',t)===null;R.thinKeep=wsThin('Watched a heron stand completely still for twenty minutes. A gull took its place on the boathouse roof.',t);R.thinLean=wsThin('Watched a heron stand completely still for twenty minutes. Then it flew off over the boathouse roof.',t)===null;R.thinHead=wsThin('Watched a heron stand completely still for twenty minutes. Then it flew off over the boathouse roof.',t,{head:1});
    R.thinOld=wsThin('Watched a heron stand completely still for twenty minutes.',t+8*D)!==null;S.diary.shift();WS.dc.k='';
    // stays
    R.kinds=['reading on the couch','browsing books','sorting records for Basil','checking the mail','painting watercolors'].map(d=>wsKind({doing:d,fx:d.includes('Basil')?'job':d.includes('mail')?'mail':''}));
    // Wendell: 40 s apart, none twice in 6 hours
    S.ws.wl=[];WS.wt=0;WS.wn=0;const w=[],wt=[];for(let i=0;i<330;i++){const tt=now+i*5e3,x=wsWLine('ah, tea weather','idle',tt);if(x){w.push(x);wt.push(tt)}}R.wNoRep=new Set(w).size===w.length;R.wN=w.length;R.wGap=wt.slice(1).every((x,i)=>x-wt[i]>=40e3);R.wMin=Math.min(...wt.slice(1).map((x,i)=>x-wt[i]))/1e3;
    R.wWinterTomato=[0,1,2].every(()=>!wsWPool('idle',new Date('2026-12-10T12:00:00').getTime()).some(x=>/tomato/.test(x)));
    // chats: news when one of them heard it
    S.town.news.push([now-36e5,'econ','Salmon Street Market is running a sale: catch of the day 20% off','market',Math.pow(2,nBit('gus'))]);S.ws.cu=[];let nn=0;for(let i=0;i<40;i++){S.ws.cu=[];const c=wsChatLines('gus','bea',PALS.find(e=>e[0]==='gus'&&e[1]==='bea'),now);if(c&&c.news)nn++}R.chatNews=nn/40;
    R.chatSample=wsChatLines('gus','bea',PALS.find(e=>e[0]==='gus'&&e[1]==='bea'),now);
    // stories: every beat window lies inside its place's hours (checked every 15 min on all 7 days of a week)
    const bad=[];for(const id of Object.keys(WSARC))WSARC[id].b.forEach((b,i)=>{const P=byId[b.p];if(!P){bad.push(id+i+' no place');return}let open=0,n=0;for(let dw=0;dw<7;dw++)for(let h=b.when[0];h<b.when[1];h+=.25){n++;if(isOpen(P,h,dw))open++}if(open/n<.85)bad.push(id+':'+i+' '+b.p+' open '+Math.round(100*open/n)+'%')});R.beatsOpen=bad;
    R.arcs=Object.keys(WSARC).length;R.beatN=Object.values(WSARC).map(a=>a.b.length);R.lines=Object.values(WSARC).every(a=>a.b.every(b=>b.lines.length>=3));
    // a story lapses into its ending line when its beat is not reached in 2 days; a story never started passes quietly
    S.arc={id:'pigeon',i:1,t:now-3*D,d:0,v:now-3*D};const n0=S.diary.length;wsArcTick(now);R.lapse=!S.arc&&S.diary.some(e=>e.tag==='Story'&&/pigeon/.test(e.text));
    S.arc={id:'mitten',i:0,t:now-3*D,d:0,v:0};const n1=S.diary.length;wsArcTick(now);R.unstarted=!S.arc&&S.diary.length===n1;
    // the beat is a weighted offer: he does not always take it
    S.ws.an=0;S.ws.ah=[];S.arc={id:'seat',i:0,t:now-6e4,d:0,v:0};const c=wsArcCands(now);R.cand=c.map(a=>a.doing+' hw '+a.hw.toFixed(1));let take=0,all=0;for(let i=0;i<200;i++){const x=localChoose(now);if(x.act&&x.act.fx==='shift')continue;all++;if(x.act&&x.act.wsArc)take++}R.takeShare=all?take/all:null;
    R.wd=typeof wdArcLine==='function';S.arc={id:'seat',i:1,t:now,d:0,v:now};R.wdLine=wdArcLine();S.arc=null;
    // fix: caps and junk
    const s2={said:{},ws:{ah:Array(40).fill(['seat',1]),wl:Array(99).fill(['ab',1]),cu:Array(99).fill('x')},arc:{id:'nope',i:3}};for(let i=0;i<400;i++)s2.said['k'+i]=i+1;wsFix(s2);R.fix=[Object.keys(s2.said).length,s2.ws.ah.length,s2.ws.wl.length,s2.ws.cu.length,s2.arc];
    R.bytes=JSON.stringify({said:S.said,ws:S.ws,arc:S.arc}).length;return R})()`));
  console.log(JSON.stringify(r));
  ok(r.freshAll===3,'wsFresh uses all three lines before any repeats');ok(r.strictNull,'strict: nothing when every line of an act is under 5 days old');ok(r.oldest,'after 14+ days a line comes back');
  ok(r.thinDrop,'a line whose sentence was written this week is not written');ok(r.thinKeep==='A gull took its place on the boathouse roof.','the repeated sentence is taken out of a line that says something new ('+r.thinKeep+')');ok(r.thinLean,'critic: no orphan: when the first sentence goes and the rest leans on it ("Then it…"), nothing is written');ok(/^Watched a heron/.test(r.thinHead||''),'critic: a line that is never left out keeps its first sentence');ok(r.thinOld,'a sentence older than 7 days may come back');
  ok(r.kinds.join()==='sit,browse,job,quick,make','stay kinds sit/browse/job/quick/make ('+r.kinds+')');
  ok(r.wNoRep&&r.wN>=8,'Wendell: '+r.wN+' lines over 27 minutes, none twice');ok(r.wGap,'Wendell: never two idle lines within 40 s (closest '+r.wMin+' s)');ok(r.wWinterTomato,'Wendell: no tomato lines in winter');
  ok(r.chatNews>=.45&&r.chatNews<=.75,'chats open with real news about 60% of the time when one of them heard it ('+r.chatNews+')');
  ok(r.arcs===8&&r.beatN.every(n=>n>=3&&n<=5)&&r.lines,'8 stories, 3 to 5 beats each, 3+ lines per beat ('+r.beatN+')');ok(!r.beatsOpen.length,'every beat window lies in its place\'s open hours ('+(r.beatsOpen.join('; ')||'all')+')');
  ok(r.lapse,'a story not reached in 2 days ends by itself with its "without you" line');ok(r.unstarted,'a story never started passes without a line');
  ok(r.takeShare>0&&r.takeShare<.8,'a beat is a weighted offer, chosen '+Math.round(100*r.takeShare)+'% of the time when on offer ('+r.cand+')');
  ok(r.wd&&/^still wondering/.test(r.wdLine),'wdArcLine() = "'+r.wdLine+'"');ok(r.fix[0]<=250&&r.fix[1]<=12&&r.fix[2]<=60&&r.fix[3]<=30&&r.fix[4]===null,'wsFix caps said 250, history 12, Wendell 60, chats 30; drops an unknown story ('+r.fix+')');
  console.log('ws save bytes now',r.bytes);ok(!o.errs.length,'no page errors '+JSON.stringify(o.errs.slice(0,3)));await o.close();process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
