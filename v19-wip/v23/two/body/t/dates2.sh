#!/bin/bash
# dates2.sh BUILD OUT : one start after the other in the open lab, four places and three rooms each
cd $(dirname $0);rm -f $2;while read -r n d h sv wx;do echo "== $n $d $h $sv $wx" >> $2;timeout 300 curl -s --noproxy '*' -X POST --data-binary "await boot('$1','$d','$h','$sv','1');$( [ -n "$wx" ] && echo "await wx('$wx');")for(const [x,z,y] of [[-14,4.5,1.57],[-33,35,3.7],[-57.5,5,1.57],[43.6,61.9,0]]){await put(x,z,y,110);await draw()}for(const r of ['cafe','home','bookstore','fogwell']){await room(r,60);await draw();log(r,JSON.parse(await stat()).dr)}await ev('FGW.yf=3;fgwShow(3)');await step(30);await draw();await put(10,3.5,1.57,40);await draw();log(await stat(),await ev('JSON.stringify([BDY.last,MFI.err,LUM.err,RDX.rf.err,__rdh.err,BDY.two.err||0,RLT.err,JSON.stringify(S).length,Math.round(BDY.acc/BDY.cnt*1000),BDY.L.length,(()=>{const D=LKX.down,a=D.map(f=>f.at);for(let i=0;i<9;i++)LKX.give();const e=BDY.eco;for(let i=0;i<9;i++)LKX.back();return [a.join(),e,BDY.eco,LKX.dn]})()])'),'errs',h.errs.length)" http://127.0.0.1:7801/ >> $2;done <<X
dec28 2026-12-28 18 save14
dec31 2026-12-31 23.95 save14
jan6 2027-01-06 12 save14 rain
apr20 2027-04-20 17.5 save14
jul20 2027-07-20 14 new
X
echo ALLDONE >> $2
