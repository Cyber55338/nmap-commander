# Quick Build Guide - Nmap Commander APK

## TL;DR - Fastest Methods

### Method 1: GitHub Actions (No Setup Required)
```bash
# 1. Push code to GitHub
git add .
git commit -m "Ready to build"
git push origin main

# 2. Go to GitHub Actions tab
# 3. Download APK from artifacts
```
**Time: 5-10 minutes | Difficulty: Easy**

### Method 2: Docker (Works on Any OS)
```bash
# Build image (one time)
docker build -f Dockerfile.android -t nmap-commander-builder .

# Get APK
docker run --rm -v $(pwd)/output:/output nmap-commander-builder sh -c "cp /nmap-commander.apk /output/"

# APK is in ./output/nmap-commander.apk
```
**Time: 15-20 minutes (first time) | Difficulty: Medium**

### Method 3: Linux/Mac with Script
```bash
# Install Java 17
sudo apt install openjdk-17-jdk  # Ubuntu/Debian
brew install openjdk@17           # macOS

# Run build script
./build-android.sh

# APK is at ./nmap-commander-debug.apk
```
**Time: 10-15 minutes | Difficulty: Medium**

### Method 4: Expo EAS Build (Cloud)
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```
**Time: 10-20 minutes | Difficulty: Easy | Cost: Free tier available**

## Why Can't I Build on Termux?

**Short Answer:** Java version mismatch - Termux has Java 21, Gradle needs Java 17.

**Long Answer:**
- React Native/Expo Android builds require Java 17 specifically
- Termux only supports Java 21 (latest)
- Gradle's toolchain system strictly enforces Java 17
- No downgrade path available on Termux
- This is a limitation of the Termux environment, not the app

## Prerequisites by Method

### GitHub Actions
- GitHub account
- Git repository

### Docker
- Docker installed
- 5GB free disk space

### Linux/Mac
- Ubuntu 20.04+ or macOS
- Java 17 JDK
- Android SDK
- Node.js 18+

### Expo EAS
- Expo account (free)
- Internet connection

## Build Outputs

All methods produce the same APK:
- **Name:** app-debug.apk (or nmap-commander-debug.apk)
- **Size:** ~30-50MB
- **Architecture:** Universal (arm64, arm, x86, x86_64)
- **Min SDK:** Android 7.0 (API 24)
- **Target SDK:** Android 14 (API 36)

## Installation

### Via ADB (Developer)
```bash
adb install nmap-commander-debug.apk
```

### Via File Transfer
1. Copy APK to phone (USB, cloud, etc.)
2. Enable "Unknown Sources" in Settings
3. Tap APK file to install

### Via QR Code
1. Upload APK to cloud storage
2. Generate QR code for download link
3. Scan on phone and install

## Troubleshooting

### "Java 17 not found"
```bash
# Ubuntu/Debian
sudo apt install openjdk-17-jdk
sudo update-alternatives --config java

# macOS
brew install openjdk@17
```

### "ANDROID_HOME not set"
```bash
# Linux/Mac
export ANDROID_HOME=~/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Add to ~/.bashrc or ~/.zshrc for persistence
```

### "Gradle daemon failed"
```bash
cd android
./gradlew --stop
rm -rf ~/.gradle/caches/
./gradlew assembleDebug
```

### Docker build fails
```bash
# Clean everything
docker system prune -a

# Rebuild
docker build --no-cache -f Dockerfile.android -t nmap-commander-builder .
```

## Support

- Full documentation: `BUILD_APK.md`
- Build issues: Check GitHub Issues
- Expo docs: https://docs.expo.dev/

## Comparison Table

| Method | Time | Difficulty | Cost | Platform | Auto-updates |
|--------|------|------------|------|----------|--------------|
| GitHub Actions | 5-10 min | Easy | Free | Any | Yes |
| Docker | 15-20 min | Medium | Free | Any | No |
| Linux Script | 10-15 min | Medium | Free | Linux/Mac | No |
| Expo EAS | 10-20 min | Easy | Free tier | Any | Yes |
| Termux | N/A | N/A | N/A | **Not possible** | N/A |

## Recommended Workflow

1. **Development:** Use Expo Go for testing
2. **Building:** Use GitHub Actions or Docker
3. **Distribution:** Upload to GitHub Releases or APK hosting
4. **Updates:** Push code, GitHub Actions auto-builds

## One-Command Build (for CI/CD)

```bash
# Complete build in one command
npx expo prebuild --platform android --clean && \
cd android && \
./gradlew assembleDebug && \
cp app/build/outputs/apk/debug/app-debug.apk ../nmap-commander.apk
```

## Next Steps

1. Choose a build method from above
2. Follow the specific instructions
3. Install APK on device
4. Test the app
5. Share feedback

---

**Need help?** Open an issue with:
- Build method used
- Error message
- System info (OS, Java version, etc.)
