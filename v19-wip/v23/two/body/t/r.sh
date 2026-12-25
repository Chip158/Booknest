#!/bin/bash
# r.sh PORT NAME [date hour save dsf] : build with my folders into NAME and load it in the open lab (keeps the browser's place); starts a lab when there is none
cd $(dirname $0);./b.sh $2 || exit 1
if curl -s --noproxy '*' http://127.0.0.1:$1/ -d 'K.keep=1' >/dev/null;then curl -s --noproxy '*' --max-time 115 -X POST --data-binary "await boot('/dev/shm/town/$2/test','$3','$4','$5','$6');log('loaded')" http://127.0.0.1:$1/;else ./on.sh $1 /dev/shm/town/$2/test ${3:-2026-12-28} ${4:-17.5} ${5:-save14} ${6:-2};fi
