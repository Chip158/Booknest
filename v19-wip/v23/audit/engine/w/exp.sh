#!/bin/bash
# exp.sh DIRA DIRB OUT names.. : what comes out of the speaker, as mp3, before and after
A=$1;B=$2;O=$3;shift 3;mkdir -p $O;for n in "$@";do for w in before after;do D=$A;[ $w = after ]&&D=$B;[ -f $D/$n.f32 ]&&ffmpeg -v error -y -f f32le -ar 44100 -ac 10 -i $D/$n.f32 -af "pan=stereo|c0=c0|c1=c1,atrim=start=1" -b:a 160k $O/$n-$w.mp3;done;done;ls -la $O | awk '{print $5,$9}'
