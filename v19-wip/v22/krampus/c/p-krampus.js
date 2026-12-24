// p-krampus: Krampus, look C. The old-fashioned one. Comes down in December with a basket of coal nobody has ever been given
// the wave: hand out beside ear and horn, a little bow of the wrist
const kcAct={wave(q,i,s,t){if(!i)return null;const B=q.B,l=q.al,w=Math.sin(t*8);return{T:[s*(B.sh[0]+l*(.6+.09*w)),B.sh[1]+l*(.16-.02*w*w),B.sh[2]+l*.6],p:[s*.75,-.95,-.05],f:[s*(.15+.34*w),1,.1],n:[0,0,1]}}};
const kcLook=(q)=>L9('dkrampus',Object.assign({act:kcAct,qf:.15,cap:9000,build:'krgent',h:2.3,headH:.74,hidden:lo=>Math.abs(lo)<100?66:WHI?-34:95,
 light:'#e3cfb8',earIn:'#d99a8c',nose:'#3a2a30',iris:'#f0a83e',eyeRest:'calm',full:1,horn:'#6a5653',horn2:'#e6cda2',hoof:'#5b4b52',coal:'#4b4453',tongue:'#e8414e',
 jaw:[0,-.1,.08],xj:[{on:23,hu:1,at:[0,-.146,.25],sw:[.05,.02,.13,1.9,0]},{on:26,hu:1,at:[-.016,-.27,.29],sw:[.09,.05,.22,1.9,.9]},{on:'ch',at:[0,1.3,-.365],sw:[.012,0,.012,1.1,0],nap:1}],
 wear:[['kcLegs',{c:q.fur,c2:q.tip}],['kcChest',{c:q.fur,c2:q.tip}],['kcCoat',{c:q.coat,col:q.col}]],
 feet:'kcFeet',hand:H9,tail:['kcTail',{}],
 own(c,h){if(h)return;kcStraps(c);kcChain(c);kcBasket(c)},
 holdFar:1,hold(c){kcBirch(c,-1);kcGift(c,1)},
 P:{ch:[.05,.05,.02],hd:[.02,-.03,.1],w:'R',sway:.04,
  R:{at:[.52,'v1.2',.24],f:[-.25,.1,.95],n:[-.95,.05,-.25],p:[.7,-.8,-.4],lv:'up',keep:1},
  L:{at:[.52,'v1.62',.32],f:[-.1,.2,.97],n:[-.12,.98,-.05],p:[.8,-.8,-.3],lv:'up'},feet:[[-.14,-.02,.06],[.16,.07,.2]]}},q));
const KCQ={fur:'#5b4f5b',tip:'#9c8d93',dk:'#463c48',face:'#dba793',grey:'#ddd5d0',paw:'#a08478',browC:'#d8cec9',coat:'#983a42',col:'#557a5e',tongue:'#f2505e',lid:.17,lidC:'#b98474'};
FOLKB.krampus=kcLook(KCQ);
