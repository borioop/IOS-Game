#!/usr/bin/env bash
# All league tests. lands95 is split in four parts (PART=1/4 … 4/4).
set -e
for f in lands90 lands96 lands96b lands96c lands96d lands96e lands96f lands96g lands96h lands96i lands96j lands96k; do
  [ -f $f.test.mjs ] && node --test --test-reporter=tap $f.test.mjs 2>&1 | grep -E "^# (pass|fail)|^not ok" | sed "s/^/$f /"
done
for p in 1 2 3 4; do PART=$p/4 node --test --test-reporter=tap lands95.test.mjs 2>&1 | grep -E "^# (pass|fail)|^not ok" | sed "s/^/lands95-$p /"; done
