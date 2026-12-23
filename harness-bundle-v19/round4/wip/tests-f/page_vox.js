// injected via __ev: offline render of one babble line per speaker (1.5 m away), through the real babble() with AUD.c swapped for an OfflineAudioContext
(function(){
  window.__VOXIDS=function(){const s=new Set(Object.keys(VOX));try{for(const k in KB)s.add(k)}catch(e){}try{const C=typeof CAST!=='undefined'&&CAST;if(C)(Array.isArray(C)?C:Object.values(C)).forEach(c=>c&&c.id&&s.add(String(c.id).toLowerCase()))}catch(e){}return[...s]};
  window.__VOX=async function(ids,text){const sr=44100,res=[],c0=AUD.c,b0=AUD.bus,on0=audOn,ap={x:AP.x,z:AP.z,pid:AP.pid};
    for(const id of ids){const c=new OfflineAudioContext(1,sr*4,sr),s=sndDefaults(),cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.knee.value=12;cp.ratio.value=3;cp.attack.value=.01;cp.release.value=.25;const mg=c.createGain();mg.gain.value=s.m/100;cp.connect(mg);mg.connect(c.destination);
      const G=v=>{const g=c.createGain();g.gain.value=v;g.connect(cp);return g};const bus={music:G(s.mu/100),amb:G(s.am/100),sfx:G(s.fx/100),vo:G(s.vo/100)};
      let r;const V0=AUD.V;try{AUD.V={music:[],sfx:[],voices:[]};AUD.c=c;AUD.bus=bus;audOn=()=>true;AUD.bk=null;AP.x=0;AP.z=0;AP.pid=null;AUD.lisF=[0,0];r=babble(id,text,{force:1,x:1.5,y:1.6,z:0,pid:null})}catch(e){r={err:String(e)}}finally{AUD.V=V0;AUD.c=c0;AUD.bus=b0;audOn=on0;AUD.lisF=null;AP.x=ap.x;AP.z=ap.z;AP.pid=ap.pid}
      const b=await c.startRendering(),x=b.getChannelData(0),u=new Uint8Array(x.buffer.slice(0));let q='';for(let i=0;i<u.length;i+=32768)q+=String.fromCharCode.apply(null,u.subarray(i,i+32768));res.push({id:'VOX '+id,sr,info:[r,voxOf(id)],b64:btoa(q)})}
    return res};
})();
