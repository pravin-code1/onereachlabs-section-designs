# Connected Thinking &mdash; System Architecture Section

Developed for **AARK Innovations / ZeynApp**, built following the zero-dependency modern vanilla architecture from `C:\Antigravity\Onereachlabs section designs\Aarkinn`.

---

## ⚡ Line Connection & Spacing Fixes

1. **Eliminated Line Interlinking (Cutting into Cards):**
   - Connector line endpoints now dynamically attach to the **live corners** of each card:
     - Top-Left of *System Thinking* $\rightarrow$ Bottom-Right corner of *Consulting*
     - Top-Right of *System Thinking* $\rightarrow$ Bottom-Left corner of *Strategy*
     - Bottom-Left of *System Thinking* $\rightarrow$ Top-Right corner of *Design*
     - Bottom-Right of *System Thinking* $\rightarrow$ Top-Left corner of *Delivery*
   - Lines now run purely across the open space between cards and **never pierce or cross through the card text**.

2. **Longer, Spacious Lines ($\approx 131\text{px}$):**
   - Expanded container width to **`1120px`** and vertical gap between card rows to **`360px`**.
   - Created **`95px`** horizontal and **`90px`** vertical clearance between the center card and outer cards.
   - Diagonal line length is now **$\approx 131\text{px}$** long, providing a spacious and well-proportioned layout.

3. **Smooth Scroll Behavior:**
   - As you scroll down into the section, the cards expand cleanly to their corners.
   - When viewed on screen, the section is fully opened with long, straight diagonal dashed lines connecting each corner.
   - Scrolling back to the very top smoothly retracts the cards behind the rose card.

---

## 🚀 How to Run Locally

No compilation or external dependencies required:

```bash
# Using Python
python -m http.server 3000

# Or open index.html directly in any modern browser
```
