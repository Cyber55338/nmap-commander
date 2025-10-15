# Building Nmap Commander APK

## Issue Summary
Building the APK on Android/Termux is blocked by Java version requirements. Gradle requires Java 17, but Termux only provides Java 21. This is a fundamental incompatibility with the Android/Termux environment.

## Working Solutions

### Option 1: Build on Linux/Mac (RECOMMENDED)

#### Prerequisites
- Linux (Ubuntu 20.04+) or macOS
- Node.js 18+
- Java JDK 17
- Android SDK with Build Tools 36.0.0

#### Automated Build Script

Save as `build-android.sh`:

```bash
#!/bin/bash
set -e

echo "=== Nmap Commander Android Build Script ==="

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Node.js is required"; exit 1; }
command -v java >/dev/null 2>&1 || { echo "Java is required"; exit 1; }

# Verify Java version
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | cut -d'.' -f1)
if [ "$JAVA_VERSION" != "17" ]; then
    echo "Warning: Java 17 is required, you have Java $JAVA_VERSION"
    echo "Install Java 17: sudo apt install openjdk-17-jdk"
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Run Expo prebuild
echo "Running Expo prebuild..."
npx expo prebuild --platform android --clean

# Build APK
echo "Building APK..."
cd android
./gradlew assembleDebug --no-daemon

# Copy APK
APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
if [ -f "$APK_PATH" ]; then
    cp "$APK_PATH" ../nmap-commander-debug.apk
    echo ""
    echo "===  SUCCESS! ==="
    echo "APK built successfully!"
    echo "Location: $(pwd)/../nmap-commander-debug.apk"
    echo "Size: $(du -h ../nmap-commander-debug.apk | cut -f1)"
else
    echo "ERROR: APK not found at $APK_PATH"
    exit 1
fi
```

Make executable: `chmod +x build-android.sh`

Run: `./build-android.sh`

### Option 2: Build with Docker (CROSS-PLATFORM)

#### Dockerfile

Save as `Dockerfile.android`:

```dockerfile
FROM ubuntu:22.04

# Install dependencies
RUN apt-get update && apt-get install -y \\
    curl \\
    git \\
    openjdk-17-jdk \\
    wget \\
    unzip \\
    && rm -rf /var/lib/apt/lists/*

# Install Node.js 18
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \\
    && apt-get install -y nodejs

# Install Android SDK
ENV ANDROID_HOME=/opt/android-sdk
ENV ANDROID_SDK_ROOT=/opt/android-sdk
RUN mkdir -p ${ANDROID_HOME}/cmdline-tools \\
    && cd ${ANDROID_HOME}/cmdline-tools \\
    && wget -q https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip \\
    && unzip commandlinetools-linux-11076708_latest.zip \\
    && rm commandlinetools-linux-11076708_latest.zip \\
    && mv cmdline-tools latest

# Install Android SDK components
RUN yes | ${ANDROID_HOME}/cmdline-tools/latest/bin/sdkmanager --licenses \\
    && ${ANDROID_HOME}/cmdline-tools/latest/bin/sdkmanager \\
    "platform-tools" \\
    "platforms;android-36" \\
    "build-tools;36.0.0" \\
    "ndk;27.1.12297006"

ENV PATH="${PATH}:${ANDROID_HOME}/platform-tools:${ANDROID_HOME}/cmdline-tools/latest/bin"

WORKDIR /app

# Copy project
COPY package*.json ./
RUN npm install

COPY . .

# Build
RUN npx expo prebuild --platform android --clean \\
    && cd android \\
    && ./gradlew assembleDebug --no-daemon \\
    && cp app/build/outputs/apk/debug/app-debug.apk /app/nmap-commander.apk

# Output
CMD ["cp", "/app/nmap-commander.apk", "/output/nmap-commander.apk"]
```

#### Build with Docker

