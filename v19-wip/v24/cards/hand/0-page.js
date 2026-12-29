// ==== V26 HAND ==== the way by the hand, and what waits at its end. All of it lives in the second file. It needs the engine of the street and the rooms before it; it comes when the town has been open for a while, and at once when he holds out his hand
{let go=0;const f=()=>{if(go)return;go=1;const p=n=>(ACR.plan||ACR.load)(n);ACR.load('happen').then(()=>p('inside').catch(()=>0)).then(()=>p('hand')).then(m=>m.start&&m.start(),()=>{go=0})};setTimeout(f,14e3);V21.tick.push(()=>{if(!go&&(HH.inv||HH.on))f()})}
// ==== V26 HAND END ====
