# Event Highlights — OneReach Labs Section Design 6

Pixel-accurate implementation of the interactive **"Event highlights"** section with custom notched silhouette cards, flip-reveal micro-interactions, and 67% stat callout banner, developed within the **OneReach Labs live** design framework.

---

## 🔤 Typography & Design Tokens

- **Font Family**: `'Endcap Grotesk', Hanken, Arial, sans-serif`
  - Body & display headers powered by `'Endcap Grotesk'` (Hanken Grotesk Variable TTF + WOFF2).
- **Color Palette**:
  - **Light Mode**: Clean editorial canvas with deep purple & navy tints, electric lime (`#D1F84C`), and magenta accents (`#F655B5`).
  - **Dark / Midnight Mode**: OneReach Labs midnight deep purple/navy background (`#0a0614`) with seamless contrast and persisted theme preference.

---

## ⚡ Features & Micro-Interactions

1. **Notched Silhouette Interactive Cards**:
   - **Card 01 (Live demos)**: Soft lavender outer backing with dark navy notched silhouette, lime play badge, and expandable description text.
   - **Card 02 (Data leaders)**: Rose outer backing with deep berry notched silhouette, magenta quotation badge, and executive leadership copy.
   - **Card 03 (AI in 2027)**: Light purple backing with electric acid-lime notched silhouette, navy forward badge, and future roadmap copy.
2. **Smooth Reveal / Crossfade State Transition**:
   - Clicking any card or its bottom-right circular toggle flips the state from primary title view to full descriptive explanation.
   - The toggle button morphs between `+` and `-` with smooth rotation.
3. **Stat Highlight Banner (67%)**:
   - Two-column card with deep navy background (`#1A0C42`).
   - Left: Scalable vector silhouette puzzle shape featuring the prominent `67%` metric.
   - Right: Editorial headline and 3 interactive bullet items with circular play-badge icons and hover effects.
4. **Zero-Dependency Architecture**:
   - Pure Vanilla ES6+ and modern CSS custom properties.
   - Fully accessible with keyboard navigation (`Enter` / `Space`) and `aria-expanded` attributes.

---

## 📁 File Structure

```
Aarkinn 6/
├── index.html          # Semantic HTML5 template with embedded SVGs
├── styles.css          # Responsive design tokens, grid & micro-interactions
├── app.js              # Vanilla ES6+ controller (theme & card toggle logic)
├── README.md           # Documentation & design specifications
└── assets/
    └── fonts/          # Preloaded Endcap Grotesk & Hanken variable fonts
```
