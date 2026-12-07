#!/bin/bash
set -e
cd "$(dirname "$0")"
AJ=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf build && mkdir -p build/gen build/classes
aapt package -f -m -J build/gen -M AndroidManifest.xml -S res -I $AJ
javac -source 8 -target 8 -nowarn -bootclasspath $AJ -classpath $AJ -d build/classes $(find src build/gen -name '*.java') 2>&1 | grep -v warning || true
dalvik-exchange --dex --output=build/classes.dex build/classes
aapt package -f -M AndroidManifest.xml -S res -A assets -I $AJ -F build/unsigned.apk
(cd build && aapt add unsigned.apk classes.dex >/dev/null)
zipalign -f 4 build/unsigned.apk build/aligned.apk
[ -f release.keystore ] || keytool -genkeypair -keystore release.keystore -alias station -keyalg RSA -keysize 2048 -validity 10000 -storepass laststation -keypass laststation -dname "CN=LastStation" >/dev/null 2>&1
apksigner sign --ks release.keystore --ks-pass pass:laststation --ks-key-alias station --out PoslednyayaStanciya.apk build/aligned.apk
apksigner verify -v PoslednyayaStanciya.apk | head -5
ls -la PoslednyayaStanciya.apk
