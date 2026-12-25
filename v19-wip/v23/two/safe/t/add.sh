#!/bin/bash
# add.sh [-f] : lines NAME<tab>command from stdin to the list (-f: in front)
Q=/dev/shm/safe/q; until mkdir $Q.lock 2>/dev/null; do sleep .05; done; if [ "$1" = -f ]; then cat - $Q > $Q.n 2>/dev/null; mv $Q.n $Q; else cat - >> $Q; fi; rmdir $Q.lock
