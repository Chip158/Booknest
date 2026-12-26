cd $(dirname $0)
( (echo "const L=[['c1','2026-12-31',23.84,11,{}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9731/ > c1.txt ) &
( (echo "const L=[['c2','2026-12-31',23.87,10,{save:K.fs.readFileSync(K.D+'/s_b28.json','utf8')}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9733/ > c2.txt ) &
( (echo "const L=[['c3','2026-12-31',23.7,19,{save:null,nolamp:1}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9735/ > c3.txt ) &
wait; echo ALL
