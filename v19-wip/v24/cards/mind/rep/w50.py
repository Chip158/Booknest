from pl import P
p=P();r=p.r
# family, and where his friend comes from: he denied that he has a father
r(""" if(say_&&ask(/\\b(boats?|ship""",""" if(say_&&ask(/\\b(dad|mom|mum|mother|father|parents|family|brothers?|sisters?|born|grew up|come from|came from|where.*from|lighthouse|home ?sick)\\b/i))L.push('YOUR FAMILY: your mom and dad live far away in a lighthouse, they keep it. You write letters to them and they send boxes. No brothers or sisters.');
 if(say_&&ask(/\\b(boats?|ship""")
r("""he lives in the log house across the street${y.concat(f).length""","""he lives in the log house across the street${S.you&&S.you.hometown?', and he comes from '+String(S.you.hometown).slice(0,30):''}${y.concat(f).length""")
# the key swings on its ring, the button goes before one eye, the feather floats lower
r("""key(q,m,t){/* he tries it in the air. It fits */const e=ev(q-.5,2.2,.35,.4),u=q>1.1?Math.min(1,(q-1.1)*4):0;m.position.z+=.09*e;m.rotation.x+=1.45*u*e;if(q>1.3&&!A.g1){""","""key(q,m,t){/* he lets it swing on its ring. The tag swings later than the key */const e=ev(q-.45,2.6,.3,.7),w=Math.sin((q-.45)*6.4)*.62*Math.exp(-Math.max(0,q-.45)*.55)*e;m.position.x-=.17*(Math.cos(w)-1)*-1-.10*e;m.position.y+=.16*e-.17*Math.sin(w)*-1*0;m.position.z+=.05*e;m.rotation.z+=-1.2*e+w;if(q>.9&&!A.g1){""")
r("""m.position.y+=.30*e;m.position.x+=.165*e;m.position.z+=.03*e;m.rotation.z+=(q-.5)*.9*e;""","""m.position.y+=.53*e;m.position.x+=.20*e;m.position.z-=.16*e;m.rotation.z+=(q-.5)*.9*e;""")
r("""m.position.y+=e*(.30*Math.sin(Math.min(1,u*2.2)*1.571)-.42*u*u+.12*u*u*u);m.position.x+=.10*s*e*(1-u);""","""m.position.y+=e*(.26*Math.sin(Math.min(1,u*2.2)*1.571)-.36*u*u+.10*u*u*u)-.10;m.position.x+=.17*s*e*(1-u*.6);""")
p.w()
