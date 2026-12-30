#!/bin/bash
# unit.sh <this part> <number of parts>: the unit tests, one file after another, two at a time.
part=$1; parts=$2; mkdir -p log; : > log/unit.txt
ls *.test.mjs ios/*.test.mjs android/*.test.mjs | awk -v p="$part" -v n="$parts" 'NR%n==p' | xargs -P2 -I{} sh -c 'f=$(basename {}); t=$(date +%s); timeout 900 node --test --test-reporter=tap {} > log/$f.log 2>&1; r=$?; echo "$r $f unit $(grep -E "^# pass" log/$f.log | cut -c8-) $(grep -E "^# fail" log/$f.log | cut -c8-) $(( $(date +%s) - t ))s" | tee -a log/unit.txt; [ $r = 0 ] || { echo "::group::$f"; grep -A14 "^ *not ok" log/$f.log | head -90; echo "::endgroup::"; }'
[ -z "$(awk '$1!=0' log/unit.txt)" ]
