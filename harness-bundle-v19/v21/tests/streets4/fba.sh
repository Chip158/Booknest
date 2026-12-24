#!/bin/bash
# fba.sh DIR PREFIX : cameras of the before/after sheet
timeout 170 node tests/vw.js $1 shots/w/$2-s- 13 2027-04-20 sqS 'cam:p4|8,2.2,112|0,5.4,122' 'under|-40.5,54.5,.785,.02,5' 'look|-43,-110,2.24'
timeout 170 node tests/vw.js $1 shots/w/$2-u- 13 2027-07-20 'lake|96,36,3.14,.16,8' 'cam:p2|91,2.2,40|100,5,48' 'row|-10,58,1.57,.2,8'
timeout 170 node tests/vw.js $1 shots/w/$2-f- 13 2026-10-20 arch 'under|-40.5,54.5,.785,.02,5' sqS cemIn
timeout 170 node tests/vw.js $1 shots/w/$2-d- 17 2027-04-20 arch 'lake|96,36,3.14,.16,8'
timeout 170 node tests/vw.js $1 shots/w/$2-n- 20 2026-10-20 sqS
timeout 170 node tests/vw.js $1 shots/w/$2-w- 13 2026-12-22 sqS 'lake|96,36,3.14,.16,8'
