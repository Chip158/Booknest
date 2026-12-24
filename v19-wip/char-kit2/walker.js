// what the walker of the running game is built from (one browser, half a minute): node walker.js
const D=require('path').join(__dirname,'out/game');
const L=['walker',`(()=>{try{const v=typeof visitor!=='undefined'&&visitor;const w=v&&v.userData&&v.userData.wk;return v?(w?[w.L.sp,w.L.build,w.L.wear.map(q=>q[0]).join('+'),(w.near.geometry.index?w.near.geometry.index.count/3:0)].join(' | '):'old model'):'no walker'}catch(e){return 'ERR '+e.message}})()`];
require('./g.js').run(L,{dir:D,hour:13,w:400,h:300,wait:12000,you:'8,-1',freeze:1});
