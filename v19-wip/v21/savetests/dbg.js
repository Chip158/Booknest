const {rig,fs,W,KEY}=require('./rig.js');(async()=>{const R=await rig(),D=await R.dev('PLAY',{ver:process.argv[2]||'old',acct:false});const p=await D.open(3000);p.on('pageerror',e=>console.log('PE',(e.stack||'').split('\n').slice(0,14).join('\n').slice(0,1800)));
console.log(await D.ev("buyGear('phone',{color:'#8fb7d9'},Date.now(),false)"));
console.log(await D.ev("(()=>{try{return sendText('hello')}catch(e){return e.stack.slice(0,1500)}})()"));
console.log(await D.ev("(()=>{try{return JSON.stringify(youPhoto())+' '+JSON.stringify(takeSelfie('x',byId.cafe,true))+S.posts.length}catch(e){return e.stack.slice(0,1500)}})()"));await p.waitForTimeout(4000);
console.log(D.errs.slice(0,3),D.cons.slice(0,5));await R.close();process.exit(0)})()
