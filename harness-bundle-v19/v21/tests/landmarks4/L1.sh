cd /tmp/v21/landmarks4/tests
DIR=$PWD/$1 timeout 280 node vw.js p/$2- $3 $4 "eval:JSON.stringify(LM.ld)+JSON.stringify(LM.err||0)" "floor:1" "l1|25.5,-62.8,0.3,.78,10" "l2|34,-61,0.3,.78,10" "l3|30,-57,0.3,.78,10" "l4|22.5,-59.5,0.3,.78,10" "l5|37,-57,0.3,.78,10" "eval:FGW.err||0" "eval:JSON.stringify(fwState().draws)"
python3 -I sheet.py p/$2-L.png p/$2-l{1,2,3,4,5}.png
