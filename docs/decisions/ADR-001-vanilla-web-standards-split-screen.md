# ADR-001: Pure Vanilla Web Architecture & 50/50 Split-Screen SaaS Demo Layout

## Status
**Accepted**

## Date
2026-08-03

## Context
Jagadamba Mobiles & Repairs requires a high-converting landing page that doubles as a live demonstration of the V Labs AI booking automation platform. Key constraints and goals:
1. **Instant Page Load:** The demo must load without hydration delay on low-end mobile networks in Visakhapatnam.
2. **Interactive Live Demonstration:** The user experience requires showing an active WhatsApp chat on the left panel while demonstrating real-time Google Sheets CRM row insertions on the right panel.
3. **Zero Security Vulnerabilities:** Untrusted text in chat bubbles or lead form fields must be sanitized before DOM insertion.

## Decision
We chose a **Pure Vanilla HTML5 / CSS3 / JavaScript** architecture without third-party JS frameworks (React, Vue, Next.js), structured as a single-page web app using native browser APIs (`Element.scrollIntoView`, `Node.insertBefore`, `backdrop-filter`).

## Alternatives Considered

### Alternative 1: Next.js / React
- **Pros:** Component-driven state, SSR rendering options.
- **Cons:** 200+ KB initial JS bundle footprint, hydration latency on 3G mobile networks.
- **Rejected:** Added unnecessary bundle overhead for a single-page high-speed landing page demo.

### Alternative 2: Modal Popup Demo
- **Pros:** Simpler mobile layout.
- **Cons:** Hides the CRM sync visualization behind popup tabs, destroying the side-by-side pitch narrative.
- **Rejected:** The 50/50 split-screen terminal is essential for proving the real-time SaaS integration.

## Consequences
- **Page Performance:** Sub-0.5s LCP loading times and zero framework bundle overhead.
- **Maintainability:** Pure standard web standards code base with zero external dependency drift.
- **Security:** Requires explicit input boundary sanitization (`escapeHtml()`) for dynamic DOM insertions.
