# small edits of shared lines
one("from:'Tamarack',text:tamByeText(T),gift:'',reply:null,seen:0}","from:'Tamarack',text:tamByeText(T),gift:'',reply:typeof krlTamRe==='function'?krlTamRe(!!T.met):null,seen:0}")
# ---- join: three small repairs in the core block ----
# two devices: a number that only one of them has became NaN
one("else x[k]=Math.max(x[k],y[k])}}}catch(e){}return r}}","else x[k]=Math.max(+x[k]||0,+y[k]||0)}}}catch(e){}return r}}")
# the end of the very first talk on Christmas Eve: before nine he says where he will be, after nine that there are three steps left
one("const md=new Date(),eve=md.getMonth()===11&&md.getDate()===24&&md.getHours()<21,room=","const md=new Date(),eve=md.getMonth()===11&&md.getDate()===24?md.getHours()<21?KRMORE.eveWhere:'i have three cold steps left tonight. you may come along':'',room=")
one("(eve?' '+KRMORE.eveWhere:'')","(eve?' '+eve:'')")
one("KR.pose('give',3);if(room)","KR.pose('give',3);if(KR.gave)KR.gave(3);if(room)")
