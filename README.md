# 🎬 CosmoCoder — Cinematic 3D Portfolio

[![Deploy Status](https://github.com/Balamurali03/cosmo-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Balamurali03/cosmo-portfolio/actions)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue)](LICENSE)

A **movie-like, cinematic 3D portfolio** for **Balamurali R (CosmoCoder)** — built with React + Vite, React Three Fiber, Three.js, and Framer Motion. Feels like a film experience, not a webpage.

🌐 **Live:** `https://balamurali03.github.io/cosmo-portfolio/`

---

## ✨ What's Inside

| Feature | Details |
|---|---|
| **3D Hero Scene** | React Three Fiber — orbiting icosahedra, particle fields, animated rings, scroll-reactive camera |
| **Tech Orbit Scene** | 12 technologies orbiting a dodecahedron core in 3D |
| **Cinematic Intro** | Full-screen loading sequence with logo scramble, scan lines, and corner brackets |
| **Scroll Reveals** | Every section enters like a film scene — masked reveals, word-by-word titles |
| **Custom Cursor** | Magnetic cursor with ring follower; switches on hover |
| **Noise + Scan Lines** | Atmospheric overlays on all screens |
| **Project Deep Dives** | AuthSentinel + aws-dynamodb-auto-table with architecture, challenges, and Maven Central links |
| **Dark Luxury Theme** | Cyan + gold accent system on deep dark backgrounds |
| **Fully Responsive** | Mobile, tablet, laptop, desktop, ultra-wide |

---

## 🛠 Tech Stack

```
React 18 + Vite 5
React Three Fiber + Three.js         — 3D scenes
@react-three/drei                    — Three.js helpers (Float, Stars, Text, etc.)
Framer Motion 11                     — All animations and transitions
GSAP 3 (available for complex timelines)
Lucide React                         — Icons
JetBrains Mono + Bebas Neue + Oxanium — Typography
```

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run
```bash
# Clone
git clone https://github.com/Balamurali03/cosmo-portfolio.git
cd cosmo-portfolio

# Install
npm install

# Dev server (hot reload)
npm run dev
# → http://localhost:5173/cosmo-portfolio/

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📦 GitHub Pages Deployment

### Method 1: GitHub Actions (Recommended — Auto-deploy on push)

1. Create a new GitHub repo named `cosmo-portfolio` (or update `vite.config.js` base path)

2. Push the project:
   ```bash
   git init
   git add .
   git commit -m "feat: initial cinematic portfolio"
   git remote add origin https://github.com/Balamurali03/cosmo-portfolio.git
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Go to repo **Settings → Pages**
   - Under **Source**, select **GitHub Actions**
   - The workflow at `.github/workflows/deploy.yml` handles everything on push

4. Live at: `https://balamurali03.github.io/cosmo-portfolio/`

---

### Method 2: gh-pages Package

```bash
npm install

# Deploy directly
npm run deploy
```

The `predeploy` script runs `npm run build` automatically before deploying.

---

## 🗂 Project Structure

```
cosmo-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx                     # Root — assembles all sections
│   ├── main.jsx                    # Entry point
│   ├── components/
│   │   ├── AnimatedText.jsx        # CinematicTitle, SlideReveal, StaggerItem
│   │   ├── CinematicIntro.jsx      # Full-screen intro loader
│   │   ├── Cursor.jsx              # Custom magnetic cursor
│   │   ├── Footer.jsx
│   │   ├── Nav.jsx                 # Fixed nav with mobile hamburger
│   │   └── ScrollProgress.jsx     # Spring-animated progress bar
│   ├── scenes/
│   │   ├── HeroScene.jsx           # R3F: particles, orbs, grid, camera rig
│   │   └── TechOrbitScene.jsx      # R3F: 12 orbiting tech nodes
│   ├── sections/
│   │   ├── Hero.jsx                # Full-screen 3D hero
│   │   ├── About.jsx               # Identity scene
│   │   ├── Expertise.jsx           # 8 skill modules
│   │   ├── Projects.jsx            # AuthSentinel + DynamoDB case studies
│   │   ├── Services.jsx            # 8 service rows
│   │   ├── Process.jsx             # 6-step mission timeline
│   │   ├── TechStack.jsx           # 3D orbit section
│   │   └── Contact.jsx             # Final scene with form
│   ├── hooks/
│   │   └── useScroll.js            # useScrollProgress, useSectionProgress, useInView
│   └── styles/
│       └── global.css              # CSS vars, cursor, glass, buttons, nav
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions Pages workflow
├── index.html
├── vite.config.js                  # base: '/cosmo-portfolio/', chunk splitting
├── package.json
└── README.md
```

---

## ✏️ Customization

### Update Your Info
Search `index.html` and `src/` files for these and replace:

| Value | File |
|---|---|
| `balamurali.rengan@gmail.com` | `Contact.jsx`, `Footer.jsx` |
| `https://github.com/Balamurali03` | `Nav.jsx`, `Hero.jsx`, `About.jsx`, `Footer.jsx` |
| `https://www.linkedin.com/in/balamurali-r-69b5aa23b/` | `About.jsx`, `Contact.jsx`, `Footer.jsx` |
| `Balamurali R` / `CosmoCoder` | Throughout |
| `cosmo-portfolio` | `vite.config.js` base path, `package.json` homepage |

### Change Colors
Edit `src/styles/global.css` `:root` variables:
```css
:root {
  --cyan:  #00d4ff;  /* primary accent */
  --gold:  #c9a84c;  /* secondary accent */
  --bg:    #030508;  /* deepest background */
}
```

### Disable Intro (for dev speed)
In `src/App.jsx`, change:
```jsx
const [introComplete, setIntroComplete] = useState(true) // skip intro
```

---

## 📱 Responsive Design

| Screen | Behavior |
|---|---|
| Mobile `< 480px` | Single column, no 3D cards, touch-friendly buttons |
| Tablet `< 900px` | Hamburger nav, stacked grids |
| Laptop `900px–1200px` | Full layout, smaller type scale |
| Desktop `> 1200px` | Full cinematic experience |
| Ultra-wide `> 1800px` | Max-width container, centered |

3D scenes use `dpr={[1, 1.5]}` for performance across device pixel ratios.

---

## ⚡ Performance Tips

- 3D scenes use `Suspense` with loading fallbacks — no layout blocking
- Vite config splits Three.js/R3F, Framer, GSAP into separate chunks
- `dpr={[1, 1.5]}` caps pixel ratio for mobile performance
- `@media (prefers-reduced-motion)` collapses all transitions

---

## 📜 License

Apache License 2.0 — © 2025 Balamurali R

---

## 👨‍💻 Author

**Balamurali R (CosmoCoder)**
📧 balamurali.rengan@gmail.com
⬡ [GitHub](https://github.com/Balamurali03)
🔗 [LinkedIn](https://www.linkedin.com/in/balamurali-r-69b5aa23b/)
📦 [Maven Central](https://central.sonatype.com/namespace/io.github.balamurali03)
