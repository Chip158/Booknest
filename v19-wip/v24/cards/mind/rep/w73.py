from pl import P
p=P();r=p.r
r("const L=st().L.filter(q=>q[1]!=='d'||q[3]>=2.2).slice().reverse();if(!L.length)return r;","const L=st().L.filter(q=>q[1]!=='d'||q[3]>=2.2).slice().reverse();if(Array.isArray(st().bd))L.unshift([day(),'y','your birthday: '+BM[st().bd[0]]+' '+st().bd[1],5,0,0,0,'','bd']);if(!L.length)return r;")
r("const i=st().L.indexOf(q);if(i>=0)st().L.splice(i,1);","if(q[8]==='bd')delete st().bd;const i=st().L.indexOf(q);if(i>=0)st().L.splice(i,1);")
p.w()
