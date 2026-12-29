#!/bin/bash
# Installs the test build on a running emulator and plays a moment of the game.
#   android/emulator.sh <folder for pictures> phone|weak|tablet|old
set -u
out=$1 kind=$2 app=pl.borioop.onetouch.test main=pl.borioop.onetouch.test/pl.borioop.onetouch.MainActivity
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$out"
# An emulator that has died would keep adb waiting for ever.
adb() { timeout 100 "$ANDROID_HOME/platform-tools/adb" "$@"; }
gone() { [ "$(timeout 10 "$ANDROID_HOME/platform-tools/adb" get-state 2> /dev/null)" = device ] && return 1
  { echo "BŁĄD: emulator zniknął"; pgrep -a qemu | cut -c1-120; tail -40 emulator.txt | cut -c1-300; sudo dmesg | tail -15; free -m; } >&2; exit 1; }
fail() { gone; echo "BŁĄD: $*"; adb logcat -d | grep -iE "onetouch|FATAL|chromium|AndroidRuntime" | tail -80 | cut -c1-300; shot fail; exit 1; }
# A picture for the artifact and a small one in the log, which is easier to reach.
shot() {
  adb exec-out screencap -p > "$out/$kind-$1.png"
  python3 - "$out/$kind-$1.png" <<'P'
import sys,base64,io
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB');i.thumbnail((900,900));b=io.BytesIO();i.save(b,'JPEG',quality=55)
t=base64.b64encode(b.getvalue()).decode();print('SCREEN',sys.argv[1].split('/')[-1]);[print(t[n:n+4000]) for n in range(0,len(t),4000)];print('SCREEN END')
P
}
start() { adb shell am start -W -n $main | grep -E "TotalTime|Error|LaunchState"; }
stop() { adb shell am force-stop $app; }
# Puts a file into the folder of the game.
give() { adb push "$1" /data/local/tmp/$2 > /dev/null; adb shell "chmod 644 /data/local/tmp/$2; run-as $app sh -c 'mkdir -p files; cp /data/local/tmp/$2 files/$2'"; }
heard() { for i in $(seq "$2"); do adb logcat -d -s OneTouch:V | grep -m1 "$1" && return 0; [ $((i % 5)) = 0 ] && gone; sleep 1; done; return 1; }

adb install -r -g "$here/app/build/outputs/apk/debug/app-debug.apk" || exit 1
adb shell settings put global window_animation_scale 1; adb shell settings put secure immersive_mode_confirmations confirmed
adb shell dumpsys webviewupdate | grep -i "current webview" | head -1

if [ "$kind" = old ]; then
  # The oldest Android the game installs on: it has to open and ask for a newer WebView.
  start; sleep 12; shot start
  for i in $(seq 12); do
    adb shell uiautomator dump /data/local/tmp/ui.xml > /dev/null 2>&1; adb exec-out cat /data/local/tmp/ui.xml > ui.xml
    grep -q "WebView" ui.xml && break; sleep 2
  done
  grep -o 'text="[^"]\+"' ui.xml | head; grep -q "WebView" ui.xml || fail "brak prośby o nowszy WebView"
  sleep 2; shot start2
  adb logcat -d | grep -A25 "FATAL EXCEPTION" | grep -A25 onetouch && fail "gra zamknęła się"
  adb shell pidof $app > /dev/null || fail "gra nie działa"
  node "$here/../ios/cards.mjs" > cards.json; give cards.json cards.json
  adb shell am broadcast -n $app/pl.borioop.onetouch.Cards > /dev/null; heard "GAME_WIDGET" 40 | grep -q ok || fail "widżet"
  exit 0
fi

if [ "$kind" = tablet ]; then adb shell wm size 1600x2560; adb shell wm density 320; sleep 5; fi
adb logcat -c; start
sleep 6; shot launch
stop

# The widget, drawn from real careers.
node "$here/../ios/cards.mjs" > cards.json; give cards.json cards.json
adb shell am broadcast -n $app/pl.borioop.onetouch.Cards > /dev/null
heard "GAME_WIDGET" 60 | grep -q ok || fail "widżet"
adb exec-out run-as $app cat files/widget.png > "$out/$kind-widget.png"
adb logcat -d -s OneTouch:V | grep GAME_WORDS

