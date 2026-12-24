const S='/tmp/v21/play/shots/';
module.exports=[{js:"fmGoPlace(byId.wheel,'quiet');const q=p21Low();YOU.x=byId.wheel.x+1;YOU.z=byId.wheel.z+3.5;camS.tx=YOU.x;camS.tz=YOU.z;JSON.stringify({q,act:v21Act(YOU.x,YOU.z)&&v21Act(YOU.x,YOU.z).id})",wait:2500,snap:S+'ride-0.png'},
{js:"(()=>{const A=v21Act(YOU.x,YOU.z);if(!A)return 'no act';A.run(A);return 'ride '+JSON.stringify(P21R.on)})()",wait:4000,snap:S+'ride-1.png'},
{wait:9000,snap:S+'ride-2.png',js:"JSON.stringify({t:P21R.on&&P21R.on.t})"},{wait:9000,snap:S+'ride-3.png',js:"JSON.stringify({t:P21R.on&&P21R.on.t,top:P21R.on&&P21R.on.top})"}];
for(let i=0;i<40;i++)module.exports.push({js:"P21R.on&&P21R.on.top?'DONE top '+P21R.on.t.toFixed(1):''",wait:1500,log:0,skipIfDone:1});
module.exports.push({wait:500,snap:S+'ride-top.png'},{wait:1500,snap:S+'ride-print.png'},{wait:6000,snap:S+'ride-4.png',js:"JSON.stringify({on:!!P21R.on,t:P21R.on&&P21R.on.t,album:S.you.album.length})"});
