# lead's own repairs after round 2 (python3 -I edits.py IN OUT)
import sys
s=open(sys.argv[1],encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# 1 the jukebox on the square leaves the picture as a whole thing too (it had a foggy hole with him in it), its glow with it
r("thing(19.8,51.3,.3,{hw:2.4,hd:.5,y0:.08,y1:1.7,seg:2.3})};",
  "thing(19.8,51.3,.3,{hw:2.4,hd:.5,y0:.08,y1:1.7,seg:2.3});\n {const j=SQUARE.jukebox;if(j&&!TH.some(q=>Math.hypot(q.x-j.x,q.z-j.z)<.4))thing(j.x,j.z,.8,{ry:j.ry,hw:.95,hd:.7,y1:2.9,gl:j.glow,gb:.55})}\n thing(-23.65,-29.1,.95,{hw:2.5,hd:1.25,y0:.1,y1:2.3,seg:1});thing(-59.6,56.3,.85,{hw:1.3,hd:1.5,y0:.1,y1:3.2});thing(51.6,12.9,.8,{hw:1.2,hd:1.2,y0:.1,y1:2.6})};")
r("glowSet(q.gl,P.on?0:.62)","glowSet(q.gl,P.on?0:q.gb||.62)")
# 2 his cabin: right at a side wall or at the back wall (closer than 55 cm) the game thought he was outside, and the lens went into the logs. The same in v18
r("if(inCabOK()&&cabIn(x,z))return'cabin';continue}","if(inCabOK()&&cabIn(x,z,.3))return'cabin';continue}")
r("function cabRoomAt(x,z){if(!cabIn(x,z))return null;","function cabRoomAt(x,z){if(!cabIn(x,z,.3))return null;")
# 3 the windows in the side and back walls of his cabin had no frame inside: seen along the wall they were a jagged hole between cut logs
r("for(const [sx,sy] of [[.06,h],[w,.06]])B.addM('vc',bx,INT.walnut,M.compose(V.set(x-n*.06,y,z-c*.06),Q,S1.set(sx,sy,.05)),0,0,null)}",
  "for(const [sx,sy] of [[.06,h],[w,.06]])B.addM('vc',bx,INT.walnut,M.compose(V.set(x-n*.06,y,z-c*.06),Q,S1.set(sx,sy,.05)),0,0,null);\n   if(rm!=='loft'){const J=(a,b,sx,sy,sz,d)=>B.addM('vc',bx,INT.walnut,M.compose(V.set(x+a*c-n*d,y+b,z-a*n-c*d),Q,S1.set(sx,sy,sz)),0,0,null);for(const s of [-1,1])J(s*w/2,0,.1,h+.1,.72,.37);J(0,h/2+.02,w+.24,.1,.74,.38);J(0,-h/2-.02,w+.36,.1,.84,.43)}}")
open(sys.argv[2],'w',encoding='utf8').write(s)
