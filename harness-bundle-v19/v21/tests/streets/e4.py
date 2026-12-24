p='/tmp/v21/streets/src/a.js';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
rep("""  for(const t of tw)if(!t[4])draw(...t);
""","""  for(const t of tw)if(!t[4])draw(...t);
  // critic: faint floor lines on every face, so the towers read as buildings and not as grey cards
  g.globalCompositeOperation='source-atop';g.fillStyle='rgba(58,68,92,.08)';for(let y=2;y<base;y+=7)g.fillRect(0,y,W,1.6);g.fillStyle='rgba(255,255,255,.06)';for(let x=0;x<W;x+=6)g.fillRect(x,0,1,base);g.globalCompositeOperation='source-over';
""")
rep("""  g.fillStyle='#8E9AA4';for(let x=0;x<W;x+=26+r()*30)""","""  // critic: a far cedar ridge first, so the towers stand in a forest and not on the lawn
  for(let x=-8;x<W+8;x+=4+r()*6){const h=24+r()*30+14*Math.sin(x/97)+8*Math.sin(x/31),w=h*.38,y=base+8+r()*4;g.fillStyle=r()<.5?'#7D958F':'#86A097';g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill()}
  g.fillStyle='#8E9AA4';for(let x=0;x<W;x+=26+r()*30)""")
open(p,'w',encoding='utf8').write(s);print('ok')
