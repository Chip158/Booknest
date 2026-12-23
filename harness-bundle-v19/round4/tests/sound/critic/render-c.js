// node render.js <dir> <outjson> : per-sound offline renders + source fingerprint
const {open}=require('/tmp/r4/tools/lib.js');const fs=require('fs');
const dir=process.argv[2],out=process.argv[3];
const CALLS=[
 // new call sites in base4 (and their approved analogues, measured in both builds)
 {id:'NEW wdoff power-down (lamp 5 m)',name:'wdoff',o:{ref:4,max:26,g:.7},d:5},
 {id:'NEW wdoff power-down (lamp 2 m)',name:'wdoff',o:{ref:4,max:26,g:.7},d:2},
 {id:'NEW replay landing chime (at Mocha)',name:'chime',o:{n:2,ref:3,max:10},d:.5},
 {id:'NEW dream chime spot g.22 k.5',name:'spot',o:{g:.22,k:.5},d:.5},
 {id:'NEW finger on glass scrib g.1 x9 /330ms',name:'scrib',o:{g:.1},dur:4,shots:[0,1,2,3,4,5,6,7,8].map(i=>({t:.05+i*.33}))},
 {id:'CRIT finger on glass scrib g.2 x9 /330ms',name:'scrib',o:{g:.2},dur:4,shots:[0,1,2,3,4,5,6,7,8].map(i=>({t:.05+i*.33}))},
 {id:'NEW plip shove g.18 (2 m)',name:'plip',o:{g:.18,type:'babble'},d:2},
 {id:'NEW plip look g.4 (at Mocha)',name:'plip',o:{g:.4,type:'babble'},d:.5},
 {id:'NEW sit-while bird chickadee 1.5 m',name:'chickadee',o:{},d:1.5},
 {id:'NEW sit-while quiet owl 7 m',name:'owl',o:{},d:7},
 {id:'NEW sit-while gulls 14 m',name:'gull',o:{},d:14},
 {id:'NEW cabin project hammer 4 m',name:'hammer',o:{},d:4},
 {id:'NEW cabin wind chime ref2 max9 3 m',name:'chime',o:{ref:2,max:9},d:3},
 {id:'NEW unpack tok (UI)',name:'tok',o:{}},
 {id:'NEW paper page (UI)',name:'page',o:{}},
 {id:'NEW rustle fan (UI)',name:'rustle',o:{}},
 {id:'NEW gift (UI)',name:'gift',o:{}},
 {id:'NEW shutter photo (UI)',name:'shutter',o:{}},
 {id:'FIX replay landing chime g.6 (at Mocha)',name:'chime',o:{n:2,ref:3,max:10,g:.6},d:.5},
 {id:'FIX sit-while bird chickadee 1.5 m g.5',name:'chickadee',o:{g:.5},d:1.5},
 {id:'FIX townsfolk step stone 1.5 m',name:'stepN',o:{f:'stone',k:.93},d:1.5},
 {id:'FIX townsfolk step stone 3 m',name:'stepN',o:{f:'stone',k:.93},d:3},
 {id:'FIX townsfolk step snow 2 m',name:'stepN',o:{f:'snow',k:.93},d:2},
 {id:'OK v18 tree chime n (6 m)',name:'chime',o:{n:2,ref:3,max:10},d:6},
 {id:'OK v18 cemetery chime (15 m)',name:'chime',o:{},d:15},
 {id:'OK v18 fishing spot (UI)',name:'spot',o:{you:1}},
 {id:'OK v18 fishing plip (UI)',name:'plip',o:{you:1}},
 {id:'OK v18 cafe scrib (act 2 m)',name:'scrib',o:{type:'act'},d:2},
 {id:'OK v18 door close (3 m)',name:'close',o:{},d:3},
 {id:'OK v18 door creak (3 m)',name:'creak',o:{},d:3},
 {id:'OK v18 shop bell (3 m)',name:'bell',o:{},d:3},
 {id:'OK v18 wild chickadee (18 m)',name:'chickadee',o:{},d:18},
 {id:'OK v18 step stone (walker)',name:'step',o:{f:'stone'},d:.3},
 {id:'OK v18 step snow (walker)',name:'step',o:{f:'snow'},d:.3},
 {id:'OK v18 step grass (walker)',name:'step',o:{f:'grass'},d:.3},
 {id:'OK v18 step wood (walker)',name:'step',o:{f:'wood'},d:.3},
 {id:'OK v18 step puddle (walker)',name:'step',o:{f:'puddle'},d:.3},
 {id:'OK v18 firelit pit g12 (4 m)',name:'firelit',o:{g:12,type:'fire'},d:4},
 {id:'OK v18 knock (3 m)',name:'knock',o:{},d:3},
];
(async()=>{const o=await open({dir,hour:13});try{await o.p.waitForFunction(()=>window.__mocha&&window.__mocha.S,null,{timeout:120000});
  await o.p.evaluate(s=>__ev(s),fs.readFileSync('/tmp/r4/f/tests/page_render.js','utf8'));
  const fp=await o.p.evaluate(()=>__FP());
  const keys=await o.p.evaluate(()=>__ev('Object.keys(SFXR)'));
  const raw=keys.map(k=>({id:'RAW '+k,name:k,o:k==='step'?{f:'stone'}:{},dur:/chime4|chime1|clock|creakG|mhum/.test(k)?6:3}));
  const all=raw.concat(CALLS),res=[];
  for(let i=0;i<all.length;i+=8){const r=await o.p.evaluate(([l])=>__R1(l),[all.slice(i,i+8)]);res.push(...r)}
  fs.writeFileSync(out,JSON.stringify({fp,res}));console.log('n',res.length,'errs',o.errs.slice(0,5))}finally{await o.close()}})().catch(e=>{console.error(e);process.exit(1)});
