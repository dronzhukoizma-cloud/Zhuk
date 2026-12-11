#!/bin/bash
# Збирає PoslednyayaStanciya.apk (для встановлення напряму) і LastStation.aab (для Google Play).
set -e
cd "$(dirname "$0")"
[ -f tools/android-36.jar ] && [ -d tools/bundletool ] && [ -x tools/aapt2 ] || tools/fetch.sh
AAPT2=tools/aapt2
AJ=tools/android-36.jar
rm -rf build && mkdir -p build/gen build/classes build/base
$AAPT2 compile --dir res -o build/res.zip
javac -source 8 -target 8 -nowarn -Xlint:-options -bootclasspath $AJ -classpath $AJ -d build/classes $(find src -name '*.java') 2>&1 | grep -v -e warning -e Picked || true
dalvik-exchange --dex --output=build/classes.dex build/classes
[ -f release.keystore ] || keytool -genkeypair -keystore release.keystore -alias station -keyalg RSA -keysize 2048 -validity 10000 -storepass laststation -keypass laststation -dname "CN=LastStation" >/dev/null 2>&1
# --- APK
$AAPT2 link -o build/unsigned.apk -I $AJ --manifest AndroidManifest.xml -A assets build/res.zip
(cd build && zip -q unsigned.apk classes.dex)
zipalign -f 4 build/unsigned.apk build/aligned.apk
apksigner sign --ks release.keystore --ks-pass pass:laststation --ks-key-alias station --out PoslednyayaStanciya.apk build/aligned.apk
apksigner verify PoslednyayaStanciya.apk
# --- AAB (Google Play)
$AAPT2 link --proto-format -o build/proto.zip -I $AJ --manifest AndroidManifest.xml -A assets build/res.zip
(cd build/base && unzip -q ../proto.zip && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp ../classes.dex dex/ && zip -q -r ../base.zip .)
java -cp "tools/bundletool/*" com.android.tools.build.bundletool.BundleToolMain build-bundle --modules=build/base.zip --output=build/app.aab --overwrite 2>&1 | grep -v Picked || true
jarsigner -sigalg SHA256withRSA -digestalg SHA-256 -keystore release.keystore -storepass laststation -keypass laststation -signedjar LastStation.aab build/app.aab station 2>&1 | grep -v -e Picked -e "^$" || true
ls -la PoslednyayaStanciya.apk LastStation.aab
