// put both of them at the lamp, outdoors
globalThis.place=async(ev,step,mx=44.3,mz=62.4)=>{await ev("setCamMode('walk');YOU.x=46.6;YOU.z=61.9;1");await step(30);await ev("if(IN.on)inStart(null,'you',null,'out',{fade:false,keep:1});1");await step(20);
await ev(`YOU.x=46.6;YOU.z=61.9;CAM.S.slice().forEach(e=>CAM.pop(e.owner));KR.busy=()=>true;{const c={p:'home',at:[${mx},${mz}],doing:'waiting by the first lamp',tags:['cozy'],need:{social:22},fx:'lmpw',hw:5,face:{obj:visitor}};G.path&&(G.path=null);G.x=${mx};G.z=${mz};G.act=c;G.mode='activity';G.timer=80;}1`);await step(20)};
