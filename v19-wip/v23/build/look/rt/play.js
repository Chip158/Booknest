// from opening the game, by thumb only, at dusk: out of the house, up Needle Way or Cedar Avenue to Main Street, touch a tree
K.tag='pl';K.files=[];K.keep=1;await K.open({dir:'/dev/shm/look/j14/test',date:'2026-12-28',hour:17.35,save:K.load(K.S14),prof:'pl',fresh:1,dsf:1.5});
for(let i=0;i<7;i++){await K.shot('open');await W(4500)}
await K.until("!BOOT.el&&!document.body.classList.contains('krcine')?1:0",60,700);await K.look();await K.shot('begin');
log('inside?',await ev("IN.on&&IN.pid"));if(/true|cabin|home/.test(await ev("String(IN.on)"))){log(await K.ui());}
log('walk',await K.walk(62,58,2,70));await K.shot('w1');log('walk',await K.walk(62,8,2.5,90));await K.shot('w2');log('walk',await K.walk(50.5,4.2,1.2,40));await K.shot('main');
await K.go(-.6,.5,.7);await W(1500);await K.shot('tree');
const xy=JSON.parse(await ev("(()=>{let b=null,d=1e9;for(const t of trees)if(t.st){const v=new THREE.Vector3(t.x,2.4,t.z).project(camera),q=Math.hypot(t.x-YOU.x,t.z-YOU.z);if(v.z<1&&Math.abs(v.x)<.85&&Math.abs(v.y)<.7&&q<d){d=q;b=[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,t.x,t.z,q]}}return JSON.stringify(b)})()"));log('tree at',xy);if(xy){await K.tapAt(xy[0],xy[1]);await W(500);await K.shot('touched');await W(1500);await K.shot('after')}
log(await ev("JSON.stringify([LKX.err,FL.err||0,LKR.k,LKR.sum])"));K.sheet(5,360);await K.close();
