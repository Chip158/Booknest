# all repairs of the saves, as exact replacements on the ancestor (m14/town.html) -> m15/saves/town.html
import sys
S='/tmp/claude-0/s/506499491324/scratchpad/'
t=open(S+'m14/town.html',encoding='utf-8').read();n=0
def R(a,b,k=1):
    global t,n
    c=t.count(a)
    if c!=k: print('ANCHOR',c,a[:140]);sys.exit(1)
    t=t.replace(a,b);n+=1

# --- the small new field S.sv.o (his coins in the newest copy an older page wrote that is contained here)
R("x:1 while a touch is not counted in v yet (the account is being asked), k:the lastSeen it was written with (a mismatch = an older page wrote it)}.",
  "x:1 while a touch is not counted in v yet (the account is being asked), k:the lastSeen it was written with (a mismatch = an older page wrote it), l and o: lastSeen and [coins, your coins] of the newest copy of an older page that is contained}.")
R("if(!v2o(o.v))o.v={};for(const k in o.v)if(!(+o.v[k]>0))delete o.v[k];\n",
  "if(!v2o(o.v))o.v={};for(const k in o.v)if(!(+o.v[k]>0))delete o.v[k];if(o.o!==undefined&&!(Array.isArray(o.o)&&o.o.length===2&&o.o.every(svNum)))delete o.o;\n")
R("rec:'',fix:[],side:[],part:0,pb:0,","rec:'',fix:[],side:[],part:0,old:null,pt:'',oldT:0,kr:null,no:0,gone:0,pb:0,")

# --- 2: an old tab wrote over what the new game had saved here
R("SV.rec='kept '+b.k;return b.s}}if(SV.fix.length)SV.rec='fields';return s}\n",
"""SV.rec='kept '+b.k;return b.s}}if(SV.fix.length)SV.rec='fields';SV.kr=svLs(KEY+'-good');try{return svLost(s,raw)}catch(e){SV.note='lost: '+(e&&e.message);SV.look0=0;return s}}
// an older page (v18) may still be open in this browser, and it writes its own copy every 8 seconds without looking. 'mocha-old' says so for 14 days after its last word: {b:born, g:gen, t:when, c:his coins in that word, q and h: marks of his own fields, as that page wrote them and as they stood here}. While it stands,
// '-good' is kept fresh at every leave; and when KEY holds an older page's text at the start, what '-good' has and that text lacks is joined here (nothing dropped)
function svLost(s,raw){let m=null;try{m=JSON.parse(localStorage.getItem('mocha-old')||'null')}catch(e){}if(!m||m.b!==s.born||m.g!==(+s.gen||0)||!Array.isArray(m.c)||!v2o(m.q)||!v2o(m.h)||Date.now()-m.t>14*864e5)m=null;if(!svPlain(s)){SV.old=m;return s}
  let r=null;try{r=JSON.parse(localStorage.getItem('mocha-f8-restore')||'null')}catch(e){}SV.pt=raw;SV.old={b:s.born,g:+s.gen||0,t:Date.now(),c:svPair(s),q:svHs(s),h:null};const g=r&&r.h===f8Hash(raw)?null:svParse(svLs(KEY+'-good'));if(!g)return s;svShape(g);if(svPlain(g)||g.born!==s.born||(+g.gen||0)!==(+s.gen||0)||svIn2(s,g))return s;
  const a=svCopy(g),c=svPair(s),h={},f=e=>e.t+'|'+e.text,w=new Set(),D=(a.diary||[]).concat(s.diary||[]).sort((x,y)=>(+y.t||0)-(+x.t||0)).filter(e=>!w.has(f(e))&&w.add(f(e))).slice(159);if(m)for(const k in SV.old.q)if(own(m.q,k))h[k]=SV.old.q[k]!==m.q[k]&&own(m.h,k)?m.h[k]:'=';
  SV.look0=1;svUnion(a,s,m?[c[0]-m.c[0],c[1]-m.c[1]]:svPart(s,g,s)[0],h);SV.look0=0;for(const k in s)if(a[k]===undefined)a[k]=svCopy(s[k]);a.f8q=(a.f8q||[]).concat(s.f8q||[],D).slice(-400);a.lastSeen=Math.max(+a.lastSeen||0,+s.lastSeen||0);
  const v=a.sv;v.v[SV.dev]=++v.r;v.k=a.lastSeen;v.l=Math.max(+v.l||0,+s.lastSeen||0);v.o=c;v.p=Math.max(v.p,+(s.presence&&s.presence.l)||0);delete v.x;SV.note='joined -good';return a}
""")
R("try{migrate();fin();return}catch(e){SV.note='migrate: '","try{migrate();fin();if(SV.old&&!SV.old.h)SV.old.h=svHs(S);return}catch(e){SV.note='migrate: '")
R("SV.leg=!(S.sv.r>0);S.sv.w=SV.tab;","SV.leg=!(S.sv.r>0);if(SV.leg&&!isNew){S.sv.o=svPair(S);S.sv.x=1/* what he did here with the older page may not be in the account yet: counted as a touch, so it is joined even when the account answers only at a later start */}S.sv.w=SV.tab;")

