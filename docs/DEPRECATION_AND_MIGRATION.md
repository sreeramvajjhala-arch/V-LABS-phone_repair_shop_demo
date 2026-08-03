# Jagadamba Mobiles — Deprecation & Migration Policy

## 1. Deprecation Overview
- **Deprecated Component:** Legacy static quote forms & email mailto triggers.
- **Replacement Component:** V Labs 50/50 Split-Screen AI Assistant (`#vlabs-split-screen-demo`).
- **Status:** Advisory Deprecation (Transition window: 30 days).

---

## 2. Strangler Migration Pattern
To prevent breaking existing customer leads:
1. **Phase 1 (Adapter Layer):** All legacy form submit actions (`#lead-form`) auto-route payload parameters to the V Labs AI WhatsApp Chat engine:
   ```javascript
   const msgToSend = `Hi! I am ${nameVal} (${phoneVal}). I need a quote for ${deviceVal}.`;
   handleSendMessage(msgToSend, nameVal);
   ```
2. **Phase 2 (Telemetry Verification):** Ensure 100% of quote traffic moves smoothly through the live Google Sheets CRM webhook.
3. **Phase 3 (Sunsetting Legacy Endpoints):** Remove legacy email handlers once WhatsApp AI engagement hits 95%+.
