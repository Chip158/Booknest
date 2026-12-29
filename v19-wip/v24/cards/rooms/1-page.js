// ==== V25 ROOMS 0 ==== the rooms have a lens of their own (second file, far/1-lens.js); until it is there the near lens of v23 does it. RLN = its words, empty until then
window.RLN=window.RLN||{own:0,A:new Map(),look(){},off(){},hold(){}};
{let n=0;const t=setInterval(()=>{if(!window.ACR||BOOT.el&&!IN.on)return;const d=new Date(),h=d.getHours()+d.getMinutes()/60;/* around midnight of the last day everything stays as it was: this file does not even come then */if(d.getMonth()===11&&d.getDate()===31&&h>=23.5||d.getMonth()===0&&d.getDate()===1&&h<2.1)return;if(!IN.on&&++n<5)return;clearInterval(t);if(!ACR.first.includes('rooms'))ACR.first.unshift('rooms');(IN.on?ACR.load:ACR.plan)('rooms').then(m=>m.start&&m.start(),()=>{})},700)}
// ==== V25 ROOMS 0 END ====
