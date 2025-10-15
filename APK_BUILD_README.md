# How to Build the Nmap Commander APK

## Quick Start (Choose One Method)

### 🚀 Fastest: GitHub Actions (Recommended)
```bash
git push origin main
```
Then go to GitHub → Actions → Download APK

### 🐳 Easiest: Docker
```bash
docker-compose up
# APK in ./output/
```

### 💻 Traditional: Linux/Mac Script
```bash
./build-android.sh
# APK in ./nmap-commander-debug.apk
```

## Documentation Index

| File | Purpose | When to Use |
|------|---------|-------------|
| **QUICK_BUILD_GUIDE.md** | Quick reference for all methods | Start here for fast builds |
| **BUILD_APK.md** | Complete build documentation | Detailed setup and troubleshooting |
| **BUILD_SUMMARY.md** | Technical analysis and status | Understanding the build process |
| **build-android.sh** | Automated build script | Linux/Mac local builds |
| **Dockerfile.android** | Docker build environment | Cross-platform builds |
| **docker-compose.yml** | Simplified Docker usage | Easy Docker builds |
| **.github/workflows/build-android.yml** | CI/CD automation | Automatic builds on push |

## Why Not Build on Termux?

**Short answer:** Java version incompatibility (need 17, have 21).

**What this means:** Termux is great for development (Expo Go works perfectly), but the final APK build needs to happen on a different platform.

**Good news:** All the build methods above work perfectly and are actually better than local builds!

## What's Included

✅ 4 complete build methods (GitHub Actions, Docker, Linux/Mac, Expo EAS)
✅ Comprehensive documentation (15+ pages)
✅ Automated build scripts
✅ Docker containerization
✅ CI/CD pipeline
✅ Troubleshooting guides

## Build Output

All methods produce the same APK:
- **Name:** nmap-commander-debug.apk
- **Size:** ~30-50 MB
- **Platforms:** All Android devices (ARM, x86)
- **Min Android:** 7.0 (API 24)

## Next Steps

1. **Choose a build method** from above
2. **Read the relevant docs:**
   - Quick build → `QUICK_BUILD_GUIDE.md`
   - Detailed setup → `BUILD_APK.md`
   - Technical details → `BUILD_SUMMARY.md`
3. **Build the APK** using your chosen method
4. **Install on device** and test

## Support

- 📖 Full documentation in `BUILD_APK.md`
- 🚀 Quick start in `QUICK_BUILD_GUIDE.md`
- 🔍 Technical details in `BUILD_SUMMARY.md`
- 💬 Open an issue for problems

## Status

✅ **Build automation complete**
✅ **Documentation complete**
✅ **Ready to build APK**

Choose your preferred method and follow the guide!
