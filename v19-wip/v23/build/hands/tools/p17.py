p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
# Mocha: in the picture of the three he may take his time; and he never vanishes before our eyes
one("if(o.ph!=='watch'&&T-o.T0>9.5&&o.ph!=='back'){if(o.b){o.b.x=mocha.position.x;seat(o.b)}home_(o);return}","if(o.ph!=='watch'&&o.ph!=='back'&&T-o.T0>(SNW.sc?16:9.5)){o.b=null;o.ph='back';o.t=0}")
# questions and notices wait while his hands are full, and hide while the three of them are in the picture
one("const endSc=()=>{if(!SNW.sc)return;SNW.sc=null;","const endSc=()=>{if(!SNW.sc)return;SNW.sc=null;document.body.classList.remove('snwsc');")
one("h:STICK.id!==null?1:0};","h:STICK.id!==null?1:0};document.body.classList.add('snwsc');")
one("if(SNW.sc){SNW.sc=null;CAM.pop('snwm',true)}","if(SNW.sc){SNW.sc=null;document.body.classList.remove('snwsc');CAM.pop('snwm',true)}")
one("body.snwc #p21card{top:calc(84px + env(safe-area-inset-top))!important}'","body.snwc #p21card{top:calc(84px + env(safe-area-inset-top))!important}body:is(.snwon,.snwsc,.snwroll,.fshon) :is(.p21ask,.nc,#p21print:not(.big)){opacity:0!important;pointer-events:none!important}body:is(.snwon,.snwsc,.snwroll,.fshon) .p21ask{visibility:hidden}'")
one("let cl=0,ck=0;const LP_=.40,LD_=1.5;","{const f=popBusy;popBusy=function(){return SNW.cur||SNW.hop||SNW.sc||SNW.ed?true:f.apply(this,arguments)}}\nlet cl=0,ck=0;const LP_=.40,LD_=1.5;")
one("hook(1);ps.w=Math.min(1,ps.w+dt*6);","hook(1);if(!b.cs){b.cs=1;document.body.classList.add('snwroll')}ps.w=Math.min(1,ps.w+dt*6);")
one("lensTick(dt);","lensTick(dt);if(!SNW.cur&&SNW.wr){SNW.wr=0;document.body.classList.remove('snwroll')}if(SNW.cur)SNW.wr=1;")
one("if(!b.cs){b.cs=1;document.body.classList.add('snwroll')}","if(!SNW.wr)document.body.classList.add('snwroll');")
open(p,'w',encoding='utf8').write(s)
