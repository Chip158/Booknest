# python3 -I post-play.py IN OUT : small fixes to the serious-message part, applied after every merge
import sys
s=open(sys.argv[1],encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
r(r"|\bdisappear forever\b/;",r"|\bdisappear forever\b|\bunaliv|\bwish i (wasn't|weren't|was not|were not|wasnt|werent) (here|alive|born)\b|\b(no|(what's|whats|what is) the|(don't|can't) see (the|a|any)|is there (a|any)) point (of|in|to) (living|life|being alive|staying alive)\b|^point (of|in|to) (living|being alive)\b|\btired of (living|being alive|life)\b|\bend(ing)? it( tonight| now| soon)?$|\b(want|going|thinking (of|about)|ready) (to )?end(ing)? (it|things|everything)\b|\bnever wake up( again)?\b|\bsleep forever\b|\b(hang|shoot|drown|stab) my ?self\b|\bjump(ing)? (off|from) (a|the) (bridge|roof|building|cliff)\b|\bnot want to (be here|be alive|live|exist)\b|\bi should(n't| not) be alive\b|\bi (want|need|plan) to die\b/;")
r(r"slapped|punched) me\b(?! (at|in|to|with|on) )",r"slapped|punched) me\b(?! (up|back|different|hard|right|at|to|with|on)\b)")
r(r"|\bnot safe at home\b",r"|\b(not|don't feel) safe (at home|around (him|her|them)|with (him|her|them))\b|\b(afraid|scared) (to go home|of my (husband|wife|boyfriend|girlfriend|partner|ex|dad|father|stepdad|mom|mother|stepmom|brother))\b")
# a neighbour is not a ghost
r("<p>${esc(P21DL.t)}</p>","<p>${esc(who&&who!=='Mocha'?P21DL.t.replace(\"i'm only a small ghost, so please\",'please'):P21DL.t)}</p>")
# by text: the right kind of answer
r("mindText=async function(p){if((p||[]).some(m=>p21Dis(m.text)))return[{text:p21DisLine('a')},{text:P21DL.t}]","mindText=async function(p){const dk=(p||[]).map(m=>p21Dis(m.text)).find(Boolean);if(dk)return[{text:p21DisLine(dk)},{text:P21DL.t}]")
r(r"\b(nobody|no ?one) would (miss me|care|notice)\b",r"\b(nobody|no ?one) would (even )?(miss me\b|care( if i.*)?$|notice( if i.*| me)?$)")
open(sys.argv[2],'w',encoding='utf8').write(s);print('post-play ok')
