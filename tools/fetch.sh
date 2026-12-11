#!/bin/bash
# Завантажує інструменти збірки (не комітяться): android.jar API 36 і bundletool з залежностями.
set -e
cd "$(dirname "$0")"
M=https://repo1.maven.org/maven2; G=https://dl.google.com/dl/android/maven2
if [ ! -f android-36.jar ]; then
  curl -sSfL -o /tmp/p36.zip https://dl.google.com/android/repository/platform-36_r02.zip
  unzip -q -o -j /tmp/p36.zip 'android-36/android.jar' -d . && mv android.jar android-36.jar && rm /tmp/p36.zip
fi
if [ ! -x aapt2 ]; then V=9.5.3-16666295; curl -sSfL -o /tmp/aapt2.jar $G/com/android/tools/build/aapt2/$V/aapt2-$V-linux.jar && unzip -q -o /tmp/aapt2.jar aapt2 -d . && chmod +x aapt2; fi
mkdir -p bundletool && cd bundletool
get(){ [ -f "$(basename $2)" ] || curl -sSfL --retry 4 --retry-delay 3 -o "$(basename $2)" "$1/$2"; }
get $G com/android/tools/build/bundletool/1.18.3/bundletool-1.18.3.jar
get $G com/android/tools/build/aapt2-proto/7.3.0-alpha07-8248216/aapt2-proto-7.3.0-alpha07-8248216.jar
get $M com/google/auto/value/auto-value-annotations/1.6.2/auto-value-annotations-1.6.2.jar
get $M com/google/errorprone/error_prone_annotations/2.3.1/error_prone_annotations-2.3.1.jar
get $M com/google/guava/guava/32.0.1-jre/guava-32.0.1-jre.jar
get $M com/google/guava/failureaccess/1.0.1/failureaccess-1.0.1.jar
get $M com/google/protobuf/protobuf-java/3.22.3/protobuf-java-3.22.3.jar
get $M com/google/protobuf/protobuf-java-util/3.22.3/protobuf-java-util-3.22.3.jar
get $M com/google/code/gson/gson/2.10.1/gson-2.10.1.jar
get $M com/google/dagger/dagger/2.28.3/dagger-2.28.3.jar
get $M javax/inject/javax.inject/1/javax.inject-1.jar
get $M org/bitbucket/b_c/jose4j/0.9.5/jose4j-0.9.5.jar
get $M org/slf4j/slf4j-api/1.7.30/slf4j-api-1.7.30.jar
echo tools ok
