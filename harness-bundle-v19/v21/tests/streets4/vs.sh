#!/bin/bash
# vs.sh DIR NAME hour date : v1 and its sheet
bash tests/v1.sh $1 shots/w/$2- $3 $4; python3 tests/sheet.py shots/w/$2.png 4 1 shots/w/$2-{cemIn,sqS,arch,gate,lake,under,por,main}.png
