// injected via __ev: records the master output (after the compressor and master gain) with an AudioWorklet, and logs every one-shot
(function(){
  if(window.__REC)return;const R=window.__REC={log:[],ch:[],on:0};
  const a0=audShot;audShot=function(name,o){const v=a0.apply(this,arguments);try{if(R.on){const c=AUD.c;let d=null;if(o&&o.x!=null){d=Math.hypot(o.x-AP.x,o.z-AP.z)}R.log.push({t:+(c.currentTime-R.t0).toFixed(3),k:'sfx',n:name,d:d==null?null:+d.toFixed(1),g:v?+v.g.toFixed(4):0,end:v?+(v.end-R.t0).toFixed(3):0,why:v?'':(!audOn()?'off':'lim/far')})}}catch(e){}return v};
  const b0=babble;babble=function(id,text,o){const r=b0.apply(this,arguments);try{if(R.on&&r&&r.ok)R.log.push({t:+(AUD.c.currentTime-R.t0).toFixed(3),k:'bab',n:String(id),dur:r.dur})}catch(e){}return r};
  R.start=async function(){const c=AUD.c;if(!R.w){const src="class Rc extends AudioWorkletProcessor{constructor(){super();this.b=[];this.n=0}process(i){const x=i[0];if(x&&x.length){this.b.push(x[0].slice(),(x[1]||x[0]).slice());this.n+=x[0].length;if(this.n>=8192){this.port.postMessage(this.b);this.b=[];this.n=0}}else{const z=new Float32Array(128);this.b.push(z,z);this.n+=128;if(this.n>=8192){this.port.postMessage(this.b);this.b=[];this.n=0}}return true}}registerProcessor('rc',Rc)";
      await c.audioWorklet.addModule(URL.createObjectURL(new Blob([src],{type:'application/javascript'})));R.w=new AudioWorkletNode(c,'rc',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2]});R.w.port.onmessage=e=>{if(R.on)R.ch.push(e.data)};
      AUD.mg.connect(R.w);const z=c.createGain();z.gain.value=0;R.w.connect(z);z.connect(c.destination)}
    R.ch=[];R.log=[];R.t0=c.currentTime;R.on=1;R.wall=performance.now();return c.state};
  R.mark=function(s){R.log.push({t:+(AUD.c.currentTime-R.t0).toFixed(3),k:'mark',n:s})};
  R.stop=function(){R.on=0;let n=0;for(const b of R.ch)for(let i=0;i<b.length;i+=2)n+=b[i].length;const L=new Float32Array(n*2);let j=0;for(const b of R.ch)for(let i=0;i<b.length;i+=2){const l=b[i],r=b[i+1];for(let k=0;k<l.length;k++){L[j++]=l[k];L[j++]=r[k]}}
    const u=new Uint8Array(L.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return{sr:AUD.c.sampleRate,b64:btoa(s),log:R.log,wallS:(performance.now()-R.wall)/1000,ctxS:AUD.c.currentTime-R.t0,beds:audBedList(),zone:AUD.zone,st:Object.assign({},AUD.st),voices:{sfx:AUD.V.sfx.length,music:AUD.V.music.length,voices:AUD.V.voices.length}}};
})();
