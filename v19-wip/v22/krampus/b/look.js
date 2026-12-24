// pictures without a browser: node look.js name cols WxH '<json cells>'   (same options as shoot.js; {"f":1} = face)   EXTRA is this folder by itself
process.env.EXTRA=process.env.EXTRA||__dirname;process.env.SRC='1';const C='/tmp/claude-0/s/506499491324/scratchpad/b/char2/',R=require(C+'out/asm/ras.js'),fs=require('fs'),P=require('path');
const a=process.argv.slice(2);const zlib=require('zlib'),cp=require('child_process');
const run=(n,cols,wh,cells)=>{const [W,H]=wh.split('x').map(Number);const N=Math.ceil(cells.length/cols),B=Buffer.alloc(cols*W*N*H*3,230);let info='';cells.forEach((q,i)=>{const id=q.id||'krampus';if(q.f){const L=R.K.wkMake(id,{nofar:1}).userData.wk,k=L.L.hs/1.55;q=Object.assign({w:1.5*k,at:[0,L.c.hd[1]+.06,.03],d:9},q)}const r=R.pic(Object.assign({ids:[id],w:3*W/H,at:[0,1.2,0],ry:.42,vw:W,vh:H},q));info=r.info.join(' ');for(let y=0;y<H;y++)r.out.copy(B,((Math.floor(i/cols)*H+y)*cols*W+(i%cols)*W)*3,y*W*3,(y+1)*W*3)});
 const RW=__dirname+'/pics/kb'+process.pid+'.raw';fs.writeFileSync(RW,B);cp.execFileSync('python3',['-c',`from PIL import Image;Image.frombytes('RGB',(${cols*W},${N*H}),open('${RW}','rb').read()).save('${__dirname}/pics/${n}.png')`]);fs.unlinkSync(RW);console.log(n,info)};
module.exports={run,R};
if(require.main===module)for(let i=0;i<a.length;i+=4)run(a[i],+a[i+1],a[i+2],JSON.parse(a[i+3]));
