# Smart Student Companion App 🎓
**Expo SDK 52 | React Native | Firebase v11**

---

## ✅ Quick Start (Windows — VS Code)

### Step 1 — Make sure you have Node.js 18+
```
node --version
```
If not installed: https://nodejs.org (download LTS version)

### Step 2 — Extract the zip
Right-click `SmartStudentCompanion.zip` → Extract All  
You should have a folder: `SmartStudentCompanion\`

### Step 3 — Open in VS Code terminal
```powershell
cd C:\Users\hp\Desktop\SmartStudentCompanion
npm install
npx expo start
```

### Step 4 — Run on your phone
1. Install **Expo Go** from Play Store / App Store
2. Scan the QR code shown in terminal
3. App loads on your phone!

---

## Firebase Setup (One-time — Required!)

1. Go to https://console.firebase.google.com
2. Open project: **studentcompanionapp-42378**
3. Left sidebar → **Authentication** → **Get Started** → Enable **Email/Password**
4. Left sidebar → **Firestore Database** → **Create database** → choose **Test mode** → pick any region → Done

### Firestore Security Rules (paste in Firestore → Rules tab):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## Project Structure

```
SmartStudentCompanion/
├── App.js                          ← Entry point
├── app.json                        ← Expo config (SDK 52)
├── package.json                    ← Dependencies
├── babel.config.js
└── src/
    ├── config/
    │   ├── firebase.js             ← Firebase init (v11 compatible)
    │   └── theme.js                ← Colors & theming
    ├── hooks/
    │   ├── useAuth.js              ← Auth context (global user state)
    │   └── useTheme.js             ← Dark/Light theme context
    ├── components/
    │   ├── AppButton.js            ← Reusable button
    │   ├── AppInput.js             ← Reusable text input
    │   ├── Card.js                 ← Card container
    │   └── Header.js               ← Screen header with theme toggle
    ├── screens/
    │   ├── SplashScreen.js         ← Animated splash (Q5)
    │   ├── LoginScreen.js          ← Q1: Firebase Auth - Login
    │   ├── SignupScreen.js         ← Q1: Firebase Auth - Register
    │   ├── HomeScreen.js           ← Q1: Home with logout + user email
    │   ├── NotesScreen.js          ← Q2: Firestore CRUD notes
    │   ├── SettingsScreen.js       ← Q3: AsyncStorage preferences
    │   ├── ExploreScreen.js        ← Q4: Weather API + TMDB Movies API
    │   └── MovieDetailScreen.js    ← Q4: Movie detail screen
    └── navigation/
        ├── AppNavigator.js         ← Bottom Tab Navigator (Q5)
        └── AuthNavigator.js        ← Auth Stack Navigator
```

---

## Exam Coverage

| Q | Topic | Marks | Implementation |
|---|-------|-------|----------------|
| Q1 | Firebase Auth | 5 | Email/password login, signup, logout, validation errors, email on Home |
| Q2 | Firestore DB | 5 | Add/View/Delete notes, real-time updates, Title + Description + Timestamp |
| Q3 | AsyncStorage | 5 | Save/Load/Clear username, dark/light theme, favorite subject |
| Q4 | API Integration | 5 | OpenWeatherMap + TMDB, FlatList, search, loading indicators, error handling, detail screen |
| Q5 | UI/UX Design | 5 | Bottom tabs, splash, gradient headers, dark mode, cards, icons, responsive layout |

---

## APIs Used

| API | Free Key Included | Get your own |
|-----|-------------------|-------------|
| OpenWeatherMap | ✅ Yes | openweathermap.org |
| TMDB Movies | ✅ Yes | themoviedb.org |

---

## Snack Expo (Online — no install needed)

1. Go to **https://snack.expo.dev**
2. Delete the default files
3. Create same folder structure and paste each file
4. In the **Dependencies** panel on the right, add:
   - `firebase`
   - `@react-native-async-storage/async-storage`
   - `@react-navigation/native`
   - `@react-navigation/native-stack`
   - `@react-navigation/bottom-tabs`
   - `expo-linear-gradient`
5. Click **Run** ▶

> Note: In Snack, replace `initializeAuth` + `getReactNativePersistence` in firebase.js with just `getAuth(app)` since Snack handles persistence differently.
