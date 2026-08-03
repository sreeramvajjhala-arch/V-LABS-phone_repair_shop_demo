# Jagadamba Mobiles & Repairs Landing Page + V Labs AI Showcase

## Problem Statement
How might we create a high-converting, athletic/urban-tech mobile repair shop landing page for Jagadamba Mobiles in Visakhapatnam that seamlessly embeds a live 50/50 split-screen AI booking & CRM automation demo to instantly convert visitors and showcase V Labs technology?

## Recommended Direction
Build a high-performance, single-page web application leveraging Vanilla HTML5, CSS3, and JavaScript. The page will adopt an urban-tech design system with deep charcoal backgrounds (`#151515`, `#262626`), off-white sections (`#F9FAFB`), high-contrast bright yellow accents (`#FCE300`), Space Grotesk header typography, frosted glassmorphic navigation/buttons, and glowing diffused shadows. 

The highlight is an interactive 50/50 Split-Screen AI Demo:
- **Left Panel:** Interactive WhatsApp/IG chat simulator where visitors can select repair types, choose branches, get automated quotes, and book slots.
- **Right Panel:** Live Google Sheets CRM Mockup that reacts in real-time to chat interactions, appending new lead rows with glowing highlights, timestamps, lead statuses, branch details, and pricing.

All primary CTAs across the Hero, Services Grid, Lead Form, and Floating WhatsApp FAB dynamically smooth-scroll and auto-populate contextual messages into the AI chat input.

## Key Assumptions to Validate
- [x] **User Engagement with AI Simulation:** Visitors immediately grasp the split-screen paradigm where WhatsApp chat triggers real-time CRM updates.
- [x] **Context Passing:** Auto-populating chat input when service cards or lead forms are clicked increases conversion flow.
- [x] **Responsive Layout Integrity:** Split-screen demo smoothly stacks on mobile/tablet screens while maintaining interactive UI clarity.

## MVP Scope

### 1. Design System & Aesthetics
- Google Fonts (`Space Grotesk` & `Inter`).
- Color palette: `#151515` (Deep Charcoal), `#262626` (Dark Charcoal), `#F9FAFB` (Off-White), `#FFFFFF` (Pure White), `#FCE300` (Electric Yellow).
- Frosted Glassmorphism navbar & floating WhatsApp FAB with `backdrop-filter: blur(12px)`.
- Magnetic button hover scale effect, service card cubic-bezier hover lift (`translateY(-8px)`), and floating bobbing `@keyframes float` animation for the FAB.

### 2. Page Architecture
- **A. Sticky Glassmorphism Navbar:** Brand logo, navigation links, and `[ Chat for Quote ]` yellow pill CTA.
- **B. Hero Section (#151515):** High-impact headlines, `[ ⚡ Get Instant Repair Quote ]` CTA, 4-item Trust Banner (6-Month Warranty, Genuine Parts, 30-Min Service, No Data Loss).
- **C. Services Grid (#F9FAFB):** 4 Cards (Screen Replacement ₹2,500, Battery Upgrade, Motherboard/Water Damage, Refurbished iPhones). Hover lift effects & context-passing click handlers.
- **D. Our Process (#FFFFFF):** 4-step horizontal timeline (Get AI Quote -> Book Slot -> Expert Repair -> Pay & Go).
- **E. 50/50 Split-Screen AI Demo (#151515):** `#vlabs-split-screen-demo` container with live interactive WhatsApp Chat simulator + live auto-updating Google Sheets CRM grid.
- **F. Driven by Quality (#262626):** 3 tech feature blocks (Premium Parts, Certified Techs, Strict Data Privacy).
- **G. Social Proof (#F9FAFB):** 3 review cards with 5-star yellow icons.
- **H. Accordion FAQs (#FFFFFF):** Clean toggleable FAQ accordions.
- **I. Contact & Store Locator (#262626):** Dark lead form (triggers AI CRM ping) + interactive branch switcher (Jagadamba Junction, RTC Complex, Daba Gardens) with store location detail cards & visual map mockup.
- **J. Footer & Attribution (#151515):** Links, socials, and "Platform automated by V Labs" attribution.
- **K. Floating WhatsApp FAB:** Sticky bottom-right button with continuous vertical bobbing animation and glowing yellow border.

## Not Doing (and Why)
- **External Backend API Server:** Kept entirely frontend-driven to guarantee zero latency, 100% uptime, fast initial page load, and instant interactive CRM updates for demo viewers.
- **Complex Full Database Integration:** Simulated using reactive state management for maximum speed and simplicity.

## Open Questions
- None. The project requirements and design system specifications are fully defined and clarified.
