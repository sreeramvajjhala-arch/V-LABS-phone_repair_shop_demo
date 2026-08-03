# Jagadamba Mobiles — Observability & Telemetry Instrumentation Specification

## 1. On-Call Observability Questions
- **Q1:** What percentage of WhatsApp AI chat queries result in a confirmed `Slot Booked` reservation?
- **Q2:** How fast is the live Google Sheets CRM webhook synchronization?
- **Q3:** Which Visakhapatnam store branch (*Jagadamba Junction*, *RTC Complex*, *Daba Gardens*) receives the highest quote volume?

---

## 2. Structured Telemetry Instrumentation Schema
Every client interaction emits a structured JSON payload with a unique correlation request ID (`requestId`):

```json
{
  "event": "quote_generated",
  "requestId": "req-9x2b8m1q4",
  "timestamp": "2026-08-03T07:11:18.000Z",
  "query": "iPhone 13 screen replacement",
  "category": "iPhone 13 Screen Replacement",
  "quotePrice": "₹2,800",
  "branch": "Jagadamba Jct",
  "status": "Confirmed"
}
```

```json
{
  "event": "crm_lead_synced",
  "requestId": "req-7a4k9n2p1",
  "timestamp": "2026-08-03T07:11:19.000Z",
  "totalLeads": 5,
  "issue": "iPhone 13 Screen Replacement",
  "branch": "Jagadamba Jct",
  "status": "Slot Booked"
}
```

---

## 3. RED & USE Metrics Matrix
- **Rate (R):** `quote_generated` events / minute.
- **Errors (E):** `crm_sync_failure` events / total submissions.
- **Duration (D):** AI reply latency (histogram target < 750ms).
