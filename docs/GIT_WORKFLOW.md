# Jagadamba Mobiles — Git Workflow & Versioning Specification

## 1. Branching Strategy: Trunk-Based Development
- **Main Branch:** `main` (always deployable, 100% test-verified).
- **Short-Lived Feature Branches:** `feature/<name>`, `fix/<name>`, `chore/<name>` (merged within 1-3 days).

---

## 2. Commit Message Standards (Conventional Commits)
- `feat:` — New feature implementation
- `fix:` — Bug fix or defensive guard
- `test:` — Automated test addition or updates
- `docs:` — Documentation or contract additions
- `refactor:` — Code structure improvements without behavior changes
- `chore:` — Tooling, CI/CD, dependency updates

---

## 3. Pre-Commit Verification Checklist
1. `git status` — Ensure no untracked secrets or `.env` files.
2. `node tests/app.test.js` — All 8 tests pass cleanly.
3. Conventional commit message format enforced.
