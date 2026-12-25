# lead's own repairs after round 2 (python3 -I edits.py IN OUT)
import sys
s=open(sys.argv[1],encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# 1 the jukebox on the square leaves the picture as a whole thing too (it had a foggy hole with him in it), its glow with it
r("thing(19.8,51.3,.3,{hw:2.4,hd:.5,y0:.08,y1:1.7,seg:2.3})};",
  "thing(19.8,51.3,.3,{hw:2.4,hd:.5,y0:.08,y1:1.7,seg:2.3});\n {const j=SQUARE.jukebox;if(j&&!TH.some(q=>Math.hypot(q.x-j.x,q.z-j.z)<.4))thing(j.x,j.z,.8,{ry:j.ry,hw:.95,hd:.7,y1:2.9,gl:j.glow,gb:.55})}};")
r("glowSet(q.gl,P.on?0:.62)","glowSet(q.gl,P.on?0:q.gb||.62)")
open(sys.argv[2],'w',encoding='utf8').write(s)
