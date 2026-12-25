// inside the page: the game's own sound engine into a file, on the virtual clock (window.__clk). ch 0,1 = what comes out; 2,3 music; 4,5 surroundings; 6,7 effects; 8,9 voices (before the compressor and the master)
exports.src=`(()=>{const SR=44100;window.__rec=async(secs,name,o)=>{o=o||{};const K=window.__clk,N=Math.ceil(secs*SR/128)*128,OC=window.OfflineAudioContext,c=new OC(10,N,SR),P=OC.prototype,sus=P.suspend.bind(c),res=P.resume.bind(c);c.destination.channelInterpretation='discrete';Object.defineProperty(c,'state',{get:()=>'running'});c.resume=()=>Promise.resolve();c.suspend=()=>Promise.resolve();c.close=()=>Promise.resolve();
 window.AudioContext=window.webkitAudioContext=function(){return c};
 return await window.__rec2(c,sus,res,secs,name,o,K,SR)};
 return 1})()`;
exports.inner=`(()=>{window.__rec2=async(c,sus,res,secs,name,o,K,SR)=>{
 if(AUD.c)return 'sound was on already';K.on();if(o.pre)eval(o.pre);audGesture();if(!AUD.c)return 'no engine';if(window.__s2&&__s2.on){K.off();await __s2.bake();K.on()}
 const mk=(n,i)=>{const g=c.createGain();g.channelCount=2;g.channelCountMode='explicit';n.connect(g);const s=c.createChannelSplitter(2);g.connect(s);s.connect(MG,0,i);s.connect(MG,1,i+1)};const MG=c.createChannelMerger(10);MG.channelInterpretation='discrete';MG.connect(c.destination);
 mk(AUD.musicLP,2);mk(AUD.bus.amb,4);mk(AUD.bus.sfx,6);mk(AUD.bus.vo,8);if(o.post)eval(o.post);
 const st={};const dt=1/(o.fps||18),n=Math.floor(secs/dt)-1;let i=0;window.__log=[];const a0=audShot;audShot=function(nm,d){const r=a0.apply(this,arguments);if(r)__log.push([+c.currentTime.toFixed(2),nm,+(r.g||0).toFixed(3)]);return r};const b0=babble;babble=function(id){const r=b0.apply(this,arguments);if(r&&r.ok)__log.push([+c.currentTime.toFixed(2),'~'+id,r.dur]);return r};
 const each=o.each?eval('(i,t)=>{'+o.each+'}'):null;
 let J=0;const go=()=>{const j0=__pn();try{if(each)each(i,i*dt)}catch(e){st.e=String(e)}K.step(dt*1000,1);i++;if(i<n){const t=Math.round(i*dt*SR/128)*128/SR;sus(t).then(()=>{go();res()})}J+=__pn()-j0};
 go();const w0=__pn(),J0=J;const b=await c.startRendering();const aud=Math.round((__pn()-w0-(J-J0))/secs*10)/10;K.off();const L=b.length,F=new Float32Array(L*10);for(let ch=0;ch<10;ch++){const d=b.getChannelData(ch);for(let j=0;j<L;j++)F[j*10+ch]=d[j]}
 await fetch('/save/'+name+'.f32',{method:'POST',body:F});
 return JSON.stringify({audioMsPerSecond:aud,s2:window.__s2&&{err:__s2.err,ms:__s2.ms,long:__s2.long,layers:Object.keys(__s2.L)},err:(K.err||[]).slice(0,4),n:K.err&&K.err.length,zone:AUD.zone,pid:AP.pid,st:st,st2:AUD.st,mus:MUSIC.list(),beds:audBedList(),wx:WEATHER.kind,you:[YOU.x|0,YOU.z|0],crowd:window.__PX?__PX.P.filter(p=>p.on).length:-1,snd:SET.snd,tier:audTier(),log:__log})};return 1})()`;
