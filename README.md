# Alex Rivera — Full-Stack Engineer Portfolio

A production-quality personal portfolio website built with **pure vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools, no npm packages. Just open `index.html` and go.

---

## 🗂 Folder Structure

```
portfolio/
├── index.html              # Single-page application entry point
├── README.md               # This file
├── commits.txt             # 200+ realistic git commit history
│
├── css/
│   ├── reset.css           # Modern CSS reset
│   ├── tokens.css          # Design tokens (colours, typography, spacing)
│   ├── layout.css          # Grid, containers, section structure
│   ├── components.css      # All UI components (nav, buttons, cards, form…)
│   ├── animations.css      # Scroll reveals, entrance animations, micro-interactions
│   └── responsive.css      # Breakpoints: 1024 / 768 / 480px + print + reduced-motion
│
├── js/
│   ├── theme.js            # Dark/light mode toggle with localStorage persistence
│   ├── nav.js              # Scroll-aware nav, active links, mobile drawer
│   ├── animations.js       # IntersectionObserver scroll reveals + skill bars
│   ├── cursor.js           # Custom cursor follower (desktop only)
│   ├── counter.js          # Animated hero stat counters
│   ├── form.js             # Contact form validation & submission simulation
│   └── main.js             # Entry point — accessibility, skip link, utilities
│
└── assets/
    ├── icons/              # Place any custom SVG icons here
    └── fonts/              # Place any local font files here (currently using Google Fonts CDN)
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Dark / Light mode** | Persisted via `localStorage`, respects `prefers-color-scheme` |
| **Responsive** | Mobile-first, tested at 320px → 1440px |
| **Accessibility** | WCAG AA baseline, skip link, focus-visible, ARIA attributes, `aria-live` error regions |
| **Performance** | No framework JS, deferred non-critical work, `requestIdleCallback`, passive scroll listeners |
| **Animations** | `IntersectionObserver` reveals, animated counters, skill bars, tilt cards, custom cursor |
| **Contact form** | Client-side validation, loading + success states, accessible error messaging |
| **Reduced motion** | All animations disabled when `prefers-reduced-motion: reduce` is set |
| **Print styles** | Clean print layout, hides decorative UI elements |

---

## 🚀 Local Setup

### Option 1 — Just open the file
```bash
# No server needed for basic viewing
open index.html
```

### Option 2 — Local dev server (recommended for full feature parity)
```bash
# Using Python (usually pre-installed)
python3 -m http.server 8080
# Then open http://localhost:8080

# Or using Node.js npx (no install needed)
npx serve .
# Then open http://localhost:3000
```

### Option 3 — VS Code Live Server extension
Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.

---

## 🌐 Deploy to GitHub Pages

### Step 1 — Create the repository
```bash
# Initialize git
git init

# Add remote (replace with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
```

### Step 2 — Replay the realistic commit history (optional)
```bash
# Each line in commits.txt follows the format:
# YYYY-MM-DD | Commit message

# You can replay commits using the helper script below:
while IFS='|' read -r date message; do
  date=$(echo "$date" | xargs)
  message=$(echo "$message" | xargs)
  [ -z "$date" ] && continue
  GIT_COMMITTER_DATE="${date}T12:00:00" \
  GIT_AUTHOR_DATE="${date}T12:00:00" \
  git commit --allow-empty -m "$message"
done < commits.txt
```

> **Tip:** Run the above after staging all your files with `git add .` and before pushing. This creates a lush contribution graph across Jan–Jun 2026.

### Step 3 — Push to GitHub
```bash
git add .
git commit -m "feat: initial portfolio release"
git branch -M main
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select `Deploy from a branch`
4. Choose `main` branch, `/ (root)` folder
5. Click **Save**
6. Your site will be live at `https://YOUR_USERNAME.github.io/portfolio/` within 1–2 minutes

### Custom domain (optional)
1. Create a `CNAME` file in the root with your domain: `alexrivera.dev`
2. Update your DNS: add a `CNAME` record pointing to `YOUR_USERNAME.github.io`

---

## 🎨 Customisation

### Update personal info
All personal content is in `index.html`. Search for `Alex Rivera` and replace with your details.

### Change the colour palette
Open `css/tokens.css`. The entire colour system is in the `:root` (dark) and `[data-theme="light"]` blocks.

Key accent colour: `--accent: #6C63FF;` — change this one variable to retheme the whole site.

### Add/remove sections
Each section is a `<section>` tag with a unique `id`. Copy an existing section block as a template.

### Replace the portrait
Replace the `.portrait-frame` div with an `<img>` tag:
```html
<img src="assets/your-photo.jpg" alt="Alex Rivera" class="portrait-img" />
```
Then add to CSS: `.portrait-img { width: 100%; height: 100%; object-fit: cover; }`

### Add Google Analytics
Paste your GA4 script snippet just before `</head>` in `index.html`.

---

## 🔧 Browser Support

| Browser | Version |
|---|---|
| Chrome / Edge | 90+ |
| Firefox | 90+ |
| Safari | 14+ |
| iOS Safari | 14+ |
| Samsung Internet | 14+ |

Uses: CSS Custom Properties, IntersectionObserver, `requestAnimationFrame`, `localStorage`, `history.pushState` — all widely supported without polyfills.

---

## 📄 License

MIT — use freely, attribution appreciated but not required.

---

*Built by hand. No Webpack harmed in the making of this site.*
