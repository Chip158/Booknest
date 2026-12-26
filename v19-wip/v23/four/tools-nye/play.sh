cd $(dirname $0)
( (echo "const L=[['a1','2026-12-31',23.84,11,{}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9731/ > a1.txt; (echo "const L=[['a4','2026-12-31',23.8,13.5,{save:null}]];"; cat ny.js) | curl -s --max-time 1700 --data-binary @- http://127.0.0.1:9731/ > a4.txt ) &
( (echo "const L=[['a2','2026-12-31',23.87,10,{save:K.fs.readFileSync(K.D+'/s_b28.json','utf8')}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9733/ > a2.txt; (echo "const L=[['a5','2026-12-31',23.9,8,{}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9733/ > a5.txt ) &
( (echo "const L=[['a3','2026-12-31',23.84,11,{nohand:1}]];"; cat ny.js) | curl -s --max-time 1500 --data-binary @- http://127.0.0.1:9735/ > a3.txt ) &
wait; echo ALL
