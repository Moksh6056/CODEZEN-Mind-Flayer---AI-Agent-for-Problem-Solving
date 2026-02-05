# Mind Flayer - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Open the Project
1. Extract the `mind-flayer` folder
2. Open `index.html` in your web browser

**OR use a local server:**

```bash
# Navigate to the project folder
cd mind-flayer

# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server -p 8000

# Then open: http://localhost:8000
```

### Step 2: Watch the Intro
- The Stranger Things battle animation will play (6 seconds)
- Click anywhere to skip to login

### Step 3: Login
Choose either:

**Google Sign In (Recommended for demo):**
- Click "Continue with Google"
- Automatically creates user "John Doe"
- Redirects to dashboard

**Email/Password:**
- Email: `test@example.com` (or any valid email)
- Password: `password123` (min 8 characters)
- Check "Remember me" to persist session
- Click "Sign In"

## 🎯 What to Explore

### Login Page (`index.html`)
- ✨ Animated Stranger Things intro (Eleven vs Vecna)
- 🔐 Google OAuth simulation
- 📧 Email/password authentication
- 🎨 Particle effects background
- 📱 Fully responsive

### Dashboard (`dashboard.html`)
- 📊 User stats (Analyses, Time Saved, Insights)
- 🚀 Quick start templates
- 📜 Recent activity feed
- 🔍 Recent analyses in sidebar
- 👤 User profile dropdown
- 🔔 Notifications (placeholder)

### Analysis & Results (Placeholders)
- Coming soon pages with back navigation
- Will feature full agent visualization

## 🎨 Key Features to Showcase

1. **Cinematic Intro**: The Stranger Things battle is unique to this project
2. **Premium UI**: Glassmorphism, smooth animations, gradient borders
3. **Responsive Design**: Try resizing your browser window
4. **User Experience**: Notice the toast notifications, hover effects
5. **Theme Integration**: Everything ties back to Stranger Things

## 🛠️ Customization Quick Tips

### Change Animation Duration
`js/auth.js` - Line 15:
```javascript
setTimeout(() => {
    introContainer.classList.add('hidden');
}, 6000);  // Change this (milliseconds)
```

### Change Colors
`css/global.css`:
```css
:root {
    --purple-primary: #8b5cf6;  /* Your color */
    --pink-primary: #ec4899;    /* Your color */
}
```

### Skip Intro Entirely
`js/auth.js` - Comment out lines 13-22

## 📱 Testing on Mobile

1. Find your computer's local IP:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Start local server:
   ```bash
   python -m http.server 8000
   ```

3. On mobile browser, visit:
   ```
   http://YOUR_IP:8000
   ```

## 🐛 Common Issues

**Particles not showing?**
- Check internet connection (tsParticles loads from CDN)
- Check browser console for errors

**Fonts look wrong?**
- Google Fonts might be blocked
- Check network/firewall

**Can't logout?**
- Click user profile (top right)
- Select "Logout" from dropdown
- Or clear browser storage manually

## 🎯 Demo Flow for Presentation

1. **Open in full screen browser**
2. **Watch intro** (don't skip - it's impressive!)
3. **Click "Continue with Google"**
4. **Show dashboard features:**
   - Point out stats
   - Hover over quick start cards
   - Click sidebar items
   - Show user dropdown
5. **Click "New Analysis"** to show placeholder

## 📊 Browser Compatibility

✅ **Fully Supported:**
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Opera

⚠️ **Partial Support:**
- Older browsers may lack backdrop-filter

❌ **Not Supported:**
- Internet Explorer

## 🏆 Hackathon Pitch Talking Points

1. "Notice the cinematic intro - unique to this project"
2. "Multi-agent system inspired by Stranger Things Mind Flayer"
3. "Premium glassmorphism UI with smooth animations"
4. "Fully responsive - works on any device"
5. "Built with pure HTML/CSS/JS - no frameworks"
6. "Ready for AI integration with Claude API"

## 📞 Need Help?

Check the full `README.md` for detailed documentation.

---

**Enjoy exploring Mind Flayer!** 🧠✨

*"Step into the upside down of innovation"*
