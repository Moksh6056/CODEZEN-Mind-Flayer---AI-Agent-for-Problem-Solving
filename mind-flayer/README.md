# CODEZEN : Mind Flayer - AI Agent for Problem Solving

![Mind Flayer Logo](assets/logo.png)

## 🎯 Project Overview

**Mind Flayer** is an AI-powered multi-agent collaboration platform inspired by Stranger Things. It features specialized AI agents that work together like a hive mind to solve complex problems through collaborative reasoning.

Built for **CodeZen 2.0 Hackathon** at GTB4CEC.

---

## ✨ Features

### Core Functionality
- **Multi-Agent System**: 5 specialized AI agents (Researcher, Analyst, Strategist, Critic, Synthesizer)
- **Real-time Collaboration**: Watch agents debate and synthesize solutions
- **Visual Agent Network**: Interactive 3D visualization of agent interactions
- **Template Library**: Pre-configured workflows for common use cases
- **Analysis History**: Track and revisit past analyses

### User Experience
- **Stranger Things Themed**: Cinematic intro animation with Eleven vs Vecna battle
- **Premium Glassmorphism UI**: Modern, elegant interface with smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **tsParticles Integration**: Beautiful particle effects and neural network backgrounds
- **Dark Theme**: Easy on the eyes with purple/pink gradient accents

### Technical Features
- **Pure HTML/CSS/JavaScript**: No build tools required
- **Mock Authentication**: Google OAuth simulation and email/password login
- **Local Storage**: Persistent user sessions
- **Modular Architecture**: Clean, organized code structure

---

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. **Download/Clone the project:**
   ```bash
   # If using git
   git clone <repository-url>
   cd mind-flayer
   ```

2. **Open the project:**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   
   **Option A: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then visit: http://localhost:8000
   ```
   
   **Option B: Node.js (http-server)**
   ```bash
   npx http-server -p 8000
   
   # Then visit: http://localhost:8000
   ```
   
   **Option C: VS Code Live Server**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

3. **That's it!** 🎉

---

## 📁 Project Structure

```
mind-flayer/
├── index.html              # Login page with Stranger Things intro
├── dashboard.html          # Main dashboard
├── analysis.html           # Analysis interface (to be created)
├── results.html            # Results page (to be created)
│
├── css/
│   ├── global.css         # Global styles and variables
│   ├── login.css          # Login page styles
│   ├── dashboard.css      # Dashboard styles
│   ├── analysis.css       # Analysis page styles (to be created)
│   └── results.css        # Results page styles (to be created)
│
├── js/
│   ├── auth.js            # Authentication logic
│   ├── dashboard.js       # Dashboard functionality
│   ├── agents.js          # Agent visualization (to be created)
│   ├── analysis.js        # Analysis page logic (to be created)
│   └── results.js         # Results page logic (to be created)
│
├── assets/
│   └── logo.svg           # Logo assets
│
└── README.md              # This file
```

---

## 🎨 Design System

### Color Palette
- **Background**: `#0a0e27` (Dark Navy), `#1a1d35` (Secondary)
- **Primary Accent**: `#8b5cf6` (Purple), `#a855f7` (Light Purple)
- **Secondary Accent**: `#ec4899` (Pink), `#f472b6` (Light Pink)
- **Stranger Things**: `#4a9eff` (Blue), `#ff4757` (Red)
- **Text**: `#ffffff` (Primary), `#9ca3af` (Secondary), `#6b7280` (Tertiary)
- **Status**: `#10b981` (Success), `#f59e0b` (Warning), `#ef4444` (Error)

### Typography
- **Display Font**: Orbitron (Headers, Logo)
- **Body Font**: Rajdhani (Body text, UI elements)
- **Stranger Things**: Benguiat Pro (Intro animation)

### Effects
- **Glassmorphism**: `backdrop-filter: blur(20px)`
- **Gradient Borders**: Animated purple-pink gradients
- **Particle Background**: tsParticles neural network
- **Smooth Animations**: 0.3s ease transitions

---

## 🔐 Authentication

### Mock Authentication Flow

**Google Sign In:**
- Click "Continue with Google" button
- Simulated 1.5s delay
- Auto-redirects to dashboard
- Creates mock user: `John Doe` with Google profile picture

**Email/Password:**
- Enter any email (must be valid format)
- Enter password (min 8 characters)
- Optional "Remember me" checkbox
- Simulated 1.5s delay
- Auto-redirects to dashboard

