#!/usr/bin/env python3
# mkstart.py : cuts the seven samples into one start folder per build card (start/<key>/src/*.js + town.html = base.html + only that card's blocks).
import os,re,subprocess
V='/tmp/claude-0/s/506499491324/scratchpad/v22/';A=V+'audit/';O=V+'plan-work/start/'
base=open(V+'base.html',encoding='utf8').read();DONE='BOOT.done();// V20 speed: all is built, the clock may run';POL='// ==== POL3 (round 2 polish, Nov 4)'
assert base.count(DONE)==1 and base.count(POL)==1
r=lambda f:open(A+f,encoding='utf8').read().rstrip('\n')+'\n'
def one(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
def put(key,src,town=None,early=''):
    d=O+key+'/src/';os.makedirs(d,exist_ok=True);blk=''
    for n,t in src.items(): open(d+n,'w',encoding='utf8').write(t);blk+=t
    s=town or base
    if early: open(d+'0-early.js','w',encoding='utf8').write(early);s=one(s,POL,early+POL)
    s=one(s,DONE,f'// ==== V22 {key.upper()} ====\n{blk}// ==== V22 {key.upper()} END ====\n'+DONE)
    open(O+key+'/town.html','w',encoding='utf8').write(s)
    c='(async()=>{\n'+'\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S))+'\n})';open('/tmp/claude-0/s/506499491324/scratchpad/v22/plan-work/c.js','w').write(c)
    q=subprocess.run(['node','--check',V+'plan-work/c.js'],capture_output=True,text=True);print(key,len(blk)//1024,'KB','syntax',q.returncode,q.stderr[:300])
def wrap(n,s):
    i=s.index('\n(()=>{');j=s.rindex('})();');return s[:i]+'\nif(window.__PX)window.__PX.'+n+'=()=>{'+s[i+7:j]+'};\n'
# repairs (the lead merges them, nobody edits them): the eyes sample without the view of Mocha (that one belongs to card eye) and under a name of its own
e=r('eyes/block.js');i=e.index('// 1. HIS FACE.');j=e.index('// 2. FIRST WORDS.');face=e[i:j];e2=re.sub(r'\bEYE\b','OEY',e[:i]+e[j:])
t=open(A+'eyes/town.html',encoding='utf8').read();t=one(t,e.rstrip('\n'),'')
put('fixes',{'1-fixes.js':e2},t)
# crowd: passers-by, residents out of doors, tram
st=one(r('alive/start.js'),"if(xmDay())PX.partXmas()","if(xmDay()&&PX.partXmas)PX.partXmas()")
put('crowd',{'1-crowd.js':r('alive/alive.js'),'2-residents.js':r('alive/alive2.js'),'3-tram.js':wrap('partTram',r('alive/tram.js')),'9-start.js':st})
# light
put('light',{'1-light.js':r('light/lumB.js')},early=r('light/lumA.js'))
# yule: lights over the streets, Christmas
put('yule',{'0-stub.js':"try{void LUM}catch(e){window.LUM={stub:1,on:0,L:[],span:[],b0:0,list(){}}}\n",'1-strings.js':r('light/lumC.js'),'2-eve.js':wrap('partXmas',r('alive/xmas.js'))})
# eye and glass: one sample, two cards
L=r('feel/src/v22feel.js').split('\n');g=lambda a,b:'\n'.join(L[a-1:b])+'\n'
eye='// ---- the eye: camera only\n'+g(2,48)+g(112,115)+one(g(116,116),'{eyTurn,eyLift,tagTick,pillTick,eyPick}','{eyTurn,eyLift,eyPick}').replace(';window.__dor=DOR','')
put('eye',{'1-eye.js':eye,'2-face.js':"EYE.cam={t:-9,t0:0,o:null,y:null,vx:0,vz:0,ms:0};\n"+face})
gl="try{void EYE}catch(e){window.EYE={stub:1,on:1,a:0,rest:{on:0},woke:0,go:null,err:null}}\n{\n"+g(49,111)+'try{window.__dor=DOR}catch(e){}}\n'
put('glass',{'1-glass.js':gl})
# hand, door
put('hand',{'0-stub.js':"try{void PU}catch(e){window.PU={stub:1,on:0}}try{void V2D}catch(e){window.V2D={stub:1,on:0}}\n",'1-hand.js':r('mocha/src/a-hand.js'),'2-hug.js':r('mocha/src/d-hug.js')})
stub="try{void HH}catch(e){window.HH={stub:1,on:0,w:0,uw:0,talk:9,T:new THREE.Vector3(),H:new THREE.Vector3(),V:new THREE.Vector3()};window.hhMeet=window.hhLate=function(){};window.hhHook=()=>null;window.hhD=()=>Math.hypot(YOU.x-G.x,YOU.z-G.z);window.hhName=()=>(S.you&&S.you.name)||'my friend';window.hhPl=id=>(byId[id]&&byId[id].name)||'over there'}\n"
put('door',{'0-stub.js':stub,'1-door.js':r('mocha/src/b-door.js'),'2-rain.js':r('mocha/src/c-puddle.js')})
# play
p=open(A+'play/sample.html',encoding='utf8').read();names=['shape','skate','ladder','arcade','latte','latteb'];src={f'{k+1}-{n}.js':open(A+'play/src/'+n+'.js',encoding='utf8').read() for k,n in enumerate(names)}
code='\n'.join(src.values());i=p.index(code);p=p[:i]+p[i+len(code):].lstrip('\n') if code in p else None
put('play',{k:(v if v.endswith('\n') else v+'\n') for k,v in src.items()},p)
