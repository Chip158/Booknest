#!/bin/bash
D=/tmp/v21/landmarks2/tests/t1;C=/tmp/v21/tools/cam.js;O=/tmp/v21/landmarks2/shots/final-proof-
PC='postcard|h-44.5,-111|-50,15.6,-112.5|6,20,-72'
DIR=$D timeout 400 node $C ${O} 13 2026-10-20 390 844 'eval:__mocha.ferryPhase(.02)' "$PC" 'troll|112.5,-46|104.5,2.4,-44.5|122,3.6,-46' 'needle-feet|8.2,-65.5|9.8,2.2,-58.2|5,11,-72' 'ferry-piers|-58.5,42.5|-52.5,2.6,38|-95,4,46' 'pier|h-64,44|-62,2.4,40.5|-95,3.5,47' 'wheel|-58.5,20|-50,2.6,30|-80,13,14' 'lighthouse|-57.5,-93|-55,2.6,-82|-64,13,-104' 'conservatory|111,82|100.5,2.4,80|122,3.6,82' 'footprint|h-40.3,-114.4|-40.6,12.0,-114.7|6,24,-72'
DIR=$D timeout 300 node $C ${O}17- 17 2026-10-20 390 844 "$PC"
DIR=$D timeout 300 node $C ${O}20- 20 2026-10-20 390 844 "$PC"
