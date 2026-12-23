// node drive.js <file> <hour> shots-any.js <w> <h> ; env ROOMS, TAG
module.exports=async(p,T)=>{for(const r of (process.env.ROOMS||'grocery,records,cabin').split(',')){await T.enter(r);await T.shot(`/tmp/r3/b/work/${process.env.TAG}-${r}.png`)}};
