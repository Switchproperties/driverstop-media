#!/bin/bash
# bash render_reel.sh <vid> <seconds>: renders 4 chunks, 2 at a time, into scenes/<vid>_a..d.mp4
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g)
V=$1; L=$2
read A B C <<< $(python3 -c "L=$L; q=round(L/4*30)/30; print(round(q,4), round(2*q,4), round(3*q,4))")
node render.js scene $V a 0 $A & node render.js scene $V b $A $B & wait
node render.js scene $V c $B $C & node render.js scene $V d $C $L & wait
echo ALL_DONE $V