# --- 3 and 4: a fault during the start
i=t.index("addEventListener('error',e=>{if(SV.up||SV.err||!e||!/TypeError");j=t.index('\n',i)
old=t[i:j]
R(old,"""// (the town is built by one async function: a fault that ends it comes as 'unhandledrejection' and no step follows. When the steps go on, it was something small beside the game, and nothing is counted or loaded again)
const svTrip=e=>{const x=e&&(e.error||e.reason),m=String(x&&x.message||e&&e.message||''),t=BOOT.t;if(SV.up||SV.err||!/TypeError|RangeError|SyntaxError|ReferenceError/.test(String(x&&x.name||m))||/webgl|THREE/i.test(m))return;
  BOOT.R.setTimeout.call(window,()=>{if(SV.up||SV.err||!BOOT.on||BOOT.go||BOOT.t!==t)return;SV.err=1;try{const k=(SV.dead?SV.dead.k:0)+1;localStorage.setItem('mocha-sv-dead',JSON.stringify({n:(SV.raw||'').length,k}));if(k<=3)location.reload()}catch(_){}},300)};
addEventListener('error',svTrip);addEventListener('unhandledrejection',svTrip);""")

# --- 1 and 5: comparing copies
R("function svCmp(a,b){const g=","""// has x lines (his diary, the texts) from the time both copies tell about that y lacks? (a line that came again the same day has moved on to the later hour: that is no new one)
const svNew=(x,y)=>['diary','texts'].some(k=>{const Y=(y[k]||[]).concat(k==='diary'&&y.f8q||[]).filter(v2o),h=new Set(),M={},K=e=>[e.k?'k'+e.k:'',String(e.text).replace(/ \\(x\\d+ today\\)$/,'')].filter(Boolean).map(q=>e.tag+'|'+q);let t0=Infinity;Y.forEach(e=>{const t=Math.round(+e.t)||0;h.add(t);t0=Math.min(t0,t||t0);if(k==='diary')K(e).forEach(q=>{M[q]=Math.max(M[q]||0,t)})});
    const t1=(+y.lastSeen||0)-13*864e5;return(x[k]||[]).some(e=>{if(!v2o(e))return false;const t=Math.round(+e.t)||0;return t>t0&&(t>t1||e.big)&&!h.has(t)&&e.tag!=='Weather'&&!(k==='diary'&&K(e).some(q=>M[q]>=t))})}),
  // was a (written by an older page) made from b, or from something later? Then it carries b's stamps
  svIn2=(a,b)=>v2o(a.sv)&&v2o(a.sv.v)&&v2o(b.sv)&&+a.sv.r>=+b.sv.r&&Object.keys(b.sv.v||{}).every(k=>+a.sv.v[k]>=+b.sv.v[k]);
function svCmp(a,b){const g=""")
R("pb=svPlain(b);if(pa&&(+b.lastSeen||0)<=(+a.lastSeen||0))return'mine';if(pa)return pb&&svLastHere(b)<svLastHere(a)-6e4?'both':'theirs';if(pb)return(+b.lastSeen||0)>(+a.sv.l||0)&&svLastHere(b)>0?'both':'mine';\n",
  "pb=svPlain(b),bl=(+b.lastSeen||0)>(+a.lastSeen||0);/* of two copies of older pages the later one wins only when the other has nothing it lacks; a page left open moves its lastSeen on, so 'later' says little */if(pa&&pb)return(bl?svNew(a,b)||svLastHere(b)<svLastHere(a)-6e4:svNew(b,a))?'both':bl?'theirs':'mine';if(pa)return bl?svNew(a,b)?'both':'theirs':svIn2(a,b)?'mine':'both';if(pb)return((+b.lastSeen||0)>(+a.sv.l||0)||svNew(b,a))&&svLastHere(b)>0?'both':'mine';\n")
