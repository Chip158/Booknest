p='src/1-snow.js';s=open(p,encoding='utf8').read()
def one(a,b,k=1):
    global s
    n=s.count(a)
    if n!=k:raise SystemExit('NOT ONCE %d: %s'%(n,a[:120]))
    s=s.replace(a,b)
one("flPeel=function(o){if(o&&o.id==='tree'&&o.tree&&!o.tree.maple)o.hw=o.hd=Math.max(o.hw,3.7*(o.tree.s||1));return","flPeel=function(o){if(o&&o.id==='tree'&&o.tree){if(!o.tree.maple)o.hw=o.hd=Math.max(o.hw,3.7*(o.tree.s||1));/* its leaves, needles and frost hang in shapes of their own */if(!o.root)o.root={traverse:f=>{WORLD.traverse(f);for(const q of scene.children)if(q!==WORLD&&/^(lm-|lk(?!grass))/.test(q.name||''))q.traverse(f)}}}return")
one("i:.5,k:()=>LIT.on?1:0","i:.8,k:()=>LIT.on?1:0")
# near row: what everybody needs. far row: today's odd things
one("const L=today().filter((k,i,A)=>!m.it.some(q=>q[0]===k&&k!=='coal'&&k!=='stick')),","const L=today().filter((k,i,A)=>A.indexOf(k)===i&&!m.it.some(q=>q[0]===k&&k!=='coal'&&k!=='stick')),")
a=s.index("L.forEach((k,i)=>{const row=i<5?0:1,");b=s.index("for(const q of m.it){const t=thing(q[0],null)",a)
s=s[:a]+"{const NR=L.filter(k=>/^(coal|carrot|stick|scarf)$/.test(k)),FR=L.filter(k=>!NR.includes(k));[FR,NR].forEach((R,row)=>R.forEach((k,c)=>thing(k,[(c-(R.length-1)/2)*e.sp(row)*(R.length<5?1.12:1)+(k==='stick'?.10:k==='scarf'?-.05:0),m.b[0]+.56+row*.52])))}"+s[b:]
# who is a she
one("'he has opinions about spring'];","'he has opinions about spring'],SHE=/^(Beatrice|Agnes|Nana)/,pro=(n,t)=>SHE.test(n||'')?t.replace(/\\bhe\\b/g,'she').replace(/\\bhim\\b/g,'her').replace(/\\bhis\\b/g,'her'):t;")
one("card_('This is '+m.n,LIN[Math.floor(r()*LIN.length)],first)","card_('This is '+m.n,pro(m.n,LIN[Math.floor(r()*LIN.length)]),first)")
one("built a snow person today and named him ${m.n}.","built a snow person today and named ${pro(m.n,'him')} ${m.n}.")
one("npcSay(N.c.id,pick(SEE),3.4)","npcSay(N.c.id,pro(m.n,pick(SEE)),3.4)")
one("'i made him a small friend. in the night. do not tell him it was me'","pro(m.n,'i made him a small friend. in the night. do not tell him it was me')")
one("Or the bird has him.`","Or the bird has ${pro(m.n,'him')}.`")
one("toast(pick([`${m.n} went out for a walk. He left his things`,`${m.n} is in the river now. He always wanted to see the Sound`,","toast(pick([`${m.n} went out for a walk and left everything here`,`${m.n} is on the way to the Sound now, by the small river under the street`,")
open(p,'w',encoding='utf8').write(s)
