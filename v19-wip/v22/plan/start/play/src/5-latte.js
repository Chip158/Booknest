// ==== V22 LATTE ==== a real cup. The milk pushes the coffee aside, a quick stroke pulls it along; what comes out is yours
const LAT_=(()=>{const N=200,H2=N/2,R=H2-3,L=N*N,c0=new Float32Array(L),s0=new Float32Array(L),c1=new Float32Array(L),s1=new Float32Array(L);let c=c0,s=s0,c2=c1,s2=s1,milk=0;const MAX=13400;
const reset=seed=>{const r=seeded(seed||1),n=6,G=Array.from({length:n},()=>[r()*6.28,r()*.09+.03,r()*6.28]);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,u=x-H2,v=y-H2,d=Math.hypot(u,v),a=Math.atan2(v,u)+d*.035;let q=0;for(const g of G)q+=Math.sin((Math.cos(a+g[0])*d)*g[1]*2+g[2]);c[i]=0;s[i]=.5+q/n*.5}milk=0};
// every cell asks where its coffee came from (back(x,y) writes the place into BX, BY; <0 = fresh milk, 2 = fresh crema)
let BX=0,BY=0;const move=(back,x0,x1,y0,y1)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,u=x-H2,v=y-H2;if(u*u+v*v>R*R+40){c2[i]=c[i];s2[i]=s[i];continue}const m=back(x,y);if(m===1){c2[i]=1;s2[i]=.5;continue}if(m===2){c2[i]=0;s2[i]=.72;continue}let X=BX,Y=BY;X=X<0?0:X>N-1.01?N-1.01:X;Y=Y<0?0:Y>N-1.01?N-1.01:Y;const ix=X|0,iy=Y|0,fx=X-ix,fy=Y-iy,j=iy*N+ix;const a=c[j],b=c[j+1],d=c[j+N],e=c[j+N+1];let q=(a+(b-a)*fx)*(1-fy)+(d+(e-d)*fx)*fy;/* stay crisp */q+=(q-.5)*q*(1-q)*.30;c2[i]=q;s2[i]=(s[j]+(s[j+1]-s[j])*fx)*(1-fy)+(s[j+N]+(s[j+N+1]-s[j+N])*fx)*fy}let t=c;c=c2;c2=t;t=s;s=s2;s2=t};
// a drop of size a at (px,py): everything else moves out of its way, less near the wall of the cup
const drop=(px,py,a,kind)=>move((x,y)=>{const u=x-px,v=y-py,d2=u*u+v*v;if(d2<a*a)return kind;const d=Math.sqrt(d2),k=Math.sqrt(1-a*a/d2),w=x-H2,z=y-H2,e=(w*w+z*z)/(R*R),q=1-(1-k)*(1-e*e*e*.8);BX=px+u*q;BY=py+v*q;return 0});
// a stroke: the surface follows the jug
const drag=(px,py,dx,dy,w)=>move((x,y)=>{const u=x-px-dx*.5,v=y-py-dy*.5,k=Math.exp(-(u*u+v*v)/(w*w));BX=x-dx*k;BY=y-dy*k;return 0});
let last=null,fr=0;
// one step of the pour: at (x,y) in cells, moved by (dx,dy), dt seconds, down 1 = the jug is tilted
const pour=(x,y,dx,dy,dt)=>{const sp=Math.hypot(dx,dy)/Math.max(.004,dt),cut=sp>480||milk>=MAX;if(cut){if(sp>8){const n=Math.min(6,Math.ceil(Math.hypot(dx,dy)/7));for(let i=0;i<n;i++)drag(x-dx*(1-i/n),y-dy*(1-i/n),dx/n*.84,dy/n*.84,9.3)}return'cut'}
 const q=Math.min(3900*dt,MAX-milk),a=Math.sqrt(q/3.14159);if(!last||Math.hypot(x-last[0],y-last[1])>11.5){if(milk>200)drop(x,y,last?8.6:11.5,2);last=[x,y];return'pour'}if(sp>20)drag(x-dx,y-dy,dx*.45,dy*.45,12.5);drop(x,y,Math.max(1.2,a),1);milk+=q;return'pour'};
