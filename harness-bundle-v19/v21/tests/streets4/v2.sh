#!/bin/bash
# v2.sh DIR NAME hour date : close portraits (free camera), the lookout, Maple Row, the square, in front of Mocha's house
timeout 200 node tests/vw.js $1 shots/w/$2- $3 $4 'cam:p1|13.5,2.2,58|20.5,4.2,66.5' 'cam:p2|91,2.2,40|100,5,48' 'cam:p3|50,2.4,52|57,4.4,46.5' 'cam:p4|8,2.2,112|0,5.4,122' 'look|-43,-110,2.24' 'row|-10,58,1.57,.2,8' sqW 'cam:up|49,1.8,42|57,6,46.5'
python3 tests/sheet.py shots/w/$2.png 4 1 shots/w/$2-{p1,p2,p3,p4,look,row,sqW,up}.png
