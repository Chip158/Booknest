module.exports=async C=>{const{ev,step,stick,film,shot,list,at,go,to,log}=C;await go();await step(120);await film(8,.6,'take');
await at(-62,10,0,1.57,.2);await ev("Object.assign(OTR.F,{z:0,h:1.57,y:9.6});1");await stick(0,.5);for(let i=0;i<9;i++){await ev("OTR.F.z*=.6;OTR.F.h=1.57;1");await step(18);await shot('ms')}await stick(0,0);
await at(-170,8,-50,1.0,.2);await to(-110,-10,2.6,4,'low',1,.75);await stick(0,0);
// the market steps: down on the water through the gap, tied up
await at(-140,6,-4,1.57,.2);await stick(0,.9);await film(3,.7,'mk');for(let i=0;i<20&&await ev('OTR.F.on');i++){await ev("{const F=OTR.F;F.test=F.dk?[0,0]:[Math.max(-1,Math.min(1,(-5-F.z)*-.0+Math.max(-1,Math.min(1,-1.5*Math.atan2(Math.sin(Math.atan2(-74-F.x,-5-F.z)-F.h),Math.cos(Math.atan2(-74-F.x,-5-F.z)-F.h)))))),F.y>1.3?.6:F.v>7?1:0]}1");await film(1,1,'mk')}await stick(0,0);await ev('OTR.F.test=null;1');await step(20);await shot('at-market');await step(45);await shot('at-market');log('tag',await C.find('(Climb into|Fly) the seaplane'));
await ev('OTR.F.go();1');await step(80);await film(6,1,'out-mk');
await at(-150,6,-100,1.6,.2);for(let i=0;i<24&&await ev('OTR.F.on');i++){await ev("{const F=OTR.F;F.test=F.dk?[0,0]:[Math.max(-1,Math.min(1,-1.5*Math.atan2(Math.sin(Math.atan2(-87-F.x,-102-F.z)-F.h),Math.cos(Math.atan2(-87-F.x,-102-F.z)-F.h)))),F.y>1.3?.6:F.v>7?1:0]}1");await film(1,1,'li')}await ev('OTR.F.test=null;1');await step(20);await shot('at-light');await step(30);await shot('at-light');
await ev('OTR.F.go();1');await step(60);await ev("P21R.el.click();1");await step(30);log('home from the light',await C.st());await step(60);log(await C.st());
if(!(await ev('OTR.F.on'))){await ev('OTR.F.go();1');await step(330)}await ev("P21R.el.click();1");for(let i=0;i<40&&await ev('OTR.F.on');i++)await film(1,1.2,'home');await step(30);await shot('back');
};
