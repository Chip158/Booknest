// ==== V24 EARS, second file, 1 ==== the sounds themselves, worked out as lists of numbers in small pieces beside the game (never more than three milliseconds in one go). Each is one single source when it plays: cheaper for the phone than the four to twelve oscillators they had before.
// Rules for all of them: it opens in 4 to 60 ms and closes at nothing (no click), nearly nothing above 5 kHz (never sharp), and every low sound carries overtones between 250 and 900 Hz, because a phone plays nothing below about 200
const MK=(R,br)=>{const TAU=Math.PI*2,rr=(a,b)=>a+R()*(b-a),Z=(s,sr)=>{const d=new Float32Array(Math.round(s*sr));d.sr=sr;return d};
 // a grain: a few milliseconds of noise round one pitch, with soft edges. Snow is made of them
 const grain=(d,at,f,len,g)=>{const sr=d.sr,o=Math.round(at*sr),n=Math.min(Math.round(len*sr),d.length-o);if(n<4||o<0)return;const r=Math.exp(-f*.9/sr*2),k=2*r*Math.cos(TAU*Math.min(f,sr*.42)/sr),q=r*r,a=g*(1-q)*2.2;let y1=0,y2=0;for(let i=0;i<n;i++){const y=(R()*2-1)*a+k*y1-q*y2;y2=y1;y1=y;d[o+i]+=y*Math.sin(Math.PI*i/n)}};
 // a struck thing: one pitch that dies away
 const ping=(d,at,f,tau,g,a=.0016)=>{const sr=d.sr,o=Math.round(at*sr),n=Math.min(Math.round(tau*6.5*sr),d.length-o),w=TAU*f/sr,A=Math.max(2,a*sr),k=Math.exp(-1/(tau*sr));if(f>sr*.45||o<0)return;let e=g;const c=2*Math.cos(w);let s1=-Math.sin(w),s2=-Math.sin(2*w);for(let i=0;i<n;i++){const s=c*s1-s2;s2=s1;s1=s;d[o+i]+=s*e*(i<A?i/A:1);e*=k}};
 // a pitch that slides down, with its overtones H
 const sweep=async(d,at,f0,f1,gl,tau,g,H,a=.006)=>{const sr=d.sr,o=Math.round(at*sr),n=Math.min(Math.round(tau*6.5*sr),d.length-o),A=a*sr;let p=0;for(let i=0;i<n;i++){if(!(i&4095))await br();const f=f1+(f0-f1)*Math.exp(-i/(gl*sr));p+=TAU*f/sr;let s=0;for(let h=0;h<H.length;h++)if(H[h])s+=H[h]*Math.sin(p*(h+1));d[o+i]+=s*g*Math.exp(-i/(tau*sr))*(i<A?i/A:1)}};
 // a breath of noise under two soft low-passes that close while it dies: l0 to l1
 const puff=async(d,at,len,l0,l1,tau,g,a=.005,hp=0)=>{const sr=d.sr,o=Math.round(at*sr),n=Math.min(Math.round(len*sr),d.length-o),A=Math.max(2,a*sr),F=n*.25;let x=0,y=0,z=0;for(let i=0;i<n;i++){if(!(i&4095))await br();const f=l1+(l0-l1)*Math.exp(-i/(tau*sr*.7)),k=1-Math.exp(-TAU*f/sr);x+=((R()*2-1)-x)*k;y+=(x-y)*k;if(hp)z+=(y-z)*(1-Math.exp(-TAU*hp/sr));d[o+i]+=(y-z)*g*Math.sqrt(1200/(f+200))*Math.exp(-i/(tau*sr))*(i<A?i/A*(2-i/A):1)*Math.min(1,(n-i)/F)}};
 // done: the ends at nothing, the loudest place at 0.9
 const end=async(d,loop)=>{const n=d.length;if(!loop){const f=Math.round(.02*d.sr);for(let i=0;i<f;i++)d[n-1-i]*=i/f;for(let i=0;i<6;i++)d[i]*=i/6}let m=1e-9;for(let i=0;i<n;i++){const a=Math.abs(d[i]);if(a>m)m=a}await br();const k=.9/m;for(let i=0;i<n;i++)d[i]*=k;return d};
 // a loop without a seam: what stands behind its end is laid over its beginning
 const seam=(d,s,f)=>{const sr=d.sr,n=Math.round(s*sr),q=Math.round(f*sr),o=d.slice(0,n);o.sr=sr;for(let i=0;i<q;i++){const k=i/q;o[i]=d[i]*Math.sqrt(k)+d[n+i]*Math.sqrt(1-k)}return o};
 // a voice: one line of pitch and loudness for all overtones, each with its own weight and its own slow life
 const sing=async(d,T,pitch,loud,H,o={})=>{const sr=d.sr,n=Math.round(T*sr),P=H.map(()=>R()*TAU),W=H.map(()=>[rr(.3,.9),R()*TAU]);let p=R()*TAU,b=0,b2=0;for(let i=0;i<n;i++){if(!(i&2047))await br();const t=i/sr,u=t/T,v=Math.sin(TAU*(o.v||4.4)*t+Math.sin(t*1.7))*(o.vd||.012)*Math.min(1,t*1.2),f=pitch(u)*(1+v);p+=TAU*f/sr;let s=0;for(let h=0;h<H.length;h++)s+=H[h]*(1+.35*Math.sin(TAU*W[h][0]*t+W[h][1]))*Math.sin(p*(h+1)+P[h]);if(o.air){const k=.12;b+=((R()*2-1)-b)*k;b2+=(b-b2)*k;s+=b2*o.air}d[i]+=s*loud(u)}};
 const hump=(u,a,b)=>u<a?Math.sin(u/a*Math.PI/2)**2:u>b?Math.cos((u-b)/(1-b)*Math.PI/2)**2:1,mix=(a,b,k)=>a+(b-a)*k,S_=u=>u*u*(3-2*u);
 return{
  // a snowball that lands: the soft whump of the lump, the crunch when it goes to pieces, and crumbs that fall afterwards. Ten different ones
  hit:[10,async i=>{const d=Z(.56,24000),v=.84+.034*i+R()*.03;await puff(d,0,.17,1500*v,300,.034,.95,.0045);await sweep(d,0,212*v,104*v,.035,.046,.34,[1,.62,.46,.26,.12]);for(let k=0;k<34;k++){const t=-Math.log(1-R()*.97)*.034;grain(d,.002+t,650*Math.pow(2,R()*1.8),rr(.004,.012),rr(.16,.5)*Math.exp(-t/.10))}const n=6+R()*7|0;for(let k=0;k<n;k++)grain(d,.11+R()*R()*.38,rr(1100,2500),rr(.003,.007),rr(.02,.075));return end(d)}],
  // a hand presses snow together: three small crunches in it
  pat:[6,async i=>{const d=Z(.22,24000);for(let q=0;q<3;q++){const t0=.004+q*rr(.022,.036),g=[.8,1,.55][q];for(let k=0;k<11;k++)grain(d,t0+R()*.03,rr(620,1900),rr(.005,.014),rr(.15,.5)*g)}await puff(d,0,.09,700,300,.03,.4,.008);return end(d)}],
  // the whole heap, the ball that takes everything along: it comes like a big soft door, and then it goes on trickling for a second and a half
  big:[3,async i=>{const d=Z(2.4,24000),v=.92+i*.07;await puff(d,0,1.3,1000*v,190,.27,1.05,.045);await sweep(d,.012,128*v,58*v,.16,.21,.46,[.9,.85,.72,.55,.42,.26,.14],.03);for(let k=0;k<210;k++){if(!(k%16))await br();const t=-Math.log(1-R()*.985)*.40;grain(d,.03+t,rr(420,2100),rr(.006,.02),rr(.05,.24)*Math.exp(-t/.62)*Math.min(1,t/.05+.3))}return end(d)}],
  // somebody sits down in the snow, a body falls: dull, with the part a phone can play
  thud:[4,async i=>{const d=Z(.62,24000),v=.9+i*.07;await sweep(d,0,150*v,72*v,.05,.075,.6,[1,.8,.68,.44,.28,.14],.007);await puff(d,0,.32,760*v,210,.062,.8,.006);for(let k=0;k<16;k++)grain(d,.02+R()*R()*.3,rr(520,1500),rr(.005,.013),rr(.03,.12));return end(d)}],
  // snow or cloth takes something in: glomp
  glomp:[4,async i=>{const d=Z(.4,24000),v=.88+i*.08;await sweep(d,0,300*v,150*v,.03,.05,.5,[1,.5,.34,.16],.007);await puff(d,.004,.2,1200*v,280,.045,.8,.008);await puff(d,.07,.2,900,350,.04,.32,.02);return end(d)}],
  // wood on ground: a plank, a beam, a boat that sits down
  wood:[4,async i=>{const d=Z(.5,24000),v=.9+i*.07;await sweep(d,0,120*v,84*v,.03,.06,.5,[1,.5,.3],.004);for(const [f,t,g] of [[228,.05,.5],[371,.042,.42],[612,.026,.26],[905,.017,.14]])ping(d,.001,f*v*rr(.98,1.02),t,g,.003);await puff(d,0,.12,1100,300,.02,.5,.003);for(let k=0;k<6;k++)grain(d,.04+R()*.2,rr(500,1200),rr(.005,.012),rr(.02,.07));return end(d)}],
  // forty cups. The first ones are down after a tenth of a second, the most of them within four tenths (as they fall in the picture), each jumps two to five times, lower and quicker each time; the tray lands flat and flutters; then single ones, further and further apart
  crash:[2,async i=>{const d=Z(3.1,24000),hit=(t,f,g,k)=>{ping(d,t,f*rr(.985,1.015),rr(.028,.052),g,.0012);ping(d,t,f*2.63,rr(.014,.026),g*.36,.001);if(f*4.3<5200)ping(d,t,f*4.3,.009,g*.10,.001);if(k)ping(d,t,rr(240,430),.018,g*.55,.002);grain(d,t,rr(900,1900),.006,g*.35)};
   for(let c=0;c<40;c++){await br();const f=rr(820,1780),n=2+R()*3.4|0;let t=.03+Math.pow(R(),1.15)*.38+(c>34?rr(.25,.6):0),g=rr(.32,.9),dt=rr(.10,.24);for(let b=0;b<=n;b++){hit(t,f,g,b<2);t+=dt;dt*=rr(.52,.68);g*=rr(.42,.6)}}
   await sweep(d,.10,190,150,.05,.07,.8,[1,.6,.4,.2],.004);{let t=.46,dt=.17;for(let b=0;b<9;b++){ping(d,t,392,.05,.34*Math.pow(.84,b),.003);ping(d,t,655,.03,.2*Math.pow(.84,b),.002);t+=dt;dt*=.82}}
   for(const t of [1.72,2.02,2.55])hit(t+rr(-.06,.06),rr(1050,1500),rr(.05,.10),1);return end(d)}],
  // one cup meets another, or the floor
  cup:[8,async i=>{const d=Z(.34,24000),f=[930,1040,1130,1240,1320,1430,1560,1690][i]*rr(.98,1.02);ping(d,0,f,.05,.8,.0022);ping(d,0,f*2.63,.022,.24,.0015);ping(d,0,f*.52,.03,.22,.003);grain(d,0,rr(1000,1800),.007,.3);if(i%3===1){const t=rr(.07,.11);ping(d,t,f*1.01,.035,.22,.002)}return end(d)}],
  // a cup rolls on a wooden floor (loop): the edge hums, the handle knocks
  roll:[1,async()=>{const s=2.4,f=.3,d=Z(s+f,24000),sr=24000;let a=0;const Q=[[470,.9955,.5],[842,.994,.62],[1265,.991,.42],[1880,.986,.16]].map(([w,r,g])=>[2*r*Math.cos(TAU*w/sr),r*r,g*(1-r),0,0]);for(let i=0;i<d.length;i++){if(!(i&2047))await br();const t=i/sr;a+=((R()*2-1)-a)*.35;const e=(.62+.38*Math.sin(TAU*t*5/s*2))*(R()<.004?5:1);let y=0;for(const q of Q){const v=a*e+q[0]*q[3]-q[1]*q[4];q[4]=q[3];q[3]=v;y+=v*q[2]}d[i]=y}return end(seam(d,s,f),1)}],
  // snow under something that moves (loop): a big ball, a sled, a broom
  snow:[1,async()=>{const s=2.8,f=.35,d=Z(s+f,24000);for(let k=0;k<330;k++){if(!(k%20))await br();const c=R()<.4?Math.round(R()*9)/9*(s+f):R()*(s+f);grain(d,Math.max(0,c+rr(-.05,.05)),rr(380,1700),rr(.006,.024),rr(.08,.42))}await puff(d,0,s+f,620,620,99,.30,.01);return end(seam(d,s,f),1)}],
  // the earth under a big thing (loop): low, and bent so that it can be heard on a phone, too
  deep:[1,async()=>{const s=3.2,f=.4,sr=12000,d=Z(s+f,sr);let x=0,y=0,z=0,h=0,h2=0;for(let i=0;i<d.length;i++){if(!(i&4095))await br();const t=i/sr;x+=((R()*2-1)-x)*.075;y+=(x-y)*.075;const e=.75+.25*Math.sin(TAU*t*3/s)+.2*Math.sin(TAU*t*7/s+1),v=Math.tanh(y*26*e)*.5+Math.tanh(y*y*210-.45)*.6;h+=(v-h)*.05;h2+=(v-h-h2)*.05;const w=v-h-h2;z+=(w-z)*.34;d[i]=z}return end(seam(d,s,f),1)}],
  // cloth in the wind (loop): it fills, it flaps, it hangs
  cloth:[1,async()=>{const s=4.2,f=.4,sr=24000,d=Z(s+f,sr);await puff(d,0,s+f,520,520,99,.22,.01);let t=0;while(t<s+f-.1){await br();const n=1+R()*4|0,g=rr(.3,1);for(let k=0;k<n&&t<s+f-.1;k++){await puff(d,t,rr(.05,.10),rr(700,1500),320,.03,g*rr(.4,.8),.009);t+=rr(.055,.11)}t+=rr(.10,.55)}return end(seam(d,s,f),1)}],
  // she calls. One long bow down, and it opens a little on the way; the second one goes up like a question
  whale:[2,async i=>{const T=i?3.3:4.2,d=Z(T+.05,12000),q=i?[118,176]:[132,84];await sing(d,T,u=>i?mix(q[0],q[1],S_(Math.min(1,Math.max(0,(u-.25)/.6)))):mix(q[0]*(1+.10*Math.sin(Math.min(1,u*3)*Math.PI)),q[1],S_(Math.min(1,Math.max(0,(u-.12)/.8)))),u=>hump(u,.26,.55),[.30,.55,.80,.74,.60,.46,.30,.18,.10],{v:3.6,vd:.014,air:.5});return end(d)}],
  // the island: older, slower, from below; two notes in one breath
  isle:[2,async i=>{const T=i?3.4:4.4,d=Z(T+.05,12000),b=i?98:110;await sing(d,T,u=>b*(u<.45?mix(1,1.335,S_(u/.45)):mix(1.335,.89,S_((u-.45)/.55))),u=>hump(u,.24,.5)*(1-.35*Math.exp(-(((u-.47)/.07)**2))),[.34,.60,.74,.62,.52,.34,.20,.10],{v:3.1,vd:.018,air:.7});return end(d)}],
  // it purrs
  purr:[1,async()=>{const d=Z(1.9,12000),sr=12000;let x=0,y=0;for(let i=0;i<d.length;i++){if(!(i&4095))await br();const t=i/sr,p=(t*17+.25*Math.sin(t*2.2))%1,e=Math.exp(-p*5.5)*Math.min(1,p*26);x+=((R()*2-1)-x)*.22;y+=(x-y)*.22;d[i]=(y*2.6+.5*Math.sin(TAU*138*t)+.34*Math.sin(TAU*276*t)+.24*Math.sin(TAU*415*t))*e*hump(t/1.9,.25,.6)}return end(d)}],
  // a heart as big as a room, behind a wall
  heart:[2,async i=>{const d=Z(.88,12000);for(const [t,g,f] of [[0,1,1],[.27,.62,.86]]){await sweep(d,t,96*f,52*f,.05,.085,g*.8,[.7,.9,.85,.7,.5,.34,.2],.016);await puff(d,t,.22,420,170,.055,g*.8,.014)}return end(d)}],
  // a small duck
  peep:[4,async i=>{const d=Z(.24,24000);const one=(t0,f,g)=>{const sr=24000,n=Math.round(.085*sr),o=Math.round(t0*sr);let p=0;for(let k=0;k<n&&o+k<d.length;k++){const u=k/n;p+=TAU*f*(1+.24*Math.sin(u*Math.PI))/sr;d[o+k]+=(Math.sin(p)+.22*Math.sin(p*2))*g*Math.sin(u*Math.PI)**1.3}};one(0,rr(1380,1560),.8);if(i%2)one(.11,rr(1500,1650),.5);return end(d)}],
  // a gust between houses: it comes, turns, and goes
  gust:[3,async i=>{const T=[2.3,2.9,2.6][i],d=Z(T,24000),sr=24000;let x=0,y=0,z=0,w=0;for(let j=0;j<d.length;j++){if(!(j&4095))await br();const u=j/d.length,t=j/sr,e=hump(u,.38,.5)*(.78+.22*Math.sin(t*(5+i)+i)),f=300+620*e+90*Math.sin(t*2.3+i*2),k=1-Math.exp(-TAU*f/sr);x+=((R()*2-1)-x)*k;y+=(x-y)*k;w+=(y-w)*k;z+=(w-z)*.045;d[j]=(w-z)*e*Math.sqrt(900/f)}return end(d)}],
  // a handful of people clap. Hands, not hail
  clap:[2,async i=>{const d=Z(2.1,24000);for(let p=0;p<7;p++){await br();let t=rr(0,.16);const f=rr(620,1150),dt=rr(.17,.24),g=rr(.35,1);while(t<1.95){const e=g*Math.min(1,(2.05-t)/.9)*rr(.7,1);await puff(d,t,.05,2300,700,.010,e*.6,.0022,240);ping(d,t,f*rr(.95,1.05),.007,e*.30,.002);t+=dt*rr(.92,1.08)}}return end(d)}],
  // paper that is unfolded
  paper:[3,async i=>{const d=Z(.6,24000);for(let q=0;q<3;q++){const t0=.01+q*rr(.12,.18);for(let k=0;k<26;k++)grain(d,t0+R()*R()*.15,rr(900,2900),rr(.002,.007),rr(.1,.6)*(q===1?1:.7))}return end(d)}],
  // wings of a moth against the glass of a lamp
  wing:[3,async i=>{const d=Z(.5,24000);let t=.004;for(let k=0;k<9;k++){await puff(d,t,.034,1500,600,.014,rr(.4,.8)*(1-k*.07),.006,260);if(k%4===1)ping(d,t,rr(1250,1420),.03,.10,.003);t+=rr(.040,.054)}return end(d)}]
 }};
