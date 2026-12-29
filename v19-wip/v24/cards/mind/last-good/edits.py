# python3 -I edits.py IN OUT : V24 card "mind": his real mind in the street. The whole card is ONE own block (mind.js); no old line is changed, every change is a wrapper in there, so other cards never collide with it.
# It lives in the second file (loader and packer of card "across") and is fetched only when the page really has a mind (claude.use('sample') gave one): without a mind the first file is 0.3 KB bigger and nothing else happens. Without the folder of "across" it goes into the first file, as before.
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]));A='BOOT.done();// V20 speed: all is built, the clock may run';X=os.path.join(H,'..','across')
assert s.count(A)==1
if os.path.exists(X+'/far.py') and not os.environ.get('MIND_INLINE'):
    sys.path.insert(0,X);from far import far
    s=far(s,'mind',[H+'/mind.js',H+'/end.js'],sys.argv[2])
    s=s.replace(A,"""// ==== V24 MIND ==== Mocha is really there: everything for it is in the second file 'mind', and it comes only when this page has a mind for him
/* his 'no' with a day (ask again then) stays a day when two phones meet, it does not become a no for ever */try{const r=window.X24&&X24.m,j=r&&r.join;if(j)r.join=(a,b)=>{const o=j(a,b);if(o&&o.no===1&&a.no!==1&&b.no!==1)o.no=Math.max(a.no|0,b.no|0);return o}}catch(e){}
/* whoever had his mind on in an older version, but has never seen him wake: he sleeps until that evening comes (he asks himself, then) */try{const m=S.x24&&S.x24.m;if(S.mind&&!(m&&m.w)){S.mind=false;MIND.on=false}}catch(e){}
{let n=0;const go=()=>{if(MIND.api){MIND.last=Date.now();ACR.load('mind').catch(e=>console.warn('V24 mind',e&&e.message));return}if(window.claude&&++n<900)setTimeout(go,n<200?250:4000)};go()}
// ==== V24 MIND END ====
"""+A)
else:s=s.replace(A,open(H+'/mind.js',encoding='utf8').read()+A)
open(sys.argv[2],'w',encoding='utf8').write(s)
