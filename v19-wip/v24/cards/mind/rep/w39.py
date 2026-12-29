from pl import P
p=P();r=p.r
r("sfx('bite',{x:G.x,z:G.z,g:.3})","sfx('chop',{x:G.x,z:G.z,g:.16})")
r("tr(()=>sfx('doorlatch',{x:G.x,z:G.z,g:.35}));tr(()=>sfx('haptok',{x:G.x,z:G.z,g:.4,f:520}))","tr(()=>sfx('click',{x:G.x,z:G.z,g:.4}))")
r("if(A.gc){q.visible=true;q.rotation.z=0}","if(A.gc){q.visible=true;q.rotation.z=Math.PI}")
r("for(const q of eyes){if(A.gx)q.position.x+=0;if(A.gc)q.visible=false}","if(A.gc)for(const q of eyes)q.visible=false;")
p.w()
