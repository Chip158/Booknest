from pl import P
p=P();r=p.r
r("nbYaw=(p,d0,y0)=>{","nbYaw=(p,d0,y0,wy)=>{")
r("Math.abs(an(y-y0))*.12;","Math.abs(an(y-y0))*(wy||.12);")
r("const y=nbYaw(par(),c.dist||5,c.yaw);","const y=M.nqy!=null?nbYaw(par(),c.dist||5,M.nqy,.7)/* (it is the same picture as while he asked) */:nbYaw(par(),c.dist||5,c.yaw);M.nqy=null;")
r("const g=M.gq&&M.gq.id===id?M.gq:null;M.gq=null;","const g=M.gq&&M.gq.id===id?M.gq:null;M.gq=null;M.nqy=g&&M.nqp?camS.yaw:null;")
p.w()