R("const svOld=rs=>{if(rs&&svPlain(rs)&&v2o(S.sv))S.sv.l=Math.max(+S.sv.l||0,+rs.lastSeen||0)}","const svOld=rs=>{if(rs&&svPlain(rs)&&v2o(S.sv)&&(+rs.lastSeen||0)>=(+S.sv.l||0)){S.sv.l=+rs.lastSeen||0;S.sv.o=svPair(rs)}}")
R("  svPart=(x,mine,rs)=>{const n=","""  // (an older page's copy has no mark: what it has more than the newest such copy known counts as earned there; less never counts, it may just be older. So what he spent here stays spent)
  svPart=(x,mine,rs)=>{const pm=!!SV.at0&&(SV.leg||SV.at0.k!==seen0),pr=svPlain(rs);if(pm!==pr){const P=pm?mine:rs,Q=pm?rs:mine,q=svPair(Q),p=svPair(P),o=(Q.sv||{}).o;if(!o||P.sv&&P.sv.r>0&&!(pm&&SV.leg))return[null];return[[0,1].map(i=>{const g=Math.max(0,p[i]-o[i]);return(x===rs)===pr?g:q[i]+g-p[i]})]}
    const n=""")
R("presence:{l:SV.pl0}},c=svCmp(me,rs);","presence:{l:SV.pl0},diary:(S.diary||[]).concat(S.f8q||[]).filter(e=>e&&+e.t<=seen0),f8q:(S.diary||[]).filter(e=>e&&+e.t>seen0),texts:(S.texts||[]).filter(e=>e&&+e.t<=seen0)},c=svCmp(me,rs);")

# --- 2: both tabs open side by side
R("svSee: whose text is in KEY right now?\n","svSee: whose text is in KEY right now? ('old' = an older page's. But when another page of the new game had been further than this one before that, its '-good' says so, and that is taken in first)\n")
R("function svSee(k){if(k===SV.raw||k==null)return'same';","function svSee(k){if(k===SV.raw||k==null)return k&&k===SV.pt&&svPast()?'other':'same';")
R("(+o.gen||0)===(+S.gen||0)&&svPlain(o)?'old':'other'}","(+o.gen||0)===(+S.gen||0)&&svPlain(o)&&!svPast()?'old':'other'}\nfunction svPast(){const k=svLs(KEY+'-good');if(!k||k===SV.kr)return false;let y=false;try{const g=svParse(k);y=g&&!svPlain(g)&&g.sv.w!==SV.tab&&g.born===S.born&&(+g.gen||0)===(+S.gen||0)&&/theirs|both/.test(svCmp(S,g))}catch(e){}if(!y)SV.kr=k;return y}")
R("w=svSee(k);if(w==='other')return false;if(w==='bad')svAside(k);if(w==='old')try{svUnion(S,svParse(k))}catch(e){}svBaton(1);","w=svOldIn(k);if(w==='other')return false;if(w==='bad')svAside(k);svBaton(1);")
R("(document.hidden?svSee(svLs(KEY))!=='other':svClaim())","(document.hidden?svOldIn(svLs(KEY))!=='other':svClaim())")
R("function svClaim(){","""// an older page beside this one wrote again: only what is new in it since its last word is added (so coins he spent here stay spent, and a thing given away does not come back every 8 seconds)
function svOldTab(o,k){const p=SV.pt&&svParse(SV.pt),c=svPair(o),q=SV.old&&SV.old.c,n=p&&p.born===S.born?p:undefined;svUnion(S,o,q?[c[0]-q[0],c[1]-q[1]]:null,undefined,n);svOld(o);if(!n||svLastHere(o)>svLastHere(n))SV.hit=1;/* his hand was there: it counts as his play here */SV.pt=k;SV.oldT=Date.now();if(!SV.old)SV.old={b:S.born,g:+S.gen||0,q:svHs(o),h:svHs(S)};SV.old.t=SV.oldT;SV.old.c=c}
const svOldIn=k=>{const w=svSee(k);if(w==='old')try{svOldTab(svParse(k),k)}catch(e){}return w};
function svClaim(){""")
R("function svWrote(){SV.raw=svLs(KEY);const now=Date.now();if(now-SV.keepT>6e5&&now-SV.t0>2e4)svKeep()}\n",
  "function svWrote(){SV.raw=svLs(KEY);const now=Date.now();if(now-SV.keepT>6e5&&now-SV.t0>2e4||SV.old&&(document.hidden||now-SV.oldT<3e4))svKeep()}\n")
