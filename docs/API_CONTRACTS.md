# Jagadamba Mobiles & V Labs SaaS API & Interface Contract Specification

## 1. System Boundaries & Architecture
The application defines clean contracts between:
1. **Frontend Web UI Layer** (`index.html`, `styles.css`)
2. **Quotation & Diagnostic Engine** (`app.js` -> `processAiResponse`)
3. **V Labs CRM Webhook & Google Sheets Mockup Engine** (`app.js` -> `appendCrmRow`)
4. **Store Locator Data Provider** (`app.js` -> `branchData`)

---

## 2. API & Data Contracts (TypeScript Interfaces)

### A. Quotation Engine Contract
```typescript
interface CreateQuoteInput {
  userMsg: string; // Untrusted user input from chat or quick prompts
}

interface QuoteResult {
  quotePrice: string;     // e.g. "₹2,800"
  deviceCategory: string; // e.g. "iPhone 13 Screen Replacement"
  warranty: string;       // e.g. "6 Months Official Warranty"
  statusBadge: "Confirmed" | "Slot Booked" | "Quote Sent";
}
```

### B. V Labs Google Sheets CRM Lead Event Contract
```typescript
type LeadStatus = "Confirmed" | "Slot Booked" | "Quote Sent" | "In Diagnostics" | "Completed";
type BranchIdentifier = "Jagadamba Jct" | "RTC Complex" | "Daba Gardens";

interface CrmLeadPayload {
  timestamp: string;      // HH:MM AM/PM
  custName: string;       // Full customer name (Sanitized)
  phoneMasked: string;    // E.164 phone format with masked digits (+91 98490 *****)
  issueDesc: string;      // Device model & repair issue
  estPrice: string;       // Formatted price string (₹X,XXX)
  branchName: BranchIdentifier;
  status: LeadStatus;
}
```

### C. Store Locator Data Contract
```typescript
type BranchKey = "jagadamba" | "rtc" | "daba";

interface BranchDetails {
  title: string;
  address: string;  // HTML formatted pin & address
  hours: string;    // Operating hours string
  contact: string;  // Store phone number
  mapUrl: string;   // Verified Google Maps Embed iFrame URL
}

type StoreLocatorMap = Record<BranchKey, BranchDetails>;
```

---

## 3. Error Handling & Validation Boundaries
- **Untrusted Input Boundary:** All incoming text strings from forms or chat inputs pass through `escapeHtml()` prior to DOM insertion to prevent XSS.
- **Fail-Safe Fallback:** Unrecognized repair queries automatically fall back to standard `₹2,200` diagnostic rates with 6-month store warranties.
- **Pure Additive Pattern:** Schema extensions (e.g. adding new branch keys or status badges) are strictly additive, maintaining backward compatibility.
