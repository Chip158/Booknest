// S.kr: everything Krampus knows. About 300 bytes, every field optional, damaged or missing fields become 0
function krFix(s){s=s||S;if(!s||typeof s!=='object')return s;const K=s.kr&&typeof s.kr==='object'&&!Array.isArray(s.kr)?s.kr:{},I=(v,b)=>{v=Math.floor(+v);return v>0&&isFinite(v)?Math.min(b,v):0},T=v=>I(v,9e12),o={
 w0:T(K.w0),   // the first load with him in it
 wt:T(K.wt),   // from then on he waits on Maple Row (0 = not yet)
 nt:I(K.nt,99999999), // the day you last answered the question about him (dkey)
 met:T(K.met), // you two met
 mm:T(K.mm),   // Mocha met him
 g:typeof K.g==='string'?K.g.slice(0,24):'', // the last thing you gave him
 rd:I(K.rd,9999),rt:I(K.rt,9),rh:I(K.rh,9999),cn:I(K.cn,9999),hg:I(K.hg,9999), // rides, best toss, hits, steps with coal, hugs
 cr:I(K.cr,1023),sm:I(K.sm,4095),fl:I(K.fl,1023),fn:I(K.fn,31), // bits: ten houses, twelve nights, once-ever things, field notes
 ab:I(K.ab,9),sp:I(K.sp,9),rl:I(K.rl,99), // how far "about you" and "a story" have come, tiny crimes heard
 ev:{},rk:{}}; // {eve:2026,morn:2026,run:2026,miss:2027,...} years; {krboo:20261224,...} days
 for(const [k,re,m] of [['ev',/^[a-z]\w{1,7}$/,99999999],['rk',/^kr[a-z]{2,8}$/,99999999]]){const q=K[k];if(q&&typeof q==='object'&&!Array.isArray(q))for(const x of Object.keys(q).slice(0,24))if(re.test(x)&&I(q[x],m))o[k][x]=I(q[x],m)}
 // a number of a later version that this one does not know stays where it is
 for(const x of Object.keys(K).slice(0,40))if(!(x in o)&&/^[a-z]\w{0,5}$/.test(x)&&typeof K[x]==='number'&&T(K[x]))o[x]=T(K[x]);
 s.kr=o;return s}
krFix(S);if(!S.kr.w0)S.kr.w0=Date.now();
// from when on does he wait? A save that is older than he is: at once, so he stands there from the first picture on. A game that began with him in it: krTick, three minutes after "Into town"
function krOld(){const K=S.kr;return K.w0-(+S.born||0)>6e5}
if(!S.kr.wt&&!S.kr.met&&krOld())S.kr.wt=S.kr.w0;
// two devices: nothing of either is lost
{const u=svUnion;svUnion=function(a,b){const r=u.apply(this,arguments);try{if(a&&b&&a.born===b.born&&b.kr){krFix(a);const x=a.kr,y=krFix({kr:b.kr}).kr;for(const k in y){if(k==='g')x.g=x.g||y.g;else if(k==='ev'||k==='rk')for(const q in y[k])x[k][q]=Math.max(x[k][q]||0,y[k][q]);
   else if(/^(cr|sm|fl|fn)$/.test(k))x[k]|=y[k];else if(/^(w0|wt|met|mm)$/.test(k))x[k]=x[k]&&y[k]?Math.min(x[k],y[k]):x[k]||y[k];else x[k]=Math.max(x[k],y[k])}}}catch(e){}return r}}
