#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$ROOT_DIR/mobile-app"
ANDROID_DIR="$APP_DIR/android"
APK_SOURCE="$ANDROID_DIR/app/build/outputs/apk/release/app-release.apk"
APK_DEST="$HOME/Desktop/Care-Associate.apk"

if [[ ! -d "$APP_DIR/node_modules" ]]; then
  echo "Installing mobile dependencies from the committed lockfile..."
  (cd "$APP_DIR" && npm ci)
fi

if [[ ! -f "$ANDROID_DIR/gradlew" ]]; then
  echo "Generating the Android project from the committed Expo configuration..."
  (cd "$APP_DIR" && npx expo prebuild --platform android --no-install)
fi

echo "Applying the repository's Expo autolinking fix..."
(cd "$APP_DIR" && node scripts/fix-android-autolinking.cjs)

echo "Building the release APK..."
(cd "$ANDROID_DIR" && ./gradlew assembleRelease)

if [[ ! -f "$APK_SOURCE" ]]; then
  echo "Build completed but the expected APK was not found: $APK_SOURCE" >&2
  exit 1
fi

mkdir -p "$HOME/Desktop"
cp "$APK_SOURCE" "$APK_DEST"
echo "APK ready: $APK_DEST"
