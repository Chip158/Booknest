#!/bin/bash
# seed.sh REL J : tells hot4.py which page blocks stand in the joined build J (made from REL)
for q in play/0-page.js grow/page.js inside/0-page.js next/0-page.js across/main.js across/loader.js keep/1-page.js ears/1-ears.js happen/happen.js phone/phone.js;do cp $1/$q $2/test/.blk-${q%%/*}-$(echo ${q#*/} | tr / _);done