### User Data Storage
- **Remember Me (checked)**: `localStorage`
- **Session Only**: `sessionStorage`
- Stored data:
  ```json
  {
    "name": "User Name",
    "email": "user@example.com",
    "picture": "avatar_url"
  }
  ```

---

## 🎬 Intro Animation

### Stranger Things Battle Sequence

**Timeline:**
1. **0-1s**: Particle background fades in
2. **0.5-2s**: Eleven character appears (left, blue aura)
3. **0.7-2s**: Vecna character appears (right, red aura)
4. **1.5-2.5s**: Power beams shoot out
5. **2-4s**: Energy clash in center with shockwaves
6. **3.5-5.5s**: Logo transition with Eleven's border effect
7. **6s**: Auto-fade to main login page

**Interactions:**
- Click anywhere to skip intro immediately
- Mobile responsive (scaled down for smaller screens)

---

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px (Full sidebar, all features)
- **Tablet**: 768px - 1024px (Collapsible sidebar)
- **Mobile**: < 768px (Hidden sidebar, mobile menu)

---

## 🛠️ Customization

### Changing Colors
Edit `css/global.css`:
```css
:root {
    --purple-primary: #8b5cf6;  /* Your color */
    --pink-primary: #ec4899;    /* Your color */
    /* ... more variables */
}
```

### Modifying Intro Duration
Edit `js/auth.js`:
```javascript
// Line ~15
setTimeout(() => {
    introContainer.classList.add('hidden');
}, 6000);  // Change this value (milliseconds)
```

### Adding New Templates
Edit `dashboard.html` and add to `.quick-start-grid`:
```html
<div class="quick-start-card" data-template="your-template">
    <div class="card-icon">
        <i class="fas fa-your-icon"></i>
    </div>
    <h3>Your Template Name</h3>
    <p>Description...</p>
    <button class="card-btn">
        <span>Start Analysis</span>
        <i class="fas fa-arrow-right"></i>
    </button>
</div>
```

---

## 🐛 Troubleshooting

### Issue: Particles not showing
**Solution**: Check browser console. tsParticles requires internet connection for CDN.

### Issue: Fonts not loading
**Solution**: Google Fonts CDN might be blocked. Download fonts locally or check network.

### Issue: Animation stuttering
**Solution**: Reduce particle count or simplify animations in `auth.js`.

### Issue: Can't log out
**Solution**: Clear browser localStorage/sessionStorage manually via DevTools.

---

## 🚧 Future Development

### Phase 1 (Complete) ✅
- [x] Login page with Stranger Things intro
- [x] Dashboard with stats and templates
- [x] Mock authentication
- [x] Responsive design

### Phase 2 (In Progress) 🔨
- [ ] Analysis page with agent network visualization
- [ ] Real-time agent conversation simulation
- [ ] Results page with tabbed interface
- [ ] Three.js 3D agent network

### Phase 3 (Planned) 📋
- [ ] Actual AI integration (Claude API)
- [ ] Real Google OAuth
- [ ] Backend API
- [ ] Database for analysis history
- [ ] Export functionality (PDF, Markdown)

---

## 🏆 Hackathon Pitch Points

1. **Unique Theme Integration**: Only project tying multi-agent AI to Stranger Things
2. **Visual Excellence**: Cinematic intro, premium UI, smooth animations
3. **Real Problem Solving**: Addresses complex decision-making needs
4. **Scalable Architecture**: Ready for AI integration
5. **Memorable Demo**: Wow factor from the first second

---

## 📚 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern features (Grid, Flexbox, Backdrop-filter, Animations)
- **JavaScript ES6+**: Modular, clean code
- **tsParticles**: Particle effects library
- **Font Awesome**: Icon library
- **Google Fonts**: Typography

---

## 👥 Team

- **Your Name** - Full Stack Development, UI/UX Design

---

## 📄 License

This project is created for **CodeZen 2.0 Hackathon** at GTB4CEC.

---

## 🙏 Acknowledgments

- **Stranger Things** (Netflix) - Theme inspiration
- **Anthropic Claude** - AI assistance in development
- **CodeGeeks & GTB4CEC** - Hackathon organizers

---

## 📞 Contact

For questions or feedback:
- Email: your.email@example.com
- GitHub: github.com/yourusername

---

## 🎯 Demo Credentials

**For Testing:**
- Any email format: `test@example.com`
- Any password: `password123`
- Google Sign In: Auto-generates mock user

---

**Built with ❤️ for CodeZen 2.0**

*"Step into the upside down of innovation"*