R("function svKeep(){SV.keepT=Date.now();const o=SV.raw&&svParse(SV.raw);if(!o||svShape(o).length)return false;try{localStorage.setItem(KEY+'-good',SV.raw);return true}",
  "function svKeep(){SV.keepT=Date.now();if(SV.kr===SV.raw&&SV.raw&&svLs(KEY+'-good')===SV.kr)return true;const o=SV.raw&&svParse(SV.raw);if(!o||svShape(o).length||SV.old&&svPlain(o))return false;try{localStorage.setItem(KEY+'-good',SV.raw);SV.kr=SV.raw;if(SV.old&&SV.old.h)localStorage.setItem('mocha-old',JSON.stringify(SV.old));return true}")
R("addEventListener('pagehide',()=>svBaton(0));","addEventListener('pagehide',()=>{if(SV.old&&SV.up&&!SV.off&&!SV.wait&&svSee(svLs(KEY))==='same')svKeep();svBaton(0)});")
R("const rs=svIn(snap.data().state,1);if(!rs){SV.syn=1;return true}\n","const rs=svIn(snap.data().state,1);if(!rs){SV.syn=1;return true}if(svPlain(rs)&&!document.hidden&&svSee(svLs(KEY))==='old')svClaim();/* the older page beside this one told the account too: first take in what it wrote here */\n")

R("SV.n.take++;if(svSee(svLs(KEY))==='other'){svReload(why);return}","SV.n.take++;const w=svOldIn(svLs(KEY));if(w==='other'){svReload(why);return}if(w==='old')both=true;")
R("let r=c==='theirs'||c==='new',b=c==='both'||r&&c!=='new'&&me.sv&&me.sv.x;","let r=c==='theirs'||c==='new',b=c==='both'||r&&c!=='new'&&(me.sv&&me.sv.x||svOldIn(svLs(KEY))==='old');")

# --- 6: the browser refuses every write
R("function svRoom(j){const put=","""// true: the browser takes no write at all now, not even a shorter word in place of a longer one. Then making room helps nothing, and nothing may be thrown away for it
function svDeny(){let k='',v='';try{for(let i=0;i<localStorage.length;i++){const q=localStorage.key(i),x=localStorage.getItem(q)||'';if(q!=='mocha-tab'&&x.length>1&&(!k||x.length<v.length)){k=q;v=x}}}catch(e){return true}if(!k)return false;try{localStorage.setItem(k,v.slice(1))}catch(e){return true}try{localStorage.setItem(k,v)}catch(e){}return false}
function svRoom(j){const put=""")
R("if(used<5e4)return false;\n","if(used<5e4)return false;if(SV.no=+svDeny())return false;\n")
R("if(svRoom(j))save.fail=0;else try{localStorage.removeItem(KEY+'-bak');","if(svRoom(j))save.fail=0;else try{if(SV.no)throw e;localStorage.removeItem(KEY+'-bak');")
R("try{if(typeof v2DropBak==='function'&&v2DropBak())localStorage.setItem(KEY,j);else throw _;save.fail=0}catch(__){save.fail=(save.fail|0)+1;if(save.fail>=2","try{if(!SV.no&&typeof v2DropBak==='function'&&v2DropBak())localStorage.setItem(KEY,j);else throw _;save.fail=0}catch(__){save.fail=(save.fail|0)+1;if(save.fail>=2")
R("||Object.keys(PHOTOS).find(k=>!pr.has(k));if(k){svBudget(tot*.7);","||Object.keys(PHOTOS).find(k=>!pr.has(k));if(k&&!svDeny()){svBudget(tot*.7);")
R("SVP.bye=null;return true}catch(e){try{if(!i){","SVP.bye=null;return true}catch(e){if(!i&&svDeny())return false;try{if(!i){")

