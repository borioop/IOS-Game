#!/bin/bash
# rozmiary-pad-duo.sh pl en …: every capture that the pictures for the tablet (PAD=1) and for the open phone (DUO=1) need in
#                              their own shape, for these languages; the phone captures (zrzuty.sh) serve the rest
# rozmiary-pad-duo.sh bez    : the ones without words, once for all languages
# ONLY=<regexp> takes only some of them. Captures of the two sizes that are the same are copied.
cd "$(dirname "$0")"; o=${ONLY:-.}; export LIMIT=${LIMIT:-590}
mecz(){ [[ $2 =~ $o ]] && OUT=$1 SIZE=$3 DPR=$4 ./run.sh mecz-pad.cjs $5 "^$2\$"; }      # folder, name, size, dots, plan
ekrany(){ [[ $2 =~ $o ]] && OUT=$1 SIZE=$3 DPR=$4 ./run.sh ekrany-pad.cjs "^$2"; }        # folder, name, size, dots
kopia(){ mkdir -p "$2"; for n in "${@:3}"; do [[ $n =~ $o ]] && cp $1/$n.png $1/$n.json $2/; done; }
for l in "$@"; do export L=$l; p=zrzuty/pad/$l d=zrzuty/duo/$l
 if [ $l = bez ]; then unset L; p=zrzuty/pad d=zrzuty/duo
  for n in slonce snieg ulewa; do mecz $p pogoda-$n 800x1000 3 bez; mecz $d pogoda-$n 670x920 3 bez; done          # 04
  for n in mlody-skrzyzowane kadra-skrzyzowane; do [[ $n =~ $o ]] && OUT=$p DPR=7.5 POZA=skrzyzowane ./run.sh mecz.cjs bez "^$n\$"; done
  kopia $p $d mlody-skrzyzowane kadra-skrzyzowane                                                                          # 06, the phone scene with more dots
  continue; fi
 mecz $p dotyk 800x1000 3 slowa; kopia $p $d dotyk                                                                          # 01
 mecz $p pogoda-zachod 800x1000 3 bez; mecz $d pogoda-zachod 670x920 3 bez                                                # 04, his name on the shirt
 TOP45=38 mecz $p wolny 510x539 4.1 szerokie; TOP45=40 mecz $d wolny 510x572 4 szerokie                                  # 03 (the match is 510 points wide at most)
 mecz $p glowka 800x780 3 szerokie; kopia $p $d glowka                                                                      # 05
 ekrany $p edytor 720x1000 3; ekrany $d edytor 690x951 3                                                                   # 07
 ekrany $p derby 740x1000 3; ekrany $d derby 690x951 3                                                                      # 08
 ekrany $p koszulki 680x1000 4; ekrany $d koszulki 640x951 4                                                                # 09 (up to 683 points the shirts stand three in a row)
 ekrany $p decyzja 320x900 4; kopia $p $d decyzja-trzeci-gol                                                                # 10
done
