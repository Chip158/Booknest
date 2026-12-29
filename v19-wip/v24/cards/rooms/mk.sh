#!/bin/bash
# mk.sh OUT : the joined game with this folder without READY. (The key "rooms" also names the rooms of v23 in with25.sh: never write rooms=folder, that takes the old rooms away)
N=/tmp/claude-0/s/506499491324/scratchpad/v24
ORDER="door mind ghost play happen grow inside across next side keep lens ears phone eve some tales hand room4 eyes lean" bash $N/build.sh $1 room4=$N/cards/rooms "${@:2}"
