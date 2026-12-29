#!/bin/bash
# far/hand.js = the second file, out of src/*.js
cd $(dirname $0);cat $(ls [0-9]*.js) > ../far/hand.js;{ echo "(()=>{";cat ../far/hand.js;echo "})()"; } > /dev/shm/hand/chk.js;node --check /dev/shm/hand/chk.js&&wc -c ../far/hand.js
