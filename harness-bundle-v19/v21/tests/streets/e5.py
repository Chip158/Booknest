p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep("""ST.raccoon=[-19.5,kz(-48,1)];""","""ST.raccoon=[-19.5,kz(-48,1)];
// critic: the raccoon in the Fog Street bin: at night a masked head and two shining eyes come up over the rim now and then (B: shown only at night and within 40 units)
ST.rac=K.part(()=>K.sub(-19.5,1.15,kz(-48,1),PI,0,0,()=>{K.sph('#7E7772',0,.04,0,.11,{sy:.82,n:8,m:5});K.box('#2A2624',0,.065,.085,.2,.055,.05,{e:.012});K.sph('#E8E2DA',0,.02,.1,.045,{n:6,m:4});K.sph('#1E1A18',0,.03,.143,.014,{n:4,m:3});
 for(const s of [-1,1]){K.sph('#5E5854',s*.075,.13,-.01,.035,{n:5,m:3});K.sph('#4A4440',s*.09,-.06,.1,.035,{n:5,m:3})}K.glow('night',1.6,()=>{for(const s of [-1,1])K.sph('#F6EBA8',s*.042,.072,.117,.017,{n:5,m:3})})}),false);ST.rac.visible=false;scene.add(ST.rac);""")
# tufts at the bark path so the lawn by the lake is not a plain floor (in the shore part: drawn within 75 units)
rep(""" // the plank jetty, 6 long, with a rowing boat beside it""",""" // critic: grass and fern tufts along both sides of the bark path, so the lawn by the lake is not a plain floor
 if(!SNOW)for(let i=0;i<30;i++){const a=i/30*2*PI+K.rr(-.06,.06),r=(i%2?1.075:.93)+K.rr(-.01,.01);K.tuft(Math.cos(a)*20*r,0,Math.sin(a)*16*r,K.rr(.22,.4),J(FALL?(i%3?'#8A7E3E':'#A8562E'):SK==='spring'?(i%4?'#5E8E3E':'#E3C14E'):'#4E7E3A',.1))}
 // the plank jetty, 6 long, with a rowing boat beside it""")
open(p,'w',encoding='utf8').write(s);print('ok')
p='/tmp/v21/streets/src/b.js';s=open(p,encoding='utf8').read()
rep(""" if(pk&&pk.lakeDet){""",""" // critic: the raccoon looks out of the Fog Street bin at night, ducks down, looks out again
 {const R=ST.rac;if(R){const c=camera.position,on=nightAmt>.6&&(c.x+19.5)*(c.x+19.5)+(c.z+44.7)*(c.z+44.7)<1600;if(R.visible!==on)R.visible=on;if(on){const k=Math.sin(T*.35);R.position.y=k>.2?0:k>-.1?-.15*(.2-k)/.3:-.15}}}
 if(pk&&pk.lakeDet){""")
open(p,'w',encoding='utf8').write(s);print('ok b')
