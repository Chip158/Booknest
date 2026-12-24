// black shapes: node sil.js
process.env.EXTRA=process.env.EXTRA||__dirname;const F=require('/tmp/claude-0/s/506499491324/scratchpad/b/char2/fast.js'),fs=require('fs');
F.size(1240,330);let r=F.draw({ids:['krampus','krampus','krampus','tamarack','gus'],ex:[0,0,0,0,0].map(()=>({eye:'open',mouth:'smile'})),ry:[0,.6,1.45,.35,.35],w:10.2,at:[0,1.33,0],xs:[-4.1,-2.1,-.1,2,4],sil:1,t:3.1});fs.writeFileSync(__dirname+'/pics/S-sil.png',r.b);
F.size(260,80);r=F.draw({ids:['krampus','krampus','krampus','tamarack','gus'],ex:[0,0,0,0,0].map(()=>({eye:'open',mouth:'smile'})),ry:[0,.6,1.45,.35,.35],w:260/(70/2.62),at:[0,1.42,0],xs:[-3.9,-2.1,-.1,1.9,3.8],sil:1,t:3.1});fs.writeFileSync(__dirname+'/pics/S-sil70.png',r.b);
