// what the fronts share: FRO.move = things that turn (put in by the fronts, turned in block B), FRO.door = colours of the leaves
const FRO={move:[],film:null,board:{},soft:0};
// small things behind glass and small lamps go into the goods batch: no shadow, not drawn beyond 45 units
{const r0=PB.raw;PB.raw=(k,x,z)=>r0(FRO.soft&&k==='vc'?'gd':k,x,z)}FRO.s=(fn,...a)=>{const q=FRO.soft;FRO.soft=1;try{return fn&&fn(...a)}finally{FRO.soft=q}};
// the sign sheet: texts of this job take rows of two heights only (29 and 58), so 320 rows hold them all
{const c0=SGN.cell;SGN.cell=function(job,key,w,h,draw){const k=job+'|'+key;if(job!=='fronts'||SGN.memo[k])return c0.apply(SGN,arguments);const H=h<=29?29:h<=58?58:h,u=c0.call(SGN,job,key,w,H,draw);u[1]+=(H-Math.ceil(h))/1024;return u}}
const FR_=(()=>{const {box,beam,cyl,sph,lathe,tube,plate,face,sub,wall,win,glow,lit,sweep,mix,dim,jit,rr,pk}=K,PI=Math.PI,H=PI/2,U={PI,H},stage=(x,y,w,h,s,fn,o)=>K.stage(x,y,w,h,s,(...a)=>FRO.s(fn,...a),o);U.stage=stage;
 // [z of the wall face, half width, half depth]
 U.size=p=>({W:p.w/2+.02,Z:p.d/2+.02,h:p.h+(p.up||0)});
 // the body: front with its windows, both sides, the back. o: h, paint, side [[x,y,w,h,slot],...] flat windows on both sides, back the same for the back wall
 U.body=(p,b,c,h,wins,o={})=>{const {W,Z}=U.size(p),q={paint:o.paint,foot:.16};K.front(-W,W,0,h,Z,0,b,c,wins,q);for(const a of [H,-H]){wall(-Z,Z,0,h,W,a,o.sb||b,o.sc||c,null,q);sub(0,0,0,a,0,0,()=>(a>0?o.right||o.side||[]:o.left||o.side||[]).forEach(v=>U.flat(v[0],v[1],v[2],v[3],W,p.id+v[4],o)))}wall(-W,W,0,h,Z,PI,o.sb||b,o.sc||c,null,q);sub(0,0,0,PI,0,0,()=>(o.back||[]).forEach(v=>U.flat(v[0],v[1],v[2],v[3],Z,p.id+v[4],o)))};
 // a window for walls nobody stands in front of: about 50 triangles, curtains and a warm pane, lit by its slot
 U.flat=(x,y,w,h,z,slot,o={})=>{const c=o.fc||'#E4D6BC';box(c,x,y+h/2,z+.02,w+.24,h+.24,.06,{no:'b',e:.014,j:0});box(c,x,y-.13,z+.07,w+.42,.09,.18,{no:'b',e:.014,j:0});const f=()=>{const Q=(c,a,b,k,l)=>face('vc',c,[[a,k,z+.056],[b,k,z+.056],[b,l,z+.056],[a,l,z+.056]]),g='#77706A',q=o.cur||'#DCC9A6';Q([dim(g,.8),dim(g,.8),g,g],x-w*.26,x+w*.26,y,y+h);for(const s of [-1,1])Q([q,q,dim(q,.9),dim(q,.9)].map((v,i)=>(i===0||i===3)===(s<0)?v:dim(v,.8)),s<0?x-w/2:x+w*.24,s<0?x-w*.24:x+w/2,y,y+h)};slot?glow(slot,1.5,f):f();K.bar(c,x,y+h/2,z+.07,.045,h,.02,{no:'bud'});K.bar(c,x,y+h*.52,z+.075,w,.055,.02,{no:'blr'})};
 // a shop window that stands out from the wall: pilasters, panelled foot, glass with coloured top lights, and the lit stage behind it
 U.sw=(p,x,w,fn,o={})=>{const {Z}=U.size(p),out=o.out==null?.42:o.out,z=Z+out,c=o.c||'#2F6F62',y=o.y==null?BODY.winLo:o.y,h=o.h||2.7,sl=o.slot||p.id+':main';
  stage(x,y+.06,w-.14,h-.12,sl,fn,{z:z-.13,d:out+.15,back:o.back,floor:o.floor,lamps:o.lamps,lamp:o.lamp,lampc:o.lampc,k:o.k});sub(0,0,0,0,0,0,()=>win('glass',x,y,w,h,{z,c,slot:sl,n:o.n||3,tr:o.tr==null?.52:o.tr,trn:o.trn||2,tc:o.tc,d:.12,wall:c,sill:o.sill||dim(c,1.12)}));
  U.keep(p,x,w+.3,out);if(o.foot!==0){box(o.fc||c,x,y/2-.03,Z+out/2-.01,w+.02,y-.06,out-.02,{no:'b',e:.01,j:0});const n=o.pn||Math.max(2,Math.round(w/1.2)),q=(w-.1)/n;for(let i=0;i<n;i++)box(dim(o.fc||c,1.14),x-w/2+.05+(i+.5)*q,y/2-.0,z-.02,q-.16,y-.26,.05,{no:'b',e:.02,j:0})}
  if(o.pil!==0)for(const s of o.pil||[-1,1])U.pil(x+s*(w/2+.11),0,y+h,Z,out+.05,o.pc||c)};
 // nobody walks through a window that stands out: a line around it (z out from the wall)
 U.keep=(p,x,w,out)=>{const {Z}=U.size(p),q=[[x-w/2,Z],[x-w/2,Z+out],[x+w/2,Z+out],[x+w/2,Z]].map(([a,b])=>toWorld(p,a,b));for(let i=0;i<3;i++)V21.seg.push([q[i].x,q[i].z,q[i+1].x,q[i+1].z]);const m=toWorld(p,x,Z+out/2);V21.box.push([m.x,m.z,p.ry||0,w/2+.1,out/2+.12,0,3.5])};
 // a flat pillar with foot and head
 U.pil=(x,y0,y1,z,d,c,w=.22)=>{box(c,x,(y0+y1)/2,z+d/2,w,y1-y0,d,{no:'b',e:.02,j:0});box(dim(c,.86),x,y0+.24,z+d/2+.01,w+.05,.48,d+.03,{no:'b',e:.02,j:0});box(dim(c,1.12),x,y1-.10,z+d/2+.01,w+.07,.14,d+.05,{no:'b',e:.02,j:0})};
 // the beam over windows and door, with a small moulding: from x0 to x1, foot at y, standing out by d
 U.fas=(x0,x1,y,z,d,c,h=.36)=>{const a=dim(c,.8),b=dim(c,1.1);sweep(c,x0,x1,[[y,z,dim(c,.55)],[y,z+d],[y+h*.62,z+d],[y+h*.66,z+d+.07,a],[y+h*.84,z+d+.11,b],[y+h,z+d+.10,b],[y+h+.02,z,b]])};
 // small text on glass or a board: hand-lettered, h = height of the capitals. Returns nothing; w = most width
 U.t=(t,x,y,z,h,o={})=>{const q=K.text(t,Object.assign({font:'serif',px:26,fill:'#F0C868'},o)),k=Math.min(1,(o.w||99)/(q.wk*h));K.card(q.uv,x,y,z,q.wk*h*k,q.k*h*k,o.slot?{slot:o.slot,ry:o.ry,rx:o.rx,rz:o.rz,c:o.c}:{lv:o.lv,ry:o.ry,rx:o.rx,rz:o.rz,c:o.c,two:o.two})};
 // goods seen from the front only
 U.g=fn=>K.goods(fn,{back:1,seed:1+Math.floor(K.R()*900)});
 // scaled copy of what fn draws
 U.sc=(x,y,z,s,fn,ry,rx,rz)=>{K.push(x,y,z,ry||0,rx||0,rz||0);K.M.scale(new THREE.Vector3(s,s,s));fn();K.pop()};
 // small animals, sitting, looking to +z
 U.pet=(x,y,z,s,c,o={})=>U.sc(x,y,z,s,()=>{const d=o.c2||dim(c,1.25),k='#231D20';lathe(c,0,0,-.05,[[.17,.0],[.20,.12],[.14,.28],[.07,.34]],8);sph(d,0,.13,.08,.12,{n:7,m:3,sy:1.1});sph(c,0,.44,.03,.17,{n:9,m:5,sy:.92});sph(d,0,.40,.15,.075,{n:6,m:3,sy:.8});sph(k,0,.43,.215,.026,{n:4,m:2});for(const a of [-1,1]){sph(k,a*.075,.48,.170,.026,{n:6,m:3});sph(c,a*.10,.03,.12,.055,{n:5,m:2,sy:.7});if(o.cat)plate(c,a*.10,.56,.02,[[-.055,0],[.055,0],[a*.02,.14]],.05,{e:.008});else sph(o.ear||dim(c,.62),a*.16,.43,.01,.06,{n:5,m:3,sy:1.7})}tube(o.cat?c:d,[[.14,.05,-.10],[.26,.10,-.06],[.28,.24,-.02]],[.035,.03,.02],4)},o.ry);
 return U})();
