#!/bin/bash
# run1.sh PORT TAG DATE HOUR BUILD [save expression] < script : one evening
cd $(dirname $0);P=$1;(echo "const TAG='$2',DATE='$3',HOUR=$4,B='$5',SAVE=${6:-K.s14()};";cat ${7:-ev1.txt})|./q $P > o_$2.txt;head -c 7000 o_$2.txt
