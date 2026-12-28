#!/bin/bash
# Signs what android.yml built. The key stays in a folder outside the repository.
#   bash android/sign.sh <folder with one-touch-upload.jks and haslo.txt> <folder with the build> <folder for the result>
# one-touch.aab goes to the testers in Google Play, one-touch.apk installs straight on a phone.
# one-touch-store.aab has real adverts: only for the release to everybody.
set -eu
key=$1 from=$2 out=$3; mkdir -p "$out"
aab=$(find "$from" -name app-release.aab | head -1); apk=$(find "$from" -name app-release-unsigned.apk | head -1); map=$(find "$from" -name mapping.txt | head -1)
# The password goes through the environment of this one command, never through its arguments.
export ONE_TOUCH_KEY; ONE_TOUCH_KEY=$(cat "$key/haslo.txt")
cp "$aab" "$out/one-touch.aab"
jarsigner -keystore "$key/one-touch-upload.jks" -storepass:env ONE_TOUCH_KEY -sigalg SHA256withRSA -digestalg SHA-256 "$out/one-touch.aab" upload > /dev/null
jarsigner -verify "$out/one-touch.aab" | grep -m1 "jar verified"
store=$(find "$from" -name app-store.aab | head -1)
if [ -n "$store" ]; then
  cp "$store" "$out/one-touch-store.aab"
  jarsigner -keystore "$key/one-touch-upload.jks" -storepass:env ONE_TOUCH_KEY -sigalg SHA256withRSA -digestalg SHA-256 "$out/one-touch-store.aab" upload > /dev/null
  jarsigner -verify "$out/one-touch-store.aab" | grep -m1 "jar verified"
fi
if [ -n "$apk" ]; then
  zipalign -f -P 16 4 "$apk" "$out/one-touch.apk" 2> /dev/null || zipalign -f -p 4 "$apk" "$out/one-touch.apk"
  apksigner sign --ks "$key/one-touch-upload.jks" --ks-key-alias upload --ks-pass env:ONE_TOUCH_KEY "$out/one-touch.apk"
  apksigner verify --print-certs "$out/one-touch.apk" 2> /dev/null | grep -m1 SHA-1
fi
[ -z "$map" ] || cp "$map" "$out/mapping.txt"
ls -la "$out"
