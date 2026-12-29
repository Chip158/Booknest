# repairs of judge3 (Dec 29): exact replacements, each fits once
import sys
C='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/'
def rep(f,L):
    s=open(C+f,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:70]);s=s.replace(a,b)
    open(C+f,'w',encoding='utf8').write(s);print('ok',f)
# 1 he comes with the sock, the rib, the forty sheets: card side pulled him to its own place in every picture meanwhile (his back filled the picture)
rep('side/1-side.js',[("||on(window.GRW)||on(window.ACR)||!!(window.PLY&&(on(PLY.F)||on(PLY.S)))","||on(window.GRW)||/* (judge3) he comes with something for the boat: then he goes his own way and stands as that lens wants him; the two pulled him to and fro and one saw his back */!!(window.GRW&&GRW.FT&&GRW.FT.on)||on(window.ACR)||!!(window.PLY&&(on(PLY.F)||on(PLY.S)))")])
# 2 the first picture of a visit
rep('door/6-room.js',[("||on(window.GRW)||on(window.ACR)||window.PLY&&","||on(window.GRW)||window.GRW&&on(GRW.FT)||on(window.ACR)||window.PLY&&"),
("// ==== V24 DOOR 3 END ====","""// (judge3) the first picture of a visit: the lens lands behind the guy, and Mocha hovered two steps before it, a big white back (three mornings of four on which he had something to ask). While the lens is still far up he takes his place on the other side of him, a step ahead and to one side: there is his face
(()=>{let q=null,n=0;const f=updateMocha;updateMocha=function(dt){const r=f.apply(this,arguments);try{const o=CAM.cur&&CAM.cur.owner;if(o!=='lmparr'){q=null;return r}if(!mocha.visible||!visitor.visible||HH.on||G.sleep||G.mode==='trip'||G.ride||G.lift||G.biking||G.lh||YOU.seat||IN.on||hhIn(G.x,G.z)!==hhMe())return r;const x=G.x-YOU.x,z=G.z-YOU.z,d=Math.hypot(x,z);if(d>7)return r;const c=camera.position,L=Math.hypot(c.x-YOU.x,c.z-YOU.z),y=camS.yaw,ux=-Math.sin(y),uz=-Math.cos(y),a=x*ux+z*uz,s=x*uz-z*ux;if(!q&&a>.6&&Math.abs(s)>.8)return r;
 if(!q){const k=s>=0?1:-1;for(const [p,w] of [[1.2,1.35],[.8,1.55],[1.7,1.2],[.4,1.7],[2.3,1.1]]){for(const e of [k,-k]){const X=YOU.x+ux*p+uz*e*w,Z=YOU.z+uz*p-ux*e*w;if(hgFree(X,Z)&&hgFree((X+YOU.x)/2,(Z+YOU.z)/2)){q=[X,Z];break}}if(q)break}if(!q)return r}
 const ex=q[0]-G.x,ez=q[1]-G.z,l=Math.hypot(ex,ez);if(l<.03)return r;const m=L>13?l:Math.min(l,6*Math.min(.1,dt||0)),p=ex/l*m,w=ez/l*m;G.x+=p;G.z+=w;mocha.position.x+=p;mocha.position.z+=w;shadowBlob.position.x+=p;shadowBlob.position.z+=w}catch(e){if(n++<1)console.warn('V24 room 3',e.message)}return r}})();
// (judge3) 'Sit down with him' stood there for half a minute and nothing happened when one touched it: somebody else sat on that chair
{const q=V21.act.find(a=>a.id==='flwcafe');if(q){const f=q.near,free=()=>{const p=toWorld(byId.cafe,2.45,1.63);let b=null,d=1.2;for(const o of SEATS){const e=Math.hypot(o.x-p.x,o.z-p.z);if(e<d){d=e;b=o}}return!b||SEATS.free(b)>=0};q.near=function(){const v=f.apply(this,arguments);return v&&free()?v:0}}}
// ==== V24 DOOR 3 END ====""")])
# 3 his mind: not while he holds a sock; and the lens turns to his face, not to his back
rep('mind/mind.js',[("const wakeT=()=>{const H=window.HAP,A=H&&H.au;if(!H)return 1;if(H.on)return 0;","const wakeT=()=>{const H=window.HAP,A=H&&H.au;if(!H)return 1;if(H.on)return 0;/* (judge3) he had just come with the striped sock and said the most important thing of the evening with it in his hand; the sock was never told */if(window.GRW&&(window.GRW.on||window.GRW.FT&&(window.GRW.FT.on||window.GRW.FT.kp))||window.SHT&&window.SHT.ask&&window.SHT.ask.on||H.DR&&H.DR.P)return 0;"),
("if(L.y==null)L.y=tr(()=>window.HAP.side((YOU.x+G.x)/2,(YOU.z+G.z)/2,camS.yaw+.9,6,.12,[{x:YOU.x,z:YOU.z}]),null);","if(L.y==null){/* (judge3) his face is where the guy is: from over the guy's shoulder one sees it. If one sees it already, the lens stays */const c=camera.position,yg=Math.atan2(YOU.x-G.x,YOU.z-G.z),yc=Math.atan2(c.x-G.x,c.z-G.z),o=an(yc-yg),p=project(mocha.position.x,mocha.position.y+.6,mocha.position.z);if(Math.abs(o)<1.25&&Math.abs(o)>.2&&p.vis&&p.x>innerWidth*.12&&p.x<innerWidth*.88){M.lk=null;return}L.y=tr(()=>window.HAP.side((YOU.x+G.x)/2,(YOU.z+G.z)/2,yg+(o>=0?.7:-.7),6,.12,[{x:YOU.x,z:YOU.z}]),null)}")])
# 4 a hanging lamp stood before his face in the cafe
rep('lens/main.js',[("'':(/* he only stands beside him and says nothing","'':(/* he only stands beside him and says nothing") if 0 else ("!IN.on&&!HG.ph&&!(H&&H.on)&&hy(G.x-YOU.x,G.z-YOU.z)<6&&","!(IN.on&&YOU.seat)/* (judge3) in a room, too: a coloured lamp hung before his face */&&!HG.ph&&!(H&&H.on)&&hy(G.x-YOU.x,G.z-YOU.z)<6&&")])
