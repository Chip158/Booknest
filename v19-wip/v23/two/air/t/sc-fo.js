module.exports=async C=>{const{X,p,ev,step,stick,film,shot,at,go,log,list}=C;await go();await step(200);for(const [x,z,h] of [[-70,40,2.4],[-100,10,2.1],[-60,-10,2.0],[-28,47,2.7],[20,40,2.9]]){await at(x,22,z,h,1.2);await shot('f');await list(5)}
await at(-150,2.8,-40,1.2,.3);await film(2,.6,'low')};
