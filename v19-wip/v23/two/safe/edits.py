# python3 -I edits.py IN OUT : V23 layer "safe" (last of all). Exact replacements that fit once, and one own block directly before BOOT.done();
import sys,os
s=open(sys.argv[1],encoding='utf8').read();H=os.path.dirname(os.path.abspath(sys.argv[0]))
miss=0
def one(a,b):
    # a line that somebody else has changed meanwhile never stops the join: it is named, and the rest goes in
    global s,miss
    n=s.count(a)
    if n==1:s=s.replace(a,b)
    else:miss+=1;print('safe: LEFT OUT, fits %d times: %s'%(n,a[:110]))
opt=one
# the ice: his own line was a snow-white bar as thick as his leg beside the fine lines of everybody else. A little wider and brighter than theirs, no more; the figure the lake recognizes is still gone over once, broad and bright
one("function cut(ax,az,bx,bz,w=.045,f=1){","function cut(ax,az,bx,bz,w=.018,f=.62){")
# and the ring for the thumb stays to be seen out there; the card says how one gets off again
one(":not(.flfan,.hhon,.lf5busy,.skon) #joy:not(.float)",":not(.flfan,.hhon,.lf5busy) #joy:not(.float)")
one("'push off and glide. your line stays in the ice today')","'push off and glide. your line stays in the ice today. lean on the bank to step off')")
# who moved in three days ago has not floated past anything a hundred times
one("const L=wsFresh(WSDISC,t);if(L)","const L=wsFresh(t-(+S.born||0)<6*864e5?WSDISC.filter(x=>!/hundred times|usually|whole time/.test(x)):WSDISC,t);if(L)")
# the map took him to his cabin right against the fence, three metres beside the gate: now he stands before it
opt("cabin:{cam:[45,2.8,55],look:[40,4,74]","cabin:{cam:[41.7,2.8,54.8],look:[39.6,4,74]")
# he taps himself: the row of gestures lay right on the ring for the thumb (and on "Light the first lamp"); whoever then pushed the stick did not move at all, for as long as the row stood there. It stands above both now
one("EMF.style.top=clamp(TGQ.y+14,120,H-150).toFixed(0)+'px'","EMF.style.top=clamp(TGQ.y+14,Math.min(120,H*.2),H-(document.querySelector('#lmpB.on')?280:214)).toFixed(0)+'px'")
# clocks as everywhere else in town, no pumpkins in January, no long dashes in what he once looked up
one("(burns until 22:30)","(burns until 10:30pm)")
one("(out by 22:30)","(out by 10:30pm)")
one("'fresh sourdough','pumpkins are in']","'fresh sourdough',[9,10].includes(new Date().getMonth())?'pumpkins are in':'pears are in']")
one("${l.facts.map(f=>'\u2022 '+esc(f)).join('<br>')}","${l.facts.map(f=>'\u2022 '+esc(String(f).replace(/\\s*\\u2014\\s*/g,', '))).join('<br>')}")
# the ledger: twenty-five rows with the same words are one row; and nobody knew what a "catalog milestone" is
one("cat:'catalog milestone \U0001F4D6'","cat:'new things found in the shops \U0001F4D6'")
one("${y.led.slice().reverse().map(r=>`<div><span>${esc(LEDN[r[2]]||(CAT.by[r[2]]?CAT.by[r[2]].name:r[2]||'coins'))}</span>","${y.led.slice().reverse().reduce((L,r)=>{const p=L[L.length-1];if(p&&p[2]===r[2]&&p[1]>0===r[1]>0){p[1]+=r[1];p[3]++}else L.push([r[0],r[1],r[2],1]);return L},[]).map(r=>`<div><span>${esc(LEDN[r[2]]||(CAT.by[r[2]]?CAT.by[r[2]].name:r[2]||'coins'))}${r[3]>1?' \u00d7'+r[3]:''}</span>")
# the shifts are no longer offered on the boards of the town: the cabin does not count in shifts any more
one(", so ${left} to go: about ${pl(sh,'shift')} at ${pay} \U0001FA99 each, roughly ${pl(days,'day')} at three paid shifts a day.`",", so ${left} \U0001FA99 to go.`")
# a comment that named a person and a home town
import re
n0=len(s);s,k=re.subn(r"\(makeYou: \w+ from [\w ]+, a guy;","(makeYou: a guy;",s)
if k!=1:print('safe: LEFT OUT, the comment')
# (gum wall, see block.js) drawn beside the pipe, touched beside it, looked at beside it
one("if(!GUM.Z[WK[q[0]]])continue;draw(b,q);const h=hash(q)","if(!GUM.Z[WK[q[0]]])continue;GUM.wk=WK;draw(b,GUM.side?GUM.side(q):q);const h=hash(q)")
one("&&h>q[2]&&h<q[3])return null;return[s,h]};","&&h>q[2]&&h<q[3])return null;return[U.w==='s'&&Math.abs(s-9.78)<.3?9.78+(U.s<9.78?-.3:.3):s,h]};")
one("q[1]+.5}U.s=Math.max(.4,Math.min(o.L-.4,U.s))};","q[1]+.5}if(U.w==='s'&&Math.abs(U.s-9.78)<.72)U.s=9.78+((dir?dir<0:U.s<9.78)?-.72:.72);U.s=Math.max(.4,Math.min(o.L-.4,U.s))};")
# the tram: who has pressed "Wait for the tram" and waited long lost his wish a few seconds after it had stopped, and it drove on without him
one("if(here){if(!W.arr)W.arr=T;if(T-W.arr<24)","if(here){if(!W.arr){W.arr=T;W.wish=Math.max(W.wish,T-40)}if(T-W.arr<24)")
# "Text him": where he is going was cut in the middle on a narrow phone; it may take a second line
one("#msgStat{font-size:12px;font-weight:700;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}","#msgStat{font-size:12px;font-weight:700;color:var(--mut);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}")
# "Hop on the tram" stood there while the tram waited at ANOTHER stop, ninety metres away, and was gone again after four seconds
one("if(!t||t.you||t.st!=='stop'||t.out||W.go||W.i<0||!wish()||","if(!t||t.you||t.st!=='stop'||t.out||t.s!==W.i||W.go||W.i<0||!wish()||")
# OTTER ROW: the W had the width of an O, its legs ran into each other and it read "ROO". It gets half a width more, the word is a finger smaller so that it stays between the two lamps
one("const w=h*.66,g=h*.3,n=t.length,W=n*w+(n-1)*g;[...t].forEach((k,i)=>{for(const l of F[k]||[])K.tube(c,l.map(q=>[-W/2+i*(w+g)+q[0]*w,","const w0=h*.66,g=h*.3,wd=k=>k==='W'?w0*1.55:w0,W=[...t].reduce((a,k)=>a+wd(k)+g,-g);let x1=-W/2;[...t].forEach(k=>{const w=wd(k),x0=x1;x1+=w+g;for(const l of F[k]||[])K.tube(c,l.map(q=>[x0+q[0]*w,")
one("R.word('OTTER ROW',.36,","R.word('OTTER ROW',.335,")
END="BOOT.done();// V20 speed: all is built, the clock may run"
if s.count(END)!=1:raise SystemExit('safe: no BOOT.done()')
one(END,open(os.path.join(H,'block.js'),encoding='utf8').read().strip()+"\n"+END)
open(sys.argv[2],'w',encoding='utf8').write(s);print('v23 safe ok, left out: %d'%miss)
