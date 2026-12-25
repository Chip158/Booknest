(()=>{const E=f=>{try{return f()}catch(e){if(!window.LK2_ERR)window.LK2_ERR=String(e&&e.message||e)}};
// 1 how much snow lies, for the sign batch (the bars of the crossings)
V21.tick.push(()=>{if(V21U.sn)V21U.sn.value=SNOWG.value;const w=V21.wsign,n=nightAmt||0;if(w&&w.k!==n){w.k=n;w.material.color.setRGB(1-.50*n,1-.54*n,1-.46*n)}});
// 2 a lamp that hangs a hand from the wall threw a disc with a hard edge on it (the light has steps): its light stands further in the room now. Not at Mocha's, his rooms are tuned
E(()=>{for(const sp of LSP){const p=sp.p,l=sp.l;if(!p||!p.w||p.kind==='home'||p.id==='home'||p.id==='cabin'||/fire|hearth|mushroom/.test(l.kind))continue;const a=p.w/2-1.7,b=p.d/2-1.7;let x=l.lx,z=l.lz;if(Math.abs(x)>a&&a>0)x=Math.sign(x)*a;if(Math.abs(z)>b&&b>0)z=Math.sign(z)*b;if(x!==l.lx||z!==l.lz){const q=toWorld(p,x,z);sp.x=q.x;sp.z=q.z}}});
})();
