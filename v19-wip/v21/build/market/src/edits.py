# old lines this job owns
S0=s.index('function market(p,grp){');S1=s.index('\nfunction paneGrid(',S0)
s=s[:S0]+"function market(p,grp){shop(p,grp)}// v21: the front, the arcade and the sign are V21.front.market (block MARKET A)"+s[S1:]
EDITS=[
 ("for(let i=0;i<7;i++){kMums(-46+i*1.6,-9.2,i%2?'#FFB02E':'#E8A050');if(i%2)kMums(-45.2+i*1.6,-8.4,'#E8A050')}","for(let i=0;i<7;i++){kMums(-53.6,-9.9-i*1.3,i%2?'#FFB02E':'#E8A050');if(i%2)kMums(-54.4,-10.5-i*1.3,'#E8A050')}/* v21: along the terrace, the stalls stand where it was */"),
 ("  if(!V21.build.market){const m=byId.market;for(let i=0;i<5;i++){const q=toWorld(m,-10.2+i*5.1,m.d/2+2.4);flBox(q.x,q.z,m.ry,2.2,1.35,2.5,3.45)}}// the produce awnings\n",""),
 ("{id:'muertos:market',x:-41,z:-9,r:6,lay:marigoldLay}","{id:'muertos:market',x:-54,z:-7,r:6,lay:marigoldLay}"),
]
