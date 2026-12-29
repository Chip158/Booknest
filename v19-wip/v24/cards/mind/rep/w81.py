from pl import P
p=P();r=p.r
r("if(d>4.5||YOU.seat||HH.on||(M.tnT||0)>3||G.mode==='travel'){return}","if(d>4.5||YOU.seat||HH.on||(M.tnT||0)>3||G.mode==='travel'||G.sleep||/* not off his bench, his bed, his work */G.act&&/bench|movie|ride|sleep|gnbed|paint|ferry|jukebox|shop|buy|trip|fish|maze|shift|job|research|corner/.test(G.act.fx||'')||hy(mocha.position.x-G.x,mocha.position.z-G.z)>.9)return;")
p.w()
