# Nmap Commander 🎮

An educational RPG-style mobile game for learning nmap commands with Habitica-inspired avatar customization and leveling system.

## Features

### 🎯 RPG Mechanics
- **Habitica-Style Avatar System**: Customize your hacker character with different hairstyles, outfits, and accessories
- **Level Progression**: Start at Level 1 and progress to Level 50+ by mastering nmap commands
- **XP & Gold System**: Earn experience points and gold by completing missions
- **Health System**: Wrong commands reduce health, successful missions restore it

### 📚 Educational Content
- **19 Progressive Missions**: From beginner to expert difficulty
- **Training Mode**: Practice commands without penalties
- **Command Reference**: Built-in nmap documentation
- **Interactive Terminal**: Real-time command validation and simulated scan output

### 🎨 Avatar Customization
**Unlockable Items:**
- Hair Styles: Short, Long, Mohawk
- Outfits: Hoodie, T-shirt, Jacket
- Accessories: Glasses, Headphones, Cap
- Multiple skin tones and colors

### 🎓 Learning Path

**Beginner (Level 1-5)**
- Basic port scanning
- Service version detection
- Port specification
- OS detection

**Intermediate (Level 5-15)**
- SYN stealth scanning
- UDP scanning
- Aggressive scans
- Timing templates

**Advanced (Level 15-25)**
- NSE script scanning
- Advanced flag combinations
- Stealth techniques

**Expert (Level 25+)**
- Comprehensive penetration testing
- Vulnerability hunting
- Master-level challenges

## Installation

> **📦 For detailed APK build instructions, see [APK_BUILD_README.md](APK_BUILD_README.md)**
>
> Multiple automated build methods available:
> - GitHub Actions (automatic builds)
> - Docker (works on any OS)
> - Linux/Mac scripts
> - Expo EAS cloud builds
>
> **Note:** Building on Android/Termux is not supported due to Java version requirements. Use the methods above instead.

### Building the APK

#### Method 1: Using Development Machine (Recommended)

1. **Install Prerequisites:**
   ```bash
   # On Ubuntu/Debian
   sudo apt install nodejs npm openjdk-17-jdk

   # On MacOS
   brew install node openjdk@17
   ```

2. **Build the APK:**
   ```bash
   cd nmap-commander
   npm install
   npx expo prebuild --platform android
   cd android
   ./gradlew assembleRelease
   ```

3. **Find your APK:**
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

#### Method 2: Using Expo EAS Build

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Configure and Build:**
   ```bash
   cd nmap-commander
   eas build --platform android --profile preview
   ```

3. **Download the APK** from the provided link

### Running in Development

```bash
cd nmap-commander
npm install
npm start
```

Then scan the QR code with the Expo Go app on your Android device.

## Game Screens

### Home Screen
- Avatar display with current level
- Health and XP progress bars
- Stats dashboard (missions completed, accuracy, etc.)
- Quick access to all game modes

### Missions Screen
- Browse available missions by difficulty
- View mission objectives and rewards
- Track completed missions

### Terminal Screen
- Interactive command-line interface
- Real-time command validation
- Simulated nmap scan output
- Hint system for guidance

### Customize Screen
- Change avatar appearance
- Unlock new items by leveling up
- Preview changes in real-time

### Training Mode
- Practice any nmap command
- No health loss or XP penalties
- Perfect for experimentation

### Reference Screen
- Complete nmap command documentation
- Examples for common use cases
- Quick lookup while playing

## Technologies Used

- **React Native + Expo**: Cross-platform mobile framework
- **React Navigation**: Screen navigation
- **React Native Paper**: Material Design UI components
- **React Native SVG**: Avatar rendering
- **AsyncStorage**: Game state persistence

## Educational Value

This game teaches:
- ✓ Nmap command syntax and flags
- ✓ Different scan types and their purposes
- ✓ Port specification and targeting
- ✓ Timing and stealth techniques
- ✓ Service and OS detection
- ✓ NSE scripting basics
- ✓ Practical network reconnaissance

## Security Note

**This app simulates nmap commands** - it does NOT perform actual network scanning. All scan results are generated based on command validation for educational purposes only.

## Project Structure

```
nmap-commander/
├── src/
│   ├── components/
│   │   └── Avatar.js          # SVG-based avatar component
│   ├── screens/
│   │   ├── HomeScreen.js      # Main dashboard
│   │   ├── MissionsScreen.js  # Mission selection
│   │   ├── TerminalScreen.js  # Command interface
│   │   ├── CustomizeScreen.js # Avatar customization
│   │   ├── TrainingScreen.js  # Practice mode
│   │   └── ReferenceScreen.js # Documentation
│   ├── game/
│   │   ├── GameContext.js     # State management
│   │   └── nmapEngine.js      # Command parser & simulator
│   └── data/
│       └── missions.js        # 19 missions with requirements
├── App.js                     # Main application
├── app.json                   # Expo configuration
└── package.json               # Dependencies
```

## Contributing

This is an educational project. Feel free to:
- Add more missions
- Create new avatar items
- Improve command parsing
- Enhance UI/UX

## License

Educational use only.

## Credits

Created using the BMAD method (Brainstorm, Make, Analyze, Decide)
Inspired by Habitica's gamification approach
Built for nmap learning and cybersecurity education

---

**Learn nmap. Level up. Become a Network Commander!** 🚀