Object.assign(FR_,(()=>{const {box,beam,cyl,sph,lathe,tube,plate,face,sub,wall,mix,dim,jit}=K,PI=Math.PI,H=PI/2,U=FR_,arc=K.arc;return{
 // one step of a stepped top edge, .3 thick, with a capstone
 step(x0,x1,y0,y1,Z,b,c,o={}){const q={paint:o.paint,foot:0},z=Z-.3;wall(x0,x1,y0,y1,Z,0,b,c,null,q);wall(-x1,-x0,y0,y1,-z,PI,b,dim(c,.85),null,q);wall(-Z,-z,y0,y1,x1,H,b,c,null,q);wall(z,Z,y0,y1,-x0,-H,b,c,null,q);beam(o.cap||'#C9BDA8',x0-.07,x1+.07,y1+.055,Z-.14,.12,.46,{e:.02})},
 // a round top edge: from x0 to x1, rising by r over y, with a moulded rim. f(t) may give another curve (0 to 1 -> 0 to 1)
 round(x0,x1,y,r,Z,b,c,cc,o={}){const n=o.n||14,f=o.f||(()=>{const w=(x1-x0)/2,R=(w*w+r*r)/(2*r);return t=>(Math.sqrt(Math.max(0,R*R-(w*(2*t-1))**2))-R+r)/r})(),P=i=>[x0+(x1-x0)*i/n,y+r*f(i/n)];for(let i=0;i<n;i++){const [a,p]=P(i),[d,q]=P(i+1);for(const s of [1,-1])for(let k=Math.floor((y+.01)/4)*4;k<Math.max(p,q);k+=4){const lo=Math.max(y,k),p1=Math.min(k+4,p),q1=Math.min(k+4,q);if(p1<=lo&&q1<=lo)continue;const zz=s>0?Z:Z-.3,A=Math.max(lo,p1),D=Math.max(lo,q1),Q=[[a,lo,zz],[d,lo,zz],[d,D,zz],[a,A,zz]],V=[[a+30,lo-k],[d+30,lo-k],[d+30,D-k],[a+30,A-k]];if(D-lo<.01){Q.unshift(Q.pop());V.unshift(V.pop())}if(s<0){Q.reverse();V.reverse()}K.wq(b,s>0?c:dim(c,.85),Q,V)}const L=Math.hypot(d-a,q-p);box(jit(cc,.03),(a+d)/2,(p+q)/2+.06,Z-.10,L+.04,.17,.56,{rz:Math.atan2(q-p,d-a),e:.03,j:0,no:'b'})}},
 // a plain shutter with a shape cut out (about 60 triangles)
 shut(x,y,z,w,h,c,cut){box(c,x,y+h/2,z+.03,w,h,.055,{no:'b',e:.012,j:0});for(const [a,b] of [[.07,.40],[.50,.43]])box(dim(c,.84),x,y+h*(a+b/2),z+.062,w-.14,h*b-.06,.02,{no:'b',e:.008,j:0});if(cut==='moon'){K.disk(dim(c,.34),x-w*.02,y+h*.74,z+.080,w*.22,10);K.disk(dim(c,.84),x+w*.10,y+h*.77,z+.084,w*.18,9)}else if(cut)face('vc',dim(c,.34),K.SHAPE[cut].map(([a,b])=>[x+a*w*.24,y+h*.74+b*w*.24,z+.080]))},
 // a film reel (110 triangles)
 reel(x,y,z,r,c,rz=0){K.cyl(c,x,y,z,r,.10*r,{rx:H,n:18,e:.01});for(let i=0;i<5;i++){const a=i*1.2566+rz;K.disk('#2A1E24',x+Math.cos(a)*r*.56,y+Math.sin(a)*r*.56,z+.05*r+.006,r*.23,8)}K.disk('#2A1E24',x,y,z+.05*r+.006,r*.10,6)},
 // a stool that stands outside (110 triangles); feet at .2, the leg goes down to the ground
 stool(x,z,c){lathe('#3A3836',x,0,z,[[.17,0],[.17,.225],[.045,.26],[.032,.8]],8);lathe(c,x,0,z,[[.15,.76],[.19,.78],[.19,.82],[.0,.85]],10);K.box('#3A3836',x,.45,z,.30,.02,.02,{e:0,j:0});K.box('#3A3836',x,.45,z,.02,.02,.30,{e:0,j:0})},
 // printed pictures made of a few flat pieces: the film posters. k 0 moon over roofs, 1 ship, 2 train, 3 ghost
 poster(x,y,z,w,h,k,o={}){box(o.c||'#C99A4A',x,y,z+.035,w+.16,h+.16,.07,{no:'b',e:.016,j:0});const F=(c,q,d=0)=>face('vc',c,q.map(([a,b])=>[x+(a-.5)*w,y+(b-.5)*h,z+.075+d*.004])),D=(c,cx,cy,r,d,n=12)=>F(c,Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*2*PI)*r/w,cy+Math.sin(i/n*2*PI)*r/h]),d),R=(c,a,b,p,q,d)=>F(c,[[a,b],[p,b],[p,q],[a,q]],d);const go=()=>{
  if(k===0){F(['#5A4A86','#5A4A86','#241F4A','#241F4A'],[[0,0],[1,0],[1,1],[0,1]]);D('#F6E3A6',.62,.66,.22,1,16);for(const [a,b,t] of [[0,.3,.42],[.26,.34,.30],[.52,.24,.38],[.76,.3,.46]])R('#141226',a,.2,a+b*.8,t,2);R('#F4E8CF',.12,.85,.88,.92,3);R('#C8504A',.12,.07,.88,.14,3)}
  else if(k===1){F(['#E8B06A','#E8B06A','#C8504A','#8E2F42'],[[0,0],[1,0],[1,1],[0,1]]);R('#24506A',0,0,1,.36,1);F('#1C2030',[[.18,.40],[.72,.36],[.82,.52],[.12,.52]],2);R('#1C2030',.30,.52,.62,.62,2);R('#F4E8CF',.40,.62,.52,.78,2);F('#3F7890',[[0,.30],[.5,.36],[1,.28],[1,.2],[0,.2]],3);R('#F4E8CF',.14,.88,.86,.95,3)}
  else if(k===2){F(['#F2DDA8','#F2DDA8','#4F8A86','#2F6A70'],[[0,0],[1,0],[1,1],[0,1]]);F('#2B2430',[[.30,.10],[.70,.10],[.64,.62],[.36,.62]],1);D('#F6E3A6',.5,.50,.10,2);R('#C8504A',.36,.18,.64,.34,2);for(const s of [0,1])F('#3A3030',[[s?.62:.30,.10],[s?.70:.38,.10],[s?1.0:.10,0],[s?.86:0,0]],1);R('#F4E8CF',.14,.86,.86,.94,3)}
  else{F(['#2C5A56','#2C5A56','#16302F','#16302F'],[[0,0],[1,0],[1,1],[0,1]]);plate('#FBF7EE',x,y,z+.085,K.SHAPE.ghost.map(([a,b])=>[a*w*.36,b*w*.36]),.012,{e:0,back:0});for(const s of [-1,1])D('#231D20',.5+s*.11,.56,.028,8,7);R('#E9B949',.12,.86,.88,.93,3);R('#E9B949',.24,.07,.76,.12,3)}};o.slot?K.glow(o.slot,1.5,go):go()},
 // a carved board of four planks with bright letters (h) and a small line under them
 board(t,x,y,z,h,w,o={}){const H2=h*2.0+(o.sub?h*.62:0),n=4,c=o.bg||'#6B4428';beam(dim(c,.62),x-w/2,x+w/2,y,z+.055,H2,.11,{no:'b',e:.02});for(let i=0;i<n;i++){const k=jit(c,.09),y0=y-H2/2+i*H2/n+.018,y1=y0+H2/n-.03;for(let j=0;j<3;j++){const a=x-w/2+.03+(w-.06)*j/3,b=a+(w-.06)/3;face('vc',[dim(k,.9),dim(k,.9),k,k],[[a,y0,z+.112],[b,y0,z+.112],[b,y1,z+.112],[a,y1,z+.112]])}}for(const s of [-1,1])box(dim(c,.7),x+s*(w/2-.22),y,z+.05,.12,H2+.10,.20,{no:'b',e:.02,j:0});K.sign('gold',t,x,y+(o.sub?h*.40:0),z+.105,h,{bg:0,c:o.c||'#F6E2B0',px:45,w:w-.9,shade:'#24150D',slot:o.slot});if(o.sub)U.t(o.sub,x,y-h*.88,z+.15,h*.36,{fill:o.c||'#F6E2B0',w:w-1,slot:o.slot})},
 // ivy: flat leaves along a line of points, each a little different (4 triangles a leaf)
 ivy(L,z,o={}){for(let i=0;i<L.length-1;i++){const [a,b]=L[i],[c,d]=L[i+1],n=Math.ceil(Math.hypot(c-a,d-b)/.13);K.tube('#5A4632',[[a,b,z+.02],[c,d,z+.02]],.022,3);for(let k=0;k<n;k++){const t=(k+K.R())/n,s=K.rr(.09,.17)*(o.s||1),q=K.rr(0,6.28),x=a+(c-a)*t+K.rr(-.24,.24)*(o.w||1),y=b+(d-b)*t+K.rr(-.2,.2)*(o.w||1),e=jit(o.c||'#5E8A4E',.2),cs=Math.cos(q),sn=Math.sin(q),zz=z+.05+K.rr(0,.10),P=(u,v,h)=>[x+(u*cs-v*sn)*s,y+(u*sn+v*cs)*s,zz+h*s];face('vc',[dim(e,.8),e,dim(e,1.2),e],[P(0,-1,0),P(.75,.1,.3),P(0,1.1,.1),P(-.75,.1,.3)])}}},
 // small round lamps on a line, ten triangles each
 lamps(a,b,n,sag,slot,r=.075,c='#FFE6B0'){FRO.s(()=>{const L=K.hang(a,b,n,sag);tube('#2A2626',L,.012,3);K.glow(slot,2.0,()=>{for(const p of L)sph(c,p[0],p[1]-r,p[2],r,{n:6,m:2,sy:1.15})})})},
 // a tin of paint, a jar of brushes, a flower pot: the cheap ones for windows
 tin(x,y,z,c,s=1){lathe('#D8DCDF',x,y,z,[[.075*s,0],[.075*s,.15*s],[.066*s,.16*s]],8);cyl(c,x,y+.078*s,z,.077*s,.085*s,{n:8,open:1})},
 jar(x,y,z,c,lid,s=1){lathe(c,x,y,z,[[.07*s,0],[.085*s,.03*s],[.085*s,.15*s],[.06*s,.18*s]],7);lathe(lid,x,y+.175*s,z,[[.075*s,0],[.07*s,.05*s],[0,.055*s]],7)},
 bottle(x,y,z,c,s=1){lathe(c,x,y,z,[[.055*s,0],[.055*s,.20*s],[.022*s,.28*s],[.024*s,.36*s]],7)},
 brushes(x,y,z,c,s=1){lathe(c,x,y,z,[[.055*s,0],[.06*s,.16*s]],7);for(let i=0;i<4;i++){const a=(i-1.5)*.05*s,h=(.30+.05*(i%3))*s;K.bar(['#C99A5A','#C9504A','#3F7F78','#E3B04B'][i],x+a,y+h*.62,z,.018*s,h*.8,.018*s,{rz:-a*4,no:'bud'});box(['#4A3A34','#5FA8C8','#D8608A','#E9A82E'][i],x+a*1.9,y+h+.04*s,z,.035*s,.075*s,.03*s,{no:'b',e:0,j:0,rz:-a*4})}},
 pot(x,y,z,s,c,lf,fl){cyl(c,x,y+.10*s,z,.085*s,.20*s,{r2:.12*s,n:7,open:1});K.tuft(x,y+.18*s,z,.24*s,lf||'#5E8A4E',9);if(fl)for(let i=0;i<4;i++)K.bloom(x+K.rr(-.11,.11)*s,y+(.34+K.rr(0,.08))*s,z+K.rr(-.05,.09)*s,.062*s,fl)},
 world(p,x,z){const q=toWorld(p,x,z);return[q.x,q.z]},
 // solid things a front puts on the pavement: a circle in the front's own frame
 solid(p,x,z,r){const q=toWorld(p,x,z);V21.circ.push([q.x,q.z,r,'front:'+p.id])}}})());
