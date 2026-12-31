# Who We Work With — OneReach Labs Section Design 4

Pixel-accurate implementation of the **"WHO WE work with."** 6-card interactive grid section from `endcap.design`, developed within the **OneReach Labs live** section design framework.

---

## 🔤 Typography & Design Tokens

- **Font Family**: `'Endcap Grotesk', Hanken, Arial, sans-serif`
  - Body & display headers powered by `'Endcap Grotesk'` (Hanken Grotesk Variable TTF + WOFF2).
- **Serif Accent**: `'Fraunces', Georgia, serif`
  - Applied to the italicized heading line `work with.`
- **Color Palette**:
  - **Light Mode**: Clean editorial white/paper background with `--ink: #181a17`, `--muted: #5e6258`, and the signature vibrant `--acid: #ffff92` hover accent.
  - **Dark / Midnight Mode**: OneReach Labs midnight navy background (`#0a1638`) with hairline neon borders, crisp typography, and acid hover contrast.

---

## ⚡ Features & Micro-Interactions

1. **Signature Acid Hover Effect**:
   - On card hover, background transitions smoothly to vibrant acid yellow.
   - Text switches to high-contrast ink black.
   - Top-right action box flips **45° into a solid black diamond** with an acid arrow (`transform: rotate(45deg)`).
2. **Interactive SVG Illustrations**:
   - **Card 01 (Local businesses)**: Storefront with swinging `"OPEN"` sign (`@keyframes hx-swing`).
   - **Card 02 (Restaurants and retail)**: Retail warehouse with glowing entrance bay (`@keyframes hx-glow`).
   - **Card 03 (Professional firms)**: Architectural office with 16 windows that light up sequentially (`@keyframes hx-lights`).
   - **Card 04 (Contractors and builders)**: Crane with dangling weight bobbing vertically (`@keyframes hx-bob`).
   - **Card 05 (Real estate)**: Commercial building with hanging `"LEASE"` sign (`@keyframes hx-swing`).
   - **Card 06 (New locations)**: Directory board with 3 map location pins bouncing in sequence (`@keyframes hx-pin`).
3. **Scroll Reveal Animation**:
   - Lines draw in smoothly via `stroke-dasharray` / `stroke-dashoffset` driven by an `IntersectionObserver`.
4. **Interactive Controls in Header**:
   - **Endcap Original vs AARK Innovations Mode**: Toggle between original Endcap copy and tailored AARK Innovations Enterprise Consulting Practices.
   - **Play SVGs Toggle**: Lets you preview continuous loop animations or default hover-only animations.
   - **Theme Switcher**: Instant toggle between Light Mode and OneReach Labs Midnight Dark Mode (persisted in `localStorage`).

---

## 📁 File Structure

```
Aarkinn 4/
├── index.html          # Self-contained semantic HTML5 template
├── styles.css          # Modern CSS3 with variables, grid, clamp typography & keyframes
├── app.js              # Vanilla ES6+ controller (zero dependencies)
├── README.md           # Documentation & integration guide
└── assets/
    └── fonts/          # Local Endcap Grotesk (Hanken) & Fraunces font files
```

---

## 🚀 How to Run & Preview

Open `index.html` directly in any web browser, or launch a quick local server:

```powershell
python -m http.server 8189
```

Then visit: [http://localhost:8189](http://localhost:8189)
