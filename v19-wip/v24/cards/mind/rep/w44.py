from pl import P
p=P();r=p.r
r("""M.wo='';act('calm','point',5);A.q=M.wo==='p'?[40,69]:[40,64]}""","""act('calm','point',5);A.q=[40,M.wo==='p'?69:64];M.wo=''}""")
r("""if(m.nb||M.nqd||!M.on""","""if(m.nb||M.nqd||pn()-(M.nqr||-1e9)<15e3||!M.on""")
r("""M.nqd=1;if(H.play('asks')){m.nt=(m.nt|0)+1;note('asks him back');tr(()=>{H.au.nx=Math.max(H.au.nx||0,H.au.age+45)});setTimeout(()=>{if(!M.nqs&&!st().nb&&H.id!=='asks')M.nqd=0},900)}},""","""M.nqr=pn();if(H.play('asks'))setTimeout(()=>{/* (nobody was free, or there was no room before him: another try in a quarter of a minute) */if(H.id!=='asks')return;M.nqd=1;m.nt=(m.nt|0)+1;note('asks him back');tr(()=>{H.au.nx=Math.max(H.au.nx||0,H.au.age+45)})},700)},""")
# ---- the lamp he does not want to light today: after fifty seconds it is no reason any more to keep quiet about what is due
r("""const calm_=()=>!(""","""const lw_=()=>LMP.on||LMP.un&&pn()-(M.w0||pn())<5e4;const calm_=()=>!(""")
r("""||F.who()||F.full()||/way|lamp/.test(F.story())||bubbleT>0||F.still<1""","""||F.who()&&!(F.who()==='lamp'&&!lw_())||F.full()||(s=>s==='way'||s==='lamp'&&lw_())(F.story())||bubbleT>0||F.still<1""")
r("""(M.dh||0)<25&&!LMP.un&&!LMP.on&&""","""(M.dh||0)<25&&!lw_()&&""")
r("""mocha.visible&&camS.mode==='walk'&&!LMP.un&&!LMP.on&&!ny_()""","""mocha.visible&&camS.mode==='walk'&&!lw_()&&!ny_()""")
r("""!IN.on&&!HH.on&&!LMP.un&&!LMP.on&&!ny_()""","""!IN.on&&!HH.on&&!lw_()&&!ny_()""")
p.w()
