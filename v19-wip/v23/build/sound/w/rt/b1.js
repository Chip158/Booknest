K.tag='b1';await open({dir:'/dev/shm/sound/j6/test',date:'2027-01-05',hour:19.52,save:load(S14),prof:'b',fresh:1,dsf:2});
await drag(60,300,330,420,900);await until("BOOT.shown||0",60);await W(16000);await shot('o');await ev("F6.on&&f6Close();1");for(let i=0;i<8;i++){const c=await p.evaluate(()=>window.__ev("camS.mode==='walk'&&!CAM.cur?1:0"));if(c)break;await W(4000)}
await tapAt(362,805);await W(1200);await tapAt(317,400);await W(1500);await shot('map');await tap('Take me there',6);await W(3000);await shot('there');await look();await said();
