module.exports=async C=>{const{X,p,ev,step,stick,film,shot,list,at,go,to,log,find}=C;
await go();await step(45);await ev("OTR.F.hold=1;1");let i=0;for(const q of [[1.0,12.2,.13,.06,1.35,40.5,4.4],[1.0,12.2,.03,.0,.95,40.5,4.4],[1.18,12,.03,-.01,.9,40,4.4],[.82,12,.03,-.01,.9,40,4.4],[1.0,10.6,.02,-.03,.85,43,4.4],[1.3,11.4,.05,.0,.9,41,4.4],[.66,11.4,.04,-.01,.9,41,4.4]]){await ev(`OTR.F.C0=${JSON.stringify(q)};OTR.F.cs=0;1`);await step(6);await shot('v'+i++)}await ev("OTR.F.hold=0;OTR.F.end();1");await step(10);await shot('dock-home');
// the wheel ride, far rule on and off
await X.put(-70,14,1.57);await step(10);await ev("p21RideStart('wheel');1");await step(200);for(let k=0;k<40&&await ev("camera.position.y<20");k++)await step(30);log('wheel',await ev("[camera.position.y,__FAR.on,P21R.on&&P21R.on.k]"));await step(6);await shot('wheel-far');await list(6);await ev("window.__o=__FAR.on;P21R.on._x=1;__FAR.L0=__FAR.k;__FAR.k=99;1");await step(2);await shot('wheel-all');await list(6);await ev("__FAR.k=1;try{p21RideEnd('done')}catch(e){}1");await step(30);log('after',await ev("__FAR.on"));
await require('./sc-thumb.js')(C);
};
