#!/usr/bin/env bash
# All unit tests except the long league tests (lands9*), 4 at a time.
# Results: one log per test in ${OUT:-/tmp/ot-unit}; the file `koniec` appears at the end.
# Summary: grep -h "^# fail" $OUT/*.log ; grep -l "^not ok" $OUT/*.log
OUT=${OUT:-/tmp/ot-unit}; mkdir -p "$OUT"; rm -f "$OUT"/*
ls *.test.mjs | grep -v "lands9" | xargs -P4 -I{} sh -c 'timeout 900 node --test --test-reporter=tap {} > '"$OUT"'/{}.log 2>&1'
echo koniec > "$OUT/koniec"
