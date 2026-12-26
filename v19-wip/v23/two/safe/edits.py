# python3 -I edits.py IN OUT : V23 layer "safe" (last of all). Exact replacements that fit once, and one own block directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
miss=0
def one(a,b):
    # a line that somebody else has changed meanwhile never stops the join: it is named, and the rest goes in
    global s,miss
    n=s.count(a)
    if n==1:s=s.replace(a,b)
    else:miss+=1;print('safe: LEFT OUT, fits %d times: %s'%(n,a[:110]))
opt=one
# the ice: his own line was a snow-white bar as thick as his leg beside the fine lines of everybody else. A little wider and brighter than theirs, no more; the figure the lake recognizes is still gone over once, broad and bright
one("function cut(ax,az,bx,bz,w=.045,f=1){","function cut(ax,az,bx,bz,w=.018,f=.62){")
# and the ring for the thumb stays to be seen out there; the card says how one gets off again
one(":not(.flfan,.hhon,.lf5busy,.skon) #joy:not(.float)",":not(.flfan,.hhon,.lf5busy) #joy:not(.float)")
one("'push off and glide. your line stays in the ice today')","'push off and glide. your line stays in the ice today. lean on the bank to step off')")
# who moved in three days ago has not floated past anything a hundred times
one("const L=wsFresh(WSDISC,t);if(L)","const L=wsFresh(t-(+S.born||0)<6*864e5?WSDISC.filter(x=>!/hundred times|usually|whole time/.test(x)):WSDISC,t);if(L)")
# the map took him to his cabin right against the fence, three metres beside the gate: now he stands before it
opt("cabin:{cam:[45,2.8,55],look:[40,4,74]","cabin:{cam:[41.7,2.8,54.8],look:[39.6,4,74]")
# he taps himself: the row of gestures lay right on the ring for the thumb (and on "Light the first lamp"); whoever then pushed the stick did not move at all, for as long as the row stood there. It stands above both now
one("EMF.style.top=clamp(TGQ.y+14,120,H-150).toFixed(0)+'px'","EMF.style.top=clamp(TGQ.y+14,Math.min(120,H*.2),H-(document.querySelector('#lmpB.on')?280:214)).toFixed(0)+'px'")
# clocks as everywhere else in town, no pumpkins in January, no long dashes in what he once looked up
one("(burns until 22:30)","(burns until 10:30pm)")
one("(out by 22:30)","(out by 10:30pm)")
one("'fresh sourdough','pumpkins are in']","'fresh sourdough',[9,10].includes(new Date().getMonth())?'pumpkins are in':'pears are in']")
one("${l.facts.map(f=>'\u2022 '+esc(f)).join('<br>')}","${l.facts.map(f=>'\u2022 '+esc(String(f).replace(/\\s*\\u2014\\s*/g,', '))).join('<br>')}")
# the ledger: twenty-five rows with the same words are one row; and nobody knew what a "catalog milestone" is
one("cat:'catalog milestone \U0001F4D6'","cat:'new things found in the shops \U0001F4D6'")
one("${y.led.slice().reverse().map(r=>`<div><span>${esc(LEDN[r[2]]||(CAT.by[r[2]]?CAT.by[r[2]].name:r[2]||'coins'))}</span>","${y.led.slice().reverse().reduce((L,r)=>{const p=L[L.length-1];if(p&&p[2]===r[2]&&p[1]>0===r[1]>0){p[1]+=r[1];p[3]++}else L.push([r[0],r[1],r[2],1]);return L},[]).map(r=>`<div><span>${esc(LEDN[r[2]]||(CAT.by[r[2]]?CAT.by[r[2]].name:r[2]||'coins'))}${r[3]>1?' \u00d7'+r[3]:''}</span>")
# the shifts are no longer offered on the boards of the town: the cabin does not count in shifts any more
one(", so ${left} to go: about ${pl(sh,'shift')} at ${pay} \U0001FA99 each, roughly ${pl(days,'day')} at three paid shifts a day.`",", so ${left} \U0001FA99 to go.`")
# a comment that named a person and a home town
import re
n0=len(s);s,k=re.subn(r"\(makeYou: \w+ from [\w ]+, a guy;","(makeYou: a guy;",s)
if k!=1:print('safe: LEFT OUT, the comment')
# (gum wall, see block.js) drawn beside the pipe, touched beside it, looked at beside it
one("if(!GUM.Z[WK[q[0]]])continue;draw(b,q);const h=hash(q)","if(!GUM.Z[WK[q[0]]])continue;GUM.wk=WK;draw(b,GUM.side?GUM.side(q):q);const h=hash(q)")
one("&&h>q[2]&&h<q[3])return null;return[s,h]};","&&h>q[2]&&h<q[3])return null;return[U.w==='s'&&Math.abs(s-9.78)<.3?9.78+(U.s<9.78?-.3:.3):s,h]};")
one("q[1]+.5}U.s=Math.max(.4,Math.min(o.L-.4,U.s))};","q[1]+.5}if(U.w==='s'&&Math.abs(U.s-9.78)<.72)U.s=9.78+((dir?dir<0:U.s<9.78)?-.72:.72);U.s=Math.max(.4,Math.min(o.L-.4,U.s))};")
# the tram: who has pressed "Wait for the tram" and waited long lost his wish a few seconds after it had stopped, and it drove on without him
one("if(here){if(!W.arr)W.arr=T;if(T-W.arr<24)","if(here){if(!W.arr){W.arr=T;W.wish=Math.max(W.wish,T-40)}if(T-W.arr<24)")
# "Text him": where he is going was cut in the middle on a narrow phone; it may take a second line
one("#msgStat{font-size:12px;font-weight:700;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}","#msgStat{font-size:12px;font-weight:700;color:var(--mut);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}")
# "Hop on the tram" stood there while the tram waited at ANOTHER stop, ninety metres away, and was gone again after four seconds
one("if(!t||t.you||t.st!=='stop'||t.out||W.go||W.i<0||!wish()||","if(!t||t.you||t.st!=='stop'||t.out||t.s!==W.i||W.go||W.i<0||!wish()||")
# OTTER ROW: the W had the width of an O, its legs ran into each other and it read "ROO". It gets half a width more, the word is a finger smaller so that it stays between the two lamps
one("const w=h*.66,g=h*.3,n=t.length,W=n*w+(n-1)*g;[...t].forEach((k,i)=>{for(const l of F[k]||[])K.tube(c,l.map(q=>[-W/2+i*(w+g)+q[0]*w,","const w0=h*.66,g=h*.3,wd=k=>k==='W'?w0*1.55:w0,W=[...t].reduce((a,k)=>a+wd(k)+g,-g);let x1=-W/2;[...t].forEach(k=>{const w=wd(k),x0=x1;x1+=w+g;for(const l of F[k]||[])K.tube(c,l.map(q=>[x0+q[0]*w,")
one("R.word('OTTER ROW',.36,","R.word('OTTER ROW',.335,")
# (sixth round) a house that is folded away for the lens: its inner walls on the far side stayed, bare brown planes without a roof
one("||(occ&&!peek&&cin))}q.op=","||(occ&&!peek))}q.op=")
# the map: "Petal &" (and whatever else has an "&" as its second word) lost the rest of its name
one("return String(p.name||'').replace(/^(The|Mocha's) /,'').split(' ').slice(0,2).join(' ')}","return String(p.name||'').replace(/^(The|Mocha's) /,'').split(' ').slice(0,2).join(' ').replace(/ &$/,'')}")
# hand in hand through a door: the room opened half a second after Mocha was in; so long the lens looked through the cut open front of the house, boards and stones in splinters. (Out of a room it stays as it was)
one("if(HH.dt>.5&&!(HH.dT>T)){","if(HH.dt>(g?.1:.5)&&!(HH.dT>T)){")
# and on such a walk a bench, the rail of the promenade and the names over the stalls go as a whole too, as they do when he walks alone (a bench cut by the lens stood as brown wedges before Mocha's hem)
one("ok=()=>camS.mode==='walk'&&!IN.on&&(!CAM.cur||CAM.cur.owner==='talk');let t=0;","ok=()=>camS.mode==='walk'&&!IN.on&&(!CAM.cur||CAM.cur.owner==='talk'||BDY.hnd.on);let t=0;")
one("const T=[[YOU.x,YOU.z]];if(TK.open)tkPos(TK.id,TKW),T.push([TKW.x,TKW.z]);","const T=[[YOU.x,YOU.z]];if(BDY.hnd.on)T.push([G.x,G.z]);if(TK.open)tkPos(TK.id,TKW),T.push([TKW.x,TKW.z]);")
# only the middle of the gateway was asked: the open leaf of his iron gate stands out into the street, before Mocha's face
one("BDY.hnd.way(d.wx,d.wz,1.1,m)?1:0","BDY.hnd.way(d.wx,d.wz,1.1,m)||Math.abs(d.ang)>.3&&[-.9,.9].some(n=>[-.5,.5].some(q=>BDY.hnd.way(d.wx+d.nz*q*d.s.w+d.nx*n,d.wz-d.nx*q*d.s.w+d.nz*n,.6,m)))?1:0")
# every glow of the town is a round picture that faces the lens. Where one went through Mocha's sheet (the letter in his mailbox, a lantern at a rail) it was cut by it: a hard grey arch on his back, a dark patch on the brim of his cap. As long as he stands in it, it fades
one("vertexShader:'uniform vec4 uYou[2];","vertexShader:'uniform vec4 uMo;uniform vec4 uYou[2];")
one("uYou:{value:[new THREE.Vector4(0,-99,0,0),new THREE.Vector4(0,-99,0,0)]},uNight","uMo:{value:new THREE.Vector4(0,-99,0,0)},uYou:{value:[new THREE.Vector4(0,-99,0,0),new THREE.Vector4(0,-99,0,0)]},uNight")
one("vA*=smoothstep(.5,2.1,d);for(int i=0;i<2;i++)","vA*=smoothstep(.5,2.1,d);if(uMo.w>0.){vec4 y=viewMatrix*vec4(uMo.xyz,1.);vA*=1.-(1.-smoothstep(.75,1.3,abs(d+y.z)))*(1.-smoothstep(.5,.9,(length((mvPosition.xy-y.xy)*vec2(1.,.62))-.62)/(.5*gsize)));}for(int i=0;i<2;i++)")
# the same for the glows that are pictures of their own (the envelope over his mailbox, candles, signs): only while they are drawn, their own numbers stay
one("function glow(color,s,op=.6,night=true){const sp=","""function glB(r,s,c){const U=glB.u,m=this.material;this.o9=m.opacity;if(!U||U.w<=0||this===glB.g)return;const e=this.matrixWorld.elements,v=c.matrixWorldInverse.elements,x=e[12]-U.x,y=e[13]-U.y,z=e[14]-U.z,d=Math.abs(v[2]*x+v[6]*y+v[10]*z);if(d>1.3)return;const S=(a,b,t)=>(t=clamp((t-a)/(b-a),0,1))*t*(3-2*t),q=(Math.hypot(v[0]*x+v[4]*y+v[8]*z,(v[1]*x+v[5]*y+v[9]*z)*.62)-.62)/(.5*Math.hypot(e[0],e[1],e[2]))+(m.opacity<.35?.25:0);m.opacity*=1-(1-S(.75,1.3,d))*(1-S(.5,.9,q))}function glA(){this.material.opacity=this.o9}
function glow(color,s,op=.6,night=true){const sp=""")
one("blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.set(s,","blending:THREE.AdditiveBlending,depthWrite:false}));sp.onBeforeRender=glB;sp.onAfterRender=glA;sp.scale.set(s,")
# second look: people between the lens and Mocha leave the picture also when the two only stand beside each other (before: only hand in hand; seven umbrellas stood before him at the bakery for a minute)
one("two=you&&(hand()||CAM.cur&&CAM.cur.owner==='talk'&&TK.open)","two=you&&(hand()||CAM.cur&&CAM.cur.owner==='talk'&&TK.open||!TK.open&&mocha.visible&&Math.hypot(G.x-YOU.x,G.z-YOU.z)<4.5)")
one("let x=G.x,z=G.z;if(!hand()&&TK.id!=='mocha'){","let x=G.x,z=G.z;if(!hand()&&TK.open&&TK.id!=='mocha'){")
one("if(h<V[4]&&dx*V[2]+dz*V[3]>0)V[4]=","if((hand()||TK.open)&&h<V[4]&&dx*V[2]+dz*V[3]>0)V[4]=")
# (seventh round) an entry that stood twice in the pool of glass pictures stopped the clock that empties it ("reading parent" of nothing, once in a while on a long walk)
one("const P=free.shift(),g=P.g;P.g=null;","const P=free.shift(),g=P.g;if(!g)continue;P.g=null;")
# until you two have met he waits on Maple Row, right behind his head in the first picture of the day: two steps further, beside the mailbox. (And on the night of the smoke at this gate)
one("krmeet:[42.9,55.9,'Maple Row',-.35]","krmeet:[44.4,55.5,'Maple Row',-.35]")
one("['home',42.4,55.9,3.14,\"Mocha's gate\"]","['home',44.2,55.4,3.14,\"Mocha's gate\"]")
one("KR.put(42.9,55.9,-.35);","KR.put(44.4,55.5,-.35);")
one("krmeet:{you:[40.7,60.2],cam:[39.2,2.9,65],look:[42.9,1.6,55.9]}","krmeet:{you:[40.7,60.2],cam:[39.2,2.9,65],look:[43.9,1.6,55.6]}")
# the first bench at the lake stood behind the willow of the island: seen from the ice two rabbits sat in the crown of the tree. It stands further along the shore
one("for(const a of [-.85,-.28,.28,.85]){const x=Math.cos(a)*22.6,z=Math.sin(a)*18.3,","for(const a of [-1.14,-.28,.28,.85]){const x=Math.cos(a)*22.6,z=Math.sin(a)*18.3,")
one("for(const a of [-.85,-.28,.28,.85]){const x=96+Math.cos(a)*22.6,","for(const a of [-1.14,-.28,.28,.85]){const x=96+Math.cos(a)*22.6,")
# and on a narrow phone (360, 375) its red button read "Do": the row of tools is a finger shorter
one('.dT button[data-a="revert"]{padding:0 9px;white-space:normal;line-height:1.08;max-width:86px;font-size:12.5px}','.dT button[data-a="revert"]{padding:0 5px;white-space:normal;line-height:1.08;max-width:68px;font-size:11.5px}.dAct{gap:5px!important}.dT .dAct button.go{padding:0 10px!important}')
# a slow phone that has fallen to the battery level showed ten pictures a second for good as soon as nobody touched the glass, and never climbed up again (its good seconds do not count below the twenty of that level)
one("const c=SET.saver?10:T-R.t>300?20:30;","const c=SET.saver||T-R.t>300?20:30;")
# a tablet in the hand is a big phone: it gets the quiet screen with the one bag, too (the diary lay open over the opening film and over Mocha's hand, beside it an old column of buttons, one of them empty)
one("function flPhone(){return document.documentElement.classList.contains('touch')&&(innerWidth<=760||innerHeight<=520)}","function flPhone(){return document.documentElement.classList.contains('touch')}")
one("panelOpen(!(innerWidth<760||innerHeight<520));","panelOpen(!(innerWidth<760||innerHeight<520||document.documentElement.classList.contains('touch')));")
# "Decorate" on a phone held upright: the room is half as long again as it is wide and lay across the picture, a strip in the upper third. Seen from its right side it stands upright and fills the picture
one("pit=R.id==='lot'?1.2:R.out?.95:1.02,tw=side","tr=!side&&!R.out&&R.w>R.d*1.12,pit=R.id==='lot'||tr?1.2:R.out?.95:1.02,tw=side")
one("const d1=R.w/2*(side?1.12:1.02)","const d1=(tr?R.d:R.w)/2*(side?1.12:1.02)")
one("d2=(R.d*Math.sin(pit)+2.6*Math.cos(pit))/2*1.4/(t*fh)","d2=((tr?R.w:R.d)*Math.sin(pit)+2.6*Math.cos(pit))/2*(tr?1.12:1.4)/(t*fh)")
one("const w=toWorld(p,(R.x0+R.x1)/2+ox,(R.z0+R.z1)/2+oz);D.cam=CAM.push('deco',{prio:3,tx:w.x,ty:R.y,tz:w.z,dist:fit,pitch:pit,yaw:p.ry,","const w=toWorld(p,(R.x0+R.x1)/2+(tr?oz*.9:ox),(R.z0+R.z1)/2+(tr?0:oz));D.cam=CAM.push('deco',{prio:3,tx:w.x,ty:R.y,tz:w.z,dist:fit,pitch:pit,yaw:p.ry+(tr?Math.PI/2:0),")
# from inside the gum alley (and three more places) what cannot be seen from there is not drawn. The list was made once, when the lens came in, and asked where everybody stood at THAT moment: Mocha, who followed a few seconds later from the other end of the town, was on it and stayed invisible for as long as you stood in the alley; his bubble hung in the empty street. Whoever can walk is never on the list
one("scene.updateMatrixWorld();scene.traverse(o=>{if(!o.isMesh&&!o.isInstancedMesh&&!o.isPoints)return;const g=o.geometry;if(!g||o.isSkinnedMesh||o.isInstancedMesh){","const MV=new Map(),mv=o=>{while(o.parent&&o.parent!==scene&&o.parent!==WORLD)o=o.parent;let k=MV.get(o);if(k===undefined){k=o===mocha||o===visitor||o===wObj||o===bikeObj||!!o.userData.castId||petObjs.some(p=>p.obj===o)||!!o.getObjectByProperty('isSkinnedMesh',true);MV.set(o,k)}return k};scene.updateMatrixWorld();scene.traverse(o=>{if(!o.isMesh&&!o.isInstancedMesh&&!o.isPoints)return;const g=o.geometry;if(!g||o.isSkinnedMesh||o.isInstancedMesh||mv(o)){")
# the book in Mocha's hand was one plain box, grey and blue: a slab stuck to his sheet. Now a cover, pages and a gold band, and a grey or blue one is bound in warm red
one("case'book':add(new THREE.BoxGeometry(.32,.42,.08),m,.72,.15,.25).rotation.y=-.4;break;","case'book':{let b=null;try{const q=new THREE.Color(color),k=q.b>q.r*.9?'#8A3A30':color;b=add(mergeParts([{g:'b',c:k,p:[0,0,.044],s:[.32,.42,.02]},{g:'b',c:k,p:[0,0,-.044],s:[.32,.42,.02]},{g:'b',c:k,p:[-.155,0,0],s:[.024,.42,.106]},{g:'b',c:'#F6E9CF',p:[.004,0,0],s:[.29,.384,.07]},{g:'b',c:'#E2B04A',p:[-.004,.1,0],s:[.322,.035,.112]},{g:'b',c:'#E2B04A',p:[-.004,-.1,0],s:[.322,.035,.112]}],null),CHIBI_MAT,.72,.15,.25)}catch(e){b=add(new THREE.BoxGeometry(.32,.42,.08),m,.72,.15,.25)}b.rotation.y=-.4;break}")
# and whatever else on that list has moved since then (an animal, a cart, a friend far away who is one single piece) comes off it
one("o.userData.vh=r<70&&q.cut(v.x,v.y,v.z,r)?id:0})}","const k=o.userData;k.vh=r<70&&q.cut(v.x,v.y,v.z,r)?id:0;if(k.vh){k.vx=o.matrixWorld.elements[12];k.vz=o.matrixWorld.elements[14]}})}")
one("if(V21R.h&&u.vh===V21R.h)return false;if(u.batch==='gd'","if(V21R.h&&u.vh===V21R.h){const e=o.matrixWorld.elements;if(Math.abs(e[12]-u.vx)+Math.abs(e[14]-u.vz)<.4)return false;u.vh=0}if(u.batch==='gd'")
# eighth round: in a room, too, whoever stands between the lens and one of the two leaves the picture for as long as he is in the way (Krampus filled the middle of the cafe for a minute); near.js says who
one("function tick(dt){const a=Z.on=act(),you=a===1,","function tick(dt){const o9=Z.on=act(),a=o9||(Z.room?Z.room():0),you=a===1;if(o9)Z.rh=null;const ")
one("const hidden=(x,z,m,nb)=>{","const hidden=(x,z,m,nb)=>{if(Z.rh)return Z.rh(x,z,m,V,W);")
# the floor in shadow before the front edge lay above the boards of the cabin and of his house like a sill, across the legs of whoever stood near the door
one("y=fw?FWY[1]-.012:P.id==='home'?.63:.27,","y=fw?FWY[1]-.012:P.id==='home'?.36:P.id==='cabin'?.05:.27,")
# the first meeting with Krampus ("BOO."): the guy's own head stood before his face through the whole joke, under an open umbrella as wide as the picture. While he is terrible one sees only him; afterwards the lens stands so far to the side that both have their place
one("const sd=m.l>0?1:-1;\n const go=R=>{while(R.n<KRMEET.length","const sd=Math.abs(m.a)>.1?Math.sign(m.a):m.l>0?1:-1;\n const go=R=>{while(R.n<KRMEET.length")
one("h:.9,rt:.19,top:3.75,s:.5,cut:c,shake:R.sh}","h:.9,rt:.19,top:3.75,s:.5,cut:c,shake:R.sh,solo:1}")
one("/Math.max(1.2,Y),.3,2.2)}","/Math.max(1.2,Y),.3,2.2);/* (the wider of the two on one side, he on the other: never one before the other) */{const nd=Math.min(3.4,(.62*d/D+1.05*d/D)*D/Math.max(1.2,Y)*.92);if(o.back&&!o.solo&&Math.abs(lat)<nd)lat=sd*nd}}")
# Wendell's extra lights hung where his old house had its eaves: brown and olive pentagons in the air by day, in heaps on his porch by night, on no wire. He keeps the one row under the roof that belongs to this house
a=s.index("{const fs0=frontString;frontString=function(K,f,cols,dy,sp){fs0.apply(this,arguments);if(!f||f.id!=='neighbor'||dy)return;");b=s.index("holString(K,P,wc,.3,0)}}}",a)+len("holString(K,P,wc,.3,0)}}}")
if b-a>2600:raise SystemExit('safe: lights')
s=s[:a]+s[b:]
# whoever stepped onto the rails beside the tram was driven through: it looked only at what stands before its nose. As long as one of the two is at its side on the rails it stands
one("const ahead=(x,z,r)=>{const e=(x-TR.x-TR.dir*3.2)*TR.dir;return Math.abs(z)<r&&e>-1&&e<3.8}","const ahead=(x,z,r,b)=>{const e=(x-TR.x-TR.dir*3.2)*TR.dir;return Math.abs(z)<r&&e>(b||-1)&&e<3.8}")
one("ahead(YOU.x,YOU.z,1.75)||mocha.visible&&G_.ride!=='tram'&&ahead(G_.x,G_.z,1.5))return 2;","(ahead(YOU.x,YOU.z,1.75)||ahead(YOU.x,YOU.z,1.45,-7.2))||mocha.visible&&G_.ride!=='tram'&&(ahead(G_.x,G_.z,1.5)||ahead(G_.x,G_.z,1.35,-7.2)))return 2;")
# the back door of a shop said "Closed, opens at 6am" at eleven in the morning, while the front stood open
one("else toast(d.s.soon?`🚧 ${p.name} · opening soon`:hr?`🔒 Closed,","else toast(d.s.soon?`🚧 ${p.name} · opening soon`:hr&&d.back&&isOpen(p)?`🚪 This is the back door. The front one is open`:hr?`🔒 Closed,")
# "Play Fish Ladder" only came within a step before the machine: from two steps beside it as well
one("return dx<1.25&&dz>0&&dz<2.6?.3+dx*.2:0}","return dx<2.2&&dz>0&&dz<3.2?.25+dx*.2:0}")
# hand in hand before Mocha's house: its porch roof thinned out over a second and hung as violet glass with sharp edges over the two. On such a walk it is there or it is gone
one("inBuilding(H0,cp.x,cp.z)?1:Math.min(1,dt*3);","inBuilding(H0,cp.x,cp.z)?1:Math.min(1,dt*(HH.on?18:3));")
# the garland over Lantern Square fell apart into single leaves near the lens: a second, darker row fills the gaps
one("w1P('vc',G.ico,'#2F6B45',p[0],y,p[2],.15,.105,.11,R()*6,R()*.6,R()*6);","w1P('vc',G.ico,'#2F6B45',p[0],y,p[2],.15,.105,.11,R()*6,R()*.6,R()*6);if(j<n){const q=dSpan(a,b,(j+.5)/n,sag);w1P('vc',G.ico,'#23523A',q[0],q[1]+W3GY,q[2],.13,.10,.10,R()*6,R()*.6,R()*6)}")
# New Year's Eve, the wait at the rail: somebody who had stopped with his box stood before Mocha for fifty seconds. The crowd is one body, so "not drawn" of card year did not reach it: the lens asks the block that does it on the street (never in the midnight pictures themselves, never whoever brings the cups)
one("||/^(skate|snw[pmf]?)$/.test(o)?1:0;return !o?2:0};","||/^(skate|snw[pmf]?)$/.test(o)||o==='yr'&&YR.ny&&!YR.ny.cam?1:0;return !o?2:0};")
one("&&hidden(p.x,p.z,w<1&&p.ft===0?.3:p.umb?.25:0,p.fix?2:0)?0:1;","&&!p.nw&&hidden(p.x,p.z,w<1&&p.ft===0?.3:p.umb?.25:0,p.fix?2:0)?0:1;")
# January, "Hm.": the letter that floats over Mocha's mailbox hung beside Emil's face in the quietest picture of the evening
one("let k=KR.on||TK.open?0:clamp((d-3.6)/2.4,0,1)","let k=KR.on||TK.open||V2D.on&&/^hcs/.test(V2D.id||'')?0:clamp((d-3.6)/2.4,0,1)")
# in Mocha's kitchen and bath the near lens stands beyond the side wall: that wall steps aside as in every room, but its boards on the outside stayed, and one saw a dark house wall for as long as the two stood there
one("if(!see)bk.visible=false;else if(!(hw&&hw[3]))bk.visible=true}","if(!see||IN.on&&IN.pid==='home')bk.visible=false;else if(!(hw&&hw[3]))bk.visible=true}")
# whoever stepped out of a house while one was inside another one was drawn all the same (he had been put on the list of the unseen while he was not there, and nobody took his body away again): Dale stood as a wall of wool before the lens in the clothes shop
one("if(r.lvl!==-1&&g.visible)this.set(r,-1);else r.lvl=-1;continue","if(g.visible&&(r.lvl!==-1||r.all.some(o=>o.visible))){r.lvl=-2;this.set(r,-1)}else r.lvl=-1;continue")
# Krampus on his round never faded, not even when he stood with his basket right before the guy: 25 seconds of dark fur. Only in his scenes, and while one talks to him, he stays; and he is as wide as two, so he has a rule of his own
one("return KR.on||KR.held()}catch(e){return false}})();","return KR.on||KR.held()&&!!CAM.cur}catch(e){return false}})();")
one("hidden(e[12],e[14],f&&f.t===0?.3:0,Z.nb.length&&with_(e[12],e[14]))","hidden(e[12],e[14],f&&f.t===0?.3:0,r.id==='krampus'?3:Z.nb.length&&with_(e[12],e[14]))")
one("if(a<-1.2-m)return false;if(V[6]>h+.1","if(a<-1.2-m)return false;if(nb===3){/* (only when he covers one of the two, or fills the glass) */const b=W[3]>0?dx*W[0]+dz*W[1]:0,q=W[3]>0?Math.abs(dx*W[1]-dz*W[0]):9;return a>0&&a<h-.35+m*.5&&l<1.15+m||b>0&&b<W[3]-.35+m*.5&&q<1.25+m||a<2.6+m&&l<Math.max(0,a)*V[5]+1+m}if(V[6]>h+.1")
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('safe: no BOOT.done()')
one(END,open(os.path.join(H,'block.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'six.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'seven.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'near.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'shift.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'eight.js'),encoding='utf8').read().strip()+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 safe ok, left out: %d'%miss)
