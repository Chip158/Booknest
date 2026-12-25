// the places: date, hour, spot, weather
const stand='lastInput=Date.now()';
const walk=(R)=>`lastInput=Date.now();const R=${JSON.stringify(R)};window.__ri=window.__ri||0;const w=R[Math.min(__ri,R.length-1)],dx=w[0]-YOU.x,dz=w[1]-YOU.z,d=Math.hypot(dx,dz);if(d<1.6)__ri++;if(__ri<R.length){let e=Math.atan2(-dx,-dz)-camS.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));camS.yaw+=e*.1;const cy=Math.cos(camS.yaw),sy=Math.sin(camS.yaw);STICK.id=77;JOY.x=(cy*dx-sy*dz)/d;JOY.y=(sy*dx+cy*dz)/d}else{STICK.id=null;JOY.x=JOY.y=0}`;
module.exports={
 main_day:{d:'2026-12-28',h:13,at:[40,3.5,1.57],each:walk([[10,3.5],[-10,3.5]]),wx:'cloudy'},
 main_eve:{d:'2026-12-24',h:19.5,at:[40,3.5,1.57],each:stand},
 water:{d:'2026-07-20',h:15,at:[-62,-20,1.57],wx:'clear',each:stand},
 rain:{d:'2027-01-12',h:16.2,at:[40,3.5,1.57],wx:'rain',each:stand},
 cafe:{d:'2027-01-12',h:10.2,pid:'cafe',wx:'rain',each:stand},
 home:{d:'2026-12-22',h:20.5,pid:'home',wx:'cloudy',each:stand},
 night_july:{d:'2026-07-20',h:22.3,at:[96,24,0],wx:'clear',each:stand},
 square:{d:'2026-12-26',h:11.05,at:[-30,36,0],each:stand},
 hum:{d:'2026-12-28',h:13.4,at:[-30,40,0],wx:'cloudy',each:stand+";if(i===5){const q=MUS.P.find(p=>p.k==='town');if(q){q.s2v=2;q.k0=q.kc}}G.x=YOU.x+2;G.z=YOU.z-3;bubbleT=0"},
 carol:{d:'2026-12-24',h:18.6,at:[4,10.5,0],each:stand+";if(i===40)ylSing('silent',1)"},
 away:{d:'2026-12-28',h:13,at:[-30,20,0],wx:'cloudy',each:`lastInput=Date.now();const z=16+t*1.6;__mocha.you(-30,z);YOU.x=-30;YOU.z=z`},
 arcade:{d:'2026-12-28',h:15,pid:'arcade',each:stand}
};
