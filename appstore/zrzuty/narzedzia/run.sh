#!/bin/bash
# run.sh <script> [args]: a browser script with the right modules, two minutes at most
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g)
exec nice -n 5 timeout ${LIMIT:-590} node "$@"
