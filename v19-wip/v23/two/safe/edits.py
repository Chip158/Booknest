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
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('safe: no BOOT.done()')
one(END,open(os.path.join(H,'block.js'),encoding='utf8').read().strip()+"\n"+open(os.path.join(H,'six.js'),encoding='utf8').read().strip()+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 safe ok, left out: %d'%miss)
