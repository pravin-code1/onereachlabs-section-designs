# Legacy Bridge — Journey Section ("Start with one real document")

1:1 Pixel-accurate implementation of the **Legacy Bridge** interactive process section (`https://legacybridge.software`), developed within the **OneReach Labs live** component architecture.

---

## 🔤 Typography & Design Tokens

- **Font Family**: `'Endcap Grotesk', Hanken, Arial, sans-serif`
  - Body & display headers powered by `'Endcap Grotesk'` (Hanken Grotesk Variable TTF + WOFF2).
- **Color Palette & Tokens**:
  - Ink: `#082a1c`
  - Accent Lime: `#cdff8c`
  - Card & Section Background: `#f4f7f9`
  - Muted Text: `#64707a`
  - Subtle Dividing Lines: `#dde3e7`
  - Soft Card Accent Halo: `0 0 14px 4px rgba(205,255,140,.22), 0 16px 60px 13px rgba(205,255,140,.34), 0 0 32px rgba(205,255,140,.36)`

---

## ⚡ Architecture & Features

1. **Exact 1440 × 2735 Stage Geometry**:
   - Matches the exact Figma 865:2 ("more air") coordinate system.
   - Stage-relative placement for all 7 cards (`left: 52.5px`, `left: 909px`, `left: 114px`, `left: 933px`, `left: 92.9px`, `left: 940px`, and bottom-centered Step 7 at `left: 544px`).
2. **Serpentine SVG Vector Snake Spine (`302 × 2186`)**:
   - Exact vector coordinates: `d="M161 1V92.52C161 139.32 161 139.32 132 167.01L30 264.51C1 292.2 1 292.2 1 339V365V456.52C1 503.32 1 503.32 34.5 520.35L267.5 639.17C301 656.2 301 656.2 301 703V729V820.52C301 867.32 301 867.32 268.2 886.56L73.8 1000.96C41 1020.2 41 1020.2 41 1067V1093V1184.52C41 1231.32 41 1231.32 73.3 1251.86L248.7 1363.66C281 1384.2 281 1384.2 281 1431V1457V1548.52C281 1595.32 281 1595.32 249.3 1617.42L92.7 1726.1C61 1748.2 61 1748.2 61 1795V1821V1912.52C61 1959.32 61 1959.32 84.3 1994.94L137.7 2076.58C161 2112.2 161 2112.2 161 2159V2185"`
   - Continuously animated dashed background line (`stroke-dasharray: 1 7; animation: journey-flow .4s linear infinite`).
   - Scroll-driven lime progress stroke (`stroke-width: 5; stroke: #cdff8c`).
3. **Traveling 4-Ring Radar Marker**:
   - Dynamically tracks the curve in SVG user units and docks onto the active milestone node with expanding pulse rings (`r=44`, `r=56`, `r=70`, `r=84`).
4. **Repeating Background Watermark Pattern**:
   - `pattern-tile.svg` repeating 100×100 at 9% opacity across the section canvas.
5. **Top Announcement & Site Header**:
   - Live banner and sticky navigation bar with Book a Demo & Contact Us triggers.
6. **Zero-Dependency Vanilla Architecture**:
   - ES6+ controller, semantic HTML5, and pure CSS.

---

## 📁 File Structure

```
Aarkinn 7/
├── index.html          # Semantic HTML5 template with exact 1440 stage & 7 cards
├── styles.css          # Design tokens, typography, stage geometry, and animations
├── app.js              # Scroll-driven SVG progress & traveling radar marker engine
├── README.md           # Documentation & design specifications
└── assets/
    ├── 01-header/      # Logo, icons
    ├── 04-journey/     # Pattern tile, WebP & JPG card visuals, mobile paths
    ├── 11-testimonials/# SVG icons
    └── fonts/          # Endcap Grotesk & Hanken variable fonts
```
