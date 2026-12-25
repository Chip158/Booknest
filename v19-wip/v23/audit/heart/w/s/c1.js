await load({hour:18.3,date:'2027-01-13',save:'t1',dsf:2,wait:4000});
await ev('window.__PX&&window.__PX.rush();1');await sim(2);
log(await ev('__mocha.hrt()'));
await go(43,59.4,2.7);await sim(1);await shot('c0');
log(await ev('__mocha.hrt()'));await sim(3);log(await ev('[HRT.br,HRT.fl]'));await sim(4);
await shot('c1');log(await ev('__mocha.hrt()'));
// bring him: his own offer, chosen by the game's own chooser
log(await ev(`(()=>{let n=0,k=0;for(let i=0;i<60;i++){const r=localChoose(Date.now());n++;if(r&&r.act&&r.act.fx==='corner')k++}return [k,n]})()`));
log(await ev(`(()=>{G.x=41.5;G.z=60;mocha.position.x=G.x;mocha.position.z=G.z;const a=hrCand(Date.now());if(!a)return 'none '+nightAmt+' '+wdO.on;startAct(a);return a.doing})()`));
for(let i=0;i<8;i++){await sim(1);if(await ev('hrOn()?1:0')==='1')break}
log(await ev('__mocha.hrt()'));await sim(2);await go(43.6,59.2,2.9);await sim(1.5);await shot('c2');
await go(46.2,60.9,3.4);await sim(1);await shot('c3');log(await tags());
log(await tag('Stand with him'));
for(let i=0;i<9;i++){await sim(2.6);await fgrab()}fend('c-ev1',9);
await says(1500);log(await ev('[HRT.err,V2D.err,FL.err,GFX.calls,GFX.tris]'));
