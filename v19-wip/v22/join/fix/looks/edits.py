# python3 -I edits.py IN OUT : V22 repairs "looks" (picture faults and light) on the joined town
import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def one(a,b):
    global s
    n=s.count(a)
    if n!=1:raise SystemExit('looks: NOT ONCE (%d): %s'%(n,a[:120]))
    s=s.replace(a,b)
# 1 the snow on streets, squares and paths (PATCH 'g'): soft hollows and light, thin places show warm stones with snow in the joints, never a brown smear; far away it is closed
one("float gsN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gsH(i),gsH(i+vec2(1.,0.)),f.x),mix(gsH(i+vec2(0.,1.)),gsH(i+vec2(1.,1.)),f.x),f.y);}\\n'+",
"float gsN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gsH(i),gsH(i+vec2(1.,0.)),f.x),mix(gsH(i+vec2(0.,1.)),gsH(i+vec2(1.,1.)),f.x),f.y);}\\n'+lokSnowF+")
one("float n=gsN(vGw.xy*.42)*.55+gsN(vGw.xy*1.6)*.3+gsN(vGw.xy*5.3)*.15;gsn=n;gsC=(gsA<-.5?max(gsK,gsW):gsK)*gm*mix(smoothstep(.2,.45,n),1.,ga);}",
"vec3 g1=lokN(vGw.xy*.42),g2=lokN(vGw.xy*1.6);float n=g1.x*.55+g2.x*.3+gsN(vGw.xy*5.3)*.15;gsn=n;lokD=1.-smoothstep(.022,.11,gsE.b);lokR=clamp(dot(g1.yz*.5+g2.yz*.42,vec2(-.62,.5)),-1.,1.);if(gsA>-.5){vec2 tv=lokThin(n,ga,diffuseColor.rgb);n=tv.x;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.04,.98)+vec3(.15,.12,.115),tv.y*gsK);}else n=mix(smoothstep(.2,.45,n),1.,ga);gsC=(gsA<-.5?max(gsK,gsW):gsK)*gm*n;}")
one("vec3(.9,.89,.95),gsK)*(vGw.w<.9?1.35:1.):vec3(.9,.89,.95),gsC);","lokSnow(),gsK)*(vGw.w<.9?1.35:1.):lokSnow(),gsC);")
one("totalEmissiveRadiance+=gsE*gsC*(gsA<-.5?gsK:1.);')}});","totalEmissiveRadiance+=gsE*gsC*(gsA<-.5?gsK:1.);').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','{float lw=max(0.,outgoingLight.r-outgoingLight.b)*gsC*(1.-lokD);outgoingLight+=lw*vec3(.05,.24,.46);}\\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );')}});")
b=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'early.js'),encoding='utf8').read().strip()
one("PATCH.push({id:'g',test:m=>m.userData.gsnow!=null",b+"\nPATCH.push({id:'g',test:m=>m.userData.gsnow!=null")
one("gm*=step(vColor.r*1.15,vColor.g)*step(vColor.b*1.2,vColor.g);","float gv=gm,cm=max(vColor.r,max(vColor.g,vColor.b));gm*=step(vColor.r*1.15,vColor.g)*step(vColor.b*1.2,vColor.g);lokP=(1.-gm)*gv*step(.9,vGw.w)*step(.05,vGw.z)*(1.-smoothstep(.16,.24,cm-min(vColor.r,min(vColor.g,vColor.b))))*step(.27,cm)*gsK;")
one("gsC=(gsA<-.5?max(gsK,gsW):gsK)*gm*n;}","gsC=(gsA<-.5?max(gsK,gsW):gsK)*gm*n;gsC=max(gsC,lokP*(.42+.5*smoothstep(.24,.55,gsn+(g2.x-.5)*.25)));}")
# 1b the crossing strings over Main Street: thin green wire, they looked like a second, black net by day
one("rod(c,at(k/seg),at((k+1)/seg),.014,WIRE,0);","rod(c,at(k/seg),at((k+1)/seg),o.x?.008:.014,o.x?GR[2]:WIRE,0);")
# 1c wet streets: where two or three lamps meet in a puddle the light stays gold (it burnt to white patches with hard edges before the station); the lake at night is dark water, not crazy paving
one(" c+=lg*on*(.36+.64*fr)"," lg/=1.+.55*max(lg.r,lg.g);c+=lg*on*(.36+.64*fr)")
one("c+=ls*(1.-c*.6)*lwK*on*2.0*(.34+.58*fr)*mix(1.-.5*jt,1.35,pd);}`+e)","vec3 la=ls*(1.-c*.6)*lwK*on*2.0*(.34+.58*fr)*mix(1.-.5*jt,1.35,pd);c+=la*(1.-.55*smoothstep(.5,1.05,max(c.r+la.r,c.g+la.g)));}`+e)")
one("c+=wP.z*smoothstep(.70,.74,a.a*b.a*2.)*near*.12;","c+=wP.z*smoothstep(.60,1.10,a.a*b.a*2.)*near*.05;")
one("hi*.42*near*(.4+.6*lit)","hi*.42*near*smoothstep(.12,.92,lit)")
# 1d Mocha's trail in the snow was full of white dots: the number of its picture arrived as 7.9999 instead of 8, and every second point showed an empty one
one("float cl=mod(vS.z,4.),rw=floor(vS.z/4.);","float cz=floor(vS.z+.5),cl=mod(cz,4.),rw=floor(cz*.25+.01);")
# 1e painted letters have soft edges and wrote them as see-through pixels into the picture; the melting of "cam" took them for something that melts and blurred every sign in town. An opaque thing writes 1
one("(tg*tg*tg*.6+.18))*(1.-gl_FragColor.rgb*.6);}\n#endif\n`+f);}});","(tg*tg*tg*.6+.18))*(1.-gl_FragColor.rgb*.6);}\n#endif\n${(sg||m.alphaTest>0)&&!m.transparent?'gl_FragColor.a=1.;':''}\n`+f);}});")
# 2 the cabin: the chimney is built of river stones; the coat rail belongs to the front wall and goes with it when the room is open (it hung in the air above the floor)
one("ib(2.3,2.3,.45,'#857f78',-2,3.15,-4.35);","lokStone(TI);")
one("ib(1.8,.12,.06,'#6a4a32',2.0,1.75,4.32);for(let i=0;i<4;i++)ib(.05,.05,.16,'#2c2a2a',1.4+i*.4,1.68,4.24);","bx(1.8,.12,.06,'#6a4a32',2.0,1.75,4.32,0,0,0,TF);for(let i=0;i<4;i++)bx(.05,.05,.16,'#2c2a2a',1.4+i*.4,1.68,4.24,0,0,0,TF);")
one("const x=1.4+k*.55,c=it.vars[0].c;ib(.36,.55,.14,c,x,1.32,4.2);ib(.1,.42,.1,c,x-.22,1.36,4.2);ib(.1,.42,.1,c,x+.22,1.36,4.2);k++}","const x=1.4+k*.55,c=it.vars[0].c,jb=(w,h,x,y)=>bx(w,h,w>.2?.14:.1,c,x,y,4.2,0,0,0,TF);jb(.36,.55,x,1.32);jb(.1,.42,x-.22,1.36);jb(.1,.42,x+.22,1.36);k++}")
# 2b Mocha's own tree
one("try{xmasTree(w.x,.65,w.z,","try{lokTree(w.x,.65,w.z,")
# 2c the arcade: the big empty purple wall over the machines gets three neon pictures made of squares (a ghost, a heart, a star) and a zigzag
one("['bench',2.6,3.4,-1.35,'#4A3F7A']]","['bench',2.6,3.4,-1.35,'#4A3F7A'],['neon',0,-4.62]]")
one("\nconst INF={","\nconst INF={\n neon:()=>{const q=.155,D=(X,Y,rows,C)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;){const k=r[i];let n=1;while(r[i+n]===k)n++;if(C[k]){const x=X+(i+n/2-r.length/2)*q,y=Y+(rows.length/2-j-.5)*q;K.box('#1B1426',x,y,-.03,n*q+.09,q+.09,.03,{e:0,no:'b'});K.glow('on',1.15,()=>K.box(C[k],x,y,.02,n*q-.02,q-.02,.05,{e:0,no:'b'}))}i+=n}});D(-2.55,6.15,['..wwwww..','.wwwwwww.','wwbwwwbww','wwbwwwbww','wpwwwwwpw','wwwwwwwww','wwwwwwwww','ww.www.ww','w...w...w'],{w:'#F3ECFF',b:'#241A3A',p:'#FF8FBF'});D(.25,6.2,['.hh...hh.','hhhh.hhhh','hlhhhhhhh','hhhhhhhhh','.hhhhhhh.','..hhhhh..','...hhh...','....h....'],{h:'#FF4F8E',l:'#FFD3E4'});D(3.05,6.2,['....s....','...sss...','...sss...','sssssssss','.sssssss.','..sssss..','..sssss..','.sss.sss.','.s.....s.'],{s:'#FFC24E'});for(let i=0;i<14;i++)K.glow('on',1.1,()=>K.box(i%2?'#4FD6E0':'#8E6BFF',-4.9+i*.76,5.12+(i%2?.09:-.09),.0,.66,.05,.04,{e:0,no:'b',rz:i%2?.24:-.24}))},")
# 3 the paper on Mocha's walls: every fourth diamond was cut in half
one("for(let y=0;y<64;y+=16)for(let x=0;x<64;x+=16){const ox=(y/16%2)*8;","for(let y=0;y<64;y+=16)for(let x=-16;x<64;x+=16){const ox=(y/16%2)*8;")
b=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'block.js'),encoding='utf8').read().strip()
one("BOOT.done();","// ==== V22 FIX LOOKS ====\n"+b+"\n// ==== V22 FIX LOOKS END ====\nBOOT.done();")
open(sys.argv[2],'w',encoding='utf8').write(s);print('looks ok')
