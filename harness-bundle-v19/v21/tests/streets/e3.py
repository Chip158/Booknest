p='/tmp/v21/streets/src/patch.py';s=open(p,encoding='utf8').read()
a='''"function fsDucks(dt){const pk=byId.park;if(!pk.ducks)return;const Q=V21.st.dq||(V21.st.dq={a:0});Q.a+=dt*.075;'''
assert s.count(a)==1
s=s.replace(a,'''"function fsDucks(dt){const pk=byId.park;if(!pk.ducks)return;const Q=V21.st.dq||(V21.st.dq={a:0});if(SEASON.snowy){if(!Q.w){Q.w=1;const H=[[-1.4,7.1,.5],[-.7,7.6,2.4],[-1.9,7.8,1.3],[-1.2,8.1,3.1],[-.5,8.3,-.4]];pk.ducks.forEach((d,i)=>{d.position.set(H[i][0],.125,H[i][1]);d.rotation.y=H[i][2]})}return}Q.a+=dt*.075;''')
open(p,'w',encoding='utf8').write(s);print('ok')
