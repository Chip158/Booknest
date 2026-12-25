// the stages 2..8 from the place where the opening ends, and from the street, in snow at night
await load({wx:'snow',SX:{lmp:[7,20270104],hc:{i:2,d:1,s:0,c:0,a:0}},date:'2027-01-07',dsf:1.5,hour:20.3});await outdoors();log(await st());
for(const [i,c] of [[2,0],[3,0],[4,0],[5,0],[6,3],[7,3],[8,3]]){await setEve(i,c,1);await corner();await put(50.4,60.8,1.9);await sec(1.5);await shot('g'+i)}sheet('e1a',7);
const cam=(x,y,z,d,p,w)=>ev(`(()=>{CAM.pop('t');CAM.push('t',{prio:9,target:null,tx:${x},ty:${y},tz:${z},dist:${d},pitch:${p},yaw:${w},ease:30,range:[.5,40],lock:true});return 1})()`);
for(const [i,c] of [[2,0],[3,0],[4,0],[5,0],[6,3],[7,3],[8,3]]){await setEve(i,c,1);await corner();await put(42.6,60.4,2.9);await cam(44.3,2.4,62.6,8.8,.06,3.3);await sec(1);await shot('s'+i)}await ev("CAM.pop('t');1");sheet('e1b',7);log(await st(),await cost());await says();
