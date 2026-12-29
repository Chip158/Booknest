from pl import P
p=P();r=p.r
r("D=Math.max(3.6,Math.min(9,sp*1.12+2.2))","D=Math.max(3.1,Math.min(9,sp*.98+1.5))")
r("""target:()=>zPos.set((G.x+at[0])/2,(mocha.position.y+.35+at[1])/2-.25,(G.z+at[2])/2)""","""target:()=>zPos.set(G.x*.44+at[0]*.56,(mocha.position.y+.35)*.5+at[1]*.5-.25,G.z*.44+at[2]*.56)""")
r("""const zTick=dt=>{const z=M.z;if(!z)return;z.t+=dt;""","""const zTick=dt=>{const z=M.z;if(!z)return;z.t+=dt;if(z.two&&(G.mode==='activity'||G.mode==='idle')&&G.timer<3)G.timer=3;/* (he does not float away from it in the middle of the sentence) */""")
p.w()