const lift=()=>{last=null};
// the look of it: crema in caramel, milk like velvet, a thin brown edge between them
const img=new Uint8ClampedArray(L*4*4);const M=N*2;function paint(id,t){const D=id.data,mil=(x,y)=>c[y*N+x];for(let y=0;y<M;y++)for(let x=0;x<M;x++){const X=x*.5,Y=y*.5,u=X-H2,v=Y-H2,r2=u*u+v*v,o=(y*M+x)*4;if(r2>(R+1)*(R+1)){D[o+3]=0;continue}const ix=Math.min(N-2,X|0),iy=Math.min(N-2,Y|0),fx=X-ix,fy=Y-iy,j=iy*N+ix,a=c[j],b=c[j+1],d=c[j+N],e=c[j+N+1],q=(a+(b-a)*fx)*(1-fy)+(d+(e-d)*fx)*fy,k=q<.29?0:q>.71?1:(q-.29)/.42,kk=k*k*(3-2*k),h=s[j],gx=(b-a)+(e-d),gy=(d-a)+(e-b),li=1-(gx*.5+gy*.6)*.16,rim=1-Math.pow(r2/(R*R),7)*.42,cr=.84+h*.30,ed=q>.18&&q<.5?.86:1;
 D[o]=(178*cr*ed*(1-kk)+254*kk)*rim*(kk>0?li:1);D[o+1]=(108*cr*ed*(1-kk)+243*kk)*rim*(kk>0?li:1);D[o+2]=(56*cr*ed*(1-kk)+224*kk)*rim*(kk>0?li*.995:1);D[o+3]=255}}
// ---------- what is it? the outline of the milk, its evenness and its layers ----------
function see(){const P=[];let cx=0,cy=0,n=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(c[y*N+x]>.5&&Math.hypot(x-H2,y-H2)<R-1){cx+=x;cy+=y;n++}if(n<900)return{k:'plain',n};cx/=n;cy/=n;for(let i=0;i<48;i++){const a=i/48*6.2832;let r=0;for(let d=2;d<R*2;d+=1){const x=Math.round(cx+Math.cos(a)*d),y=Math.round(cy+Math.sin(a)*d);if(x<0||y<0||x>=N||y>=N||Math.hypot(x-H2,y-H2)>R)break;if(c[y*N+x]>.5)r=d}P.push([Math.cos(a)*r,Math.sin(a)*r])}
 // layers along the axis that crosses the most stripes; evenness = how well the left matches the right
 let best=0,ax=0;for(let k=0;k<12;k++){const a=k/12*3.1416;let ch=0,was=-1;for(let d=-R+3;d<R-3;d+=1){const x=Math.round(H2+Math.cos(a)*d),y=Math.round(H2+Math.sin(a)*d),v=c[y*N+x]>.5?1:0;if(was>=0&&v!==was)ch++;was=v}if(ch>best){best=ch;ax=a}}
 let ev=0,sy=0;for(let k=0;k<24;k++){const a=k/24*3.1416,ca=Math.cos(2*a),sa=Math.sin(2*a);let ok=0,t=0;for(let y=4;y<N;y+=5)for(let x=4;x<N;x+=5){const u=x-H2,v=y-H2;if(u*u+v*v>(R-3)*(R-3))continue;const X=Math.round(cx+(x-cx)*ca+(y-cy)*sa),Y=Math.round(cy+(x-cx)*sa-(y-cy)*ca);if(X<0||Y<0||X>=N||Y>=N)continue;const p=c[y*N+x]>.5,q=c[Y*N+X]>.5;if(p||q){t++;if(p===q)ok++}}if(t&&ok/t>ev){ev=ok/t;sy=a}}
 return{P,n,cov:n/(3.14159*R*R),lay:best,even:ev,ax,cx,cy}}
return{N,M,R,H2,reset,pour,lift,paint,see,drop,drag,get c(){return c},get milk(){return milk/MAX},MAX}})();
// ==== V22 LATTE GAME END ====
