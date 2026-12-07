# Mohamed Saeed — Personal Portfolio

An award-style, editorial portfolio website for **Mohamed Saeed**, an IT Infrastructure Engineer based in Cairo, Egypt. Built with **Vite**, **GSAP + ScrollTrigger**, **Lenis**, semantic HTML5, and modern CSS.

Positions Mohamed as a **Hybrid Cloud & Infrastructure Automation Engineer** for Egypt and the MENA region, utilizing a **"Calm control room"** infrastructure monitoring aesthetic.

---

## 📐 Design & Visual Identity

- **Brand Palette (Strict & Focused)**:
  - **Cream** `#F3EEE3`: Primary canvas and warm light panels.
  - **Ink Black** `#111111`: High-contrast dark sections, precision hairlines, and typography.
  - **Forest Green** `#1F3F2B`: Accent, monogram, telemetry pulses, and active states.
  - *Zero gradients, zero glassmorphism, zero emojis, zero stock photos.*
- **Typography Scale**:
  - Headlines & Names: **Fraunces 600** (`clamp()` fluid typography, hero name at 12–16vw set over two lines).
  - Body & Systems Data: **Inter 400/500/600** (max `60ch` line length).
- **Geometric Precision**:
  - Strict square corners (`border-radius: 0`) across all elements.
  - Thin 1px ink & cream hairlines with asymmetric grid layouts.

---

## ⚡ Motion & Interaction System

- **Smooth Scroll**: Powered by **Lenis**, synchronized with **GSAP ScrollTrigger**.
- **Page-Load Curtain**: 1-second intro where the "MS" monogram scales in, followed by a vertical curtain wipe.
- **Hero Reveal**: Two-line masked split-text reveal for `Mohamed` / `Saeed`.
- **Live Topology Canvas**: Decorative network topology with nodes and links carrying traveling telemetry pulses. Pauses when offscreen using `IntersectionObserver`.
- **Top Progress Bar**: Thin 3px forest-green scroll indicator tracking page depth.
- **Sticky Index Rail**: Asymmetric left navigation highlighting sections `01` through `06` (transforms into a compact header drawer on mobile).
- **Animated Counters**: Scroll-triggered numeric count-ups in the About section (`9 + 2` branches/factories, `100+` user profiles, `2+` years).
- **Infinite Tool Marquee**: Dual rows of tools flowing in opposite directions with hover pause.
- **Dynamic Timeline**: Experience timeline line draws dynamically as the user scrolls, with bullet points fading in sequentially.
- **Pinned Horizontal Projects Gallery**: Desktop horizontal panel gallery driven by scroll distance (gracefully stacks vertically on mobile).
- **Custom SVG Infrastructure Diagrams**:
  1. *Zabbix Platform*: ESXi auto-discovery ➔ Zabbix core ➔ Telegram alerts with telemetry sparkline.
  2. *ESXi Home Lab*: Dual hosts joined by an animated high-speed fiber link.
  3. *Monitoring Dashboard*: Real-time telemetry columns and live DVR status pings.
  4. *Barcode Filter*: Intercepted & blocked keyboard input vs. passed raw input barcode laser signals.
- **Magnetic Buttons & Custom Cursor**: Smooth mouse tracking with interactive expansion (disabled on touch devices).
- **Accessibility Fallback**: Full support for `prefers-reduced-motion: reduce` (disables Lenis, pin, marquee, and cursor; replaces all animations with instant clean layout).

---

## 📁 File Structure

```text
peronal-portfolio/
├── index.html            # Main semantic document with JSON-LD schema & SVG diagrams
├── vite.config.js        # Vite bundler configuration (relative base for easy deployment)
├── package.json          # Dependencies: gsap, lenis, vite
├── css/
│   └── style.css         # "Calm control room" design system & fluid responsive styles
├── js/
│   └── main.js           # Motion engine, Lenis, topology canvas, and interactions
├── public/
│   └── resume.pdf        # Clean, valid PDF résumé placeholder
├── assets/
│   └── favicon.svg       # Forest green square monogram "MS" in cream Fraunces
└── dist/                 # Production build output (generated via npm run build)
```

---

## 🛠️ Local Development & Build

### Install Dependencies
```bash
npm install
```

### Run Local Dev Server
```bash
npm run dev
```
Open `http://localhost:5173` to view the live site with Hot Module Replacement (HMR).

### Build for Production
```bash
npm run build
```
Creates an optimized static bundle in `dist/` ready to be served anywhere.

### Preview Production Build
```bash
npm run preview
```

---

## 🚀 Deployment

### GitHub Pages
1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: award-style calm control room redesign"
   git push origin main
   ```
2. In your GitHub repository:
   - Go to **Settings** ➔ **Pages**.
   - Under **Source**, choose **GitHub Actions** and deploy the `dist/` directory, or use a simple workflow that runs `npm run build`.

### Netlify
- Drag and drop the `dist/` folder into Netlify, or link the repository with:
  - **Build command**: `npm run build`
  - **Publish directory**: `dist`

---

## 📌 Placeholders to Fill

1. **GitHub Repository Links**:
   In [index.html](file:///c:/Users/mosaeed/Documents/GitHub/peronal-portfolio/index.html), search for `[ADD GITHUB LINK]` on the 4 project cards and replace with your actual repo URLs:
   ```html
   <a href="https://github.com/mosaeed648/your-repo" target="_blank" rel="noopener noreferrer" class="project-arrow-link">
     View Repository &rarr;
   </a>
   ```
2. **Official Résumé PDF**:
   Replace [public/resume.pdf](file:///c:/Users/mosaeed/Documents/GitHub/peronal-portfolio/public/resume.pdf) with your custom résumé PDF whenever you have an updated version.
