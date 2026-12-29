from pl import P
p=P();r=p.r
r("|let'?s go+o|cancer[- ]free|pregnant|having a baby|","|let'?s go+o|cancer[- ]free|pregnant|having a baby|(gonna|going to) be (a |an )?(dad|father|uncle)|")
r("feel(ing)? (so |really |kind of |a bit |pretty )*(alone","(don'?t|doesn'?t|not) feel(ing)? (so |very |that |really )*(good|great|well)|feel(ing)? (so |really |kind of |a bit |pretty )*(alone")
r("|not (ok|okay|good|doing","|(was|is|been) (so |really |very |pretty )*(hard|rough)( today| lately)?$|not (ok|okay|good|great|doing")
r("['odd',/^[^a-z]*$|^(?:[a-z]|[bcdf","['big',/\\b((i|i'?ve|just) (just |finally )?(quit|resigned)|gave (my )?notice|moving (out|to|away)|moved out|i'?m leaving|dropped out|coming out)\\b/i],['odd',/^[^a-z]*$|^(?:[a-jlmo-xz]|[bcdf")
r("|unfair|not fair|ridiculous)","|unfair|not fair|ridiculous|sucks|traffic)")
r("tone=M.tone=t=>{t=String(t||'').replace(/[’‘]/g,\"'\").trim();","tone=M.tone=t=>{t=String(t||'').replace(/[’‘]/g,\"'\").trim();/* 'are you sad?' is about him, and a hospital can be a place of work */if(/^(so |and |but )?(are|do|did|were|have|why are|why do|why did|can) (you|u)\\b/i.test(t)&&!/\\b(my|me|i|i'm)\\b/i.test(t))return/\\b(like|love|miss) me\\b/i.test(t)?'love':'ask';t=t.replace(/\\bwork(ing|s|ed)? (at|in|for) (a|the) hospital\\b/ig,'work');")
r("odd:'One cannot read what he has sent. You say so in a few words.'}","odd:'One cannot read what he has sent. You say so in a few words.',big:'This is something big in his life and he has not said whether it is good or bad. Do not decide it for him, do not cheer and do not pity.'}")
r("ask:'neutral',odd:'smile'","ask:'neutral',big:'neutral',odd:'smile'")
p.w()
