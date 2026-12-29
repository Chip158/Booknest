import sys,subprocess,shutil
C='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/'
def rep(f,L):
    s=open(C+f,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:70]);s=s.replace(a,b)
    open(C+f,'w',encoding='utf8').write(s);print('ok',f)
rep('door/6-room.js',[("if(o!=='lmparr'){q=null;return r}","if(o!=='lmparr'){q=null;return r}{const D=new Date(),h=D.getHours()+D.getMinutes()/60;if(D.getMonth()===11&&D.getDate()===31&&h>=20.4||D.getMonth()===0&&D.getDate()===1&&h<2.2)return r}/* (the last evening of the year stays as it is) */")])
# the hand he takes is not always the one that was offered
rep('door/2-when.js',[
("DR.by=1;DR.P={id:e.id,t:pn(),ask:r==='ask'?1:0,","DR.by=1;DR.P={id:e.id,t:pn(),w:r==='ask'&&F&&F.wish?F.wish.id:'',ask:r==='ask'?1:0,"),
("const P=DR.P;if(P){if(HH.on)P.took=1;","const P=DR.P;if(P){/* (judge3) on New Year's Day the rocket of Gus pushed itself before the island: he took that hand, the walk with the rocket counted as the way to the boat, and the island was 'not taken'. Another hand is another hand: the offer waits until they are back, then he asks */if(HH.on){const a=HH.act||{},i=a.flw||a.hx||a.fx||'';if(!P.w||!i||i===P.w)P.took=1;else P.t=pn()}else if(P.ask&&P.w&&!P.took&&F){const w=F.wish,mine=w&&w.id===P.w&&!w.done;if(HH.inv){if(mine)P.iv=(P.iv||0)+dt}else if(!mine){if(moOk()&&mD()<13&&(P.sn=(P.sn||0)+dt)>2.5&&(P.re|0)<3){P.re=(P.re|0)+1;P.sn=P.iv=0;P.t=pn();tr(P.e.go)}}else if(w.said){/* his hand was out for a second only, then somebody came between, and the street waited four minutes for an answer: he asks once more. Who saw it for five seconds and walked on does not want to */if((P.iv||0)<5?mD()<11&&F.still>.6&&(P.sn=(P.sn||0)+dt)>7&&(P.re|0)<2:0){P.re=(P.re|0)+1;P.sn=P.iv=0;w.said=0;P.t=pn()}else if((P.iv||0)>=5&&(P.sn=(P.sn||0)+dt)>16){nope(P.id,0);return}}}"),
])
rep('happen/src/6b-new.js',[("if(s>bs){bs=s;b={x,z,yaw,f:[fx,fz],s:[fz,-fx],w:3,back:Math.max(3.4,back-.4)}}}return b};","/* (judge3) a street sign as wide as the picture stood right before him while everybody asked what they had run from: posts and signs are not in the list of walls */if(s>bs&&window.LNS&&window.LNS.map&&window.LNS.map.ok){const g=navFloor(x,z)||0,S_=window.LNS.solid;let n=0;for(let k=.3;k<Math.min(back,6);k+=.25)for(const u of [-.95,-.5,0,.5,.95])if(S_(x+fx*k+fz*u,g+.9,z+fz*k-fx*u)||S_(x+fx*k+fz*u,g+1.6,z+fz*k-fx*u)||S_(x+fx*k+fz*u,g+2.6,z+fz*k-fx*u))n++;s-=Math.min(6,n*.45)}if(s>bs){bs=s;b={x,z,yaw,f:[fx,fz],s:[fz,-fx],w:3,back:Math.max(3.4,back-.4)}}}return b};"),
])
rep('happen/src/6b-new.js',[("let best=me_([[yw,0],[yw+.4,.4],[yw-.4,.4],[yw+.8,.9],[yw-.8,.9],[yw+1.3,1.6],[yw-1.3,1.6]],{w:[-1.2,1.2]})","let best=me_([[yw,0],[yw+.4,.4],[yw-.4,.4],[yw+.8,.9],[yw-.8,.9],[yw+1.3,1.6],[yw-1.3,1.6],[yw+2,2.6],[yw-2,2.6],[yw+2.7,3],[yw-2.7,3]],{w:[-1.2,1.2]})")])
rep('happen/src/2-ball.js',[("const m=h.moAt||[YOU.x,YOU.z],mx=mo?(YOU.x+m[0])/2:YOU.x,mz=mo?(YOU.z+m[1])/2:YOU.z,dx=mx-o.bx","/* (judge3) Mabel stood before Mocha with her tail across his face for half a minute: whoever stands between the lens and him takes a step to the side */if(mo&&h.moAt){const c=camera.position,ax=h.moAt[0]-c.x,az=h.moAt[1]-c.z,AL=hy(ax,az)||1,ux=ax/AL,uz=az/AL;for(const p of (PX_()||{P:[]}).P)if(p.on&&p.hz&&p.hz.x==null&&!p.fix){const ex=p.x-c.x,ez=p.z-c.z,t=ex*ux+ez*uz,s=ex*uz-ez*ux;if(t>.8&&t<AL+.2&&Math.abs(s)<1.5){const g=(s<0?-1:1)*1.4*Math.min(.1,h.dt||0);p.x+=uz*g;p.z-=ux*g;p.lx=p.x;p.lz=p.z}}}const m=h.moAt||[YOU.x,YOU.z],mx=mo?(YOU.x+m[0])/2:YOU.x,mz=mo?(YOU.z+m[1])/2:YOU.z,dx=mx-o.bx")])
subprocess.check_call(['bash',C+'happen/src/mk.sh','..'],cwd=C+'happen/src')
# the rope: mend's cure from after J6
shutil.copy(C+'mend/after-J6/3-hold.js',C+'inside/src/3-hold.js')
import glob
F=sorted(glob.glob(C+'inside/src/[1-8]-*.js'))
t=''.join(open(f,encoding='utf8').read() for f in F)+open(C+'inside/src/9-end.js',encoding='utf8').read()
open(C+'inside/far/inside.js','w',encoding='utf8').write(t);open(C+'inside/far/new.js','w',encoding='utf8').write(t);print('inside',len(t))
