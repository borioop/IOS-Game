#!/usr/bin/env bash
# Builds the game pages from the sources (about 7 s). Run from the repository root.
# After changing words44.mjs or lang78/*.txt run `node lang78.mjs` first.
# Never run `node build-app.mjs --check`.
set -e
node build.mjs >/dev/null
node build-career.mjs >/dev/null
node build-app.mjs | tail -1
