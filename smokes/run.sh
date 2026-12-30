#!/bin/bash
# run.sh <this part> <number of parts>: one check after another; one that fails is run again.
part=$1; parts=$2; mkdir -p log; bad=0; : > log/result.txt
if grep -qx all smokes/run.txt; then list=$(ls *smoke.cjs); else list=$(grep -v '^#' smokes/run.txt | sed 's/$/-smoke.cjs/;s/^smoke-smoke/smoke/'); fi
python3 -m http.server 8080 >/dev/null 2>&1 & web=$!
i=0
for f in $list; do
 [ $((i++ % parts)) = "$part" ] || continue
 for try in 1 2; do
  t=$(date +%s); timeout 420 node --require ./smokes/chrome.cjs "$f" > "log/$f.$try.log" 2>&1; r=$?
  echo "$r $f try $try $(( $(date +%s) - t ))s" | tee -a log/result.txt
  [ $r = 0 ] && break
  echo "::group::$f"; tail -c 3000 "log/$f.$try.log"; echo "::endgroup::"
 done
 [ $r = 0 ] || bad=1
done
kill $web; exit $bad
