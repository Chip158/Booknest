await (0,eval)(require('fs').readFileSync('pre.js','utf8'));await place(ev,step);
log(await ev("JSON.stringify([IN.on,WEATHER.kind,__LMP.un,G.act&&G.act.fx,G.mode,G.x,G.z,camS.mode,YOU.x,YOU.z])"));
await ev("__LMP.start();1");await step(12);log(await ev("JSON.stringify([YOU.x,YOU.z,YOU.yaw,G.x,G.z,visitor.position,visitor.rotation.y,mocha.position,mocha.rotation.y,__LMP.t])"));
const V=[[44.2,2.15,62.6,4.6,.04,.55],[44.2,2.15,62.6,4.6,.04,.9],[44.2,2.15,62.6,4.6,.04,.2],[44.2,2.15,62.6,4.6,.04,-.2],[43.6,2.0,62.2,6,.02,.4]];
for(const v of V){await ev("__LMP.t=.6;__LMP.KEY[0]=[0,"+v+"];__LMP.KEY[1]=[2.6,"+v+"];1");await step(3);await ev("__LMP.t=.9;1");log(await shot('v'))}
