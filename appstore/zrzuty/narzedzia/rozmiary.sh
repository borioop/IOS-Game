#!/bin/bash
# rozmiary.sh pl en …: the ball of 01 on a wide screen, for the tablet and the open phone, in these languages.
# The shape (800x1000) belongs to uklad/wspolne-pad-duo.cjs, so the work is done by rozmiary-pad-duo.sh, which also takes
# everything else in another shape, the weather without words too (rozmiary-pad-duo.sh bez). Google Play: rozmiary-play.sh.
cd "$(dirname "$0")"; ONLY='^dotyk$' ./rozmiary-pad-duo.sh "$@"
