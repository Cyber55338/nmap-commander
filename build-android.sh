#!/bin/bash
set -e

echo "=== Nmap Commander Android Build Script ==="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "Checking prerequisites..."

if ! command -v node >/dev/null 2>&1; then
    echo -e "${RED}ERROR: Node.js is required${NC}"
    echo "Install: https://nodejs.org/"
    exit 1
fi

if ! command -v java >/dev/null 2>&1; then
    echo -e "${RED}ERROR: Java is required${NC}"
    echo "Install Java 17: https://adoptium.net/"
    exit 1
fi

# Verify Java version
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | cut -d'.' -f1)
echo "Found Java version: $JAVA_VERSION"

if [ "$JAVA_VERSION" != "17" ]; then
    echo -e "${YELLOW}WARNING: Java 17 is recommended, you have Java $JAVA_VERSION${NC}"
    echo "The build may still work with Java 21"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check Android SDK
if [ -z "$ANDROID_HOME" ] && [ -z "$ANDROID_SDK_ROOT" ]; then
    echo -e "${YELLOW}WARNING: ANDROID_HOME not set${NC}"
    echo "Please set ANDROID_HOME environment variable"
    echo "Example: export ANDROID_HOME=/path/to/android-sdk"
    exit 1
fi

echo -e "${GREEN}All prerequisites met!${NC}"
echo ""

# Install dependencies
echo "Installing Node.js dependencies..."
npm install

# Run Expo prebuild
echo ""
echo "Running Expo prebuild for Android..."
npx expo prebuild --platform android --clean

# Build APK
echo ""
echo "Building APK (this may take several minutes)..."
cd android

# Create local.properties if needed
if [ ! -f "local.properties" ]; then
    echo "Creating local.properties..."
    echo "sdk.dir=${ANDROID_HOME:-$ANDROID_SDK_ROOT}" > local.properties
fi

# Build with Gradle
echo "Running Gradle assembleDebug..."
./gradlew assembleDebug --no-daemon

# Check for APK
APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
if [ -f "$APK_PATH" ]; then
    # Copy to project root
    cp "$APK_PATH" ../nmap-commander-debug.apk

    echo ""
    echo -e "${GREEN}=== BUILD SUCCESS! ===${NC}"
    echo ""
    echo "APK Location: $(pwd)/../nmap-commander-debug.apk"
    echo "APK Size: $(du -h ../nmap-commander-debug.apk | cut -f1)"
    echo ""
    echo "To install on device:"
    echo "  adb install ../nmap-commander-debug.apk"
    echo ""
    echo "Or copy to device and install manually:"
    echo "  cp ../nmap-commander-debug.apk /path/to/phone/"
    echo ""
else
    echo -e "${RED}ERROR: APK not found at $APK_PATH${NC}"
    echo "Build may have failed. Check the output above for errors."
    exit 1
fi
