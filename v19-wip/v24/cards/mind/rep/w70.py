from pl import P
p=P();r=p.r
r("""on=(M.tk===1||M.tk===2&&M.sc||sh)&&!HH.inv&&!HH.on&&G.mode!=='trip';let w=0;if(on){const y0=Math.atan2(YOU.x-G.x,YOU.z-G.z);""","""tw=M.z&&M.z.two,on=(M.tk===1||M.tk===2&&M.sc||sh||tw)&&!HH.inv&&!HH.on&&G.mode!=='trip';let w=0;if(on){const y0=tw?Math.atan2(M.z.at.x-G.x,M.z.at.z-G.z):Math.atan2(YOU.x-G.x,YOU.z-G.z);""")
r("""*(M.z?1:M.wk||""","""*(tw?.72:M.z?1:M.wk||""")
p.w()
