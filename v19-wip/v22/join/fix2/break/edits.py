#!/usr/bin/env python3
# python3 -I edits.py IN OUT : round 2, area "break". Exact replacements, each fits exactly once; block.js (beside this file) goes directly before BOOT.done();
import sys, os
s = open(sys.argv[1], encoding='utf8').read()
def ed(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit('break: fits %d times, not %d: %s' % (c, n, a[:100]))
    s = s.replace(a, b)
# 1 "Your Look" and the presents under the tree both had a function named ylBuild: the later one won, the wardrobe never got its page, and he stood locked in front of it for good. The tree's one has its own name now
ed("function ylBuild(){// late, once, in four steps", "function ylTreeUp(){// late, once, in four steps")
ed("while((YLX.bn|0)<4)ylBuild();/* behind the dark", "while((YLX.bn|0)<4)ylTreeUp();/* behind the dark")
ed("if(ylOn(t)&&(YLX.bn|0)<4&&T>1.5)ylBuild();", "if(ylOn(t)&&(YLX.bn|0)<4&&T>1.5)ylTreeUp();")
# 2 the same with two functions named line in the crowd: dogs had no leash and kites no string
ed("function line(o,c,j0,j1,sag,w,n=7){c=rgb(c);", "function lineG(o,c,j0,j1,sag,w,n=7){c=rgb(c);")
ed("line(l,'#6b3a2e',hj,h,.16,.008);", "lineG(l,'#6b3a2e',hj,h,.16,.008);")
ed("line(l,'#e9e0cc',k,j,.9,.006,12);", "lineG(l,'#e9e0cc',k,j,.9,.006,12);")
# 3 a thumb that steers from a paper tag (EVEMORN 4) lost the stick as soon as a second finger touched the glass: he walked on in the old direction and did not turn any more
ed("document.addEventListener('pointerdown',e=>{P=null;try{const b=e.pointerType==='touch'&&STICK.id===null", "document.addEventListener('pointerdown',e=>{if(P&&P.on&&STICK.id===P.id)return;P=null;try{const b=e.pointerType==='touch'&&STICK.id===null")
# 4 the graphics are lost a second time while the town is being put together again: the picture that covers the gap went away over a dead canvas, and the message never came
ed("const ask=()=>{if(!el||RS.on)return;if(document.hidden){", "const ask=()=>{if(!el)return;if(RS.on||document.hidden){")
ed("RS.on=1;RS.n++;const t0=performance.now();PF.busy=1;", "RS.on=1;const me=++RS.n,t0=performance.now();PF.busy=1;")
ed("const w=()=>{if(GOV.fr>k+1||performance.now()-t0>25e3)down();else setTimeout(w,60)};w()}", "const w=()=>{if(me!==RS.n||renderer.getContext().isContextLost())return;if(GOV.fr>k+1||performance.now()-t0>25e3)down();else setTimeout(w,60)};w()}")
ed("const run=()=>{const t=performance.now();let r;try{do r=g.next();while(!r.done&&r.value!=='w'&&performance.now()-t<8)}catch(e){console.warn('graphics back',e)", "const run=()=>{if(me!==RS.n)return;const t=performance.now();let r;try{do r=g.next();while(!r.done&&r.value!=='w'&&performance.now()-t<8)}catch(e){console.warn('graphics back',e)")
# 5 the clock of the phone is set back (or he flies west with an old clock) after a sad message: the quiet minutes would have lasted as many hours
ed("let care=0,n=0;const on=()=>Date.now()-care<15e4;", "let care=0,n=0;const on=()=>Math.abs(Date.now()-care)<15e4;")
ed("const low=()=>Date.now()-care<14e3&&!G.sleep;", "const low=()=>Math.abs(Date.now()-care)<14e3&&!G.sleep;")
# 6 he walks out of the shop with its sheet still open (the thumb is free above it, or beside it when the phone lies on its side): the sheet went along down the street, and he could buy from there
ed("if(inP!==SHOP.in){SHOP.in=inP;HUD.show('shopall',!!inP)}walDraw();", "if(inP!==SHOP.in){const was=SHOP.in;SHOP.in=inP;HUD.show('shopall',!!inP);if(was&&SHOP.mode&&(SHOP.card?SHOP.card.pid:SHOP.allP)===was)shClose()}walDraw();")
# 7 whoever watches Mocha in a room: the frame of the cabin stopped at its first line in every picture (its own later "const G" hid Mocha's G), so the cabin's roof and door, the furnishing and the shelves stood still, thousands of silent errors
if "sj=IN.who==='mocha'?mocha.position:YOU" not in s:  # (morn2 repairs the same word; whoever comes first)
    ed("sj=IN.who==='mocha'?G:YOU;C.room=inside?", "sj=IN.who==='mocha'?mocha.position:YOU;C.room=inside?")
p = os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])), 'block.js')
if os.path.exists(p):
    b = open(p, encoding='utf8').read().strip()
    if b: ed('\nBOOT.done();', '\n// ==== V22 FIX2 BREAK ====\n' + b + '\n// ==== V22 FIX2 BREAK END ====\nBOOT.done();')
open(sys.argv[2], 'w', encoding='utf8').write(s)