R("return true}catch(e){try{localStorage.removeItem(KEY+'-good')}catch(_){}return false}}","return true}catch(e){if(!svDeny())try{localStorage.removeItem(KEY+'-good')}catch(_){}return false}}")
R("// true: the browser takes no write at all now","""// photos that only lived here had to make room: he is told, once, when things are calm
function svGone(){SV.gone++;clearTimeout(SV.goneT);SV.goneT=setTimeout(()=>{try{toast('This device is almost full, so '+(SV.gone>1?SV.gone+' of the oldest photos':'one of the oldest photos')+' had to go. Pinned ones always stay.')}catch(e){}SV.gone=0},4500)}
// true: the browser takes no write at all now""")
# --- 7: nearly full: only as many photos as needed, and he is told
R("for(let n=0;n<8&&L.length;n++){let c=0;while(L.length&&c<j.length*1.2+6e4){const k=L.shift();c+=PHOTOS[k].length;delete PHOTOS[k];svDropped(k)}",
  "const nd=Math.max(3e3,j.length-(svLs(KEY)||'').length+3e3);for(let n=0;n<10&&L.length;n++){let c=0;while(L.length&&c<nd*2**n){const k=L.shift();c+=PHOTOS[k].length;delete PHOTOS[k];if(!up.has(k))svGone();svDropped(k)}")

# --- 8: a very full save
R("function svTake(rs,both,why){","""// what a very full save had to shorten for the account (remoteState: the oldest texts, long letters, small facts) comes back from the copy this device had
function svLong(a,b){if(!v2o(b)||a.born!==b.born||(+a.gen||0)!==(+b.gen||0))return;const by=(L,k)=>new Map((L||[]).filter(v2o).map(e=>[String(e[k]),e])),K=e=>e&&e.t+'|'+e.from+'|'+e.text,H=new Set((a.texts||[]).map(K)),i=(b.texts||[]).findIndex(e=>H.has(K(e)));if(i>0)a.texts=b.texts.slice(0,i).concat(a.texts).slice(-150);
  const M=by(b.mail,'id'),F=by(b.learned,'topic');(a.mail||[]).forEach(l=>{const o=l&&M.get(String(l.id));if(o)for(const k of ['text','reply'])if(typeof o[k]==='string'&&typeof l[k]==='string'&&o[k].length>l[k].length&&o[k].startsWith(l[k]))l[k]=o[k]});
  (a.learned||[]).forEach(l=>{const o=l&&F.get(String(l.topic));if(o&&Array.isArray(o.facts)&&Array.isArray(l.facts)&&o.facts.length>l.facts.length&&l.facts.every(f=>o.facts.includes(f)))l.facts=o.facts.slice()})}
function svTake(rs,both,why){""")
R("else v2Merge(rs,mine,SV.look0||seen0);","else v2Merge(rs,mine,SV.look0||seen0);svLong(rs,mine);")
R("svBase(svMark(S));svOld(S);if(SV.mrg&&v2o(mine)){","svBase(svMark(S));svOld(S);if(!isNew)svLong(S,mine);if(SV.mrg&&v2o(mine)){")
R("['texts',()=>{if(Array.isArray(S.texts)&&S.texts.length>100)S.texts=S.texts.slice(-100)}]","['texts',()=>{if(Array.isArray(S.texts))while(S.texts.length>100&&sz()>V2MAX)S.texts=S.texts.slice(5)}]")
# (joining two copies queued every shared diary line a second time: 160 lines, about 60 KB for a moment, and the size guard then threw his texts away for it)
R("const c=cut==null?Infinity:cut,L=a.diary.concat(b.diary.filter(e=>e&&+e.t<=c)).concat(Array.isArray(b.f8q)?b.f8q:[]);if(L.length>160){","const c=cut==null?Infinity:cut,w=new Set(),L=a.diary.concat(b.diary.filter(e=>e&&+e.t<=c)).concat(Array.isArray(b.f8q)?b.f8q:[]).filter(e=>{const k=e&&e.t+'|'+e.text;return!w.has(k)&&w.add(k)});/* both sides carry the same lines: each once */if(L.length>160){")
open(S+'m15/saves/town.html','w',encoding='utf-8').write(t);print('ok',n)
