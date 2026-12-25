# python3 lead-fix22.py IN OUT : lead's fixes on the JOINED town (crowd + yule + krampus inside). Run after every join, before the new people go in.
# 1 the free lane of the passers-by goes from the lens to HIM during a scene or a talk (not to the player), and is cleared at once when the picture cuts; 2 no "!" of the town over Krampus while he plays a scene or talks;
# 3 the Today card waits for the end of Christmas morning in the cabin and is not thrown away after two minutes
import sys
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b,must=1):
    global s
    n=s.count(a)
    if n!=1:
        print('NOT',n,a[:90]);assert not must
        return
    s=s.replace(a,b)
one("PX.cor2=o?cor(o.position.x,o.position.z):null}",
"PX.cor2=o?cor(o.position.x,o.position.z):null;const Y=window.__pxS&&window.__pxS()||null;if(Y){const q=Y.c,dx=Y.x-q.x,dz=Y.z-q.z,d=hyp(dx,dz);PX.cor2=d>.5&&d<16?[q.x,q.z,dx/d,dz/d,d]:null;if(!PX.sj||PX.sc&&hyp(q.x-PX.sc[0],q.z-PX.sc[1])>2)PX.clr=1.4;PX.sc=[q.x,q.z]}PX.sj=Y?1:0;if(PX.clr>0)PX.clr-=dt}")
one("const e=PX.cor&&w_()&&!n.hide","const e=(PX.cor&&w_()||PX.sj&&PX.cor2)&&!n.hide")
one("if(free_){if(PX.cor)aside(p,dt);","if(free_){if(PX.cor||PX.cor2){if(PX.clr>0&&PX.sj){const e=lane(p.x,p.z,p.umb,0);if(e){const c=LC,k=e+.15*Math.sign(e),ax=-c[3]*k,az=c[2]*k;p.x+=ax;p.z+=az;p.lx=p.x;p.lz=p.z;p.side=null;p.hm=null;if(p.dog){p.dog.x+=ax;p.dog.z+=az}}}else aside(p,dt)}")
one("L.sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([d,c])=>{try{emote(c.obj,'!',2.4)}catch(e){}})","L.sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([d,c])=>{try{if(!(c.id==='krampus'&&(KR.on||KR.busy()||KR.held())))emote(c.obj,'!',2.4)}catch(e){}})")
one("f6Busy=function(){if(YLX.wk===1||YLX.woke!=null&&T-YLX.woke<240&&ylHome())return true;","f6Busy=function(){if(YLX.wk===1||YLX.woke!=null&&T-YLX.woke<240&&ylHome()){F6.tries=0;return true}")
one("// ==== KRAMPUS JOIN END ====","""// who the picture is about right now, and where the lens really stands (the crowd keeps this line free: PX.cor)
{const c=new THREE.Vector3(),w=new THREE.Vector3(),o={x:0,z:0,c};let ok=0;const b0=fsBend;fsBend=function(){const r=b0.apply(this,arguments);c.copy(camera.position);ok=1;try{if(KR.o&&(KR.on||TK.open&&TK.id==='krampus')){const m=EMOM.get(KR.o);if(m&&m.visible&&m.userData.id==='!'&&m.userData.dur===2.4)m.userData.t=99}}catch(e){}return r};
window.__pxS=()=>{if(!ok||IN.on)return null;try{if(KR.on||TK.open&&TK.id==='krampus'){const p=KR.pos();if(!p||p.hide||p.in)return null;o.x=p.x;o.z=p.z;return o}if(TK.open&&TK.id!=='mocha'&&CASTB[TK.id]&&CASTB[TK.id].obj&&CASTB[TK.id].obj.visible){CASTB[TK.id].obj.getWorldPosition(w);o.x=w.x;o.z=w.z;return o}}catch(e){}return null}}
// ==== KRAMPUS JOIN END ====""")
open(sys.argv[2],'w',encoding='utf8').write(s);print('fix22 ok')
