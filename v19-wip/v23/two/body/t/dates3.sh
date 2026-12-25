#!/bin/bash
# dates3.sh BUILD OUT [PORT] : five starts one after the other in the open lab, places, rooms and a talk each
cd $(dirname $0);P=${3:-7801};rm -f $2;while read -r n d h sv wx;do echo "== $n $d $h $sv $wx" >> $2;timeout 400 curl -s --noproxy '*' -X POST --data-binary "await boot('$1','$d','$h','$sv','1');$( [ -n "$wx" ] && echo "await wx('$wx');")for(const [x,z,y] of [[-14,4.5,1.57],[-33,35,3.7],[-57.5,5,1.57],[43.6,61.9,0],[-57,8,-1.57],[-44,-7,3.14],[-0.6,-10.7,.15]]){await put(x,z,y,90);await draw()}for(const r of ['cafe','home','bikes','bakery','townhall','fogwell']){await room(r,60);await draw();log(r,JSON.parse(await stat()).dr)}await ev('FGW.yf=3;fgwShow(3)');await step(30);await draw();await room('bikes',30);log('talk',await ev(\"talkOpen('kip',{})?1:0\"));await step(60);await draw();await ev('talkClose()');await put(10,3.5,1.57,40);log('talk2',await ev(\"talkOpen('gus',{place:1})?1:0\"));await step(60);await draw();await ev('talkClose()');await step(30);log(await stat(),await ev('JSON.stringify({bdy:BDY.last,mfi:MFI.err,lum:LUM.err,rf:RDX.rf.err,rdh:__rdh.err,two:BDY.two.err||0,rlt:RLT.err,lens:__lens.err,eye:EYE.err||0,save:JSON.stringify(S).length,ms:Math.round(BDY.acc/BDY.cnt*1000),n:BDY.L.length})'),'errs',h.errs.length)" http://127.0.0.1:$P/ >> $2;done <<X
dec28 2026-12-28 18 save14
dec31 2026-12-31 23.95 save14
jan6 2027-01-06 12 save14 rain
apr20 2027-04-20 17.5 save14
jul20 2027-07-20 14 new
X
echo ALLDONE >> $2
