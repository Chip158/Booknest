// the save, the way out, New Year's Eve, a new game, saver
await GO('k2',{date:'2027-01-08',hour:12.4});await K.ev("if(HAP.au)HAP.au.on=0;WEATHER.kind='clear';WEATHER.t=1e7;1");
log('empty save',await K.ev("JSON.stringify([S.x24&&S.x24.g,GRW.step(),GRW.due()])"));
log('old',await K.ev("JSON.stringify([0,1,2,3,4,5,6,7,8].map(i=>{const g=X24.g.fix({i,d:20000,p:'AAA',h:4});return [i,g.i,g.u|0,g.d|0,g.p]}))"));
log('again',await K.ev("JSON.stringify([X24.g.fix({i:3,v:5,u:1,d:20816}),X24.g.fix({i:9,v:5}),X24.g.fix('x'),X24.g.fix(null),X24.g.fix({i:'2',v:5,n:7,p:{}})])"));
log('join',await K.ev("JSON.stringify([X24.g.join({i:2,v:5,d:5,r:1},{i:2,v:5,u:1,d:4,r:3}),X24.g.join({i:5,v:5,d:5,n:'a'},{i:4,v:5,d:9}),X24.g.join({i:3,v:5,d:5,p:'mine'},{i:3,v:5,d:9,p:'theirs'})])"));
await AT(null,6,64);
for(const [n,lv,sec] of [[0,0,6],[1,1,5],[1,2,6],[2,3,9],[3,5,9],[4,7,16]]){if(lv)await AT(lv,6,64);const b=await K.ev("JSON.stringify(S.x24.g||0)");await K.ev(`GRW.play(${n})`);await K.adv(sec);if(n===2)await K.drag(60,480,330,500,.6);if(n===4){await K.drag(140,380,142,410,.2)}await K.adv(1);await K.shot('in');const z=await K.ev("(()=>{const r=document.getElementById('grwZ').getBoundingClientRect();return JSON.stringify([r.left+21,r.top+21])})()");const r=JSON.parse(z);await K.tapAt(r[0],r[1]);await K.adv(1.5);await K.shot('out');const a=await K.ev("JSON.stringify(S.x24.g||0)");log('left',n,lv,a===b?'same':b+' -> '+a,await K.ev("JSON.stringify([GRW.on,GRW.err,HAP.on,HAP.id,scene.children.filter(o=>o.name==='grow').length,document.body.className,GRW.X.one&&GRW.X.one.visible,visitor.visible,mocha.visible,[+YOU.x.toFixed(1),+YOU.z.toFixed(1)],[+G.x.toFixed(1),+G.z.toFixed(1)]])"))}
// saver
await AT(8,6,60);await K.ev("SET.saver=true;1");await K.adv(3);log('ms',await K.ev("JSON.stringify([GRW.ms,GRW.mx,GRW.bms,GRW.oms,GRW.err])"));await K.shot();K.sheet(7,230);await K.close();
await GO('k2b',{date:'2026-12-31',hour:20.6,from:'c_12-30'});log('eve',await K.ev("JSON.stringify([GRW.due(),GRW.step(),GRW.fetch(),HAP.fits(HAP.by('boat')),HAP.eve('big')])"));await K.shot();K.sheet(1,300);await END();await K.close();
await GO('k2c',{date:'2026-12-29',hour:10.2,from:'n26',mind:1});await K.adv(20);log('new',await K.ev("JSON.stringify([S.x24&&S.x24.g,GRW.due(),__mocha.door().log,MND.on])"));await K.shot();K.sheet(1,300);await END();await K.close();
