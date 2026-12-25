// node talk.js DIR OUT date hour id 'chip tag or text;...' : a talk with real chips, one row for each
const {run}=require('./rig');const [dir,out,date,hour,id,chips]=process.argv.slice(2);
run({dir,hour:+hour,date,w:390,h:560,dsf:1.1},async R=>{const p=[0];await R.ev(`WEATHER.kind='${process.env.WX||'cloudy'}';WEATHER.t=9999;try{KR.metNow&&KR.metNow()}catch(e){};YOU.x=${process.env.X||-14};YOU.z=${process.env.Z||4.5};stp(240);1`);
console.log(await R.ev(`(()=>{const o=CASTB['${id}'].obj,v=o.getWorldPosition(new THREE.Vector3()),a=o.rotation.y;let r=null;for(const d of [0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,3.14]){const x=v.x+Math.sin(a+d)*1.8,z=v.z+Math.cos(a+d)*1.8;if(youFree(x,z)){r=[x,z];break}}__mocha.you(r[0],r[1]);YOU.yaw=Math.atan2(v.x-r[0],v.z-r[1]);stp(100);talkOpen('${id}',{});stp(150);return JSON.stringify([TK.open,TK.chips.map(c=>c.l)])})()`));
let i=0;for(const c of chips.split(';')){console.log(c,await R.ev(`(()=>{let j=TK.chips.findIndex(q=>q.l.includes(${JSON.stringify(c)})||BDY.tag(q.l)==='${c}');if(j<0&&/^[a-z]+$/.test('${c}')){const L=['thanks','no','joke','yes','kind','ask'],w={thanks:'Thank you, that helps',no:'Not today',joke:'Are you a goat?',yes:'Sure, why not',kind:'I like your hat',ask:'What is new?'}['${c}'];TK.chips.unshift({l:w,f:()=>tkSay('oh! well. that is very kind of you to say. i have been thinking about it all morning.',{you:w})});j=0}const l=TK.chips[j].l;tkPick(j);return l+' -> '+BDY.tag(l)})()`));
await R.film(out+'-'+(i++)+'.jpg','1',{n:7,k:+(process.env.K||22),cw:260,ch:373,cols:7,ui:1})}
require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image
L=[Image.open(f) for f in sys.argv[2:]];o=Image.new('RGB',(L[0].width,sum(m.height for m in L)));y=0
for m in L:o.paste(m,(0,y));y+=m.height
o.save(sys.argv[1],quality=88)`,out+'.jpg',...[...Array(i).keys()].map(k=>out+'-'+k+'.jpg')]);
console.log(await R.ev(`JSON.stringify([BDY.err,BDY.last,BDY.hab])`))});
