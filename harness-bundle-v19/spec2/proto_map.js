// PROTOTYPE (menus-1): a portrait town map. One monotone warp per axis keeps every street straight, gives the crowded core twice the room, and inverts exactly for taps.
window.PMAP=(function(){
 const M=__mocha,byId=M.byId,S=M.S,G=M.G;
 const KX=[-108,-62,-52,58,72,158],KZ=[-122,-82,-66,56,70,112];           // world knots
 const FX=[0,.105,.15,.76,.815,.985],FZ=[.035,.085,.13,.80,.865,.955];
 const NUDGE={lantern:[-9,0],studio:[7,0],evergreen:[-7,0],grocery:[5,0],cafe:[-9,0],records:[2,0],threads:[-13,0],nursery:[5,0],mk1treeho:[34,-2],townhall:[-3,0],station:[-14,0],willa:[-6,-4],conservatory:[-8,4]};   // screen px, only to open the tight pairs                 // where they land on the sheet, 0..1
 const wr=(v,K,F)=>{if(v<=K[0])return F[0];for(let i=1;i<K.length;i++)if(v<=K[i]){const t=(v-K[i-1])/(K[i]-K[i-1]);return F[i-1]+t*(F[i]-F[i-1])}return F[F.length-1]};
 const SHORT={home:'Mocha',cabin:'You',neighbor:'Wendell',willa:'Willa',cafe:'Café',records:'Records',bookstore:'Books',library:'Library',market:'Fish',thrift:'Thrift',grocery:'Grocery',petstore:'Pets',cinema:'Cinema',mk1treeho:'Tree house',studio:'Art',phones:'Phones',bikes:'Bikes',station:'Trains',needle:'Sky Needle',arcade:'Arcade',wheel:'Wheel',ferry:'Ferry',park:'Lake park',square:'',townhall:'Town Hall',bakery:'Bakery',threads:'Clothes',nursery:'Plants',evergreen:'Furniture',lantern:'Candles',fogwell:'Fogwell',cemetery:'Cemetery',lighthouse:'Lighthouse',troll:'Troll',hill:'Lookout',conservatory:'Glasshouse',gumwall:'Gum wall'};
 const EMO={home:'👻',cabin:'🏡',neighbor:'🦝',willa:'🕯️',cafe:'☕',records:'💿',bookstore:'📚',library:'🏛️',market:'🐟',thrift:'🧥',grocery:'🥕',petstore:'🐾',cinema:'🎬',studio:'🎨',phones:'📱',bikes:'🚲',station:'🚆',needle:'🗼',arcade:'🕹️',wheel:'🎡',ferry:'⛴️',park:'🦆',square:'⛲',townhall:'🏛️',bakery:'🥐',threads:'👕',nursery:'🪴',evergreen:'🛋️',lantern:'🕯️',fogwell:'🏢',cemetery:'🪦',lighthouse:'🗼',troll:'🌉',hill:'🔭',conservatory:'🌿',gumwall:'🫧'};
 const known=p=>!p.secret||(S.discovered||S.found||[]).includes(p.id)||(S.seen||{})[p.id];
 let sel='cafe';
 function open(){const el=document.createElement('div');el.id='pm';el.innerHTML=`<style>
 #pm{position:fixed;inset:0;z-index:30;background:rgba(30,20,16,.55);display:flex;flex-direction:column;padding:max(12px,env(safe-area-inset-top)) 10px 10px;font-family:inherit}
 #pm .sh{flex:1;min-height:0;background:#F7EBD3;border-radius:24px;box-shadow:0 6px 0 rgba(60,36,24,.35),inset 0 0 0 2px #E7D3AF;display:flex;flex-direction:column;overflow:hidden}
 #pm .hd{display:flex;align-items:center;gap:10px;padding:10px 10px 8px 18px}#pm .hd b{font:700 22px/1.1 Georgia,"Iowan Old Style",serif;color:#3A2420;flex:1}#pm .hd button{width:44px;height:44px;border-radius:50%;border:0;background:#EAD9B8;font-size:18px;color:#3A2420}
 #pm .cv{flex:1;min-height:0;margin:0 10px;border-radius:18px;overflow:hidden;position:relative;box-shadow:inset 0 0 0 2px #D9BF92}#pm canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:18px}
 #pm .pmc{display:flex;align-items:center;gap:12px;padding:12px 14px 14px}#pm .pmc .ic{width:52px;height:52px;border-radius:16px;background:#EAD9B8;display:flex;align-items:center;justify-content:center;font-size:28px;flex:none}
 #pm .pmc div.t{flex:1;min-width:0}#pm .pmc .t b{display:block;font:700 17px/1.2 Georgia,"Iowan Old Style",serif;color:#3A2420}#pm .pmc .t span{font-size:13px;color:#6B5444;font-weight:600}
 #pm .pmc .go{min-height:48px;padding:0 18px;border:0;border-radius:24px;background:#B4482E;color:#fff;font:800 15px ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 rgba(0,0,0,.2);white-space:nowrap}</style>
 <div class="sh"><div class="hd"><b>Rain City</b><button aria-label="close">✕</button></div><div class="cv"><canvas></canvas></div>
 <div class="pmc"><div class="ic">☕</div><div class="t"><b>Drizzle &amp; Bean Café</b><span>open till 7pm · Mocha is heading here</span></div><button class="go">Take me there</button></div></div>`;
 document.body.appendChild(el);const c=el.querySelector('canvas'),r=c.getBoundingClientRect(),k=devicePixelRatio;c.width=r.width*k;c.height=r.height*k;const g=c.getContext('2d');g.scale(k,k);draw(g,r.width,r.height);return[r.width,r.height]}
 function rr(g,x,y,w,h,q){g.beginPath();g.roundRect(x,y,w,h,q)}
 function house(g,x,y,s,wall,roof,lit,big){g.fillStyle='rgba(60,36,24,.18)';g.beginPath();g.ellipse(x,y+s*.52,s*.62,s*.16,0,0,7);g.fill();
  g.fillStyle=wall;rr(g,x-s*.46,y-s*.18,s*.92,s*.7,s*.08);g.fill();g.strokeStyle='#4A3026';g.lineWidth=1.3;g.stroke();
  g.fillStyle=roof;g.beginPath();g.moveTo(x-s*.6,y-s*.12);g.lineTo(x-s*.34,y-s*.52);g.lineTo(x+s*.34,y-s*.52);g.lineTo(x+s*.6,y-s*.12);g.closePath();g.fill();g.stroke();
  g.fillStyle='#fff';g.globalAlpha=.9;g.beginPath();g.moveTo(x-s*.42,y-s*.42);g.quadraticCurveTo(x,y-s*.64,x+s*.42,y-s*.42);g.lineTo(x+s*.34,y-s*.52);g.lineTo(x-s*.34,y-s*.52);g.closePath();g.fill();g.globalAlpha=1;
  }
 function draw(g,W,H){const X=x=>wr(x,KX,FX)*W,Z=z=>wr(z,KZ,FZ)*H;
  g.fillStyle='#EDE9DC';g.fillRect(0,0,W,H);
  // snow ground tint + soft blotches
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<60;i++){g.fillStyle=i%2?'rgba(255,255,255,.35)':'rgba(190,200,190,.16)';g.beginPath();g.ellipse(rnd()*W,rnd()*H,14+rnd()*34,8+rnd()*16,0,0,7);g.fill()}
  // water
  g.fillStyle='#8FB4BF';g.beginPath();g.moveTo(0,0);const sh=X(-61);g.lineTo(sh,0);for(let y=0;y<=H;y+=22)g.quadraticCurveTo(sh+(y/22%2?4:-3),y+11,sh,y+22);g.lineTo(0,H);g.closePath();g.fill();g.strokeStyle='#F7EBD3';g.lineWidth=2.5;g.stroke();
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1.5;for(let i=0;i<22;i++){const x=rnd()*sh*.7+4,y=rnd()*H;g.beginPath();g.arc(x,y,5,Math.PI*1.15,Math.PI*1.85);g.stroke()}
  for(const [a,b,c2,d] of M.PIERS){g.fillStyle='#B98A5C';rr(g,X(a),Z(c2),X(b)-X(a)+3,Math.max(12,Z(d)-Z(c2)),2);g.fill();g.strokeStyle='rgba(74,48,38,.5)';g.lineWidth=1;g.stroke()}
  // streets
  const st=M.STREETS;for(const pass of [0,1])for(const [n,a,b,c2,d] of st){g.strokeStyle=pass?'#E3C9A0':'#C9A577';g.lineWidth=(n==='Drizzle Alley'?6:12)+(pass?0:3);g.lineCap='round';g.beginPath();g.moveTo(X(a),Z(b));g.lineTo(X(c2),Z(d));g.stroke()}
  // rail
  g.strokeStyle='#6B4A36';g.lineWidth=2;g.setLineDash([3,4]);g.beginPath();g.moveTo(X(151.4),0);g.lineTo(X(151.4),H);g.stroke();g.setLineDash([]);
  // trees
  const P=Object.values(byId),pts=P.map(p=>[X(p.x),Z(p.z)]);for(let i=0,n=0;i<900&&n<90;i++){const x=sh+10+rnd()*(W-sh-18),y=8+rnd()*(H-14);if(pts.some(q=>Math.abs(q[0]-x)<27&&Math.abs(q[1]-y)<30))continue;let rd=false;for(const [,a,b,c2,d] of st){const x0=Math.min(X(a),X(c2))-9,x1=Math.max(X(a),X(c2))+9,y0=Math.min(Z(b),Z(d))-9,y1=Math.max(Z(b),Z(d))+12;if(x>x0&&x<x1&&y>y0&&y<y1)rd=true}if(rd)continue;n++;const s=7+rnd()*5;g.fillStyle='rgba(60,36,24,.15)';g.beginPath();g.ellipse(x,y+1,s*.6,s*.2,0,0,7);g.fill();g.fillStyle=['#5E7A62','#6E8B6A','#54705E'][i%3];g.beginPath();g.moveTo(x-s*.55,y);g.lineTo(x,y-s*1.7);g.lineTo(x+s*.55,y);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.moveTo(x-s*.22,y-s*1.02);g.lineTo(x,y-s*1.7);g.lineTo(x+s*.22,y-s*1.02);g.fill()}
  // street names, small, along the road, only where there is room
  g.fillStyle='#8A6646';g.font='italic 600 10px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Main Street',X(108),Z(0));g.fillText('Fog Street',X(-42),Z(-48));g.fillText('Maple Row',X(-46)+8,Z(58));
  // places
  const L=P.filter(p=>!p.lot||p.id==='cabin').filter(p=>p.id!=='promenade').sort((a,b)=>a.z-b.z);const lab=[];
  for(const p of L){const nd=NUDGE[p.id]||[0,0],x=X(p.x)+nd[0],y=Z(p.z)+nd[1],kn=known(p),hm=/^(home|cabin|neighbor|willa)$/.test(p.id),s=hm||/library|fogwell|townhall|cinema|station/.test(p.id)?28:25;
   if(!kn){g.fillStyle='rgba(74,48,38,.12)';g.beginPath();g.arc(x,y,12,0,7);g.fill();g.fillStyle='#8A6646';g.font='700 15px Georgia,serif';g.fillText('?',x,y+1);continue}
   const out=/park|square|wheel|ferry|hill|gumwall|troll|cemetery/.test(p.id);
   if(p.id===sel){g.fillStyle='rgba(180,72,46,.22)';g.beginPath();g.arc(x,y,s*.95,0,7);g.fill();g.strokeStyle='#B4482E';g.lineWidth=2;g.stroke()}
   if(out){g.fillStyle='#F7EBD3';g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle='#4A3026';g.lineWidth=1.2;g.stroke();g.font='15px system-ui';g.fillText(EMO[p.id]||'📍',x,y+1)}
   else{house(g,x,y,s,p.id==='home'?'#8E6FA8':p.id==='cabin'?'#C08A54':p.wall||'#D9C3A0',p.id==='home'?'#4B3A66':p.id==='cabin'?'#7A3B2A':'#7A4A38');g.font=Math.round(s*.46)+'px system-ui';g.fillText(EMO[p.id]||'🏠',x,y+s*.2)}
   lab.push([p,x,y+s*.5+9,hm])}
  const B=[];for(const [p,x,y,hm] of lab){const t=SHORT[p.id]!=null?SHORT[p.id]:p.name.replace(/^The /,'');if(!t)continue;g.font=(hm?'800 ':'700 ')+'10.5px ui-rounded,system-ui,sans-serif';const w=g.measureText(t).width+7,cx=Math.max(w/2+3,Math.min(W-w/2-3,x));const q=[cx-w/2,y-6.5,w,13];B.push([p.id,q]);g.fillStyle=hm?'#B4482E':'rgba(247,235,211,.94)';rr(g,...q,6.5);g.fill();g.fillStyle=hm?'#fff':'#3A2420';g.fillText(t,cx,y+.5)}
  let ov=[];for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i][1],b=B[j][1];if(a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3])ov.push(B[i][0]+'/'+B[j][0])}
  // who is where
  const pin=(x,y,e,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y-17,12,0,7);g.fill();g.beginPath();g.moveTo(x-6,y-9);g.lineTo(x,y);g.lineTo(x+6,y-9);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y-17,9.5,0,7);g.fill();g.font='13px system-ui';g.fillText(e,x,y-16)};
  pin(X(G.x)+(Math.hypot(G.x-40,G.z-42)<12?16:4),Z(G.z)-6,'👻','#B4482E');const y=M.you();pin(X(y.x)-16,Z(y.z)+2,'🙂','#D9A02E');
  window.PMAPOV={n:B.length,ov}}
 return{open}})();
