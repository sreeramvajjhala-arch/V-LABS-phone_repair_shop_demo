# Jagadamba Mobiles & Repairs — Frontend UI Engineering Report

## 1. Design System & Aesthetics
- **Color Palette Tokens:**
  - Backgrounds: `#151515` (Deep Charcoal), `#262626` (Dark Charcoal), `#F9FAFB` (Off-White), `#FFFFFF` (Pure White).
  - Primary Accent: `#FCE300` (Electric Yellow) with `#151515` (Charcoal) text.
- **Typography:** `Space Grotesk` (Geometric headers) & `Inter` (Body copy).
- **Glassmorphism:** `backdrop-filter: blur(14px)` on header and floating FAB with frosted glass background `rgba(21, 21, 21, 0.7)`.
- **Custom Animations:**
  - `@keyframes floatBobbing`: Continuous vertical bobbing on floating WhatsApp FAB.
  - `@keyframes typingBlink`: 3-dot typing pulse inside chat bubbles.
  - `@keyframes highlightNewRow`: Real-time yellow glow on new Google Sheets CRM rows.
  - `cubic-bezier(0.16, 1, 0.3, 1)` hover-lift (`translateY(-8px)`) on service cards.

---

## 2. Accessibility (WCAG 2.1 AA Checklist)
- [x] **Semantic Landmarks:** `<nav>`, `<section>`, `<header>`, `<footer>`, `<form>`, `<table>`, `<thead>`, `<tbody>`.
- [x] **Keyboard Access:** All interactive elements (`<button>`, `<a>`, `<input>`, `<form>`) are keyboard focusable and operable via <kbd>Tab</kbd> and <kbd>Enter</kbd>.
- [x] **ARIA Labels:** Explicit `aria-label` tags provided for icon buttons and navigation toggles.
- [x] **Color Contrast:** > 4.5:1 contrast ratio maintained between `#FCE300` Electric Yellow / `#FFFFFF` White against `#151515` / `#262626` Charcoal backgrounds.

---

## 3. Responsive Breakpoints Verified
- **Desktop (>= 1200px):** 50/50 split-screen CRM demo & 4-card horizontal services grid.
- **Tablet (768px - 1024px):** Split-screen stack into responsive vertical cards; contact grid transforms into 1-column layout.
- **Mobile (< 768px):** Hamburger menu toggle activates full-width navigation drawer; trust banner wraps cleanly into vertical badge stacks.

---

## 4. Performance & UX Motion Principles
- Hardware-accelerated CSS properties (`transform`, `opacity`, `backdrop-filter`) prevent layout thrashing and maintain 60 FPS rendering.
- Zero external UI library overhead (Pure Vanilla HTML5/CSS3/JS).
