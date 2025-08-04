# StarChat AI Mobile App

A React Native Expo app that displays the StarChat AI web application in a WebView for mobile devices.

## Setup Instructions

### 1. Install Dependencies

```bash
cd mobile-app
npm install
```

### 2. Configure Server URL

Open `App.js` and update the `SERVER_URL` constant with your computer's IP address:

```javascript
const SERVER_URL = 'http://YOUR_COMPUTER_IP:5000'; // Replace with your IP
```

To find your computer's IP address:
- **Windows**: Run `ipconfig` in Command Prompt, look for IPv4 Address
- **Mac/Linux**: Run `ifconfig` in Terminal, look for inet address
- Usually something like `192.168.1.100` or `10.0.0.100`

### 3. Start Your Flask Server

Make sure your StarChat Flask server is running:

```bash
cd ../starchat
python app.py
```

The server should be accessible at `http://YOUR_IP:5000`

### 4. Run the Mobile App

```bash
# Start Expo development server
npx expo start

# Or use specific platform
npx expo start --android
npx expo start --ios
```

### 5. Test on Device

1. Install Expo Go app on your phone from App Store/Google Play
2. Scan the QR code shown in terminal/browser
3. The app will load and display your StarChat web interface

## Features

- **Full WebView**: Complete StarChat functionality in mobile app
- **Mobile Optimized**: CSS injections for better mobile experience
- **Network Error Handling**: Clear error messages for connection issues
- **Android Back Button**: Navigate back within the WebView
- **Loading States**: Shows loading indicator while connecting
- **Touch Optimized**: Improved touch targets for mobile interaction

## Troubleshooting

### Cannot Connect to Server

1. **Check Network**: Ensure phone and computer are on same WiFi network
2. **Check IP Address**: Verify the IP address in `SERVER_URL` is correct
3. **Check Firewall**: Make sure your computer's firewall allows connections on port 5000
4. **Test in Browser**: Try accessing `http://YOUR_IP:5000` in your phone's browser first

### App Crashes or Won't Load

1. **Clear Expo Cache**: Run `npx expo start --clear`
2. **Restart Metro**: Close and restart the Expo development server
3. **Check Console**: Look for error messages in the Expo development tools

### Performance Issues

1. **Close Other Apps**: Free up memory on your device
2. **Check Network Speed**: Ensure stable internet connection
3. **Restart App**: Close and reopen the app

## Building for Production

### Android APK

```bash
npx expo build:android
```

### iOS App

```bash
npx expo build:ios
```

Note: You'll need to update the `SERVER_URL` to point to your production server before building.

## Customization

### App Icon and Splash Screen

Replace the following files in the `assets/` folder:
- `icon.png` (1024x1024)
- `splash.png` (1284x2778 for iOS, adjust for Android)
- `adaptive-icon.png` (1024x1024)
- `favicon.png` (48x48)

### App Configuration

Edit `app.json` to customize:
- App name and description
- Bundle identifier
- Permissions
- Orientation settings

### WebView Customization

In `App.js`, you can modify:
- `injectedCSS`: Custom styles for mobile optimization
- `injectedJavaScript`: Custom JavaScript for mobile enhancements
- WebView props: Security, performance, and behavior settings