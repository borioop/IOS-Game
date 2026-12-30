#!/bin/bash
# rozmiary-play.sh bez    : the captures of Google Play (9:16) without words, once for all languages (the man is Fox)
# rozmiary-play.sh pl en …: the ones with words or with the shirts of a country (about 5 minutes for each language; pl also has his name, Lis)
# The phone captures (zrzuty.sh) serve the rest and must exist. ONLY=<regexp> takes only some: ONLY='derby|wolny' ./rozmiary-play.sh de
# On a busy computer a capture can fail; the names of the missing ones stand in the last line: take them again with ONLY.
cd "$(dirname "$0")"; o=${ONLY:-.}; brak=; start=$(mktemp)
jest(){ [ "$1/$2.png" -nt $start ] || brak="$brak $1/$2"; }
mecz(){ [[ $2 =~ $o ]] || return; DPR=${3:-4} SIZE=$1 OUT=$d L=$j ./run.sh mecz-play.cjs play "^$2\$"; jest $d $2; }
ekran(){ [[ $1 =~ $o ]] || return; DPR=4 SIZE=510x956 OUT=$d L=$j ./run.sh ekrany.cjs "^$1"; for n in $2; do jest $d $n; done; }
for l in "$@"; do
 if [ $l = bez ]; then d=zrzuty/play; j=en; else d=zrzuty/play/$l; j=$l; fi; mkdir -p $d
 if [ $l = bez ]; then for n in slonce snieg ulewa; do mecz 440x760 pogoda-$n; done; mecz 440x560 snieg-gol; fi      # 04, 02
 if [ $l = bez ] || [ $l = pl ]; then mecz 440x760 pogoda-zachod; mecz 440x956 snieg-cel; fi                         # 04, 02
 [ $l = bez ] && continue
 mecz 440x512 snieg-dotyk; TOP45=36 mecz 440x628 wolny                                                               # 02, 03
 ekran edytor edytor; ekran derby "derby-przed derby-po"; mecz 440x956 zly 5; ekran decyzja decyzja-trzeci-gol       # 07, 08, 10
done
rm -f $start; [ -z "$brak" ] || { echo "no capture:$brak"; exit 1; }
