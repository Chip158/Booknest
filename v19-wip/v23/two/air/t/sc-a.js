module.exports=async C=>{const{ev,step,stick,film,shot,list,at,go,to}=C;await go();
await step(60);await shot('face');await step(75);await film(9,.5,'take');
await at(-45,16,-21,1.96);await shot('mk');await list(60);
await at(-28,22,47,2.96);await shot('sq');await list(40);
await at(-90,22,-1,1.6);await shot('ho');await list(40);
// main street low, by thumb
await at(-100,14,0,1.57,.2);await to(-60,0,8,4,'ms',1,1);await to(60,0,8,8,'ms',1,.75);
// low over the water
await at(-170,8,-60,.6,.2);await to(-120,30,2.6,5,'low',1,.75);
// round the needle
await at(-20,24,-60,2.6,.2);await stick(.55,0);await film(6,.7,'ndl');
};
