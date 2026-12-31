#!/bin/bash
cd "$(dirname "$0")"
export NODE_PATH=$(npm root -g)
node render.js scene pharm a 0 6.0 & node render.js scene pharm b 6.0 12.0 & wait
node render.js scene pharm c 12.0 18.0 & node render.js scene pharm d 18.0 23.8 & wait
echo ALL_DONE
