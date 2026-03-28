# ⬡ PathForge — AI Career Planner

A fully functional, AI-powered career planning website built with HTML, CSS, and vanilla JavaScript.

## 🚀 Features

- **Landing Page** — Bold dark modern UI with neon yellow theme
- **AI Career Planner** — 5-step quiz with Claude AI-powered personalized career roadmaps
- **Career Library** — 25+ career paths with search, filter, and detailed modals
- **Responsive** — Works on mobile and desktop
- **No framework** — Pure HTML/CSS/JS, no build steps needed

## 📁 File Structure

```
career-planner/
├── index.html          ← Landing page
├── planner.html        ← AI career quiz
├── explore.html        ← Career library
├── css/
│   └── style.css       ← All styles
└── js/
    ├── main.js         ← Landing page animations
    ├── planner.js      ← Quiz logic + AI integration
    └── careers.js      ← Career data + explore page
```

## 🌐 Deploy to GitHub Pages

1. Create a new GitHub repository (e.g., `pathforge`)
2. Upload all files maintaining the folder structure
3. Go to **Settings → Pages**
4. Set Source to **main branch / root**
5. Your site will be live at `https://yourusername.github.io/pathforge`

## 🤖 AI Integration

The planner uses the **Anthropic Claude API** to generate personalized career roadmaps.

> **Note:** The API call is made from the browser. For production use, you should proxy API calls through a backend server to keep your API key secure. The current implementation works for demo/personal use.

If the API call fails, the planner automatically falls back to interest-based recommendations.

## 🎨 Design

- **Theme:** Dark Modern + Neon Yellow (#E8FF00)
- **Fonts:** Syne (headings) + Space Mono (code/labels)
- **Style:** Grid background, noise overlay, neon glows, smooth animations

## 📝 Customization

- Add more careers in `js/careers.js` — just add objects to the `CAREERS` array
- Change the neon color by updating `--neon` in `css/style.css`
- Edit the AI prompt in `js/planner.js` → `generateResults()` function

---
Built with ❤️ to help every student find their path.
