#!/bin/bash
# The three films of the App Store page for one device and one language, from the
# recordings to the finished files: appstore/filmy/sklep.sh <folder> <ip|pad> <en|pl|de|es|fr|it|pt|nl|tr|id>
# The finished films land in <folder>/film. podglad.json has the chosen moments of the match.
set -e
F=$1 D=$2 L=$3; cd "$(dirname "$0")/../.."; mkdir -p "$F/film"
if [ "$D" = pad ]; then export SIZE=1032x1376 VIDEO=1200x1600; else export SIZE=443x960 VIDEO=886x1920; fi
export JEZYK=$L CISZA=match32-chantScarves-0.mp3 PUCHAR=match65-titleWin-0.mp3
[ -e "ios/Web/sounds/$CISZA" ] || CISZA=match20-half-0.pcm
SHORT=1 node appstore/filmy/nagraj.cjs appstore/filmy/podglad.json "$F/$D-$L"
node appstore/filmy/kariera.cjs "$F/kar-$D-$L.mp4"
python3 appstore/filmy/sklep.py "$F" "$F/film" "$D" "$L"
echo "gotowe $D $L"
