// draws the pieces of the sheet (no browser): node parts.js [names]   then python3 sheet.py
const {run}=require('./look.js'),want=process.argv.slice(2),go=(n,c,wh,L)=>{if(!want.length||want.includes(n))run(n,c,wh,L)};
go('S-front',1,'680x900',[{ry:0,w:2.2,at:[0,1.33,0],ss:3,t:3.1}]);
go('S-turn',3,'440x900',[{ry:.55,w:1.74,at:[-.12,1.55,0],ss:3,t:3.1},{ry:1.57,w:1.74,at:[-.15,1.55,0],ss:3,t:3.1},{ry:3.14,w:1.74,at:[0,1.55,0],ss:3,t:3.1}]);
go('S-face',1,'760x760',[{f:1,ry:.28,w:1.62,at:[.02,1.2,.03],ss:3,t:3.1}]);
const h=[.02,1.18,.03];
go('S-mood',4,'310x380',[{f:1,ry:.25,w:1.32,at:h,ss:3,t:3.1,ex:{eye:'happy',mouth:'laugh'}},{f:1,ry:.25,w:1.32,at:h,ss:3,t:3.1,ex:{eye:'surprised',mouth:'o'}},{f:1,ry:.25,w:1.32,at:h,ss:3,t:3.1,ex:{eye:'closed',mouth:'smile'}},{f:1,ry:.25,w:1.32,at:h,ss:3,t:3.1,ex:{eye:'heart',mouth:'smile'}},
 {pose:'wave',t:.5,ry:.2,w:2.6,at:[0,1.17,0],ss:3},{t:.3,ry:.3,ph:0,w:2.6,at:[0,1.17,0],ss:3},{mv:1,t:.45,ry:1,w:2.6,at:[-.1,1.17,0],ss:3},{pose:'seat',seat:.34,ry:.5,w:2.6,at:[0,1.17,0],ss:3}]);
const px=70/2.62,L=(o)=>Object.assign({ids:['tamarack','krampus','gus'],vw:Math.round(4.9*px),vh:80,w:Math.round(4.9*px)/px,at:[0,1.42,0],sp:1.55,ry:.35,ss:6,t:3.1},o);
go('S-70',4,Math.round(4.9*px)+'x80',[L({}),L({night:1}),L({lod:1}),L({ry:0})]);
