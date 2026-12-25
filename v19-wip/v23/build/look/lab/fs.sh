cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/look; rm -f /dev/shm/look/fs.txt
for i in 1 2 3;do for d in no j16 jab;do node lab/first.js /dev/shm/look/$d/test 2026-12-28 13 | cut -c1-900 >> /dev/shm/look/fs.txt 2>&1;done;done;echo ALL >> /dev/shm/look/fs.txt
