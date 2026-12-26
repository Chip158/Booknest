// V23 shore: the one from over the water. His head and his clothes are only written down here; nothing of it is made before somebody calls WKQ.shore() (not before January 9)
WKQ.shore=()=>{if(FOLKB.emil)return;
Object.assign(WSP,{
 delse:dH('sotter',{plain:1,clay:sCl({cy:.036,c:[.246,.192,.22],k:[.16,.128,.16],ky:-.078,m:null,add:[
   [[.06,-.112,.17],[.082,.058,.072],{k:.05,m:1}],[[0,-.165,.1],[.12,.05,.1],{k:.09}]]}),
  eye:sEye(.136,.018,.082,{up:.0075}),mouth:{x:0,y:-.176,w:.086,h:.066,flat:.3,up:.005},brow:null,blush:{x:.22,y:-.07,w:.044,h:.028,flat:0},ears(){},
  edge(x,y,z){const a=Math.abs(x);return -.082+.03*wGs(a-.07,.06)*wkSm(-.06,.04,z)-.09*wkSm(.1,-.12,z)-y},
  paint(c,x,y,z){sWash(c,x,y,z,{low:0,top:.35});WV[3]=mfEdge(WSP.delse.edge(x,y,z),.12)},
  extra(h,c){const w=wkMat('#fffaf0','felt',{g:.2,s:-.1,lit:.5});
   dHem(h,WSP.delse.edge,c.L.fur,c.L.seam||'#e6dccf');
   dLobe(h,w,[[14,37,-.006],[25,39.5,.012],[38,34.5,.014],[51,24,.004]],.019,.018,{nu:11,nv:6});
   
   const N=WHI?42:12,b=wkMat('#fff8ec','sherpa',{g:.5,s:-.25,z:.3,lit:.46}),P=[],R=[];for(let i=0;i<=N;i++){const u=i/N*2-1,a=Math.abs(u),e=Math.pow(Math.max(0,1-Math.pow(a,3.4)),.45),q=WHI?.84+.16*Math.abs(Math.sin(i*.785+.4)):1;P.push(h.pt(u*100,-60+57*Math.pow(a,2),-.014));R.push([(.014+.056*(1-a*.5))*e*q,(.014+.05*(1-a*.5))*e*q])}
   wkTube(P,R,b,{nu:WHI?9:5,nv:N,mv:WHI?6:3,up:[0,0,1],c0:1,c1:1,soft:h.O});
   
   const n=wkMat(c.L.nose2||'#b5a298','felt',{g:.12,s:.3,z:.5,lit:WLF}),o=h.front(0,-.044,-.022),A=[.084,.088,.084];
   wkBall(o,A,n,{nu:WHI?30:8,nv:WHI?18:5,box:.92,f:()=>{const t=WV[1]/A[1],k=.95-.20*t-.14*t*t;WV[0]*=k;WV[2]=WV[2]*k+.034*(1-t)*wkSm(-.3,.6,WV[2]/A[2])-.004;WV[1]-=.010*(1-t)*wkSm(.2,.9,WV[2]/A[2]);WV[4]=.86+.14*wkSm(-1,-.3,t)}});
   if(WHI){const d=wkMat('#5b4644','felt',{g:0,s:.1});for(const s of WS)wkBall([o[0]+s*.030,o[1]-.062,o[2]+.110],[.0125,.0085,.006],d,{nu:12,nv:7,r:[.75,s*.25,s*.45]})}
   maWhisk(h,[[.098,-.104,.105,.012],[.102,-.12,.11,-.012],[.096,-.136,.1,-.034]],'#fffaf0',.0042)}})
});
FOLKB.emil=L9('delse',{qf:.15,build:'spear',h:1.84,headH:.78,girth:1.1,fur:'#a5938a',light:'#f3e9dd',dk:'#75655f',nose:'#3a2a2c',paw:'#79b8a8',iris:'#6f9fa6',eyeRest:'open',hidden:sc9(58,48),full:1,
 wear:[['pants',{side:0,c:'#dfa335',t:'felt',hem:'boot',end:.72,z:.34}],C9(-.1),Z9('#f0b93c',{top:.29,roll:'#ffe09a',sc:'#5a4a44',s:.0,g:.2,seam:0,ease:.03}),
  ['coat',{nu:46,amp:0,c:'#35706f',t:'felt',g:.5,len:-.1,close:'toggle',neck:'none',n:3,bc:'#f0d9a8',wide:.5,pock:'patch',cuff:'fleece',cc:'#f6ead2',flare:.03,st:'#9cc8c4',back:'none',sl:{seam:0}}],
  ['scarf',{c:'#d8694a',t:'knit',k:1.1,len:.3,ends:'one',bands:'#f7e6c8'}]],
 hand:Object.assign({n:0,mk:1.1},H9),tail:['wafluke',{}],hat:['s1cap',{c:'#dfa63c',rc:'#e9b750',line:lo=>47-15*wkSm(40,140,Math.abs(lo)),up:.075,pom:0,lean:[.03,-.03]}],
 P:{ch:[-.03,.03,.03],hd:[.04,.02,-.05],w:'R',sway:.04,R:{on:'belly',a:.6,v:1.2,off:.09},L:{on:'side'},feet:[[-.13,0,-.06],[.14,.02,.12]]}});
};
