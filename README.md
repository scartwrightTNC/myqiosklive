# Kiosk App - Web Prototype

A web-based kiosk application with inactivity monitoring, admin configuration, and session management.

## Features

- **Fullscreen Website Display**: Shows your configured website in an iframe
- **Inactivity Detection**: Monitors user activity and prompts after configured timeout (default 5 minutes)
- **Auto-Reset**: Automatically resets to initial URL if user doesn't respond within 30 seconds
- **Admin Panel**: Password-protected configuration panel
- **Triple-Tap Access**: Hidden gesture (triple-tap corner) to access admin settings
- **Customizable Settings**: URL, timeout duration, password, branding, and gesture configuration

## Quick Start

1. **Open the app**: Double-click `index.html` or open it in your web browser
2. **Default password**: `admin123` (you'll be prompted to change it)
3. **Access admin panel**: Triple-tap the top-right corner of the screen
4. **Configure your website**: Enter your website URL and save settings

## Testing on Windows

### Using a Web Browser

1. Open `index.html` in Chrome, Edge, or Firefox
2. Press `F11` for fullscreen mode (recommended for testing)
3. Use browser DevTools to emulate iPad dimensions:
   - Press `F12` to open DevTools
   - Click the device toolbar icon (or press `Ctrl+Shift+M`)
   - Select "iPad Pro" or set custom dimensions (1024x1366 or 2048x2732)

### Testing Inactivity Timer

1. Open the app and don't interact with it
2. After 5 minutes (default), you'll see the "Are you still there?" modal
3. Click "Continue Session" or wait 30 seconds for auto-reset

### Testing Admin Panel

1. Triple-tap the top-right corner (or configured corner)
2. Enter password: `admin123`
3. Configure settings and save

## Admin Panel Features

### Website Configuration
- **Website URL**: The URL to display in kiosk mode
- **Test URL**: Opens the URL in a new tab to verify it works

### Timeout Settings
- **Inactivity Timeout**: Slider to set timeout from 1-30 minutes
- Default is 5 minutes

### Security
- **Change Password**: Set a new admin password (minimum 6 characters)
- **Admin Session Timeout**: Auto-logout after 2 minutes of inactivity in admin panel

### Branding
- **Brand Color**: Choose a color for buttons and UI elements

### Gesture Settings
- **Enable/Disable Gesture**: Toggle triple-tap admin access
- **Gesture Corner**: Choose which corner to triple-tap (top-right, top-left, bottom-right, bottom-left)

### Reset
- **Reset to Defaults**: Restore all settings including password to defaults

## Default Settings

```javascript
{
  websiteUrl: 'https://www.example.com',
  timeoutMinutes: 5,
  adminPassword: 'admin123',
  brandColor: '#4CAF50',
  enableGesture: true,
  gestureCorner: 'top-right'
}
```

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ Internet Explorer (Not supported)

## Security Notes

- Admin password is hashed before storage (basic hash for prototype)
- Settings stored in browser's localStorage
- Admin session auto-locks after 2 minutes
- HTTPS URLs recommended for production websites

## Troubleshooting

### Website not loading in iframe
Some websites prevent being loaded in iframes (X-Frame-Options header). Test your website URL first using the "Test URL" button.

### Triple-tap not working
- Ensure "Enable Admin Gesture" is checked in settings
- Try tapping faster or slower
- Check that you're tapping in the correct corner

### Settings not saving
- Check browser console for errors (F12)
- Ensure localStorage is enabled in your browser
- Try clearing browser cache and reloading

## File Structure

```
web-prototype/
├── index.html      # Main HTML structure
├── styles.css      # Styling and layout
├── kiosk.js        # Application logic
└── README.md       # This file
```

## Next Steps

After testing the web prototype, the next phase is converting this to a native iOS app with:
- WKWebView for better performance
- Secure Keychain password storage
- Native gesture recognition
- Guided Access Mode support
- True fullscreen kiosk mode

## Support

For issues or questions, refer to the main project documentation or contact your development team.
