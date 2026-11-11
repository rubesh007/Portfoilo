# Rubesh Kumar S — Portfolio

Gamer-themed developer portfolio built with **Astro** + **Tailwind CSS (v3)**.
Static output, self-hosted fonts, ~3 KB of vanilla JS — no UI framework shipped to the browser.

## Stack
- Astro 7 (static) · `astro-icon` (Lucide + Simple Icons, inlined at build time)
- Tailwind CSS 3 · `@fontsource` (Press Start 2P, Chakra Petch, JetBrains Mono)
- Vanilla JS for scroll reveal, XP scroll bar, counters, boot screen, contact form, Konami code

## Develop
Requires Node **>= 22.23.4**.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
npm run preview
```

## Update content
All resume content lives in **`src/data/resume.js`** (experience, skills, projects, achievements, contact info).
Edit that file — the components just render it. Replace `public/Rubesh_Kumar_Resume.pdf` to update the downloadable CV.

## Deploy (Vercel)
Framework preset: **Astro** · Build command: `npm run build` · Output directory: `dist`.

## Structure
```
src/
  components/   Astro sections (Hero, About, Skills, Experience, Projects, Achievements, Contact…)
  data/resume.js
  layouts/Layout.astro
  pages/index.astro
  scripts/main.js
  styles/global.css
public/         profile.jpg, project screenshots, resume PDF, favicon
```
