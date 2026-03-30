# The Last Evidence: Cyber Forensics Simulator

A premium, interactive mobile game built with React Native (Expo) that teaches cybersecurity and digital forensics through 12 immersive, real-world cybercrime scenarios.

## 📱 Features

- **Interactive Hacker Terminal**: A simulated Bash-like terminal interface where players can parse logs, read emails, and collect interactive evidence by tapping glowing text.
- **OSINT Tools Suite**: Built-in interactive tools (WHOIS, IP Tracer, Sherlock/Social Media, Hash Analyzer) to investigate findings.
- **12 Global Cases**: Progressive difficulty cases set in cities around the world, ranging from simple Phishing and Ransomware to advanced AI Voice Scams and SIM Swapping.
- **Persistent Progress**: Expo SQLite database seamlessly auto-saves level unlocks, star ratings, and inventory.
- **Educational Value**: At the end of every case, players receive an educational cybersecurity tip specific to the attack vector they just solved.
- **Auto-Copy Clipboard**: Automatically maps discovered evidence to the device clipboard to simulate realistic copy/pasting.

## 🛠️ Tech Stack & Libraries

- **React Native / Expo**: Core framework for cross-platform mobile development.
- **React Navigation (`@react-navigation/native-stack`)**: Handles the smooth, stack-based routing and transitions between the Splash, Intro, Menu, Level, and Result screens.
- **Expo SQLite (`expo-sqlite`)**: Robust, local database to store player progression (`progress` table) and the 12 dynamic levels (`cases` table).
- **Expo Clipboard (`expo-clipboard`)**: Allows the game to write data directly to the user's phone clipboard during investigations.
- **React Native Reanimated & core Animated API**: Powers the smooth spring animations, fading screen transitions, and pulsing buttons.

## 🚀 How to Run

1. Clone the repository.
2. Run `npm install` to grab all dependencies.
3. Start the Expo server with `npx expo start -c`.
4. Use the **Expo Go** app on Android or iOS to scan the QR code and play.

## 📁 Project Structure

- `/components`: Reusable UI puzzle pieces (`TerminalCLI`, `ToolModal`, `SuspectCard`, `GameAlert`).
- `/screens`: The main navigational views (`MenuScreen`, `InteractiveLevelScreen`, `ResultScreen`, etc.).
- `/data`: The brain of the game containing `cases.jsx` — all text, puzzles, stages, and suspects for the 12 levels.
- `/database/db.jsx`: The SQLite controller, managing game initialisation and save/load logic.
- `/assets`: Images and icons, including the custom CCU Shield Logo.

## 🎓 Educational Note
This application was designed as an educational tool. All tools inside the game (WHOIS, IP Trace) are simulated and operate locally based on puzzle logic. No actual network requests are made during casework.
