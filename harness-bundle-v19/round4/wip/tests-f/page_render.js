// injected via __ev: offline renders of SFX one-shots, through the same chain as audShot (bus -> compressor -> master; MED room delay)
(function(){
  const sr=44100;
  function nb(){if(AUD.white&&AUD.pink)return;const mk=(fn)=>{const b=new AudioBuffer({length:2*sr,sampleRate:sr,numberOfChannels:1}),d=b.getChannelData(0);fn(d);return b};
    AUD.white=mk(d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1});
    AUD.pink=mk(d=>{let b0=0,b1=0,b2=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.18}})}
  function chain(c){const s=sndDefaults();const cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.knee.value=12;cp.ratio.value=3;cp.attack.value=.01;cp.release.value=.25;
    const mg=c.createGain();mg.gain.value=s.m/100;cp.connect(mg);mg.connect(c.destination);
    const G=v=>{const g=c.createGain();g.gain.value=v;return g},bus={music:G(s.mu/100),amb:G(s.am/100),sfx:G(s.fx/100),vo:G(s.vo/100)};
    const room=G(1),d=c.createDelay(1),fb=G(.28),lp=c.createBiquadFilter();d.delayTime.value=.09;lp.type='lowpass';lp.frequency.value=2500;room.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(cp);
    for(const k in bus)bus[k].connect(cp);[[bus.sfx,.14],[bus.vo,.1],[bus.music,.12]].forEach(([b,v])=>{const x=G(v);b.connect(x);x.connect(room)});return bus}
  // one call: {name,o,d} d = distance from the listener (null: not placed)
  function place(c,bus,it,t0){const name=it.name,o=Object.assign({},it.o||{}),r=SFXR[name];if(!r)return{err:'nosfx'};
    let g=(o.g==null?1:o.g)*(SFXN[name]||1),dst=bus[o.bus||(AMBS.has(name)?'amb':'sfx')],n=[],sg=1;
    if(it.d!=null){AP.x=0;AP.z=0;AP.pid=null;AP.rx=1;AP.rz=0;const rm=AUD.RM[o.type||SFT[name]||(AMBS.has(name)?'bird':'door')],s=audSpat(it.d,0.0001,o.ref||rm[0],o.max||rm[1],null,{g:1,pan:0,lp:20000});sg=s.g;g*=s.g;
      if(s.g<.004)return{far:1,sg};if(s.lp<19000){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=s.lp;f.connect(dst);dst=f}}
    const out=c.createGain();out.gain.value=g;out.connect(dst);const k=o.k||1;let end=t0;for(const p of r(o))end=Math.max(end,audPart(c,out,p,t0,k,n));return{sg,g,end}}
  window.__R1=async function(list,dur){nb();const res=[];for(const it of list){const D=it.dur||dur||3,c=new OfflineAudioContext(1,Math.round(D*sr),sr);const bus=chain(c);
      const info=[];for(const sh of (it.shots||[{t:.05}]))info.push(place(c,bus,Object.assign({},it,sh.o?{o:Object.assign({},it.o||{},sh.o)}:{},sh.d!=null?{d:sh.d}:{}),sh.t));
      const b=await c.startRendering(),x=b.getChannelData(0);const u=new Uint8Array(x.buffer.slice(0));let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));
      res.push({id:it.id,sr,info,b64:btoa(s)})}return res};
  window.__FP=function(){const o={};for(const k of Object.keys(SFXR).sort())o['sfx:'+k]=String(SFXR[k]);o.SFXN=JSON.stringify(SFXN);o.RM=JSON.stringify(AUD.RM);o.CAP=JSON.stringify(AUD.CAP);
    for(const f of ['audShot','audSpat','audPart','audDoor','babble','bedMk','wxUpd','audBeds','audWatch','audApply','fireMk','fireCrk','firePop','mN','mPerc','mKick','audGesture','audInit','cabNote'])try{o['fn:'+f]=String(eval(f))}catch(e){o['fn:'+f]='(none)'}
    try{o.INS=JSON.stringify(INS)}catch(e){}try{o.PRC=JSON.stringify(PRC)}catch(e){}try{o.VOX=JSON.stringify(VOX)}catch(e){}return o};
})();
