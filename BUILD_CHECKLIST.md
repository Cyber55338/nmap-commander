# APK Build Checklist

Use this checklist to build your APK successfully.

## Pre-Build Checklist

- [ ] Code is committed and pushed to Git
- [ ] `package.json` dependencies are up to date
- [ ] `app.json` configuration is correct (package name, version, etc.)
- [ ] Icons and splash screens are present in `assets/`
- [ ] No sensitive data in code (API keys, passwords, etc.)

## Choose Your Build Method

### ☁️ GitHub Actions (Easiest)
- [ ] Repository is on GitHub
- [ ] Workflow file exists: `.github/workflows/build-android.yml`
- [ ] Code is pushed: `git push origin main`
- [ ] Go to repository → Actions tab
- [ ] Wait for build to complete (5-10 minutes)
- [ ] Download APK from Artifacts

**Status:** ⬜ Not Started | ⏳ In Progress | ✅ Complete

---

### 🐳 Docker (Cross-Platform)
- [ ] Docker is installed: `docker --version`
- [ ] Dockerfile exists: `Dockerfile.android`
- [ ] Build image: `docker build -f Dockerfile.android -t nmap-commander-builder .`
- [ ] Run build: `docker run --rm -v $(pwd)/output:/output nmap-commander-builder sh -c "cp /nmap-commander.apk /output/"`
- [ ] Check output: `ls -lh output/nmap-commander.apk`

**Status:** ⬜ Not Started | ⏳ In Progress | ✅ Complete

---

### 💻 Linux/Mac Script
- [ ] Java 17 installed: `java -version` (should show version 17)
- [ ] Android SDK installed: `echo $ANDROID_HOME`
- [ ] Node.js installed: `node --version`
- [ ] Script is executable: `chmod +x build-android.sh`
- [ ] Run script: `./build-android.sh`
- [ ] Check output: `ls -lh nmap-commander-debug.apk`

**Status:** ⬜ Not Started | ⏳ In Progress | ✅ Complete

---

### ☁️ Expo EAS Build
- [ ] Expo account created
- [ ] EAS CLI installed: `npm install -g eas-cli`
- [ ] Logged in: `eas login`
- [ ] Build profile configured: `eas build:configure`
- [ ] Start build: `eas build --platform android --profile preview`
- [ ] Download from Expo website

**Status:** ⬜ Not Started | ⏳ In Progress | ✅ Complete

## Post-Build Verification

- [ ] APK file exists and is > 10 MB
- [ ] APK file size: _______ MB (expected: 30-50 MB)
- [ ] APK location: _______________________

## Installation Testing

### Via ADB
- [ ] Device connected: `adb devices`
- [ ] Install APK: `adb install nmap-commander-debug.apk`
- [ ] Launch app from device
- [ ] Verify app opens correctly

### Via File Transfer
- [ ] Copy APK to device (USB/cloud)
- [ ] Enable "Unknown Sources" in Settings
- [ ] Tap APK to install
- [ ] Launch app
- [ ] Verify app opens correctly

## Functional Testing

- [ ] App launches without crashes
- [ ] Home screen displays correctly
- [ ] Avatar displays properly
- [ ] Navigation works (all 6 tabs)
- [ ] Mission screen loads missions
- [ ] Terminal accepts commands
- [ ] Customize screen shows options
- [ ] Training mode works
- [ ] Reference screen loads
- [ ] Stats screen displays data
- [ ] Game state persists after restart

## Common Issues

### Build Fails
- [ ] Check Java version (must be 17 for Gradle builds)
- [ ] Check ANDROID_HOME is set
- [ ] Clear Gradle cache: `cd android && ./gradlew --stop && cd ..`
- [ ] Try different build method

### APK Won't Install
- [ ] Enable "Unknown Sources" on device
- [ ] Check if previous version installed (uninstall first)
- [ ] Verify APK is not corrupted (re-download)
- [ ] Check device has sufficient storage

### App Crashes
- [ ] Check device Android version (minimum 7.0 required)
- [ ] Try clearing app data
- [ ] Reinstall APK
- [ ] Check logcat for errors: `adb logcat | grep -i error`

## Success Criteria

✅ All checks above passed
✅ APK built successfully
✅ APK installed on device
✅ App launches and functions correctly
✅ No crashes during basic testing

## Build Information

**Build Method Used:** _______________________

**Build Date:** _______________________

**APK File:** _______________________

**APK Size:** _______________________

**Build Time:** _______________________

**Device Tested:** _______________________

**Android Version:** _______________________

## Notes

_Add any additional notes, issues, or observations here:_

---

## Next Steps After Successful Build

1. [ ] Share APK with testers
2. [ ] Collect feedback
3. [ ] Fix any bugs found
4. [ ] Prepare for release build (if needed)
5. [ ] Consider Play Store deployment

## Documentation Reference

- Quick start: `QUICK_BUILD_GUIDE.md`
- Full documentation: `BUILD_APK.md`
- Technical details: `BUILD_SUMMARY.md`
- This checklist: `BUILD_CHECKLIST.md`

---

**Remember:** Building on Termux is not supported. Use one of the methods above! ✨