```bash
# Build Docker image
docker build -f Dockerfile.android -t nmap-commander-builder .

# Run build
docker run --rm -v $(pwd)/output:/output nmap-commander-builder

# APK will be in ./output/nmap-commander.apk
```

### Option 3: GitHub Actions (AUTOMATED)

Save as `.github/workflows/build-android.yml`:

```yaml
name: Build Android APK

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - name: Checkout code
      uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Setup Java 17
      uses: actions/setup-java@v3
      with:
        distribution: 'temurin'
        java-version: '17'

    - name: Setup Android SDK
      uses: android-actions/setup-android@v2

    - name: Install dependencies
      run: npm ci

    - name: Run Expo prebuild
      run: npx expo prebuild --platform android --clean

    - name: Build APK
      run: |
        cd android
        ./gradlew assembleDebug --no-daemon

    - name: Upload APK
      uses: actions/upload-artifact@v3
      with:
        name: nmap-commander-debug
        path: android/app/build/outputs/apk/debug/app-debug.apk

    - name: Get APK info
      run: |
        APK_SIZE=$(du -h android/app/build/outputs/apk/debug/app-debug.apk | cut -f1)
        echo "APK Size: $APK_SIZE"
```

After pushing to GitHub, go to Actions tab to download the built APK.

### Option 4: Expo EAS Build (CLOUD)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK
eas build --platform android --profile preview
```

The APK will be available for download from the Expo website.

### Option 5: Manual Build on Desktop Linux

```bash
# 1. Install prerequisites (Ubuntu/Debian)
sudo apt update
sudo apt install -y openjdk-17-jdk nodejs npm git

# 2. Install Android SDK
wget https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
unzip commandlinetools-linux-11076708_latest.zip -d ~/android-sdk/cmdline-tools
cd ~/android-sdk/cmdline-tools && mv cmdline-tools latest

# 3. Set environment variables
export ANDROID_HOME=~/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools

# 4. Install SDK components
sdkmanager "platform-tools" "platforms;android-36" "build-tools;36.0.0" "ndk;27.1.12297006"

# 5. Clone and build
git clone <your-repo>
cd nmap-commander
npm install
npx expo prebuild --platform android --clean
cd android
./gradlew assembleDebug

# APK will be at: android/app/build/outputs/apk/debug/app-debug.apk
```

## Build Output

Expected APK location: `android/app/build/outputs/apk/debug/app-debug.apk`
Expected APK size: 30-50MB

## Troubleshooting

### Java Version Mismatch
```bash
# Check Java version
java -version

# Install Java 17 (Ubuntu)
sudo apt install openjdk-17-jdk

# Set Java 17 as default
sudo update-alternatives --config java
```

### Gradle Daemon Issues
```bash
# Kill all Gradle daemons
./gradlew --stop

# Clear Gradle cache
rm -rf ~/.gradle/caches/
```

### NDK Issues
```bash
# Ensure NDK is installed
sdkmanager "ndk;27.1.12297006"
```

## Testing the APK

```bash
# Install via ADB
adb install nmap-commander-debug.apk

# Or transfer to device
# Method 1: USB
cp nmap-commander-debug.apk /path/to/phone/

# Method 2: Cloud
# Upload to Google Drive, Dropbox, etc.
```

## Why Termux Build Fails

1. **Java Version Incompatibility**: Termux provides Java 21, Gradle requires Java 17
2. **Toolchain System**: Gradle uses a toolchain system that strictly enforces Java 17
3. **No Downgrade Path**: Cannot install Java 17 on Termux
4. **SystemInfo Service**: Additional Android-specific restrictions

## Recommended Approach

For the fastest and most reliable build:

1. **Quick**: Use GitHub Actions (push code, get APK)
2. **Local**: Use Docker (works on any OS)
3. **Cloud**: Use Expo EAS Build (official cloud build)
4. **Desktop**: Build on Ubuntu/Mac with script

All approaches produce identical APKs.
