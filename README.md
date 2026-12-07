# Quiet Screen — Android background music build

This Capacitor project bundles `public/prank-sound.mp3` and builds an Android APK with GitHub Actions.

## Playback behavior
- Music starts when the app opens and loops through a native Android foreground service.
- Playback is designed to continue when the app is dismissed from Recent Apps.
- The in-app STOP MUSIC button appears after 15 seconds.
- A persistent notification provides a STOP MUSIC action while the app is in the background.
- Android media volume remains controlled by the phone's normal volume buttons.

## Android limitations
- Playback cannot continue while the phone is powered off.
- Android Settings > Force stop, reboot, battery-management policies, or manufacturer-specific task killers can stop playback.
- Grant notification permission so the playback notification and its stop control can be shown.
- This is a single-track background player, not a full Spotify-style streaming/catalogue app.

## Build
Push to `main` or manually run **Build Android APK** under GitHub Actions. Download the `quiet-screen-background-music-apk` artifact.
