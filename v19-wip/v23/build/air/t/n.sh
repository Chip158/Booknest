# n.sh NAME DATE HOUR WX : four still pictures of the flight at phone level
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/air/t
WITH=1 WX=$4 TIER=${TIER:-phone} timeout 500 node f.js /dev/shm/air/${J:-j5}/test /dev/shm/air/p/$1 $2 $3 "${5:-@-98,24,88,2.35|0,0|town;@-46,23,52,2.55|0,0|sq;@20,26,30,-1.0|.7,0|turn;@-30,24,10,1.6|0,0|east;@-120,1.18,80,2.6|0,0|sea}" ${DSF:-2} ${PW:-390} ${PH:-844} > /dev/shm/air/$1.log 2>&1; python3 -I sheet.py /dev/shm/air/p/$1.jpg 5 390 /dev/shm/air/p/$1-*.jpg
