// ---- what gets in the way. Big things (trees, a chimney) go on the camera's own list of obstacles: it comes closer, and what is still between the lens and him is cut open.
//      Thin things (street names on posts, small signs) never move the camera: they fold away while they hang before the lens and come back when he has passed ----
const eyWint=()=>EYE.fl&&!!(WMK.tree&&WMK.tree.visible),eyThin=[];
{const b=(x,z,hw,y0,y1,q,hd)=>flBox(x,z,0,hw,hd||hw,y0,y1,null,q),i0=FLP.length;
 for(const [w,a,c] of [[2.6,.8,3],[1.8,3,5.2],[1.1,5.2,7.2],[.6,7.2,9]])b(-23.6,38.9,w,a,c,eyWint);// the town tree on Lantern Square
 for(const [w,a,c] of [[2.2,1.1,3],[1.7,3,4.6],[1.2,4.6,6.4],[.8,6.4,9.5]])b(2.7,9.6,w,a,c,()=>EYE.fl&&eyTree());// the tall tree on Main Street
 EYE.box=[i0,FLP.length]}
// thin things: [x, z, half width, half depth, from, to, how far to the side it counts]. The triangles are found once, when he first comes by (3 ms at a time), and the piece costs nothing while it stands
function eyPost(x,z,hw,hd,y0,y1,r,o){const P=flPeel(Object.assign({id:'eye:'+Math.round(x)+','+Math.round(z),x,z,hw,hd,y0,y1,op:.03,want:()=>eyWay(P)},o||{}));P.r=r||1.4;eyThin.push(P);return P}
const eyL={x:0,z:0,y:0,fx:0,fz:0,h:0};
function eyWay(P){if(!EYE.a||IN.on)return false;const L=eyL,dx=P.x-L.x,dz=P.z-L.z,a=dx*L.fx+dz*L.fz,l=Math.abs(dx*L.fz-dz*L.fx),m=P.on?.35:0;return a>-.6&&(a*a+l*l<(4.5+m)*(4.5+m)&&l<P.r+1.2+m||a<L.h-.45+m&&l<P.r*(.45+.55*a/L.h)+m)}
for(const [x,z] of [[1.3,6.3],[59.7,6.3],[1.3,-41.7],[59.7,-41.7],[1.3,51.7],[72.3,51.7]])eyPost(x,z,1.75,1.75,.3,5.4,1.35);
eyPost(-30,41.9,2.8,2.4,.98,7.5,1,{op:.2,skip:o=>{for(let p=o;p;p=p.parent)if(p===WMK.g||p===HOL.g)return true;return false}});// the maple in the big planter before the fountain
// once per frame, before the peels are asked: where is the lens, which way does it look, how far away is he?
{const f=flPeels;flPeels=function(dt){if(EYE.a){const c=camera.position,L=eyL,dx=YOU.x-c.x,dz=YOU.z-c.z,h=Math.hypot(dx,dz)||1;L.x=c.x;L.y=c.y;L.z=c.z;L.fx=dx/h;L.fz=dz/h;L.h=h}const tt=FLX.tt;const r=f.apply(this,arguments);if(FLX.tt>tt)try{eyTrees()}catch(e){EYE.err='trees '+e.message}if(EYE.a&&YOU.moving<.05&&F2W.idle>.6)try{eyPrep()}catch(e){EYE.err='prep '+e.message}
  for(const P of eyThin)if(P.on&&P.g){const v=P.k<1||!P.want();if(P.g.visible!==v)P.g.visible=v}return r}}// faded out: the ghost is not drawn either
// a tree whose branches the lens flies through, or whose trunk stands before him, turns into a faint ghost of itself, as it does when he stands in it
function eyTrees(){if(!EYE.a||CAM.cur||IN.on)return;const L=eyL,W=FLX.tw;for(let i=0;i<FLN.tn&&W.length<4;i++){const t=trees[FLN.t[i]];if(t.off||W.indexOf(t)>=0)continue;const s=t.s||1,dx=t.x-L.x,dz=t.z-L.z,a=dx*L.fx+dz*L.fz,l=Math.abs(dx*L.fz-dz*L.fx),R=(t.maple?2.5:2.9)*s,on=t.flPl&&t.flPl.on?.4:0;if(a<L.h-.8+on&&(a>0&&l<.75*s+on||a>-1&&a*a+l*l<(R+on)*(R+on)&&L.y<8*s)){W.push(t);eyTree1(t)}}}
const eyTree1=t=>t.flPl||(t.flPl=flPeel({id:'tree',x:t.x,z:t.z,hw:3.05*flTs(t),hd:3.05*flTs(t),y0:.35,y1:10*flTs(t),op:.24,tree:t}));
// their triangles are looked up while he stands somewhere (the nearest first, at most a millisecond and a half per picture, each one once), so they are ready when he walks by
let eyPr=null,eyPrT=-9;function eyPrep(){if(!eyPr){if(T-eyPrT<.5&&T>=eyPrT)return;eyPrT=T;let b=26*26;for(const P of eyThin){const dx=P.x-YOU.x,dz=P.z-YOU.z,d=(dx*dx+dz*dz)*.4;if(P.st<2&&d<b){b=d;eyPr=P}}for(let i=0;i<trees.length;i++){const t=trees[i];if(t.off||t.flPl&&t.flPl.st>1)continue;const dx=t.x-YOU.x,dz=t.z-YOU.z,d=dx*dx+dz*dz;if(d<b){b=d;eyPr=t}}if(!eyPr)return;if(eyPr.st===undefined)eyPr=eyTree1(eyPr)}
  if(flPeelFind(eyPr,1.5))eyPr=null}
// before Mocha's gate the lens looks along the ground now: what stands low behind his house, as seen from everywhere on that pavement, need not be drawn (house: x 26 to 54, front z 47, eaves 6.4)
V21.hide.push({in:[34.5,45.5,60.5,69,4.3],cut:(x,y,z,r)=>{if(z+r>31||!EYE.fl)return false;const d=69-z,e=d/22;return x-r>36-10*e+.5&&x+r<44+10*e-.5&&y+r<4.3+.092*(62-z)}});
// on your own porch: the roof over his head turns to a breath of itself, and the lens stays high enough that the log wall behind him is cut open
{const c=byId.cabin,q=toWorld(c,0,6.4);flPeel({id:'eye:porch',x:q.x,z:q.z,ry:c.ry,hw:8.2,hd:2.1,y0:2.62,y1:5,op:.1,want:()=>EYE.a&&FL.por>.3});
 const f=ctlOcc;ctlOcc=function(){if(EYE.rest.on&&!EYE.rest.seat){CTL.oy=CTL.op=0;FL.sel=0;return}/* a postcard was chosen with a free line */f.apply(this,arguments);if(EYE.a&&FL.por>0&&!V21.hold){CTL.oy=0;CTL.op=.06;FL.sel=0}}}
// the little signs of the tram stops stand where the crowd's tram put them (known once it is built)
let eySgN=0;V21.tick.push(()=>{if(eySgN||T<6)return;let L=null;try{L=__PX.TR.sg}catch(e){}if(!L||!L.length){if(T>90)eySgN=1;return}eySgN=1;const own=/^(rails|tramSg|tramsign|stops)/i;for(const [x,z] of L)eyPost(x,z,.45,.45,.45,3.4,.5,{root:scene,skip:o=>!own.test(o.name||'')})});
