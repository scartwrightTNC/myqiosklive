# Deploy MyQiosk Live to GitHub Pages

## Quick Setup Guide

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `myqiosk-live`
3. Make it **Public** (free for GitHub Pages)
4. **Do not** initialize with README (we'll upload files)

### Step 2: Upload Files
1. Click **Add file** → **Upload files**
2. Drag and drop these files from your local folder:
   - `index.html`
   - `styles.css`
   - `kiosk.js`
   - `manifest.json`
   - `sw.js`
   - `.nojekyll`
3. Click **Commit changes**

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Scroll to **Pages** section
3. Source: **Deploy from a branch**
4. Branch: **main** → **Save**
5. Wait 2-5 minutes for deployment

### Step 4: Access Your App
Your app will be live at:
```
https://yourusername.github.io/myqiosk-live/
```

## iPad Setup

### Configure Guided Access
1. **Settings** → **Accessibility** → **Guided Access** → **ON**
2. Set a **Passcode** (different from app password)
3. Optional: Enable **Face ID** or **Touch ID**

### Add to Home Screen
1. Open Safari on iPad
2. Navigate to your GitHub Pages URL
3. Tap **Share** → **Add to Home Screen** → **Add**
4. Launch from Home Screen (looks like native app)

### Enable Kiosk Mode
1. Triple-click Home/Side button
2. Tap **Start** (Guided Access)
3. App is now locked in kiosk mode

## Testing Checklist

- [ ] Repository created and files uploaded
- [ ] GitHub Pages enabled
- [ ] App loads at GitHub Pages URL
- [ ] All features work in browser
- [ ] Added to iPad Home Screen
- [ ] Guided Access enabled and working
- [ ] Kiosk mode tested

## Admin Configuration

1. Triple-tap top-right corner
2. Password: `admin123`
3. Configure your website URL
4. Change the admin password
5. Save settings

## Troubleshooting

### Pages Not Loading
- Wait 5-10 minutes after enabling Pages
- Check repository settings for Pages status
- Verify all files are uploaded correctly

### Guided Access Issues
- Make sure Guided Access is enabled in Settings
- Remember your Guided Access passcode
- Triple-click quickly to activate/deactivate

### App Features Not Working
- Check browser console for errors
- Verify all files are present in repository
- Test in different browsers first

## Custom Domain (Optional)

To use a custom domain:
1. Go to repository **Settings** → **Pages**
2. Add your custom domain
3. Configure DNS records as instructed
4. Update `manifest.json` with new domain

## Updates

To update the app:
1. Edit files locally
2. Upload to GitHub (replace old files)
3. Changes go live automatically in 1-2 minutes

## Security

- Change default admin password immediately
- Use HTTPS URLs for your website
- Set strong Guided Access passcode
- Consider network restrictions for production

---

**Your MyQiosk Live is ready!** 🎉

URL: `https://yourusername.github.io/myqiosk-live/`
