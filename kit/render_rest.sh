cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g)
node render.js scene resol b 6.133333 12.266667 & node render.js scene resol c 12.266667 18.4 & wait
node render.js scene resol d 18.4 24.6 & node render.js scene tea a 0 5.333333 & wait
node render.js scene tea b 5.333333 10.666667 & node render.js scene tea c 10.666667 16.0 & wait
node render.js scene tea d 16.0 21.4; echo ALL_DONE
