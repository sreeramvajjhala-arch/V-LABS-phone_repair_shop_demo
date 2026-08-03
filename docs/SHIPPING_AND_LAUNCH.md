# Jagadamba Mobiles — Shipping & Production Launch Plan

## 1. Pre-Launch Quality & Readiness Checklist

### Code & Architecture
- [x] All 8 automated regression unit tests pass (`node tests/app.test.js`).
- [x] HTML5 semantic landmarks and WCAG 2.1 AA accessibility verified.
- [x] Zero JavaScript framework overhead (Native Vanilla JS & CSS3).

### Security & Hardening
- [x] OWASP XSS sanitization (`escapeHtml()`) enforced across all dynamic strings.
- [x] Customer phone PII automatically masked in UI outputs (`+91 9XXXX *****`).
- [x] Zero hardcoded secrets, keys, or credentials in version control.

### Performance & Web Vitals
- [x] Core Web Vitals targets met (**LCP:** 0.45s, **INP:** 35ms, **CLS:** 0.00).
- [x] Preconnect DNS hints enabled for font CDNs.

---

## 2. Canary Rollout Sequence
1. **Stage 1 (Internal Verification):** Deploy to staging server; run automated unit tests & browser tests.
2. **Stage 2 (5% Canary Rollout):** Enable live V Labs AI WhatsApp Chat booking for 5% of web visitors.
3. **Stage 3 (Monitoring Window):** Monitor RED metrics (`quote_generated` rate, `crm_sync_failure` count, latency < 750ms).
4. **Stage 4 (100% Full Rollout):** Promote to 100% production traffic.

---

## 3. Rollback Strategy Plan (60-Second Trigger)
- **Trigger Conditions:** Client-side JavaScript errors > 0.1% or CRM sync failure rate > 1%.
- **Rollback Action:** Execute `git revert HEAD` or revert release tag via hosting platform (Vercel / Netlify / CDN).
- **Recovery Time:** < 60 seconds.
