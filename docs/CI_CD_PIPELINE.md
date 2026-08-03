# Jagadamba Mobiles — CI/CD Pipeline & Quality Gate Specification

## 1. Quality Gate Architecture
The automated CI pipeline enforces 4 strict quality gates before any pull request or commit is merged to main:
1. **Source Code Checkout:** Retrieves clean working tree.
2. **Environment Hydration:** Initializes Node.js environment.
3. **Automated Regression Suite:** Executes `node tests/app.test.js` (Must achieve 100% pass rate).
4. **Security Secret Audit:** Scans diffs for accidental API keys or secret credential leaks.

---

## 2. Deployment & Rollback Strategy
- **Preview Deployments:** Automated Vercel/Netlify preview build on every PR.
- **Rollback Mechanism:** Atomic rollback available via version tags or `git revert` within 60 seconds.
