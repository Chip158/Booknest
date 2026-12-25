cd /tmp/claude-0/s/506499491324/scratchpad/v23/dir; rm -f /dev/shm/look/st.txt
for d in no j16 no j16;do uptime | grep -o "load.*" >> /dev/shm/look/st.txt; node start.js /dev/shm/look/$d/test 2026-12-28 13 | cut -c1-110 >> /dev/shm/look/st.txt 2>&1;done;echo ALL >> /dev/shm/look/st.txt
