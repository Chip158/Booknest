const M=async n=>{await sim(.6);log(n,await ev(`(()=>{window.__dr=1;const o=[];for(let i=0;i<2;i++){const r=polMeasure();o.push([r.draws,Math.round(r.tris/1000)])}window.__dr=0;return [o[1],renderer.info.programs.length,renderer.info.memory.geometries]})()`))};
await M('here');
await go(100.5,46.5,.66);await sim(1);await M('lake, own man + trail');await ev('SNW.men.forEach(m=>{m.g.material=m.g.material;m.g.scale.setScalar(1e-6);m.k=1e-6});window.hid=SNW.men.splice(0);hid.forEach(m=>m.g.visible=false);1');await M('lake, without');await ev('hid.forEach(m=>{SNW.men.push(m)});SNW.men.forEach(m=>SNW.build(m));1');
await go(10,3.5,1.57);await sim(1);await M('main west (nb)');await go(-43.5,3.6,.3);await sim(1);await M('corner');await go(-43.5,3.6,3.0);await sim(1);await M('corner south, two nb in view');await fgrab();
await go(99.4,44.6,.6);await sim(.6);await ev('SNW.open(SNW.men.find(m=>!m.nb))');await sim(2);await M('edit');await fgrab();await ev('SNW.close(1)');await sim(1);
fend('m1',2);
