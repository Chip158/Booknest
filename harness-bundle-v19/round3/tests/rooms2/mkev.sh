#!/bin/bash
# make eval-enabled test copies (never shipped): work/ev.html from index.html, work/evb.html from before.html
cd /tmp/r3/b
for pair in "index.html ev.html" "before.html evb.html"; do set -- $pair; sed 's#^// ==== LIFE-3 END ====$#window.__ev=x=>eval(x);\n// ==== LIFE-3 END ====#' $1 > $2; grep -c "__ev" $2; done
