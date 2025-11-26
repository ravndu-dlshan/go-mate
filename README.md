# GoMate

GoMate is a React Native app built with Expo and Expo Router. It helps users browse and save routes, manage favorites, and view profile/settings. The project uses Redux Toolkit for state management and supports light/dark themes with a toggle.

## Key features

- File-based routing with `expo-router` (routes in `app/` directory)
- Authentication flow (login/register) and guarded routes
- List of routes with details screen
- Save routes to favorites (persisted via app services)
- Profile screen with a Dark Mode toggle (Redux-driven)
- Themed UI components (`ThemedText`, `ThemedView`) based on `useColorScheme`
- Uses `react-native-reanimated`, `react-native-gesture-handler`, and other Expo-friendly libraries

## Repo structure (important files)

- `app/` — Screens and route layout files
- `components/` — Reusable UI components
- `constants/` — Colors, theme constants, mock data
- `hooks/` — Custom hooks (`useColorScheme`, `useThemeColor`, etc.)
- `store/` — Redux store and slices
- `services/` — API and storage helper functions
- `assets/` — Fonts and images

## Requirements

- Node.js (recommended v20+)
- npm (comes with Node.js)
- Android Studio (for Android emulator) or a physical Android device
- Android SDK and platform-tools (adb)

## Setup (Windows / PowerShell)

1. Clone the repo and install dependencies:

```powershell
git clone <repo-url> go-mate
cd "C:\Users\MSII\Desktop\React native\go-mate"
npm install
```

2. Start the Expo dev server (clear cache recommended):

```powershell
npx expo start -c
```

## Running on Android emulator (PowerShell)

1. Ensure Android SDK path is known (Android Studio -> SDK Manager) — typical path:

```
C:\Users\<YourUser>\AppData\Local\Android\Sdk
```

2. Add SDK tools to your PowerShell session (replace with your SDK path):

```powershell
$env:ANDROID_SDK_ROOT = 'C:\Users\<YourUser>\AppData\Local\Android\Sdk'
$env:Path = "$env:ANDROID_SDK_ROOT\platform-tools;$env:ANDROID_SDK_ROOT\emulator;" + $env:Path
```

3. List available AVDs and start the Pixel 2 emulator (or launch from Android Studio AVD Manager):

```powershell
emulator -list-avds
emulator -avd Pixel_2_API_33   # use the AVD name shown by emulator -list-avds
```

4. Verify emulator is visible to adb:

```powershell
adb devices -l
```

5. With the emulator running, open the app from the Expo dev server (press `a` in the Metro terminal or run):

```powershell
npx expo start --android
```

Notes:

- If `adb` or `emulator` commands are not recognized, ensure the SDK path used above is correct and that `platform-tools` and `emulator` folders exist.
- If Expo cannot open the emulator automatically, open Expo Go inside the emulator (install via Play Store or `adb install`) and enter the URL shown by Metro.

## Running on a physical Android device

1. Enable Developer Options & USB debugging on your phone.
2. Connect via USB and accept the debugging prompt on the phone.
3. Run `adb devices` to confirm the device is visible.
4. Start the Expo dev server and press `a` (or `npx expo start --android`).

## Building a development client or standalone APK

- Use EAS build to create a dev client or production APK/APK:

```powershell
# requires EAS CLI and project configured
eas build --profile development --platform android
```

- Or run with native build (classic):

```powershell
npx expo prebuild
npx expo run:android
```

## Configuration & environment notes

- `babel.config.js` already includes `react-native-reanimated/plugin` as required (keep it last in `plugins`).
- If you upgrade `expo` or `react-native`, check compatibility for `react-native-reanimated` and `react-native-worklets`.

## Troubleshooting

- Reanimated Babel plugin error ("workletNumber" or plugin exceptions):

  - Ensure the plugin is added as `'react-native-reanimated/plugin'` in `babel.config.js` and not in `app.json` Expo `plugins`.
  - Clear Metro cache: `npx expo start -c`.

- Emulator not found / adb not recognized:

  - Ensure Android SDK `platform-tools` is on PATH for PowerShell session.
  - Use Android Studio AVD Manager to create and start an AVD.

- Theming not updating when toggling Dark Mode:
  - The Profile screen switch updates `auth.isDarkMode` in Redux. `useColorScheme` was updated to prefer this Redux setting.

## Features & how they work (short)

- Authentication: simple auth slice in `store/slices/authSlice.ts` (login/register actions and `isAuthenticated` flag)
- Routes: main list in `app/(tabs)/index.tsx`, details in `app/details/[id].tsx`
- Favourites: persisted in `services/storage.ts`, managed by `store/slices/favouritesSlice.ts`
- Theme: `useColorScheme` (hooks) returns `'light' | 'dark'` and `app/_layout.tsx` wraps the app with `ThemeProvider`.