give "$here/check.js" check.js
for run in 1 2; do
  adb logcat -c; start
  heard "GAME_CHECK" 240 > /dev/null || fail "gra milczy"
  sleep 1; adb logcat -d -s OneTouch:V | sed 's/.*OneTouch: //' | cut -c1-3000
  shot match$run
  adb logcat -d -s OneTouch:V | grep -q "GAME_CHECK failed" && fail "sprawdzian"
  adb shell dumpsys meminfo $app | grep -E "TOTAL PSS|TOTAL:" | head -1
  # What Google Play counts from February 2027: anonymous memory and swap, the app and its page.
  for one in $(adb shell ps -A -o PID,NAME | grep -E "onetouch|sandboxed_process|SandboxedProcess" | awk '{print $1}'); do
    adb shell "su 0 cat /proc/$one/status 2>/dev/null || cat /proc/$one/status 2>/dev/null" | awk '/^Name|^RssAnon|^VmSwap/{printf "%s ",$2}END{print ""}' | awk '{printf "PAMIEC %s %d MB\n",$1,($2+$3)/1024}'
  done
  adb shell cat /proc/meminfo | grep -E "MemTotal|MemAvailable" | awk '{printf "%s %d MB\n",$1,$2/1024}'
  echo "emulator: $(ps -eo rss,comm | awk '/qemu/{s+=$1}END{print int(s/1024)}') MB"
  [ $run = 1 ] && stop
done
adb logcat -d -s OneTouch:V | grep -qE 'runsBefore[^,]*[1-9]' || fail "zapis nie przetrwał"

# Back during a match: a warning first, then the game leaves and stays alive.
adb shell run-as $app rm files/check.js
adb shell input keyevent BACK; sleep 1; shot back
adb shell dumpsys activity activities | grep -E "ResumedActivity" | head -2 | grep -q onetouch || fail "Wstecz zamknął mecz od razu"
# The picture took longer than the warning counts, so both presses come again, together:
# in one call, because on a busy emulator each call alone can outlast the warning.
# Starting `input` twice can still take longer than the 2.5 seconds, then the game rightly
# warns again: three tries, and the game has to leave in one of them.
gone=
for i in 1 2 3; do
  sleep 3; adb shell 'input keyevent BACK; sleep 0.5; input keyevent BACK'; sleep 6
  adb shell dumpsys activity activities | grep -E "ResumedActivity" | head -2 | grep -q onetouch || { gone=1; break; }
done
[ -n "$gone" ] || fail "drugie Wstecz nie wyszło z gry"
adb shell pidof $app > /dev/null || fail "gra zamknęła się po wyjściu"

# The reminder comes while the game is away.
got=; for i in $(seq 100); do adb shell dumpsys notification --noredact 2>/dev/null | grep -q "Zażółć" && { got=1; break; }; sleep 2; done
[ -n "$got" ] || { adb shell dumpsys alarm | grep -A6 onetouch | head -40; fail "brak przypomnienia"; }
adb shell cmd statusbar expand-notifications; sleep 2; shot reminder; adb shell cmd statusbar collapse; sleep 1

# The same match is there after coming back, after turning and after Android takes the page away.
start; sleep 3; shot return
if [ "$kind" = tablet ]; then
  adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; sleep 4; shot turned
fi
adb logcat -c
page=$(adb shell ps -A -o PID,NAME | grep -i "webview.*sandboxed\|webview_zygote.*sandboxed\|SandboxedProcess" | awk '{print $1}' | head -1)
if [ -n "$page" ] && adb root > /dev/null 2>&1; then
  adb wait-for-device; sleep 2; adb shell kill -9 $page; sleep 12; shot crash
  adb shell pidof $app > /dev/null || fail "gra nie podniosła się po awarii strony"
  adb logcat -d -s OneTouch:V | grep "page gone" || echo "strona nie padła"
fi
adb logcat -d | grep -A25 "FATAL EXCEPTION" | grep -A25 onetouch && fail "gra zamknęła się"
if [ "$kind" = phone ]; then
  # The version for the shop, signed with a key made for this one moment.
  apks=$here/app/build/outputs/apk/release; tools=$(ls -d "$ANDROID_HOME"/build-tools/3[5-9].* | tail -1)
  keytool -genkeypair -keystore once.jks -storepass onetouch -alias once -keyalg RSA -validity 2 -dname CN=once 2> /dev/null
  "$tools/zipalign" -f -P 16 4 "$apks/app-release-unsigned.apk" shop.apk && "$tools/apksigner" sign --ks once.jks --ks-pass pass:onetouch shop.apk || fail "podpis wersji do sklepu"
  stop; adb install -r -g shop.apk || fail "wersja do sklepu się nie instaluje"
  adb logcat -c; adb shell am start -W -n pl.borioop.onetouch/pl.borioop.onetouch.MainActivity | grep -E "TotalTime|Error"
  sleep 8; shot shop1; adb shell input tap 540 2215; sleep 4; shot shop2
  adb logcat -d | grep -A25 "FATAL EXCEPTION" | grep -A25 onetouch && fail "wersja do sklepu zamknęła się"
  adb shell pidof pl.borioop.onetouch > /dev/null || fail "wersja do sklepu nie działa"
fi
echo "DOBRZE $kind"
