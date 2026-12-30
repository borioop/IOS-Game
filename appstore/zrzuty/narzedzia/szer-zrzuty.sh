#!/bin/bash
# szer-zrzuty.sh bez pl en …: the captures of the wide pictures (szerokie.cjs) in zrzuty/szer: bez = those without words, once
# for all languages, then the touch in every language (about 40 s for each)
cd "$(dirname "$0")"; export LIMIT=115
for l in "$@"; do
 if [ "$l" = bez ]; then
  OUT=zrzuty/szer DPR=5 ROOM=440x1500 ./run.sh szer-mecz.cjs szer radosc
  OUT=zrzuty/szer DPR=3 SIZE=440x784 TOP45=36 ROOM=700x1200 ./run.sh szer-mecz.cjs szer '^gol'
  N=-waski OUT=zrzuty/szer DPR=3 SIZE=440x784 TOP45=36 ROOM=440x1200 ./run.sh szer-mecz.cjs szer '^gol'
  OUT=zrzuty/szer DPR=3 SIZE=700x1200 ./run.sh szer-mecz.cjs szer '^cel'
  N=-waski OUT=zrzuty/szer DPR=3 SIZE=500x1200 ./run.sh szer-mecz.cjs szer '^cel'
 else
  L=$l OUT=zrzuty/szer/$l DPR=3 SIZE=500x1300 ./run.sh szer-mecz.cjs szer '^dotyk'
  L=$l N=-wysoki OUT=zrzuty/szer/$l DPR=3 SIZE=500x1560 ./run.sh szer-mecz.cjs szer '^dotyk'
  L=$l N=-wyzszy OUT=zrzuty/szer/$l DPR=3 SIZE=500x1900 ./run.sh szer-mecz.cjs szer '^dotyk'
 fi
done
