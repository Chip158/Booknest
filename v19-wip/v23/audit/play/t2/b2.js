const act=id=>ev(`(()=>{const a=V21.act.find(q=>q.id==='${id}');if(!a)return 'none';a.run();return 'ran'})()`);
await go(-41,-26,0);await sim(1);log('gum',await act('gum'));await sim(2);await fgrab();await tap(195,420);await sim(1);await tap(240,360);await sim(1.5);await fgrab();log(await tags());await tag('Done|Back|✕|leave',1);await sim(1.5);
await go(-84,10,0);await sim(1);log('wheel',await act('p21wheel'));await sim(3);await fgrab();await sim(6);await fgrab();await sim(14);await fgrab();log(await tags());await sim(20);
await go(-34,-6.6,0);await sim(1);log('salmon',await act('salmonOut'));await sim(3);await fgrab();log(await tags());await sim(3);await fgrab();
fend('b2-toys',7);await says(1500);
