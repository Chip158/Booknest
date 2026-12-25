const outd=async()=>{for(let i=0;i<30;i++){const r=await ev("IN.on?(IN.lock=0,inStart(null,'you',null,'out',{fade:false}),0):1");if(r==='1')return;await W(400)}log('still in',await ev('IN.pid'))};
const where=async(x,z,y)=>{await outd();await K.put(x,z,y);await W(700)};
log(await ev(`JSON.stringify(PLACES.map(p=>[p.id,p.kind,+p.x.toFixed(0),+p.z.toFixed(0),p.w,p.d]))`));
await ev("BIN=1");
const g=await ev(`(()=>{const R=[];for(let z=-100;z<=110;z+=4){let s='';for(let x=-60;x<=150;x+=3){let n=0;for(const [a,b] of [[0,0],[1,1],[-1,1],[1,-1],[-1,-1]])n+=youFree(x+a,z+b)?1:0;const f=floorType(x,z);s+=n===5?(f==='grass'?'.':f==='sidewalk'?'-':'o'):n?'+':'#'}R.push(String(z).padStart(4)+s)}return R.join('\\n')})()`);log(g);
