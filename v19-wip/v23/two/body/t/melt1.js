if(!K.at){K.at=1;log(await ev(fs.readFileSync('at.js','utf8')))}
const R=[];for(const [x,z] of K.pts){let b=null;for(let i=0;i<8;i++){const y=i*Math.PI/4;await put(x,z,y,40);await draw();const r=JSON.parse(await ev('AT.go()'));if(!b||r.sh>b.sh){b=r;b.i=i}}R.push(b);log(JSON.stringify(b));await put(x,z,b.i*Math.PI/4,45);await shot('m'+x+'_'+z,0)}sheet(K.nm||'melt',K.cols||6,330)
