#!/bin/bash
# zrzuty.sh pl en …: all captures of the phone pictures for these languages (about 6 minutes for each)
# zrzuty.sh bez    : the ones without words, once for all languages
cd "$(dirname "$0")"
for l in "$@"; do
 if [ "$l" = bez ]; then DPR=4 ./run.sh mecz.cjs bez '^pogoda'; DPR=6 POZA=skrzyzowane ./run.sh mecz.cjs bez '^(mlody|kadra|styl)'; continue; fi
 export L=$l
 DPR=6 ./run.sh mecz.cjs slowa '^(radosc|zly)'
 DPR=5 ./run.sh mecz.cjs slowa '^(drybling|obrona)'
 DPR=4 ./run.sh mecz.cjs slowa '^(dotyk|snieg|snieg-gol|glowka)$'
 DPR=4 OUT=zrzuty/$l ./run.sh mecz.cjs bez '^pogoda-zachod' # his name is on the shirt
 DPR=4 SIZE=440x784 TOP45=36 AT=.12 ./run.sh mecz.cjs caly
 DPR=4 ./run.sh ekrany.cjs '^(edytor|derby|decyzja)'
 DPR=4 SIZE=440x1200 ./run.sh ekrany.cjs koszulki
done
